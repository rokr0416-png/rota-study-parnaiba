/* V61: experiência editorial piloto, sem alterações nos dados de conteúdo. */
const EDITORIAL_PILOTS61 = Object.freeze(['const:1','rlm:0','port:0']);
/* V62: usa o mesmo leitor em todo o catálogo, inclusive futuras aulas registradas. */
function editorialPilot61(id){return typeof LESSONS!=='undefined'&&Object.hasOwn(LESSONS,id);}
function editorialFontControl61(p){
 return '<div class="reader-pref-row"><label for="reader-font">Tipografia</label><select id="reader-font" data-action="reader-font"><option value="serif" '+(p.font!=='sans'?'selected':'')+'>Editorial (com serifa)</option><option value="sans" '+(p.font==='sans'?'selected':'')+'>Sem serifa</option></select></div>';
}
function renderEditorialHeader61(l,page,labels){
 const e=escapeHtml, subject=getSubject(ALL_TOPICS.find(t=>t.id===l.id)?.subject)?.name||'Estudos';
 const position=page<l.chapters.length?'Capítulo '+(page+1)+' de '+l.chapters.length:labels[page];
 const step=(delta,label,ico)=>'<button type="button" class="btn ghost small document-step" data-action="reading-page" data-page="'+(page+delta)+'" aria-label="'+label+'" title="'+label+'" '+(page+delta<0||page+delta>=labels.length?'disabled':'')+'>'+icon(ico,17)+'</button>';
 const p=readerState().prefs;
 return '<div class="document-header editorial-header"><header class="reader-normal-header reader-compact-header"><button type="button" class="btn ghost small document-back" data-action="navigate" data-view="lessons" aria-label="Voltar às aulas" title="Voltar às aulas">'+icon('back',18)+'</button><div class="document-title"><p class="editorial-subject"><span class="ed-brand631" aria-hidden="true">R.</span>'+e(subject)+'</p><h1 title="'+e(l.title)+'">'+e(l.title)+'</h1><span class="ed-mobile-position">'+e(position)+'</span>'+clockTimerMarkup622()+'<details class="document-full-title"><summary>Título completo</summary><p>'+e(l.title)+'</p></details></div><button id="reader-enter-focus" class="btn ghost small" data-action="reader-focus-enter" title="Modo foco" aria-label="Modo foco">'+icon('expand',17)+'<span> Foco</span></button><button id="reader-exit-focus" class="btn ghost small" data-action="reader-focus-exit" aria-label="Sair do foco">'+icon('collapse',17)+'<span> Sair do foco</span></button><button id="reader-fullscreen" class="btn ghost small" data-action="reader-fullscreen" aria-pressed="false" '+(readerCanFullscreen()?'':'hidden')+'>Tela cheia</button>'+editorialPreferences61(p)+'</header><div class="workspace-normal-bar document-toolbar" aria-label="Navegação e ferramentas da aula">'+workspaceControls()+'<div class="document-navigation" role="group" aria-label="Navegação da aula">'+step(-1,'Seção anterior','back')+'<button class="btn ghost small document-position" data-action="document-index" aria-label="Abrir índice da aula">'+e(position)+'</button>'+step(1,'Próxima seção','arrow')+'</div><div class="document-actions"><button class="btn ghost small document-search-button" data-action="reader-tool" data-tool="search" aria-expanded="'+(readerTools==='search')+'" aria-label="Buscar nesta aula" title="Buscar nesta aula">'+icon('search',17)+'</button><button class="btn ghost small reader-quick-note" data-action="reader-tool" data-tool="notes" aria-expanded="'+(readerTools==='notes')+'" aria-label="Anotar neste capítulo" title="Anotar neste capítulo">'+icon('note',17)+'</button></div></div><div class="editorial-progress" role="progressbar" aria-label="Progresso de leitura" aria-valuemin="0" aria-valuemax="'+l.chapters.length+'" aria-valuenow="'+readerDone(l)+'"><span style="width:'+scorePct(readerDone(l),l.chapters.length)+'%"></span></div></div>';
}

