// Common-market answers lead to the common-market doctrine in every test length; reform statements assume a democracy.
const fs=require("fs"),vm=require("vm"),assert=require("assert");
const ctx=vm.createContext({console,Math,JSON,esc:String,pct:n=>n+"%",Image:function(){this.addEventListener=()=>{}}});
for(const f of ["questions.js","catalog.js","international.js","ideologies.js","strategy.js","question-copy.js","refinement.js","core.js","flag.js","ideology-context.js","visuals.js"])vm.runInContext(fs.readFileSync(f,"utf8"),ctx);
const out=vm.runInContext(`(()=>{const g=STRATEGY_MODELS.find(g=>g[0]==="Trade and strategic autonomy"),bad=[];
for(const mode of ["quick","standard","full"])for(const src of [0,-1])for(const dep of [1,0,-1])for(const w of [.67,0,-.67])for(const at of [1,-1]){const qs=pickQuestions(mode),ans={};
 for(const q of qs){const ax=q.valuesYes[0]?.axis||"",k=ax.slice(0,-1),s=ax.endsWith("1")?1:-1;ans[q.id]=q.trait==="cmarket"?1:q.trait==="allytariff"?at:/^src/.test(q.trait||"")?src:q.trait?0:k==="source"?s*src:["defindustry","criticaltech","energy","food"].includes(k)?s*.67:k==="depend"?s*dep:k==="w"?s*w:k==="consumer"?-s*w:0}
 const top=strategyRank(scoreQuestions(qs.map(q=>q.id),ans,20),g)[0].name;if(top!=="Common-market strategic autonomy")bad.push([mode,src,dep,w,at,top])}
return {bad,reform:pickQuestions("full").filter(q=>!q.trait&&primary(q)==="t").map(q=>q.question)}})()`,ctx);
assert.equal(out.bad.length,0,JSON.stringify(out.bad.slice(0,5)));
for(const t of out.reform)assert(/democracy/i.test(t),t);
console.log("test-v37 ok");
