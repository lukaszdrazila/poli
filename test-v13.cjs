const fs=require('fs'),vm=require('vm'),assert=require('assert');
const names=['questions.js','catalog.js','international.js','ideologies.js','strategy.js','question-copy.js','refinement.js','core.js','flag.js','ideology-context.js','visuals.js','app.js'];
const source=names.map(n=>n==='app.js'?fs.readFileSync(n,'utf8').split('$("theme").onclick=')[0]:fs.readFileSync(n,'utf8')).join('\n');
const app={innerHTML:'',classList:{add(){},toggle(){}},style:{setProperty(){}},dataset:{}};
const ctx=new Proxy({}, {get(t,k){return t[k]??(()=>({width:0}));},set(t,k,v){t[k]=v;return true;}});
const sandbox={console,document:{getElementById:id=>id==='app'?app:null},window:{scrollTo(){}},localStorage:{getItem(){return null},setItem(){}},URL,URLSearchParams,Math,Date,JSON,setTimeout:()=>0,Image:function(){this.addEventListener=()=>{};this.complete=false;this.naturalWidth=0},mockCanvas:{getContext:()=>ctx}};
const context=vm.createContext(sandbox);for(const n of names)vm.runInContext(n==="app.js"?fs.readFileSync(n,"utf8").split('$("theme").onclick=')[0]:fs.readFileSync(n,"utf8"),context);
const result=vm.runInContext(`
afterVisualRender=()=>{}; drawFlag=()=>{};
const imported={axis:{c:[21,64],j:[33,33],s:[69,17],b:[52,12],p:[12,83],m:[31,43],e:[29,57],t:[0,83],g:[36,64],d:[18,82],l:[43,57],i:[79,21],f:[38,62],w:[21,79],r:[15,85],k:[21,79]},bonus:{},mode:"combined imports",answered:null};
const modes=Object.fromEntries(["quick","standard","full"].map(mode=>{const qs=pickQuestions(mode),values=Object.fromEntries(qs.map((q,i)=>[q.id,[1,2/3,0,-2/3,-1][i%5]])),r=scoreQuestions(qs.map(q=>q.id),values,9);r.mode=mode;return [mode,{r,length:qs.length,unique:new Set(qs.map(q=>q.id)).size,total:MODES[mode].total,core:measuredMain(r).length,indicators:Object.keys(r.axis).length,traits:Object.keys(r.bonus).length}]}));
const records=[];
for(const [title,r] of [["import",imported],["quick",modes.quick.r],["standard",modes.standard.r],["full",modes.full.r],["legacy",{...imported,mode:"import",bonus:{mona:0.9,anar:0,prag:0.7}}],["partial",{axis:{d:[0,100]},bonus:{},questionnaire:9,mode:"custom"}]]){
  openResult(r);
  const model=ideologyTreeModel(),tri=affinityTriangleModel(model),norms=Object.fromEntries(Object.entries(r.axis).map(([k,a])=>[k,a.map(n=>n/100)]));
  const motto=flagMotto(norms,r.bonus).slogan,actualFlag=makeFlag(mockCanvas,norms,r.bonus).slogan;
  const overview=app.innerHTML;
  const renders=tabs.map(([key,label])=>{switchTab(key);return [key,app.innerHTML]});
  const ideology=renders.find(x=>x[0]==="ideology")[1],strategy=renders.find(x=>x[0]==="strategy")[1];
  records.push({title,overview,ideology,strategy,tabCount:renders.length,triangle:tri,motto,actualFlag,best:model.best.name,family:model.best.family,branch:model.best.branch});
}
({records,modes,historyCoverage:IDEOLOGY_TREE.every(([family,color,branches])=>FAMILY_HISTORY[family]&&branches.every(([name])=>BRANCH_HISTORY[name])),tabOrder:tabs.map(x=>x[0])})
`,context);
assert(result.historyCoverage);
assert.deepEqual(Array.from(result.tabOrder.slice(0,3)),['overview','axes','ideology']);
for(const [key,expected] of Object.entries({quick:[52,28],standard:[164,37],full:[240,37]})){
 const m=result.modes[key];assert.equal(m.length,expected[0]);assert.equal(m.total,expected[0]);assert.equal(m.unique,m.length);assert.equal(m.core,22);assert.equal(m.indicators,expected[1]);assert.equal(m.traits,4);
 console.log('Mode',key,m.length,'questions',m.core,'broad axes',m.indicators,'indicators');
}
for(const v of result.records){
 assert(v.overview.indexOf("Your values")<v.overview.indexOf("Your ideological identity"));
 assert.equal(v.tabCount,14);
 for(const html of [v.overview,v.ideology]){
  for(const name of ["historical lineage","Your ideological triangle","Where you overlap and differ","Your three-word motto","Additional ideological tags","Branches within your family","Closest allied traditions","Most distant traditions"])assert(html.includes(name),v.title+" missing "+name);
  assert(html.includes(v.motto),v.title+" wrong motto");
  assert(!html.includes('class="identity-layer-grid'));
  assert((html.match(/id="spectrum-canvas"/g)||[]).length===1);
 }
 assert.equal(v.motto,v.actualFlag);
 assert(v.triangle.position.every(Number.isFinite));
 assert(v.triangle.anchors.length===3);
 assert(v.triangle.anchors[0].name===v.best);
 assert(v.triangle.anchors[0].score>=v.triangle.anchors[1].score&&v.triangle.anchors[1].score>=v.triangle.anchors[2].score);
 console.log('Passed all 14 tabs;',v.title,v.best,v.motto);
}
assert.equal(result.records[0].motto,'Work · Humanity · Liberty');
console.log('Triangle positions and all sources present; imported motto preserved.');
