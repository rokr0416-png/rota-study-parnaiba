/* V61: experiência editorial piloto, sem alterações nos dados de conteúdo. */
const EDITORIAL_PILOTS61 = Object.freeze(['const:1','rlm:0','port:0']);
function editorialPilot61(id){return EDITORIAL_PILOTS61.includes(id);}
function editorialFontControl61(p){
 return '<div class="reader-pref-row"><label for="reader-font">Tipografia</label><select id="reader-font" data-action="reader-font"><option value="serif" '+(p.font!=='sans'?'selected':'')+'>Editorial (com serifa)</option><option value="sans" '+(p.font==='sans'?'selected':'')+'>Sem serifa</option></select></div>';
}
function renderEditorialHeader61(l,page,labels){
 const e=escapeHtml, subject=getSubject(ALL_TOPICS.find(t=>t.id===l.id)?.subject)?.name||'Estudos';
 const position=page<l.chapters.length?'Capítulo '+(page+1)+' de '+l.chapters.length:labels[page];
 const step=(delta,label,ico)=>'<button type="button" class="btn ghost small document-step" data-action="reading-page" data-page="'+(page+delta)+'" aria-label="'+label+'" title="'+label+'" '+(page+delta<0||page+delta>=labels.length?'disabled':'')+'>'+icon(ico,17)+'</button>';
 const p=readerState().prefs;
 return '<div class="document-header editorial-header"><header class="reader-normal-header reader-compact-header"><button type="button" class="btn ghost small document-back" data-action="navigate" data-view="lessons" aria-label="Voltar às aulas" title="Voltar às aulas">'+icon('back',18)+'</button><div class="document-title"><p class="editorial-subject">'+e(subject)+'</p><h1 title="'+e(l.title)+'">'+e(l.title)+'</h1><details class="document-full-title"><summary>Título completo</summary><p>'+e(l.title)+'</p></details></div><button id="reader-enter-focus" class="btn ghost small" data-action="reader-focus-enter" title="Modo foco" aria-label="Modo foco">'+icon('expand',17)+'<span> Foco</span></button><button id="reader-exit-focus" class="btn ghost small" data-action="reader-focus-exit" aria-label="Sair do foco">'+icon('collapse',17)+'<span> Sair do foco</span></button><button id="reader-fullscreen" class="btn ghost small" data-action="reader-fullscreen" aria-pressed="false" '+(readerCanFullscreen()?'':'hidden')+'>Tela cheia</button>'+editorialPreferences61(p)+'</header><div class="workspace-normal-bar document-toolbar" aria-label="Navegação e ferramentas da aula">'+workspaceControls()+'<div class="document-navigation" role="group" aria-label="Navegação da aula">'+step(-1,'Seção anterior','back')+'<button class="btn ghost small document-position" data-action="document-index" aria-label="Abrir índice da aula">'+e(position)+'</button>'+step(1,'Próxima seção','arrow')+'</div><div class="document-actions"><button class="btn ghost small document-search-button" data-action="reader-tool" data-tool="search" aria-expanded="'+(readerTools==='search')+'" aria-label="Buscar nesta aula" title="Buscar nesta aula">'+icon('search',17)+'</button><button class="btn ghost small reader-quick-note" data-action="reader-tool" data-tool="notes" aria-expanded="'+(readerTools==='notes')+'" aria-label="Anotar neste capítulo" title="Anotar neste capítulo">'+icon('note',17)+'</button></div></div><div class="editorial-progress" role="progressbar" aria-label="Progresso de leitura" aria-valuemin="0" aria-valuemax="'+l.chapters.length+'" aria-valuenow="'+readerDone(l)+'"><span style="width:'+scorePct(readerDone(l),l.chapters.length)+'%"></span></div></div>';
}

/* V61.4 — preferências diretamente no cabeçalho; o conteúdo não é reconstruído. */
function editorialSizeOptions61(size){
 const values=Array.from({length:15},(_,i)=>14+i);
 if(Number.isFinite(size)&&size>=14&&size<=28&&!values.includes(size))values.push(size);
 return values.sort((a,b)=>a-b).map(v=>[String(v),String(v).replace('.',',')+' px']);
}
function editorialPreferences61(p){
 const select=(key,label,items,value)=>'<div class="ed-pref-field"><label for="ed-pref-'+key+'">'+label+'</label><select id="ed-pref-'+key+'" data-action="reader-'+key+'">'+items.map(([v,t])=>'<option value="'+escapeHtml(v)+'" '+(String(value)===v?'selected':'')+'>'+escapeHtml(t)+'</option>').join('')+'</select></div>';
 return '<details class="document-options editorial-preferences"><summary aria-label="Personalizar leitura"><span aria-hidden="true" class="ed-aa">Aa</span><span class="ed-options-label">Leitura</span></summary><div class="document-options-body"><div class="ed-pref-heading"><strong>Personalizar leitura</strong><p>Escolha o que fica confortável para você.</p></div>'+select('theme','Aparência',[['system','Do aplicativo'],['light','Claro'],['dark','Grafite'],['sepia','Sépia']],p.theme)+select('font','Tipografia',[['serif','Editorial · com serifa'],['sans','Sem serifa']],p.font||'serif')+select('text-size','Tamanho do texto',editorialSizeOptions61(p.size),p.size)+select('spacing','Espaçamento',[['compact','Compacto'],['normal','Confortável'],['wide','Amplo']],p.spacing)+select('width','Largura',[['compact','Compacta'],['normal','Confortável'],['wide','Ampla']],p.width)+'<div class="ed-pref-preview" aria-hidden="true"><span>AMOSTRA DE LEITURA</span><p>A leitura fica mais agradável quando o texto tem espaço para respirar.</p></div><p class="ed-pref-save">Preferências salvas neste dispositivo.</p><div class="ed-pref-footer"><button type="button" class="btn ghost small" data-action="reader-reset-appearance">Restaurar padrão</button><button type="button" class="btn ghost small document-print" data-action="document-print">'+icon('printer',16)+'<span> Imprimir</span></button></div></div></details>';
}
function syncEditorialPreferences61(el,p){
 if(!el.classList.contains('editorial-reader'))return;
 const values={'theme':p.theme,'font':p.font||'serif','text-size':String(p.size),'spacing':p.spacing,'width':p.width};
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
 if(/^(?:exemplo(?: resolvido| prático)?|outro exemplo)\s*:/i.test(text))return 'example';
 if(/^(?:atenção(?: à unidade| na prova)?|pegadinha(?: de prova)?|cuidado|distinga cuidadosamente|nos enunciados|leia primeiro o verbo do comando)\s*:/i.test(text))return 'warning';
 if(/^exceção\s*:/i.test(text))return 'exception';
 if(/^(?:compare|comparação|compareção)\s*:/i.test(text))return 'comparison';
 return '';
}
