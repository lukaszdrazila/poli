const fs=require("fs"),vm=require("vm"),assert=require("assert");
const ctx=vm.createContext({console,Math,Date,JSON,esc:String,pct:n=>n+"%",Image:function(){this.addEventListener=()=>{};this.complete=false;this.naturalWidth=0}});
for(const f of ["questions.js","catalog.js","international.js","ideologies.js","strategy.js","question-copy.js","refinement.js","core.js","flag.js","ideology-context.js","visuals.js"])vm.runInContext(fs.readFileSync(f,"utf8"),ctx);
const data=vm.runInContext(`(()=>{
const modes=["quick","standard","full"].map(mode=>{
 const qs=pickQuestions(mode); const form=qs.filter(q=>["mona","monapower","globalexec"].includes(q.trait));
 const scores=scoreQuestions(form.map(q=>q.id),Object.fromEntries(form.map(q=>[q.id,(q.trait==="monapower"?-1:1)*(q.positive?1:-1)])),13);
 return {mode,count:qs.length,unique:new Set(qs.map(q=>q.id)).size,bonus:scores.bonus};
});
const names=["Absolute monarchism","Constitutional monarchism","Social-democratic monarchism","Global Soviet federal communism","Global centralised communism","Global democratic federal socialism","Worldwide dictatorship","Global authoritarian federalism","National Socialism (Nazism)","Stalinism"];
const models=names.map(name=>{
 const p=CATALOG.find(p=>p.kind==="ideology"&&p.name===name);
 const axis=Object.fromEntries(Object.entries(p.vector).map(([k,v])=>[k,v<0?[-100*v,0]:[0,100*v]]));
 return {name,best:rank({axis,bonus:FORM_TRAIT_ANCHORS[name],questionnaire:13},"ideology")[0].name};
});
const tags=[{axis:{d:[0,100],l:[0,100]},bonus:{mona:1,monapower:0},questionnaire:13},{axis:{d:[100,0],l:[100,0]},bonus:{mona:1,monapower:1},questionnaire:13},{axis:{a:[0,100]},bonus:{mona:0,globalexec:1},questionnaire:13},{axis:{a:[100,0]},bonus:{mona:0,globalexec:1},questionnaire:13}].map(supportedTraitTags);
const strategy=strategyRank({axis:{u:[100,0],a:[0,100]},bonus:{globalexec:1}},integrationDoctrine)[0].name;
return {modes,models,tags,strategy,people:CATALOG.filter(x=>x.kind==="person").length,dictators:HISTORICAL_AUTHORITARIANS.every(([n])=>CATALOG.some(p=>p.kind==="person"&&p.name===n&&p.role))};
})()`,ctx);
assert.deepEqual(Array.from(data.modes,m=>m.count),[52,107,174]);
for(const mode of data.modes){assert.equal(mode.count,mode.unique);assert.equal(mode.bonus.mona,1);assert.equal(mode.bonus.monapower,0);assert.equal(mode.bonus.globalexec,1);}
for(const model of data.models)assert.equal(model.best,model.name);
assert(data.tags[0].includes("Constitutional monarchy"));assert(data.tags[1].includes("Absolute monarchy"));assert(data.tags[2].includes("Worldwide authoritarian government"));assert(!data.tags[3].includes("Worldwide authoritarian government"));
assert.equal(data.strategy,"Global-first authoritarian integration");assert(data.dictators);console.log("V19 passed",data.people,"historical and contemporary people",data.models.map(x=>x.name).join(", "));
