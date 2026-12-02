const fs=require('node:fs');
const vm=require('node:vm');
const cp=require('node:child_process');
const assert=require('node:assert/strict');

const files=['data.js','lessons.js','law-texts.js','lesson-catalog.js','laws-v52.js','penal-v52.js','questions-v52.js'];
function load(overlay){
  const context=vm.createContext({console});
  for(const file of files){
    const code=overlay?fs.readFileSync(file,'utf8'):cp.execFileSync('git',['show',`ef553b5:${file}`],{encoding:'utf8',maxBuffer:16*1024*1024});
    vm.runInContext(code,context,{filename:file});
  }
  if(overlay)vm.runInContext(fs.readFileSync('transito-v53.js','utf8'),context,{filename:'transito-v53.js'});
  return JSON.parse(vm.runInContext('JSON.stringify({LESSONS,QUIZ_BANK,CHAPTER_RECALL,FINAL_RECALL_ANSWERS,LAW_NOTES})',context));
}
const before=load(false),after=load(true);
assert.equal(after.QUIZ_BANK.length,before.QUIZ_BANK.length);
assert.deepEqual(Object.keys(after.LESSONS),Object.keys(before.LESSONS));
for(let i=0;i<before.QUIZ_BANK.length;i++){
  const old=before.QUIZ_BANK[i],now=after.QUIZ_BANK[i];
  for(const key of ['id','cat','topic','lessonId','mode','q','correct','options','source'])assert.deepEqual(now[key],old[key],`${old.id}: ${key}`);
  if(!['ctb:0','ctb:9'].includes(old.lessonId))assert.deepEqual(now,old,`alteração fora do escopo: ${old.id}`);
}
assert.deepEqual(after.CHAPTER_RECALL,before.CHAPTER_RECALL);
assert.deepEqual(after.FINAL_RECALL_ANSWERS,before.FINAL_RECALL_ANSWERS);
assert.deepEqual(after.LAW_NOTES,before.LAW_NOTES);
let examples=0,questions=0;
for(const id of Object.keys(before.LESSONS)){
  const old=before.LESSONS[id],now=after.LESSONS[id];
  assert.equal(now.chapters.length,old.chapters.length,id);
  for(let i=0;i<old.chapters.length;i++){
    assert.equal(now.chapters[i].title,old.chapters[i].title,id);
    assert.deepEqual(now.chapters[i].paras.slice(0,old.chapters[i].paras.length),old.chapters[i].paras,id);
    if(['ctb:0','ctb:9'].includes(id)){
      assert.equal(now.chapters[i].paras.length,old.chapters[i].paras.length+1,id);
      assert.match(now.chapters[i].paras.at(-1),/^Exemplo resolvido:/);
      examples++;
    }else assert.deepEqual(now,old,`aula fora do escopo: ${id}`);
  }
}
for(const q of after.QUIZ_BANK.filter(q=>['ctb:0','ctb:9'].includes(q.lessonId))){
  assert.equal(q.explanations.length,5,q.id);
  assert(q.explanations.every(e=>e.length>=75),`justificativa curta: ${q.id}`);
  questions++;
}
assert.equal(examples,12);
assert.equal(questions,20);
const html=fs.readFileSync('index.html','utf8');
const sw=fs.readFileSync('sw.js','utf8');
assert(html.indexOf('questions-v52.js')<html.indexOf('transito-v53.js')&&html.indexOf('transito-v53.js')<html.indexOf('app.js'));
assert(sw.includes("'./transito-v53.js'"));
console.log(`V53: ${examples} exemplos e ${questions} questões revisadas; IDs, gabaritos e progresso preservados.`);
