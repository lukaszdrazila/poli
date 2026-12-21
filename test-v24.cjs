const fs=require("fs"),vm=require("vm"),assert=require("assert");
const ctx=vm.createContext({console,Math,Date,JSON,esc:String,pct:n=>n+"%",Image:function(){this.addEventListener=()=>{};this.complete=false;this.naturalWidth=0}});
for(const f of ["questions.js","catalog.js","international.js","ideologies.js","strategy.js","question-copy.js","refinement.js","core.js","flag.js","ideology-context.js","visuals.js"])vm.runInContext(fs.readFileSync(f,"utf8"),ctx);
const out=vm.runInContext(`(()=>{
const res={};
for(const mode of ["standard","full"]){const qs=pickQuestions(mode),c={};for(const q of qs){const k=primary(q);if(k)c[k]=(c[k]||0)+1}res[mode]={e:c.e,p:c.p,m:c.m,l:c.l};
 // Agreeing mildly with every statement must not move any balanced axis: no acquiescence bias.
 const ans={};for(const q of qs)ans[q.id]=.4;const r=scoreQuestions(qs.map(q=>q.id),ans,20);res[mode].bias=["e","p","m","l"].map(k=>(r.axis[k][1]-r.axis[k][0]));
 res[mode].text=qs.map(q=>q.question).join("\\n")}
// Strong defence, security and democracy: not on the liberty side of the compass.
const hawk={axis:{d:[0,90],l:[40,0],f:[0,85],p:[0,60],m:[0,30],j:[0,20]},bonus:{},questionnaire:20};
res.hawkY=compassCoordinates(hawk).y;
const mild={axis:{e:[0,0]},bonus:{vega:.7,femi:.9},questionnaire:20};
res.flagMild=flagCharacteristics({c:[0,0],b:[0,0],p:[0,0],m:[0,0],s:[0,0],j:[0,0],e:[0,0],t:[0,0]},{vega:.7,femi:.9}).map(x=>x.name);
return res})()`,ctx);
for(const m of ["standard","full"]){assert(out[m].e<=out[m].p,m+": ecology must not outweigh ownership");assert(out[m].p>=out[m].m);for(const b of out[m].bias)assert.equal(b,0,m+": acquiescence bias");
 for(const bad of ["remain illegal","Equal formal rights are sufficient","should remain a criminal offence","buy cannabis legally from regulated shops"])assert(!out[m].text.includes(bad),bad)}
assert(out.full.text.includes("asteroid")||out.standard.text.includes("asteroid"));
assert(out.hawkY<.5,"security-minded democrat sits on the authority side of the compass");
assert(!out.flagMild.includes("vega")&&!out.flagMild.includes("femi"),"mild tags must not recolour the flag");
console.log("test-v24 ok",JSON.stringify({standard:out.standard.e+"/"+out.standard.p+"/"+out.standard.m,full:out.full.e+"/"+out.full.p+"/"+out.full.m,hawkY:out.hawkY}));
