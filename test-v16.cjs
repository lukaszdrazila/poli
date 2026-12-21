const fs=require('fs'),vm=require('vm'),assert=require('assert');
const names=['questions.js','catalog.js','international.js','ideologies.js','strategy.js','question-copy.js','refinement.js','core.js','flag.js','ideology-context.js','visuals.js','app.js'];
const app={innerHTML:'',classList:{add(){},toggle(){}},style:{setProperty(){}},dataset:{}};
const sandbox={console,document:{getElementById:id=>id==='app'?app:null},window:{scrollTo(){}},localStorage:{getItem(){return null},setItem(){}},URL,URLSearchParams,Math,Date,JSON,setTimeout:()=>0,Image:function(){this.addEventListener=()=>{};this.complete=false;this.naturalWidth=0}};
const context=vm.createContext(sandbox);for(const n of names)vm.runInContext(n==="app.js"?fs.readFileSync(n,"utf8").split('$("theme").onclick=')[0]:fs.readFileSync(n,"utf8"),context);
const result=vm.runInContext(`(()=>{
afterVisualRender=()=>{};drawFlag=()=>{};
genericDemo();
const overview=app.innerHTML, model=ideologyTreeModel(), tri=affinityTriangleModel(model), fixed=politicalTriangleModel(), cs=compassCoordinates(), cabinetN=cabinetSelections().length, historyN=historyMatches().length;
const anchors=tri.anchors.map(p=>p.name);
const forward=rank(result,"person")[0], chosen=profileIndex(forward);
const comparisons=overviewCompare();
switchTab("ideology");const ideology=app.innerHTML;
switchTab("axes");const axes=app.innerHTML;
openComparison(chosen);const compare=app.innerHTML;
switchTab("archetype");const arch=app.innerHTML;
home();const homeHtml=app.innerHTML;
const partial={axis:{d:[0,100]},bonus:{},mode:"manual"};openResult(partial);const partialOverview=app.innerHTML;
return ({overview,ideology,axes,compare,arch,homeHtml,partialOverview,anchors,fixed,cs,cabinetN,historyN,comparisons,chosen,forward:forward.name});})()
`,context);
assert.equal((result.overview.match(/class="overview-axis"/g)||[]).length,22);
assert.equal((result.overview.match(/class="strategy-preview-title"/g)||[]).length,8);
assert.equal((result.overview.match(/class="visual-link cabinet-preview"/g)||[]).length,result.cabinetN);
assert.equal(result.historyN,6);
assert.equal((result.overview.match(/class="overview-compare-card"/g)||[]).length,3);
for(const page of [result.overview,result.ideology]){
 assert(!page.includes("Your measured positions bring together"));
 assert(!page.includes("overall-tags"));
 assert(page.indexOf("historical lineage")>page.indexOf("Your ideological identity"));
 assert(page.includes("shade-lineage"));
 assert(!page.includes("This is an editorial grouping in Poli"));
 assert(page.includes('class="proximity-group"'));
 assert.equal((page.match(/class="ideology-comparison-card"/g)||[]).length,3);
}
for(const page of [result.overview,result.axes]){
 assert(page.includes("political-triangle-svg"));
 assert(!page.includes('>×</span>'));
 assert(page.includes("compass-marker"));
}
assert(result.fixed.weights.every(v=>v>=0&&v<=1));
assert(Math.abs(result.fixed.weights.reduce((a,b)=>a+b,0)-1)<1e-8);
assert(result.fixed.marker.every(Number.isFinite));
assert(result.compare.includes('value="'+result.chosen+'" selected'));
assert(result.arch.includes("modern-narrative")&&!result.arch.includes("class=\"illustration"));
assert(result.homeHtml.includes("home-rectangles"));
assert.equal((result.overview.match(/class="axis-symbol"/g)||[]).length,22);
assert(result.overview.includes("Related archetype")&&result.overview.includes("Most different"));
assert(result.overview.includes("Social</text>")&&result.overview.includes("Conservatism</text>"));
assert(result.overview.includes("Communism</text>")&&result.overview.includes("Fascism</text>")&&result.overview.includes("Anarchism</text>"));
assert(result.overview.includes("triangle-alignment"));
assert(result.fixed.alignment.length===3);
assert(!result.overview.split('class="atlas-intro"')[1].split("</section>")[0].includes("lineage-step"));
assert(vm.runInContext('CATALOG.filter(p=>p.kind==="ideology").every(p=>SHADE_CONTEXT[p.name]&&shadeDescription(p).split(/\\s+/).length>20)',context));
assert(vm.runInContext('IDEOLOGY_TREE.find(p=>p[0]==="Conservatism")[1]==="#845777" && IDEOLOGY_TREE.find(p=>p[0]==="Nationalism & authoritarianism")[1]==="#9c7048"',context));
assert.deepEqual(Array.from(vm.runInContext('compassTriangleWeights({x:.5,y:.5})',context)),[1/3,1/3,1/3]);
assert(result.partialOverview.includes("Not measured"));
assert(result.partialOverview.includes("Not enough measured economic"));
console.log("V16: 22 icons and bilateral bars, 8 strategies, all 4 archetypes, 3-corner compass, full shade descriptions and swapped palette passed.");
