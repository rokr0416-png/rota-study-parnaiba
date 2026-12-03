/* Conteúdo visual completo e compatibilidade exata com a V58. */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const c=vm.createContext({console});
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)" defer/g)].map(x=>x[1]);
for(const f of files.filter(f=>!['app.js','matematica-visual-v59.js'].includes(f)))vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const snapshot=()=>vm.runInContext('JSON.stringify({LESSONS,QUIZ_BANK,CHAPTER_RECALL,FINAL_RECALL_ANSWERS})',c);
const before=snapshot();vm.runInContext(fs.readFileSync('matematica-visual-v59.js','utf8'),c);
assert.equal(snapshot(),before,'A camada visual não deve alterar conteúdo nem índices existentes');
const data=JSON.parse(vm.runInContext('JSON.stringify({visual:MATH_VISUAL_V59,lessons:LESSONS})',c));
let chapters=0;
for(const [id,l] of Object.entries(data.lessons).filter(([id])=>id.startsWith('rlm:'))){
 assert.equal(Object.keys(data.visual[id]).length,l.chapters.length,id);
 l.chapters.forEach((_,n)=>{const v=data.visual[id][n];chapters++;for(const key of ['title','intro','warning','question','answer'])assert.ok(v[key]?.trim(),id+'/'+n+':'+key);assert.equal(v.steps.length,3);assert.ok(['flow','table','fraction','dots','vennCount','vennArgument','quadratic','signs'].includes(v.diagram.type));if(v.diagram.type==='fraction')v.diagram.rows.forEach(([,filled,total])=>assert.ok(filled>=0&&filled<=total));if(v.diagram.type==='table')v.diagram.rows.forEach(row=>assert.equal(row.length,v.diagram.headers.length));});
}
assert.equal(chapters,31);assert.equal(Object.keys(data.visual).length,9);
assert.ok(fs.readFileSync('sw.js','utf8').includes("'./matematica-visual-v59.js'"));
console.log(JSON.stringify({status:'PASS',visualLessons:9,visualChapters:chapters,existingContent:'unchanged'}));
