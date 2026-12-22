// Gender and same-sex statements count towards the broad scales; criminalisation, disapproval and acceptance stay distinguishable.
const fs=require("fs"),vm=require("vm"),assert=require("assert");
const ctx=vm.createContext({console,Math,JSON,esc:String,pct:n=>n+"%",Image:function(){this.addEventListener=()=>{}}});
for(const f of ["questions.js","catalog.js","international.js","ideologies.js","strategy.js","question-copy.js","refinement.js","core.js","flag.js","ideology-context.js","visuals.js"])vm.runInContext(fs.readFileSync(f,"utf8"),ctx);
const G=vm.runInContext("({pick:pickQuestions,score:scoreQuestions,label:sameSexLabel,G:GENDER_SCALE_VALUES,bank:BANK})",ctx);
for(const t of Object.keys(G.G))assert(G.bank.some(q=>q.question===t&&[...q.valuesYes,...q.valuesNo].some(v=>/^[cs][01]$/.test(v.axis))),t);
const run=(mode,a)=>{const qs=G.pick(mode),ans={};for(const q of qs){const x=q.valuesYes[0]?.axis;ans[q.id]=q.trait==="sscrim"?a.crim*(q.positive?1:-1):q.trait==="ssmoral"?a.dis:q.trait==="transsport"?a.trans*(q.positive?1:-1):!q.trait&&x==="s1"?a.s:!q.trait&&x==="s0"?-a.s:0}return G.score(qs.map(q=>q.id),ans,20)},net=(r,k)=>r.axis[k][1]-r.axis[k][0];
for(const m of ["quick","standard","full"]){
 const crim=run(m,{s:1,crim:1,dis:1,trans:-1}),dis=run(m,{s:1,crim:-1,dis:1,trans:-1}),not=run(m,{s:1,crim:-1,dis:-1,trans:-1}),lib=run(m,{s:-1,crim:-1,dis:-1,trans:1});
 assert(net(crim,"s")>net(dis,"s")+15&&net(dis,"s")>net(not,"s")+10&&net(not,"s")>net(lib,"s"),m+": graded conservative scale");
 assert(net(not,"c")>net(lib,"c")+20,m+": gender rules count towards essentialism");
 assert.equal(G.label(crim),"Criminalise");assert.equal(G.label(dis),"Legal, without marriage · personal disapproval");assert.equal(G.label(not),"Legal, without marriage");assert.equal(G.label(lib),"Marriage and adoption");}
console.log("test-v36 ok");
