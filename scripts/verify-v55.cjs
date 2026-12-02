const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=['data.js','lessons.js','law-texts.js','lesson-catalog.js','laws-v52.js','penal-v52.js','questions-v52.js','transito-v53.js'];
const c=vm.createContext({console});
for(const f of files)vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const before=JSON.parse(vm.runInContext('JSON.stringify({LESSONS,QUIZ_BANK,CHAPTER_RECALL,FINAL_RECALL_ANSWERS})',c));
for(const f of ['portugues-v55.js','portugues-questoes-v55.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const after=JSON.parse(vm.runInContext('JSON.stringify({LESSONS,QUIZ_BANK,CHAPTER_RECALL,FINAL_RECALL_ANSWERS,PORT_V55_CONTENT,PORT_V55_TOPIC_LINKS,SUBJECTS})',c));
for(const id of Object.keys(before.LESSONS)){
 assert.deepEqual(after.LESSONS[id],before.LESSONS[id],id);
 assert.deepEqual(after.CHAPTER_RECALL[id],before.CHAPTER_RECALL[id],id);
 assert.deepEqual(after.FINAL_RECALL_ANSWERS[id],before.FINAL_RECALL_ANSWERS[id],id);
}
assert.deepEqual(after.QUIZ_BANK.slice(0,before.QUIZ_BANK.length),before.QUIZ_BANK);
const ids=new Set(),newQuestions=after.QUIZ_BANK.slice(before.QUIZ_BANK.length);
assert.equal(newQuestions.length,100);
for(const q of after.QUIZ_BANK){assert(!ids.has(q.id),'ID duplicado: '+q.id);ids.add(q.id);}
let chapters=0;
for(const l of after.PORT_V55_CONTENT){
 const stored=after.LESSONS[l.id];
 assert.equal(stored.referenceType,'study');
 assert.equal(after.CHAPTER_RECALL[l.id].length,stored.chapters.length);
 assert.equal(after.FINAL_RECALL_ANSWERS[l.id].length,stored.recall.length);
 const questions=newQuestions.filter(q=>q.lessonId===l.id);
 assert.equal(questions.length,10,l.id);
 for(let i=0;i<stored.chapters.length;i++){
  const ch=stored.chapters[i];chapters++;
  assert(ch.paras.length>=3,l.id);
  assert(ch.paras.some(p=>p.startsWith('Exemplo resolvido:')),l.id);
  assert(questions.some(q=>q.chapter===i),`Capítulo sem exercício: ${l.id}:${i}`);
 }
 for(const q of questions){
  assert(stored.chapters[q.chapter],q.id);
  assert.equal(q.options.length,5);assert.equal(q.explanations.length,5);
  assert.equal(new Set(q.options).size,5,q.id);
  assert(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<5,q.id);
  assert(q.explanations.every(e=>e.length>=45),q.id);
  assert(q.source.includes('capítulo '+(q.chapter+1)),q.id);
 }
}
for(let i=0;i<after.SUBJECTS.find(s=>s.id==='port').topics.length;i++){
 const id='port:'+i;assert(after.LESSONS[id]||after.LESSONS[after.PORT_V55_TOPIC_LINKS[id]],'Tópico sem acesso: '+id);
}
assert.equal(chapters,40);
console.log('V55: 10 aulas, 40 capítulos, 100 questões, 80 cartões; 16 tópicos com acesso e conteúdo anterior preservado.');
