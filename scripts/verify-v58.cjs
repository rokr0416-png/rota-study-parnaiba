/* Verifica a camada V58 final sem alterar os verificadores históricos. */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const root=require('path').resolve(__dirname,'..');
const ctx=vm.createContext({console});
for(const[,file]of fs.readFileSync(root+'/index.html','utf8').matchAll(/<script src="([^"]+)" defer/g))if(file!=='app.js'&&!file.includes('v58'))vm.runInContext(fs.readFileSync(root+'/'+file,'utf8'),ctx,{filename:file});
const baseline=JSON.parse(vm.runInContext('JSON.stringify({LESSONS,QUIZ_BANK,CHAPTER_RECALL,FINAL_RECALL_ANSWERS,LAW_TEXTS,LAW_NOTES,LAW_ARTICLE_LINKS})',ctx));
for(const file of ['revisao-v58-core.js','revisao-transito-v58.js','revisao-administrativo-v58.js','revisao-constitucional-v58.js','revisao-penal-v58.js','revisao-demais-v58.js','geografia-v58.js','fontes-v58.js'])vm.runInContext(fs.readFileSync(root+'/'+file,'utf8'),ctx,{filename:file});
const revised=JSON.parse(vm.runInContext('JSON.stringify({LESSONS,QUIZ_BANK,CHAPTER_RECALL,FINAL_RECALL_ANSWERS,LAW_TEXTS,LAW_NOTES,LAW_ARTICLE_LINKS,REVIEW_V58})',ctx));
const log=revised.REVIEW_V58;
assert.deepEqual(revised.CHAPTER_RECALL,baseline.CHAPTER_RECALL,'Cartões alterados');
assert.deepEqual(revised.FINAL_RECALL_ANSWERS,baseline.FINAL_RECALL_ANSWERS,'Respostas de recuperação alteradas');
assert.deepEqual(Object.keys(revised.LESSONS),Object.keys(baseline.LESSONS));
for(const[id,l]of Object.entries(baseline.LESSONS)){
 assert.equal(revised.LESSONS[id].chapters.length,l.chapters.length,id);
 l.chapters.forEach((ch,i)=>{
  const updated=revised.LESSONS[id].chapters[i];assert.equal(ch.title,updated.title,id+':'+i);
  ch.paras.forEach((p,j)=>{const edit=log.paragraphEdits.find(e=>e.id===id&&e.chapter===i&&e.paragraph===j);assert.equal(updated.paras[j],edit?edit.after:p,id+':'+i+':'+j);if(edit)assert.equal(edit.before,p);});
 });
}
for(const old of baseline.QUIZ_BANK){
 const q=revised.QUIZ_BANK.find(q=>q.id===old.id);assert.ok(q,old.id);
 for(const key of ['lessonId','correct'])assert.deepEqual(q[key],old[key],old.id+':'+key);
 old.options.forEach((option,index)=>{const edit=[...(log.distractorEdits||[]),...(log.spellingEdits||[])].find(e=>e.id===old.id&&e.index===index);assert.equal(q.options[index],edit?edit.after:option,old.id+':option'+index);if(edit)assert.equal(edit.before,option);});
 const edit=log.statementEdits.find(e=>e.id===old.id);assert.equal(q.q,edit?edit.after:old.q,old.id+':q');if(edit)assert.equal(edit.before,old.q);
}
for(const q of revised.QUIZ_BANK){assert.equal(q.options.length,5,q.id);assert.equal(q.explanations.length,5,q.id);assert.ok(q.explanations.every(e=>typeof e==='string'&&e.trim()),q.id);if(q.chapter!==undefined)assert.ok(revised.LESSONS[q.lessonId]?.chapters[q.chapter],q.id);}
for(const cat of ['ctb','adm','const','penal']){
 const checked=log.questions.filter(q=>q.lessonId.startsWith(cat+':'));
 assert.equal(checked.length,({ctb:130,adm:100,const:70,penal:272})[cat],cat);
 for(const[id,l]of Object.entries(revised.LESSONS).filter(([id])=>id.startsWith(cat+':')))l.chapters.forEach((_,i)=>assert.ok(revised.QUIZ_BANK.some(q=>q.lessonId===id&&q.chapter===i),'Sem exercício '+id+':'+i));
}
assert.equal(new Set(log.checkedLessons).size,101);assert.equal(log.checkedLessons.length,101);assert.equal(log.questions.length,811);assert.equal(log.demoReviewed.length,20);assert.equal(revised.QUIZ_BANK.length,862);
for(const [id,l]of Object.entries(revised.LESSONS))l.chapters.forEach((_,i)=>assert.ok(revised.QUIZ_BANK.some(q=>q.lessonId===id&&q.chapter===i),'Sem exercício '+id+':'+i));
for(const [key,norm]of Object.entries(baseline.LAW_TEXTS)){for(const [article,value]of Object.entries(norm.articles))assert.deepEqual(revised.LAW_TEXTS[key].articles[article],value,'Transcrição anterior alterada '+key+':'+article);assert.equal(revised.LAW_TEXTS[key].retrieved,norm.retrieved);}
for(const [id,notes]of Object.entries(baseline.LAW_NOTES))assert.deepEqual(revised.LAW_NOTES[id].slice(0,notes.length),notes,'Notas anteriores: '+id);
for(const [id,refs]of Object.entries(baseline.LAW_ARTICLE_LINKS))assert.deepEqual(revised.LAW_ARTICLE_LINKS[id],refs,'Links anteriores: '+id);
for(const [id,refs]of Object.entries(revised.LAW_ARTICLE_LINKS))for(const [law,article]of refs)assert.ok(revised.LAW_TEXTS[law]?.articles[article]?.text,id+':'+law+':'+article);
for(const [,file]of fs.readFileSync(root+'/index.html','utf8').matchAll(/<script src="([^"]+)" defer/g))assert.ok(fs.readFileSync(root+'/sw.js','utf8').includes("'./"+file+"'"),'Cache: '+file);
console.log(JSON.stringify({status:'PASS',scope:'Compatibilidade e estrutura das camadas concluídas; não certifica semântica por contagem',reviewed:log.questions.length,rewritten:log.questions.filter(q=>q.rewritten).length,newQuestions:log.newQuestions.length,workedExamples:log.chapters.length,geographicParagraphs:log.paragraphEdits.length,refinedDistractors:log.distractorEdits.length,demoReviewed:log.demoReviewed.length},null,2));
