const fs=require('fs'),vm=require('vm'),assert=require('assert');
const names=['questions.js','catalog.js','international.js','ideologies.js','strategy.js','question-copy.js','refinement.js','core.js'];
const source=names.map(n=>fs.readFileSync(n,'utf8')).join('\n');
const result=vm.runInNewContext(source+`\n(()=>{
 const qs=Object.fromEntries(['quick','standard','full'].map(mode=>[mode,pickQuestions(mode)]));
 const cS=qs.full.filter(q=>['c','s'].includes(primary(q)));
 const answers=Object.fromEntries(cS.map(q=>[q.id,q.valuesYes[0].axis==='c1'||q.valuesYes[0].axis==='s0'?1:-1]));
 const r=scoreQuestions(cS.map(q=>q.id),answers,10);
 return {
  modes:Object.fromEntries(Object.entries(qs).map(([m,list])=>[m,{length:list.length,unique:new Set(list.map(q=>q.id)).size,everyExplanation:list.every(q=>q.help),axes:Object.fromEntries([...RESTORED_KEYS].map(k=>[k,[0,1].map(p=>list.filter(q=>q.valuesYes[0]?.axis===k+p&&q.v14).length)])),quickGender:list.some(q=>q.question.toLowerCase().includes('gender identity')),marriage:list.some(q=>q.question.includes('same right to civil marriage')),beauvoir:list.some(q=>q.question.includes('becomes, a woman')),capitalPunishment:list.some(q=>q.question.includes('death penalty'))}])),
  revisedCount:RESTORED_QUESTIONS.length,firstNewId:BANK.findIndex(q=>q.v14),oldIdsIntact:BANK.slice(0,-RESTORED_QUESTIONS.length).every((q,i)=>q.id===i&&!q.v14),combination:r.axis,
  unchangedImport:rawVectorFor({axis:{c:[20,60],s:[70,10]}})
 };
})()`);
assert.equal(result.revisedCount,80);
assert(result.oldIdsIntact);
for(const [mode,count,poles] of [['quick',52,1],['standard',164,2],['full',240,4]]){
 const q=result.modes[mode];assert.equal(q.length,count);assert.equal(q.unique,count);assert(q.everyExplanation);
 assert(q.quickGender&&q.marriage);
 for(const axis of Object.values(q.axes))assert.equal(axis[0],poles),assert.equal(axis[1],poles);
 console.log(mode,count,'questions; all ten restored axes balanced; gender and same-sex marriage included');
}
assert(result.modes.standard.beauvoir&&result.modes.full.beauvoir&&result.modes.full.capitalPunishment);
assert.deepEqual(Array.from(result.combination.c),[0,100]);assert.deepEqual(Array.from(result.combination.s),[100,0]);
assert.equal(result.unchangedImport.c,0.4);assert.equal(result.unchangedImport.s,-0.6);
console.log('Essentialism + social progress can score 100% independently; previous import vectors unchanged.');
