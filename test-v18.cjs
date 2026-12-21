const fs=require('fs'),vm=require('vm'),assert=require('assert');
const ctx=vm.createContext({console,Math,Date,JSON});
for(const f of ['questions.js','catalog.js','international.js','ideologies.js','strategy.js','question-copy.js','refinement.js','core.js','ideology-context.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const result=vm.runInContext(`(()=>{
const group=STRATEGY_MODELS.find(g=>g[0]==="Regional and global integration");
const rows=[];
for(const mode of ["quick","standard","full"]){
 const qs=pickQuestions(mode).filter(q=>["u","a"].includes(primary(q)));
 for(const [u,a,expected] of [[-1,1,"Global-first federalism"],[1,-1,"Regional-first federalism"],[1,1,"Multilevel federalism"],[-1,-1,"Sovereign multilateralism"]]){
  const answers=Object.fromEntries(qs.map(q=>[q.id,(q.valuesYes[0].axis.endsWith("1")?1:-1)*(primary(q)==="u"?u:a)]));
  const r=scoreQuestions(qs.map(q=>q.id),answers,12);
  rows.push({mode,expected,actual:strategyRank(r,group)[0].name,u:rawVectorFor(r).u,a:rawVectorFor(r).a,explicit:qs.filter(q=>q.question.includes("I would support")).length});
 }
}
const shades=FEDERAL_SHADES.map(([name])=>{
 const p=CATALOG.find(p=>p.kind==="ideology"&&p.name===name);
 const axis=Object.fromEntries(Object.entries(p.vector).map(([k,v])=>[k,v<0?[-100*v,0]:[0,100*v]]));
 return {name,first:rank({axis,bonus:{}},"ideology")[0].name,description:shadeDescription(p)};
});
return {rows,shades,missing:strategyRank({axis:{u:[0,100]},bonus:{}},group).length};
})()`,ctx);
for(const row of result.rows){assert.equal(row.actual,row.expected);assert.equal(row.explicit,row.mode==="quick"?0:2);}
for(const s of result.shades){assert.equal(s.first,s.name);assert(s.description.length>100);}
assert.equal(result.missing,0);
console.log(result.rows);console.log(result.shades.map(x=>x.name));console.log("V18 passed");
