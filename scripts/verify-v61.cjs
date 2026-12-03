/* Contrato estático do piloto V61. Executar com node scripts/verify-v61.cjs. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),c=vm.createContext({});
const js=read('leitor-editorial-v61.js'),css=read('leitor-editorial-v61.css'),app=read('app.js'),html=read('index.html'),sw=read('sw.js');
new vm.Script(js);new vm.Script(app);new vm.Script(sw);vm.runInContext(js,c);
assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(EDITORIAL_PILOTS61)',c)),['const:1','rlm:0','port:0']);
assert.equal(vm.runInContext('editorialPilot61("ctb:0")',c),false);
assert.match(app,/editorialPilot61\(l.id\)\?' editorial-reader'/);
assert.match(app,/readerFont=p.font/);
assert.match(css,/\.document-reader\.editorial-reader/);
for(const f of ['leitor-editorial-v61.js','leitor-editorial-v61.css']){assert.ok(html.includes(f));assert.ok(sw.includes("'./"+f+"'"))}
console.log('V61 pilot contract PASS (static only)');
