// Graded statements: radical positions must be reachable and widely shared statements must not push moderates to the extremes.
const fs=require("fs"),vm=require("vm"),assert=require("assert");
const ctx=vm.createContext({console,Math,JSON,esc:String,pct:n=>n+"%",Image:function(){this.addEventListener=()=>{}}});
for(const f of ["questions.js","catalog.js","international.js","ideologies.js","strategy.js","question-copy.js","refinement.js","core.js","flag.js","ideology-context.js","visuals.js"])vm.runInContext(fs.readFileSync(f,"utf8"),ctx);
const G=vm.runInContext("({pick:pickQuestions,score:scoreQuestions,rank,CATALOG,fed:federalismLabel})",ctx);
const L=x=>[-1,-2/3,0,2/3,1].reduce((b,v)=>Math.abs(v-x)<Math.abs(b-x)?v:b,0),cl=x=>Math.max(-1,Math.min(1,x)),T={r:.65,m:.2,c:-.35};
const run=(vec,mode)=>{const qs=G.pick(mode),ans={};for(const q of qs){if(q.trait){ans[q.id]=0;continue}const ax=q.valuesYes[0].axis,k=ax.slice(0,-1),s=(ax.endsWith("1")?1:-1)*(vec[k]??0);ans[q.id]=L(q.grade?cl(2.2*(s-T[q.grade])):cl(1.6*s))}return G.score(qs.map(q=>q.id),ans,20)};
const net=(r,k)=>r.axis[k][1]-r.axis[k][0],cat=n=>G.CATALOG.find(p=>p.kind==="ideology"&&p.name===n).vector;
for(const mode of ["standard","full"]){
 const ml=run(cat("Marxism–Leninism"),mode),an=run(cat("Anarcho-capitalism"),mode);
 assert(net(ml,"p")<=-85&&net(ml,"m")<=-85&&net(an,"p")>=85&&net(an,"m")>=85,mode+": radical economic positions reachable");
 assert.equal(G.rank(ml,"ideology")[0].name,"Marxism–Leninism");assert(["Anarcho-capitalism","Minarchism","Libertarianism"].includes(G.rank(an,"ideology")[0].name));
 const eu=run({p:.2,m:-.3,e:-.15,l:.3,u:.4,a:.2,d:.8},mode);
 for(const k of ["p","m","e","l"])assert(Math.abs(net(eu,k))<=45,mode+": moderate stays moderate on "+k);
 assert(!G.fed(eu).includes("World federation"));
 const green=run(cat("Deep green politics"),mode);assert(net(green,"e")<=-85);
}
// The federal ideology name must agree with the measured regional and worldwide integration.
for(const [u,a,name] of [[100,100,"Multilevel federal liberalism"],[100,20,"Regional federal liberalism"]]){
 const base=G.CATALOG.find(p=>p.name==="Regional federal liberalism").vector,axis=Object.fromEntries(Object.entries(base).map(([k,v])=>[k,v<0?[Math.round(-100*v),0]:[0,Math.round(100*v)]]));
 axis.u=[0,u];axis.a=[0,a];assert.equal(G.rank({axis,bonus:{unionforce:.58},questionnaire:20},"ideology")[0].name,name)}
// Green politics is a left family: a market-oriented, pro-defence respondent with mild ecology must not land in it.
{const g=vm.runInContext("({fam:n=>CATALOG.find(p=>p.kind==='ideology'&&p.name===n).family})",ctx);assert.equal(g.fam("Ecomodernism"),"Liberalism");assert.equal(g.fam("Conservative environmentalism"),"Conservatism");
 for(const mode of ["quick","standard"]){const r=run({p:.7,m:.6,e:-.3,d:.9,l:-.3,f:.9,v:.8,q:.9,u:.5},mode);const top=G.rank(r,"ideology")[0];assert.notEqual(g.fam(top.name),"Green politics",mode+": "+top.name)}}
console.log("test-v26 ok");