/* V61.4 — preferências diretamente no cabeçalho; o conteúdo não é reconstruído. */
function editorialSizeOptions61(size){
 const values=Array.from({length:15},(_,i)=>14+i);
 if(Number.isFinite(size)&&size>=14&&size<=28&&!values.includes(size))values.push(size);
 return values.sort((a,b)=>a-b).map(v=>[String(v),String(v).replace('.',',')+' px']);
}
function editorialPreferences61(p){
 const select=(key,label,items,value)=>'<div class="ed-pref-field"><label for="ed-pref-'+key+'">'+label+'</label><select id="ed-pref-'+key+'" data-action="reader-'+key+'">'+items.map(([v,t])=>'<option value="'+escapeHtml(v)+'" '+(String(value)===v?'selected':'')+'>'+escapeHtml(t)+'</option>').join('')+'</select></div>';
 return '<details class="document-options editorial-preferences"><summary aria-label="Personalizar leitura"><span aria-hidden="true" class="ed-aa">Aa</span><span class="ed-options-label">Leitura</span></summary><div class="document-options-body"><div class="ed-pref-heading"><strong>Personalizar leitura</strong><p>Escolha o que fica confortável para você.</p></div>'+select('theme','Tema da plataforma',[['light','Claro'],['dark','Escuro']],state.theme)+select('font','Tipografia',[['serif','Editorial · com serifa'],['sans','Sem serifa']],p.font||'serif')+select('text-size','Tamanho do texto',editorialSizeOptions61(p.size),p.size)+select('spacing','Espaçamento',[['compact','Compacto'],['normal','Confortável'],['wide','Amplo']],p.spacing)+select('width','Largura',[['compact','Compacta'],['normal','Confortável'],['wide','Ampla']],p.width)+'<div class="ed-pref-preview" aria-hidden="true"><span>AMOSTRA DE LEITURA</span><p>A leitura fica mais agradável quando o texto tem espaço para respirar.</p></div><p class="ed-pref-save">Tema global. Demais preferências de leitura salvas neste dispositivo.</p><div class="ed-pref-footer"><button type="button" class="btn ghost small" data-action="reader-reset-appearance">Restaurar padrão</button><button type="button" class="btn ghost small document-print" data-action="document-print">'+icon('printer',16)+'<span> Imprimir</span></button></div></div></details>';
}
function syncEditorialPreferences61(el,p){
 if(!el.classList.contains('editorial-reader'))return;
 const values={'theme':state.theme,'font':p.font||'serif','text-size':String(p.size),'spacing':p.spacing,'width':p.width};
 for(const [key,value] of Object.entries(values)){
  const field=el.querySelector('#ed-pref-'+key);if(!field)continue;
  if(key==='text-size'&&![...field.options].some(o=>o.value===value)){
   const option=document.createElement('option');option.value=value;option.textContent=value.replace('.',',')+' px';field.append(option);
  }
  field.value=value;
 }
}
if(typeof document!=='undefined'){
 document.addEventListener('click',e=>{
  const menu=document.querySelector('.editorial-preferences[open]');
  if(menu&&!menu.contains(e.target))menu.open=false;
 });
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||document.querySelector('#snip-toolbar'))return;
  const menu=document.querySelector('.editorial-preferences[open]');
  if(menu&&menu.contains(document.activeElement)){e.preventDefault();e.stopPropagation();menu.open=false;menu.querySelector('summary')?.focus({preventScroll:true});}
 },true);
}

/* V61.5: realce apenas de marcadores explícitos do material, sem reescrever texto. */
function editorialCallout61(p){
 const text=String(p||'').trim();
 if(/^exemplo resolvido\s*:/i.test(text))return 'example';
 if(/^(?:exemplo(?: prático)?|outro exemplo)\s*:/i.test(text))return 'example';
 if(/^(?:conceito|definição|regra geral)\s*:/i.test(text))return 'concept';
 if(/^(?:exercício(?: de fixação)?|pratique)\s*:/i.test(text))return 'exercise';
 if(/^(?:atenção(?: à unidade| na prova)?|pegadinha(?: de prova)?|cuidado|distinga cuidadosamente|nos enunciados|leia primeiro o verbo do comando)\s*:/i.test(text))return 'warning';
 if(/^exceção\s*:/i.test(text))return 'exception';
 if(/^(?:compare|comparação|compareção)\s*:/i.test(text))return 'comparison';
 return '';
}


