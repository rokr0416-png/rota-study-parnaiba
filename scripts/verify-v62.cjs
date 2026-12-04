/* V62: verifica o catálogo real e cada capítulo, sem inicializar o app ou mudar o material. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({console});
const html=fs.readFileSync('index.html','utf8');
const scripts=[...html.matchAll(/<script src="([^"]+)" defer/g)].map(x=>x[1]);
for(const f of scripts.filter(x=>!['app.js','leitor-documento-v60.js','leitor-editorial-v61.js'].includes(x)))vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const snapshot=()=>vm.runInContext('JSON.stringify({LESSONS,QUIZ_BANK,CHAPTER_RECALL,FINAL_RECALL_ANSWERS,MATH_VISUAL_V59,LAW_TEXTS,LAW_NOTES})',c);
const before=snapshot();
vm.runInContext(fs.readFileSync('leitor-editorial-v61.js','utf8'),c);
assert.equal(snapshot(),before);
const result=JSON.parse(vm.runInContext('JSON.stringify({lessons:Object.keys(LESSONS).length,chapters:Object.values(LESSONS).reduce((s,l)=>s+l.chapters.length,0),enabled:Object.keys(LESSONS).filter(editorialPilot61).length,unknown:editorialPilot61("__missing__")})',c));
assert.deepEqual(result,{lessons:101,chapters:494,enabled:101,unknown:false});
assert.ok(fs.readFileSync('sw.js','utf8').includes('rota-study-v642-biblioteca-1'));
console.log(JSON.stringify({status:'PASS',...result,content:'unchanged'}));
