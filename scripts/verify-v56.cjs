// A camada V58 é excluída para reproduzir o escopo histórico; verificar a integração em verify-v58.cjs.
// V56 scope; the V57 additive bibliography metadata is checked separately by verify-v57.cjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)" defer/g)].map(x=>x[1]).filter(f=>!['app.js','auditoria-v57.js'].includes(f)&&!f.includes('v58'));
const c=vm.createContext({console});let before;
for(const f of files){if(f==='curso-v56-core.js')before=JSON.parse(vm.runInContext('JSON.stringify({LESSONS,QUIZ_BANK,CHAPTER_RECALL,FINAL_RECALL_ANSWERS})',c));vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});}
const a=JSON.parse(vm.runInContext('JSON.stringify({LESSONS,QUIZ_BANK,CHAPTER_RECALL,FINAL_RECALL_ANSWERS,COURSE_V56,V56_DEFERRED_TOPICS,SUBJECTS,LAW_NOTES,LAW_ARTICLE_LINKS,LAW_TEXTS})',c));
for(const key of ['LESSONS','CHAPTER_RECALL','FINAL_RECALL_ANSWERS'])for(const id of Object.keys(before[key]))assert.deepEqual(a[key][id],before[key][id],`Conteúdo anterior alterado: ${key}/${id}`);
assert.deepEqual(a.QUIZ_BANK.slice(0,before.QUIZ_BANK.length),before.QUIZ_BANK);
assert.equal(new Set(a.QUIZ_BANK.map(q=>q.id)).size,a.QUIZ_BANK.length);
assert.equal(a.COURSE_V56.lessons.length,37);assert.equal(a.COURSE_V56.questions.length,139);
let chapters=0;const counts={};
for(const id of a.COURSE_V56.lessons){
 const l=a.LESSONS[id],qs=a.COURSE_V56.questions.filter(q=>q.lessonId===id),subject=id.split(':')[0];
 counts[subject]??={lessons:0,chapters:0,questions:0};counts[subject].lessons++;counts[subject].chapters+=l.chapters.length;counts[subject].questions+=qs.length;
 assert(l.sources.length>0);for(const s of l.sources)assert(/^https:\/\//.test(s.url)&&s.label);
 assert.equal(l.referenceType,['dh','mun'].includes(subject)?'law':'study');
 assert.equal(a.CHAPTER_RECALL[id].length,l.chapters.length);assert.equal(a.FINAL_RECALL_ANSWERS[id].length,l.chapters.length);
 l.chapters.forEach((ch,i)=>{chapters++;assert(ch.paras.length>=3);assert(ch.paras.some(p=>p.startsWith('Exemplo resolvido:')));assert(qs.some(q=>q.chapter===i),`Capítulo sem questão: ${id}:${i}`);assert(a.CHAPTER_RECALL[id][i].every(x=>typeof x==='string'&&x.length>20));
  if(l.referenceType==='law'){
   const notes=a.LAW_NOTES[id].filter(n=>n.chapter===i);assert(notes.length>0);
   for(const n of notes){const refs=a.LAW_ARTICLE_LINKS[n.id];assert(refs?.length>0);for(const [k,num] of refs)assert(a.LAW_TEXTS[k]?.articles[num]?.text.length>10,`Fonte quebrada: ${n.id}:${k}:${num}`);}
  }
 });
 for(const q of qs){assert(l.chapters[q.chapter]);assert.equal(q.cat,subject);assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.equal(q.explanations.length,5);assert(q.explanations.every(e=>e.length>=25));assert(q.correct>=0&&q.correct<5&&Number.isInteger(q.correct));assert(q.source.includes('capítulo '+(q.chapter+1)));}
}
assert.equal(chapters,128);
for(const subject of ['rlm','tic','dh','reg','mun'])for(let n=0;n<a.SUBJECTS.find(s=>s.id===subject).topics.length;n++){
 const id=subject+':'+n;if(a.V56_DEFERRED_TOPICS.includes(id)){assert(!a.LESSONS[id]);assert(!a.COURSE_V56.topicLinks[id]);continue;}
 assert(a.LESSONS[id]||a.LESSONS[a.COURSE_V56.topicLinks[id]],'Sem acesso: '+id);
}
// Independent arithmetic oracles for varied expressions and proportional problems.
for(const [id,n,result] of [['rlm:0',1,30-3*(4+2)],['rlm:0',2,36/6*3],['rlm:0',3,240*3/8],['rlm:0',5,(-4)**2-Math.sqrt(9)],['rlm:0',6,3**2*3**3],['rlm:0',7,500*1.2*.8],['rlm:0',8,(.3-.2)/.2*100],['rlm:1',1,300/(180/12)]]){
 const q=a.COURSE_V56.questions.find(q=>q.id==='v56-'+id.replace(':','-')+'-'+n);assert.equal(Number(q.options[q.correct]),Math.round(result*1e8)/1e8,q.id);
}
// Updated age rule and literal criminal-procedure snapshot have the required distinctions.
assert(a.LAW_TEXTS.M096.articles['2'].text.includes('revogada'));
assert(a.LESSONS['mun:10'].chapters[2].paras.join(' ').includes('revogou expressamente'));
assert(a.LAW_TEXTS.CPP.articles['310'].text.includes('videoconferência'));
assert(a.LAW_TEXTS.CPP.articles['310'].text.includes('§ 13'));
assert(a.LAW_TEXTS.L8069.articles['175'].text.includes('vinte e quatro'));
for(const file of files)assert(fs.readFileSync('sw.js','utf8').includes("'./"+file+"'"),'Fora do cache: '+file);
console.log(JSON.stringify({counts,chapters,questions:a.COURSE_V56.questions.length,cards:chapters*2,deferred:a.V56_DEFERRED_TOPICS,compatibility:'conteúdo e questões anteriores preservados'},null,2));