/* V61.6 — ações contextuais sobre trechos, mantendo IDs e hashes originais. */
function editorialAppendNote61(previous,quote,source){
 const old=String(previous||''),q=String(quote||''),s=String(source||'Trecho da aula');
 if(!q.trim())return {status:'empty',value:old};
 const entry='“'+q+'”\nFonte: '+s;
 if(old.split('\n\n').includes(entry)||old===entry)return {status:'duplicate',value:old};
 const value=old+(old?'\n\n':'')+entry;
 return value.length>12000?{status:'limit',value:old}:{status:'ok',value};
}
function editorialSnipControls61(l){
 const canNote=readingPage(l)<l.chapters.length;
 return '<div class="ed-snip-selection"><p>'+escapeHtml(snipDraft.quote)+'</p><span>'+escapeHtml(snipDraft.source)+'</span></div><div class="ed-snip-colors"><span>Marcar trecho</span><div class="snip-actions">'+SNIP_KEYS.map(c=>'<button type="button" class="snip-swatch" data-color="'+c+'" data-action="snip-mark" aria-label="Destacar em '+SNIP_COLORS[c]+'" title="'+SNIP_COLORS[c]+'"><span></span></button>').join('')+'</div></div><div class="ed-snip-actions">'+(canNote?'<button type="button" class="btn secondary small" data-action="snip-note">'+icon('note',15)+' Anotar trecho</button>':'')+'<button type="button" class="btn secondary small" data-action="snip-create">'+icon('layers',15)+' Criar flashcard</button></div>';
}
function positionEditorialSnip61(bar,range){
 if(!bar||!range||snipEditing||!bar.classList.contains('ed-snip-toolbar'))return;
 bar.classList.remove('ed-snip-anchored');
 if(!window.matchMedia('(min-width:1100px) and (pointer:fine)').matches)return;
 const rect=range.getBoundingClientRect(),header=readerTopInset60(),w=bar.offsetWidth,h=bar.offsetHeight;
 if(!rect.width&&!rect.height||rect.bottom<header||rect.top>=innerHeight||h>innerHeight-header-24)return;
 const x=Math.max(12,Math.min(innerWidth-w-12,rect.left+(rect.width-w)/2));
 let y=rect.bottom+12;if(y+h>innerHeight-12)y=rect.top-h-12;
 if(y<header+6||y+h>innerHeight-12)return;
 bar.style.setProperty('--ed-snip-x',Math.round(x)+'px');bar.style.setProperty('--ed-snip-y',Math.round(y)+'px');bar.classList.add('ed-snip-anchored');
}
function editorialNoteCount61(value){return String(value||'').length+' / 12.000 caracteres';}
if(typeof document!=='undefined'){
 document.addEventListener('input',e=>{
  if(e.target.id==='reader-note'){const count=document.getElementById('ed-note-count');if(count)count.textContent=editorialNoteCount61(e.target.value);}
  if(e.target.id==='snip-question'){const count=document.getElementById('ed-card-count');if(count)count.textContent=e.target.value.length+' / 240';const save=document.querySelector('#snip-toolbar [data-action="snip-save"]');if(save&&count)save.disabled=!e.target.value.trim();}
 });
 window.addEventListener('scroll',()=>{
  const bar=document.querySelector('.ed-snip-toolbar.ed-snip-anchored');if(!bar||snipEditing)return;
  const sel=window.getSelection();if(sel&&!sel.isCollapsed&&sel.rangeCount===1)positionEditorialSnip61(bar,sel.getRangeAt(0));else bar.classList.remove('ed-snip-anchored');
 },{passive:true});
 window.addEventListener('resize',()=>{
  const bar=document.querySelector('.ed-snip-toolbar');if(!bar||snipEditing)return;
  const sel=window.getSelection();if(sel&&!sel.isCollapsed&&sel.rangeCount===1)positionEditorialSnip61(bar,sel.getRangeAt(0));else bar.classList.remove('ed-snip-anchored');
 });
}


/* V61.7 — os painéis móveis não precisam reconstruir a aula nem mudar o desktop. */
let editorialPanelOrigin61='';
function editorialMobileFocusSelector61(origin){
 if(origin==='notes')return '.editorial-header .reader-quick-note';
 if(origin==='search')return '.editorial-header .document-search-button';
 return '.editorial-header .workspace-panel-controls [data-side="'+(origin==='left'?'left':'right')+'"]';
}
function editorialToggleMobilePanel61(side){
 if(!['left','right'].includes(side))return;
 const open=readerMobilePanel!==side;
 if(open){editorialPanelOrigin61=side;snipClear();window.getSelection?.()?.removeAllRanges();}
 readerMobilePanel=open?side:'';
 syncWorkspacePanels();
 if(open){
  const panel=document.getElementById(side==='left'?'workspace-index':'workspace-tools');
  panel?.querySelector('.workspace-close')?.focus({preventScroll:true});
 }else{
  document.querySelector(editorialMobileFocusSelector61(editorialPanelOrigin61||side))?.focus({preventScroll:true});
  editorialPanelOrigin61='';
 }
}
if(typeof document!=='undefined'){
 document.addEventListener('toggle',e=>{
  if(e.target.matches?.('.editorial-reader .document-full-title')){
   const el=document.querySelector('.editorial-reader');
   el?.style.setProperty('--document-header-height',readerTopInset60()+'px');
  }
 },true);
}


