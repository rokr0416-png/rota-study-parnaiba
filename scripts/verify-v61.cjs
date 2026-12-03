/* Contrato estático do piloto V61. Executar com node scripts/verify-v61.cjs. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),c=vm.createContext({LESSONS:{'const:1':{},'rlm:0':{},'port:0':{},'ctb:0':{}}});
const js=read('leitor-editorial-v61.js'),css=read('leitor-editorial-v61.css'),app=read('app.js'),html=read('index.html'),sw=read('sw.js');
new vm.Script(js);new vm.Script(app);new vm.Script(sw);vm.runInContext(js,c);
assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(EDITORIAL_PILOTS61)',c)),['const:1','rlm:0','port:0']);
assert.equal(vm.runInContext('editorialPilot61("ctb:0")',c),true);
assert.equal(vm.runInContext('editorialPilot61("not-registered")',c),false);
assert.match(app,/editorialPilot61\(l.id\)\?' editorial-reader'/);
assert.match(app,/readerFont=p.font/);
assert.match(css,/\.document-reader\.editorial-reader/);
for(const f of ['leitor-editorial-v61.js','leitor-editorial-v61.css']){assert.ok(html.includes(f));assert.ok(sw.includes("'./"+f+"'"))}
console.log('V61 pilot contract PASS (static only)');

assert.ok(app.includes("k!=='law'||(hasLawStudyMode(l)&&!editorialPilot61(l.id))"),'No piloto, a lei seca não deve ser uma aba');
assert.ok(app.includes("mode==='law'&&(!hasLawStudyMode(l)||editorialPilot61(l.id))"),'Modo legado deve retornar à teoria no piloto');
assert.ok(app.includes('renderLawNotes(l,page)+readerChapterRecall(l,page)'),'Legislação comentada continua no capítulo');
assert.ok(app.includes("hasLawStudyMode(l)&&!editorialPilot61(l.id)?studyModeJump('law','Consultar lei seca')"),'Sem atalho redundante na revisão piloto');

const sizes=JSON.parse(vm.runInContext('JSON.stringify(editorialSizeOptions61(14.4))',c));assert.equal(sizes.length,16);assert.equal(sizes[0][0],'14');assert.equal(sizes.at(-1)[0],'28');assert.ok(sizes.some(x=>x[0]==='14.4'));
assert.ok(js.includes('editorialPreferences61(p)'));assert.ok(app.includes('syncEditorialPreferences61(el,p)'));assert.ok(app.includes("reader-reset-appearance"));assert.ok(app.includes("reader-text-size"));

for(const [input,expected] of [['Exemplo: caso','example'],['Outro exemplo: caso','example'],['Exemplo resolvido: caso','example'],['Atenção à unidade: metros','warning'],['Pegadinha de prova: caso','warning'],['Exceção: caso','exception'],['Comparação: caso','comparison'],['Uma exceção é possível.',''],['Atenção sem marcador','']]){
 assert.equal(vm.runInContext('editorialCallout61('+JSON.stringify(input)+')',c),expected,input);
}
assert.ok(app.includes('editorialPilot61(l.id)?editorialCallout61(p):'));
assert.match(css,/\.math-steps li::before/);
assert.match(css,/\.reader-callout-warning/);

const append=(old,quote,source)=>JSON.parse(vm.runInContext('JSON.stringify(editorialAppendNote61('+[old,quote,source].map(JSON.stringify).join(',')+'))',c));
const note=append('Minha nota','Trecho legal','Art. 5º');
assert.equal(note.status,'ok');assert.equal(note.value,'Minha nota\n\n“Trecho legal”\nFonte: Art. 5º');
assert.equal(append(note.value,'Trecho legal','Art. 5º').status,'duplicate');
assert.equal(append('x'.repeat(12000),'Trecho','Fonte').status,'limit');
assert.equal(append('Minha nota','  ','Fonte').status,'empty');
assert.ok(app.includes("act==='snip-note'&&editorialPilot61(l.id)"));
assert.ok(app.includes('snipMerge(r.snippets,draft,color,snipId(r.snippets))'));

assert.equal(vm.runInContext('editorialMobileFocusSelector61("notes")',c),'.editorial-header .reader-quick-note');
assert.equal(vm.runInContext('editorialMobileFocusSelector61("search")',c),'.editorial-header .document-search-button');
assert.equal(vm.runInContext('editorialMobileFocusSelector61("left")',c),'.editorial-header .workspace-panel-controls [data-side="left"]');
assert.equal(vm.runInContext('editorialMobileFocusSelector61("right")',c),'.editorial-header .workspace-panel-controls [data-side="right"]');
assert.match(css,/grid-template-columns:repeat\(6,minmax\(0,1fr\)\)/);
assert.ok(app.includes('editorialToggleMobilePanel61(side)'));

const signature=(d)=>vm.runInContext('editorialSelectionSignature61('+JSON.stringify(d)+')',c);
const draft={lesson:'const:1',segment:'t:0:0',start:0,end:5,hash:'abc',quote:'texto'};
assert.equal(signature(draft),signature({...draft}));
assert.notEqual(signature(draft),signature({...draft,start:1,end:6}));
assert.ok(app.includes('editorialDisclosureSnapshot61(el)'));
assert.ok(app.includes('editorialRestoreDisclosure61(next,snapshot)'));
