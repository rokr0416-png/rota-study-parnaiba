/* Integridade do conteúdo e busca da nova moldura de leitura. */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const c=vm.createContext({console});
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)" defer/g)].map(x=>x[1]);
for(const f of files.filter(f=>!['app.js','leitor-documento-v60.js'].includes(f)))vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const snapshot=()=>vm.runInContext('JSON.stringify({LESSONS,QUIZ_BANK,CHAPTER_RECALL,FINAL_RECALL_ANSWERS,MATH_VISUAL_V59,LAW_TEXTS,LAW_NOTES})',c);
const before=snapshot();vm.runInContext(fs.readFileSync('leitor-documento-v60.js','utf8'),c);assert.equal(snapshot(),before,'O leitor não deve reescrever o material');
const search=q=>JSON.parse(vm.runInContext('JSON.stringify(documentSearchResults60(LESSONS["rlm:0"],'+JSON.stringify(q)+'))',c));
assert.ok(search('frações').length>0);assert.deepEqual(search('frações'),search('FRACOES'));
assert.equal(search('x').length,0);assert.equal(search('     ').length,0);assert.equal(search('zzzzinexistente').length,0);
assert.ok(search('barras').some(r=>r.paragraph==='visual'));
for(const r of search('denominador'))assert.ok(Number.isInteger(r.chapter)&&r.chapter>=0&&r.chapter<4);
for(const f of ['leitor-documento-v60.js','leitor-documento-v60.css'])assert.ok(fs.readFileSync('sw.js','utf8').includes("'./"+f+"'"));
assert.ok(fs.readFileSync('index.html','utf8').includes('href="leitor-documento-v60.css"'));
console.log(JSON.stringify({status:'PASS',content:'unchanged',search:'case and accent insensitive; visual content included',assets:'cached'}));