/* V61.8 — preservar as consultas e as expansões em renderizações da mesma aula. */
function editorialSelectionSignature61(d){
 return JSON.stringify([d.lesson,d.segment,d.start,d.end,d.hash,d.quote]);
}
function editorialDisclosureSnapshot61(content){
 if(!content)return null;
 const outside=(selector)=>Array.from(content.querySelectorAll(selector)).filter(el=>!el.closest('#law-reader'));
 const links=outside('[data-action="law-reader-open"]'),details=outside('details');
 const law=content.querySelector('#law-reader');
 const trigger=law?links.findIndex(el=>el.getAttribute('aria-controls')==='law-reader'&&el.getAttribute('aria-expanded')==='true'):-1;
 return {open:details.map((el,i)=>el.open?i:-1).filter(i=>i>=0),trigger,inlineOpen:law?Array.from(law.querySelectorAll('details')).map(el=>el.open):[]};
}
function editorialRestoreDisclosure61(content,snapshot){
 if(!content||!snapshot)return;
 const details=Array.from(content.querySelectorAll('details'));
 for(const i of snapshot.open)if(details[i])details[i].open=true;
 const links=Array.from(content.querySelectorAll('[data-action="law-reader-open"]'));
 if(snapshot.trigger>=0&&links[snapshot.trigger]){
  lawReaderOpen(links[snapshot.trigger],false);
  const law=content.querySelector('#law-reader');
  if(law)Array.from(law.querySelectorAll('details')).forEach((el,i)=>{if(i<snapshot.inlineOpen.length)el.open=snapshot.inlineOpen[i];});
 }
}


/* V63.1: sinalização editorial da trilha, sem modificar o conteúdo didático. */
function editorialCalloutLabel631(kind,p){
 const label=kind==='example'&&/^exemplo resolvido\s*:/i.test(String(p).trim())?'Exemplo resolvido':({example:'Exemplo',concept:'Conceito',exercise:'Exercício',warning:'Atenção',exception:'Exceção',comparison:'Comparação'}[kind]||'');
 const ico={example:'layers',concept:'book',exercise:'quiz',warning:'info',exception:'info',comparison:'layers'}[kind];
 return label?'<div class="ed-callout-label631" aria-hidden="true">'+icon(ico,14)+'<span>'+label+'</span></div>':'';
}
function editorialOpening631(l,page,labels){
 const r=lessonReader(l),n=l.chapters.length,done=readerDone(l),p=scorePct(done,n);
 const subject=getSubject(getTopic(l.id)?.subject)?.name||'Estudos';
 const next=r.done.includes(page)?'Leitura marcada como concluída':page<n?'Leia, recorde e pratique este capítulo':page===n?'Recupere os conceitos sem consultar':'Consulte as fontes da aula';
 const runs=state.runs.filter(x=>x.lessonId===l.id&&Number.isFinite(x.correct)&&Number.isFinite(x.total)&&x.total>0),last=runs.at(-1);
 const practice=last?last.correct+'/'+last.total+' acertos no último treino':'Nenhum treino concluído';
 const steps=labels.slice(0,n).map((label,i)=>'<button type="button" class="ed-step631 '+(r.done.includes(i)?'done':'')+(i===page?' current':'')+'" data-action="reading-page" data-page="'+i+'" '+(i===page?'aria-current="step"':'')+' aria-label="'+escapeHtml('Capítulo '+(i+1)+': '+label+(r.done.includes(i)?', lido':'')+(i===page?', atual':''))+'" title="'+escapeHtml(label)+'">'+(r.done.includes(i)?icon('check',12):String(i+1))+'</button>').join('');
 return '<section class="ed-opening631" aria-label="Seu percurso nesta aula"><div class="ed-opening-top631"><span class="ed-identity631"><span aria-hidden="true">R.</span> ROTA STUDY · GCM PARNAÍBA</span><span class="caption">'+escapeHtml(subject)+'</span></div><div class="ed-opening-body631"><div class="ed-opening-title631"><span class="kicker">'+(page<n?'AULA · '+(done?'CONTINUE DE ONDE PAROU':'TRILHA DE PREPARAÇÃO'):'AULA · CONSOLIDAÇÃO')+'</span><h2>'+escapeHtml(l.title)+'</h2><p class="caption">'+escapeHtml(page<n?'Capítulo '+(page+1)+' de '+n+' · '+next:labels[page]+' · '+next)+'</p></div><details class="reader-objective ed-objective631" '+(page===0&&done===0?'open':'')+'><summary>Objetivo da aula</summary><p>'+readingText(l.objective)+'</p></details></div><div class="ed-progress631"><div><div class="ed-metric631"><span>Leitura concluída</span><strong>'+done+'/'+n+' · '+p+'%</strong></div><div class="ed-steps631" role="group" aria-label="Navegar pelos capítulos">'+steps+'</div></div><div class="ed-practice631"><div class="ed-metric631"><span>Desempenho em questões</span></div><strong>'+escapeHtml(practice)+'</strong><small>Leitura e acertos são indicadores distintos.</small></div></div></section>';
}
