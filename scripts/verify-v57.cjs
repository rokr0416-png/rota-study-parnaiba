// A camada V58 é excluída para reproduzir o escopo histórico; verificar a integração em verify-v58.cjs.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const c=vm.createContext({console});
const files=[...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)" defer/g)].map(x=>x[1]).filter(f=>!['app.js','auditoria-v57.js'].includes(f)&&!f.includes('v58'));
for(const f of files)vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
const before=JSON.parse(vm.runInContext('JSON.stringify({LESSONS,QUIZ_BANK,CHAPTER_RECALL,FINAL_RECALL_ANSWERS,LAW_TEXTS})',c));
vm.runInContext(fs.readFileSync('auditoria-v57.js','utf8'),c);
const after=JSON.parse(vm.runInContext('JSON.stringify({LESSONS,QUIZ_BANK,CHAPTER_RECALL,FINAL_RECALL_ANSWERS,LAW_TEXTS})',c));
for(const key of ['QUIZ_BANK','CHAPTER_RECALL','FINAL_RECALL_ANSWERS'])assert.deepEqual(after[key],before[key],key);
for(const [id,l]of Object.entries(before.LESSONS)){const {sources,...old}=l,{sources:updated,sourceAuditNotes,...current}=after.LESSONS[id];if(id==='reg:1')assert.equal(Object.keys(sourceAuditNotes).length,3);else assert.equal(sourceAuditNotes,undefined);assert.deepEqual(current,old,id);for(const s of sources){const found=updated.find(x=>x.url===s.url);assert(found,id);if(s.url.includes('EIA-2-PONTE-RIO-IGARA'))assert(found.unavailable);else assert.deepEqual(found,s,id);}assert.equal(new Set(updated.map(x=>x.url)).size,updated.length,id);}
for(const [key,n]of Object.entries(before.LAW_TEXTS)){assert.deepEqual(after.LAW_TEXTS[key].articles,n.articles,'Transcrições e índices: '+key);assert.equal(after.LAW_TEXTS[key].retrieved,n.retrieved,'Data: '+key);assert.equal(after.LAW_TEXTS[key].source,n.source,'Origem: '+key);}
for(const key of ['CF','CP','L13022','L9784'])assert(after.LAW_TEXTS[key].alternateSources[0].url.startsWith('https://www2.camara.leg.br/'));
assert(fs.readFileSync('sw.js','utf8').includes("'./auditoria-v57.js'"));
console.log('V57: conteúdo, questões, transcrições, datas e índices preservados; bibliografias acrescidas e fonte indisponível identificada.');
