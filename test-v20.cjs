const fs=require("fs"),vm=require("vm"),assert=require("assert");
const ctx=vm.createContext({console,Math,Date,JSON,esc:String,pct:n=>n+"%",Image:function(){this.addEventListener=()=>{};this.complete=false;this.naturalWidth=0}});
for(const f of ["questions.js","catalog.js","international.js","ideologies.js","strategy.js","question-copy.js","refinement.js","core.js","flag.js","ideology-context.js","visuals.js"])vm.runInContext(fs.readFileSync(f,"utf8"),ctx);
for(const f of fs.readdirSync(".").filter(f=>f.endsWith(".js")))new vm.Script(fs.readFileSync(f,"utf8"),{filename:f});
const data=vm.runInContext(`(()=>{
const modes=["quick","standard","full"].map(mode=>{const qs=pickQuestions(mode);return {mode,count:qs.length,unique:new Set(qs.map(q=>q.id)).size,traits:[...new Set(qs.filter(q=>q.trait).map(q=>q.trait))]}});
const toAxis=vec=>Object.fromEntries(Object.entries(vec).map(([k,v])=>[k,v<0?[Math.round(-100*v),0]:[0,Math.round(100*v)]]));
const clean=b=>Object.fromEntries(Object.entries(b||{}).filter(([k])=>k!=="monapower"&&k!=="globalexec"));
const names=["Absolute monarchism","Theocratic absolute monarchism","Executive constitutional monarchism","Global Soviet federal communism","Global centralised communism","Global democratic federal socialism","Worldwide dictatorship","Global authoritarian federalism","National Socialism (Nazism)","Stalinism"];
const models=names.map(name=>{const p=CATALOG.find(p=>p.kind==="ideology"&&p.name===name);return {name,best:rank({axis:toAxis(p.vector),bonus:clean(FORM_TRAIT_ANCHORS[name]),questionnaire:20},"ideology")[0].name}});
const sd=CATALOG.find(p=>p.kind==="ideology"&&p.name==="Social democracy");
const demMon={axis:toAxis(sd.vector),bonus:{mona:1,presexec:0},questionnaire:20},demRep={axis:toAxis(sd.vector),bonus:{mona:0,presexec:0},questionnaire:20};
const abs=CATALOG.find(p=>p.kind==="ideology"&&p.name==="Theocratic absolute monarchism");
const theo={axis:toAxis(abs.vector),bonus:{mona:1},questionnaire:20};
const forms={demMon:governmentForm(demMon),pres:governmentForm({axis:{d:[0,100]},bonus:{presexec:1,mona:0},questionnaire:20}),theo:governmentForm(theo),
 global:governmentForm({axis:{d:[100,0],a:[0,100]},bonus:{mona:0,unionforce:1},questionnaire:20})};
return {modes,models,demMon:rank(demMon,"ideology")[0].name,demRep:rank(demRep,"ideology")[0].name,forms,
 theoCountry:rank(theo,"country")[0].name,
 strategy:strategyRank({axis:{u:[100,0],a:[0,100],d:[100,0]},bonus:{},questionnaire:20},integrationDoctrine)[0].name,
 books:BOOKS.length,booksOk:BOOKS.every(([a])=>CATALOG.some(p=>p.kind==="person"&&p.name===a)),
 hidden:["Parliamentary liberal monarchism","Social-democratic monarchism","Constitutional monarchism"].every(n=>!rank(demMon,"ideology").some(p=>p.name===n))};
})()`,ctx);
assert.deepEqual(Array.from(data.modes,m=>m.count),[67,150,217]);
for(const m of data.modes){assert.equal(m.count,m.unique);for(const t of ["prag","reli","monapower","globalexec"])assert(!m.traits.includes(t),t);assert(m.traits.includes("presexec"));assert(m.traits.includes("nuclearweapons")&&m.traits.includes("nuclearenergy"));}
assert(data.modes[2].traits.includes("unionforce"));
for(const m of data.models)assert.equal(m.best,m.name);
assert.equal(data.demMon,data.demRep,"a ceremonial monarchy must not change a democrat's ideology");assert(data.hidden);
assert.equal(data.forms.demMon.title,"Parliamentary monarchy");assert.equal(data.forms.pres.title,"Presidential republic");
assert.equal(data.forms.theo.title,"Theocratic absolute monarchy");assert(data.forms.global.parts.includes("Worldwide authoritarian authority")&&data.forms.global.parts.includes("Union by force or revolution"));
assert(["Saudi Arabia","Brunei"].includes(data.theoCountry),data.theoCountry);assert.equal(data.strategy,"Global-first authoritarian integration");
assert(data.books>=55&&data.booksOk);
const hawk=vm.runInContext(`(()=>{const mk=v=>Object.fromEntries(Object.entries(v).map(([k,x])=>[k,x<0?[Math.round(-x*85),0]:[0,Math.round(x*85)]]));const r={axis:mk({c:0,j:.2,s:-.2,b:-.4,p:.5,m:.3,e:-.4,t:.9,g:-.2,d:.9,l:.6,i:0,f:.8,v:.5,w:.8,r:.8,k:.9,u:.6,a:.3,q:.7,n:.5,h:.5,o:.2,aid:.9,defend:.7,regime:-.2,interest:-.2,dem:.6,ideodip:.5}),bonus:{nuclearenergy:.9,vega:.2,nuclearweapons:.8,femi:.3,mona:0},questionnaire:20};return rank(r,"ideology")[0].family})()`,ctx);
assert.notEqual(hawk,"Green politics","a pro-defence, pro-nuclear respondent who opposes stricter animal-welfare rules should not lead with the green family");
console.log("V20 passed:",data.modes.map(m=>m.mode+" "+m.count).join(", ")+"; democratic monarchist keeps",data.demMon,"with",data.forms.demMon.title);
