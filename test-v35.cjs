// Economic security circle: with whom essential supplies are secured, including sectors that differ.
const fs=require("fs"),vm=require("vm"),assert=require("assert");
const ctx=vm.createContext({console,Math,JSON,esc:String,pct:n=>n+"%",Image:function(){this.addEventListener=()=>{}}});
for(const f of ["questions.js","catalog.js","international.js","ideologies.js","strategy.js","question-copy.js","refinement.js","core.js","flag.js","ideology-context.js","visuals.js"])vm.runInContext(fs.readFileSync(f,"utf8"),ctx);
const G=vm.runInContext("({pick:pickQuestions,score:scoreQuestions,circle:economicCircle,strat:r=>strategyRank(r,STRATEGY_MODELS.find(g=>g[0]==='Trade and strategic autonomy'))[0].name,valid:validResult})",ctx);
const SEC=["defindustry","criticaltech","energy","food"];
function run(mode,{secure=1,w=.67,depend=.67,home=-1,traits={},cm=0,at=0}){const qs=G.pick(mode),ans={};for(const q of qs){const ax=q.valuesYes[0]?.axis||"",k=ax.slice(0,-1),s=ax.endsWith("1")?1:-1;
 let v=0;if(q.trait==="cmarket")v=cm;else if(q.trait==="allytariff")v=at;else if(/^src/.test(q.trait||""))v=traits[q.trait]??home;else if(q.trait)v=0;else if(k==="source")v=s*home;else if(SEC.includes(k))v=s*secure;else if(k==="w")v=s*w;else if(k==="depend")v=s*depend;else if(k==="consumer")v=s*-w;ans[q.id]=v}
 const r=G.score(qs.map(q=>q.id),ans,20);assert(G.valid(r));return r}
for(const mode of ["quick","standard","full"]){const c=o=>G.circle(run(mode,o));
 assert.equal(c({home:-1,cm:-1,at:-1}),"Allied resilience");
 assert.equal(c({home:-1,cm:1,at:-1}),"Common-market resilience");
 assert(c({home:1,w:-1,at:1}).startsWith("National self-reliance"));
 assert.equal(c({secure:-1,w:1,home:-1,at:-1}),"Open trade");}
const allies=run("standard",{home:-1,traits:{srcfood:1},cm:-1,at:-1});
assert.equal(G.circle(allies),"Allied resilience · national: food");
assert.equal(G.circle(run("full",{home:-1,traits:{srcfood:1,srcenergy:1},cm:1})),"Mixed by sector · national: food, energy");
assert.equal(G.circle(run("standard",{home:1,traits:{srctech:-1},w:-1,at:1})),"National self-reliance · with partners: technology · tariffs also on allies");
for(const mode of ["standard","full"]){assert.equal(G.strat(run(mode,{home:-.67,w:.33,cm:1,at:0})),"Common-market strategic autonomy");
 assert.equal(G.strat(run(mode,{home:-1,cm:-1,at:-1})),"Trusted-partner diversification");
 assert.equal(G.strat(run(mode,{home:1,w:-1,at:1})),"Protectionist industrial policy");
 assert.equal(G.strat(run(mode,{secure:-1,w:1,depend:-1,home:-1,at:-1})),"Market-first global openness");}
// Older results without the new statements keep a label from the overall sourcing axis.
assert.equal(G.circle({axis:{source:[80,10],defindustry:[0,90],food:[0,80],w:[10,70]},bonus:{}}),"Resilience with partners");
console.log("test-v35 ok");
