'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const originalFiles=['data.js','lessons.js','law-texts.js','lesson-catalog.js'];
const base=vm.createContext({}),current=vm.createContext({});
for(const file of originalFiles){
 vm.runInContext(execFileSync('git',['show','dd707c25f58795c0c744bba3ad7377f0fe1d3f26:'+file],{cwd:root,encoding:'utf8',maxBuffer:4*1024*1024}),base);
 vm.runInContext(read(file),current);
}
const snapshot=c=>JSON.parse(vm.runInContext('JSON.stringify({lessons:LESSONS,questions:QUIZ_BANK,topics:ALL_TOPICS,recall:CHAPTER_RECALL,answers:FINAL_RECALL_ANSWERS})',c));
const before=snapshot(base);
for(const file of ['laws-v52.js','penal-v52.js','questions-v52.js'])vm.runInContext(read(file),current);
const after=snapshot(current);
assert.deepEqual(after.topics.map(t=>t.id),before.topics.map(t=>t.id));
for(const [id,l] of Object.entries(before.lessons)){
 assert(after.lessons[id]);
 for(let i=0;i<l.chapters.length;i++){
  assert.equal(after.lessons[id].chapters[i].title,l.chapters[i].title);
  assert.equal(after.lessons[id].chapters[i].paras.length,l.chapters[i].paras.length);
 }
 assert.deepEqual(after.recall[id].slice(0,before.recall[id].length),before.recall[id]);
 assert.deepEqual(after.answers[id].slice(0,before.answers[id].length),before.answers[id]);
}
before.questions.forEach((q,i)=>{
 assert.equal(after.questions[i].id,q.id);
 assert.equal(after.questions[i].correct,q.correct);
 assert.equal(after.questions[i].lessonId,q.lessonId);
 if(!['q464','q502','q513'].includes(q.id))assert.deepEqual(after.questions[i],q);
});
const legacy={topicState:{'penal:1':3},notes:{'penal:1':'minha nota'},sessions:[{minutes:30}],runs:[{ids:[320],answers:{0:1}}],flashcards:{'penal:1:c5':{rating:'known'}},readingPositions:{'penal:1':6,'penal:26':6,'penal:30':3},reader:{prefs:{size:22},lessons:{'penal:1':{done:[0,5],notes:{5:'nota'},marks:{5:[1]},recall:{c5:'known',f0:'partial'},offsets:{5:55,6:66,7:77},modeOffsets:{law:{6:12},review:{7:13}}}}}};
current.legacy=legacy;
const migrated=JSON.parse(vm.runInContext('JSON.stringify(migratePenalV52(legacy))',current));
assert.equal(migrated.readingPositions['penal:1'],7);
assert.equal(migrated.readingPositions['penal:26'],14);
assert.equal(migrated.readingPositions['penal:30'],3);
assert.deepEqual(migrated.reader.lessons['penal:1'].offsets,{'5':55,'7':66,'8':77});
assert.deepEqual(migrated.reader.lessons['penal:1'].done,[0,5]);
for(const key of ['topicState','notes','sessions','runs','flashcards'])assert.deepEqual(migrated[key],legacy[key]);
assert.equal(legacy.readingPositions['penal:1'],6,'migration must not mutate input');
current.migrated=migrated;
assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(migratePenalV52(migrated))',current)),migrated,'migration must be idempotent');
const app=read('app.js');
vm.runInContext(app.slice(app.indexOf('function lessonForTopic('),app.indexOf('/* Biblioteca:')),current);
assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(relatedLessonsForTopic("penal:10").map(l=>l.id))',current)),['penal:1','penal:2']);
vm.runInContext(app.slice(app.indexOf('function shuffled('),app.indexOf('function startLessonQuiz(')),current);
current.quiz={ids:[320],index:0,answers:{},optionOrders:{[after.questions[320].id]:[4,3,2,1,0]}};
vm.runInContext('quiz.answers[0]=QUIZ_BANK[quiz.ids[0]].correct',current);
assert.equal(vm.runInContext('quizDisplayAnswer(0)===quizDisplayQuestion(0).correct',current),true);
assert.equal(vm.runInContext('quizOriginalOption(0,quizDisplayAnswer(0))===QUIZ_BANK[quiz.ids[0]].correct',current),true);
assert.equal(vm.runInContext('quizDisplayQuestion(0).explanations[quizDisplayQuestion(0).correct]===QUIZ_BANK[quiz.ids[0]].explanations[QUIZ_BANK[quiz.ids[0]].correct]',current),true);
delete current.quiz.optionOrders;
assert.equal(vm.runInContext('quizDisplayAnswer(0)===QUIZ_BANK[quiz.ids[0]].correct',current),true,'legacy quizzes use canonical order');
assert.equal(vm.runInContext('new Set(shuffled([0,1,2,3,4])).size',current),5);
assert(vm.runInContext('LAW_TEXTS.L8069.articles["258-C"].text.includes("interdição")',current));
assert(vm.runInContext('LAW_TEXTS.L8069.articles["233"].text.includes("Revogado")',current));
assert(vm.runInContext('LAW_TEXTS.L13869.articles["11"].text.includes("VETADO")',current));
for(const article of ['135-A','150','168','320','321','322'])assert(vm.runInContext(`LAW_TEXTS.CP.articles[${JSON.stringify(article)}].text.length>50`,current));
assert(vm.runInContext('Object.entries(V52_LAW_ADDITIONS).every(([law,articles])=>Object.keys(articles).every(a=>Object.values(LAW_ARTICLE_LINKS).some(refs=>refs.some(([key,num])=>key===law&&String(num)===a))))',current),'every imported article must be accessible through a reading link');
assert.equal(vm.runInContext('LESSONS["penal:31"].chapters.flatMap(c=>c.paras).some(p=>p.includes("reservado a complemento próprio"))',current),false);
assert(vm.runInContext('Object.entries(V52_ORIGINAL_CHAPTER_COUNTS).every(([id,n])=>LESSONS[id].chapters.slice(n).every(ch=>ch.paras.some(p=>p.startsWith("Exemplo resolvido:"))))',current),'every new chapter needs a worked example');
console.log('V52: IDs/indices, existing recall cards, question history, migration, routes, shuffle/answer mapping and legal snapshot checks passed.');
