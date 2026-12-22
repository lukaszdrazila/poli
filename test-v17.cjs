const fs=require('fs'),vm=require('vm'),assert=require('assert');
const files=['questions.js','catalog.js','international.js','ideologies.js','strategy.js','question-copy.js','refinement.js','core.js','flag.js','ideology-context.js','visuals.js','app.js'];
const app={innerHTML:'',classList:{add(){},toggle(){}},style:{setProperty(){}},dataset:{}};
const ctx=vm.createContext({console,document:{getElementById:id=>id==='app'?app:null},window:{scrollTo(){}},localStorage:{getItem(){return null},setItem(){}},URL,URLSearchParams,Math,Date,JSON,setTimeout:()=>0,Image:function(){this.addEventListener=()=>{};this.complete=false;this.naturalWidth=0}});
for(const n of files)vm.runInContext(n==="app.js"?fs.readFileSync(n,"utf8").split('$("theme").onclick=')[0]:fs.readFileSync(n,"utf8"),ctx);
const v=vm.runInContext(`(()=>{
afterVisualRender=()=>{};drawFlag=()=>{};
const modes=["quick","standard","full"].map(mode=>{
 const qs=pickQuestions(mode),ids=qs.map(q=>q.id),a=Object.fromEntries(qs.map(q=>[q.id,q.trait?(q.positive?1:-1):1]));
 const r=scoreQuestions(ids,a,11);r.mode=mode;
 const balance=AXIS_KEYS.every(k=>{const selected=qs.filter(q=>primary(q)===k&&!q.trait);return selected.length===questionCount(k,mode)&&(selected.length<2||selected.filter(q=>q.valuesYes[0].axis===k+"0").length===selected.length/2)});
 return {mode,total:MODES[mode].total,count:qs.length,unique:new Set(ids).size,help:qs.every(q=>q.question&&q.help),balance,axes:Object.keys(r.axis).length,main:measuredMain(r).length,bonus:r.bonus,first:qs.slice(0,8).map(q=>primary(q)),statements:qs.map(q=>q.question),r};
});
openResult(modes[1].r);
const overview=app.innerHTML;switchTab("ideology");const ideology=app.innerHTML;switchTab("government");const cabinet=app.innerHTML;switchTab("axes");const axes=app.innerHTML;
const tri=politicalTriangleModel(), tabList=tabs.map(t=>t[0]),old={axis:{d:[0,100]},bonus:{},mode:"manual"};openResult(old);
return {modes,overview,ideology,cabinet,axes,tri,tabList,old:app.innerHTML};
})()`,ctx);
for(const [i,m] of v.modes.entries()){
 assert.equal(m.count,m.total);assert.equal(m.unique,m.count);assert(m.help&&m.balance);assert.equal(m.main,21);
 assert.equal(m.axes,i===0?26:38);assert.equal(m.bonus.nuclearweapons,1);assert.equal(m.bonus.nuclearenergy,1);
 assert(m.statements.some(x=>x.includes("Same-sex couples")));assert(m.statements.some(x=>x.includes("environmental")));
 assert(m.first.includes("s")&&m.first.includes("e")&&m.first.includes("p"));
 assert(!m.statements.some(x=>x.includes("Gender identity is mainly rooted")||x.includes("ordinary electronics even if imports are cheaper")));
}
assert.equal(v.modes[1].count,127);
const overview=v.overview;
assert.equal((overview.match(/class="axis-detail overview-axis-card"/g)||[]).length,21);
assert(overview.includes("preferred-pole")||overview.includes("Balanced"));
assert(overview.indexOf("Your values")<overview.indexOf("Policy strategies"));
assert(overview.indexOf("Policy strategies")<overview.indexOf("Your ideological identity"));
assert.equal(v.tabList[2],"strategy");
for(const html of [overview,v.ideology]){
 assert(!html.includes("class=\"ideology-comparison-card\""));assert(html.includes("Highest-scoring other family"));assert(html.includes("Lowest-scoring family"));
}
assert(overview.includes("Nuclear energy</small>Supports · 100%")&&overview.includes("Nuclear deterrence</small>Supports · 100%"));
assert(overview.includes(">Equality</text>")&&overview.includes(">Authority</text>")&&overview.includes(">Liberty</text>"));
assert(!overview.includes("triangle-moderate-labels"));
assert(v.cabinet.includes("gov-identity"));assert(v.old.includes("Not measured"));assert(!v.old.includes("Nuclear energy ·"));
assert(v.tri.weights.every(x=>Number.isFinite(x)));
console.log("V17 passed: "+v.modes.map(m=>m.mode+" "+m.count).join(", ")+"; all 21 axes, policy coverage, balanced pairs, independent traits, relationship blocks and value cards.");
