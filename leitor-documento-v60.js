/* Leitor de documentos: mantém capítulos HTML, progresso e anotações existentes. */
let documentSearch60='';
function readerTopInset60(){return Math.ceil(document.querySelector('.document-header')?.getBoundingClientRect().height||84)+16;}
function renderDocumentHeader60(l,page,labels){
 const e=escapeHtml,p=readerState().prefs,total=labels.length;
 const position=page<l.chapters.length?'Capítulo '+(page+1)+' de '+l.chapters.length:labels[page];
 const zooms=[14.4,18,22.5,27];if(!zooms.includes(p.size))zooms.push(p.size);zooms.sort((a,b)=>a-b);
 const step=(delta,label,ico)=>'<button type="button" class="btn ghost small document-step" data-action="reading-page" data-page="'+(page+delta)+'" aria-label="'+label+'" title="'+label+'" '+((delta<0&&page===0)||(delta>0&&page===total-1)?'disabled':'')+'>'+icon(ico,17)+'</button>';
 return '<div class="document-header"><header class="reader-normal-header reader-compact-header"><button class="btn ghost small document-back" data-action="navigate" data-view="lessons" aria-label="Voltar às aulas" title="Voltar às aulas">'+icon('back',18)+'</button><span class="document-file-icon" aria-hidden="true">'+icon('note',21)+'</span><div class="document-title"><h1>'+e(l.title)+'</h1><details class="document-full-title"><summary>Ver título completo</summary><p>'+e(l.title)+'</p></details><p class="caption">'+e(getSubject(ALL_TOPICS.find(t=>t.id===l.id)?.subject)?.name||'Estudos')+' <span aria-hidden="true">·</span> <span>Material de estudo</span></p></div><span class="document-save">'+icon('check',14)+' Progresso salvo neste dispositivo</span><button id="reader-enter-focus" class="btn ghost small" data-action="reader-focus-enter" title="Modo foco">'+icon('expand',17)+'<span> Foco</span></button><button id="reader-exit-focus" class="btn ghost small" data-action="reader-focus-exit">'+icon('collapse',17)+'<span> Sair do foco</span></button><button id="reader-fullscreen" class="btn ghost small" data-action="reader-fullscreen" aria-pressed="false" hidden>Tela cheia</button></header><div class="workspace-normal-bar document-toolbar" aria-label="Controles do documento">'+workspaceControls()+'<div class="document-navigation" role="group" aria-label="Navegação da aula">'+step(-1,'Seção anterior','back')+'<button class="btn ghost small document-position" data-action="document-index" aria-label="Abrir índice da aula">'+e(position)+'</button>'+step(1,'Próxima seção','arrow')+'</div><div class="document-actions"><button class="btn ghost small document-search-button" data-action="reader-tool" data-tool="search" aria-expanded="'+(readerTools==='search')+'" aria-label="Buscar nesta aula" title="Buscar nesta aula">'+icon('search',17)+'</button><button class="btn ghost small reader-quick-note" data-action="reader-tool" data-tool="notes" aria-label="Anotar neste capítulo" title="Anotar neste capítulo">'+icon('note',17)+'</button></div><details class="document-options"><summary>Opções</summary><div class="document-options-body"><div class="document-reading-controls"><div class="document-zoom" role="group" aria-label="Zoom da leitura"><button class="btn ghost small" data-action="reader-size" data-delta="-2" aria-label="Diminuir zoom" title="Diminuir zoom" '+(p.size<=14?'disabled':'')+'>−</button><select id="document-zoom" data-action="document-zoom" aria-label="Zoom da leitura">'+zooms.map(size=>'<option value="'+size+'" '+(p.size===size?'selected':'')+'>'+Math.round(size/18*100)+'%</option>').join('')+'</select><button class="btn ghost small" data-action="reader-size" data-delta="2" aria-label="Aumentar zoom" title="Aumentar zoom" '+(p.size>=28?'disabled':'')+'>+</button></div><button class="btn ghost small document-fit" data-action="document-fit" aria-pressed="'+(p.width==='wide')+'" title="Ajustar à largura" aria-label="Ajustar à largura">'+icon('fit',17)+'<span> Ajustar largura</span></button></div><button class="btn ghost small document-print" data-action="document-print" aria-label="Imprimir seção atual" title="Imprimir seção atual">'+icon('printer',17)+'<span> Imprimir seção</span></button></div></details></div><div class="document-location"><span>'+e(labels[page].replace(/^\d+\.\s*/,''))+'</span><span>'+readerDone(l)+'/'+l.chapters.length+' capítulos lidos</span></div></div>';
}
function documentSearchResults60(l,query){
 const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR');
 const term=fold(query.trim());if(term.length<2)return [];
 const results=[];
 l.chapters.forEach((ch,chapter)=>{
  if(fold(ch.title).includes(term))results.push({chapter,paragraph:null,title:ch.title,text:'Título do capítulo'});
  ch.paras.forEach((text,paragraph)=>{const pos=fold(text).indexOf(term);if(pos<0)return;const start=Math.max(0,pos-55);results.push({chapter,paragraph,title:ch.title,text:(start?'…':'')+text.slice(start,start+190)+(text.length>start+190?'…':'')});});
  const v=typeof MATH_VISUAL_V59!=='undefined'?MATH_VISUAL_V59[l.id]?.[chapter]:null;
  if(v){const text=[v.title,v.intro,...v.steps.flat(),v.warning,v.question,v.answer,JSON.stringify(v.diagram)].join(' ');if(fold(text).includes(term))results.push({chapter,paragraph:'visual',title:ch.title,text:'Explicação visual · '+v.title});}
 });return results;
}
function renderDocumentSearchResults60(l){
 const e=escapeHtml,q=documentSearch60.trim(),results=documentSearchResults60(l,q);
 if(q.length<2)return '<p class="caption">Digite pelo menos dois caracteres para buscar nos capítulos e nas explicações visuais desta aula.</p>';
 return '<p class="caption" role="status">'+results.length+(results.length===1?' resultado encontrado':' resultados encontrados')+'</p><div class="document-search-results">'+results.map(r=>'<button type="button" class="document-search-result" data-action="document-search-result" data-chapter="'+r.chapter+'" data-paragraph="'+(r.paragraph??'title')+'"><strong>'+e(r.title)+'</strong><span>'+e(r.text)+'</span></button>').join('')+'</div>';
}
function renderDocumentSearch60(l){return '<section class="reader-tool-panel document-search-panel" aria-label="Busca na aula"><div class="reader-tool-heading"><strong>Buscar nesta aula</strong><button class="btn ghost small" data-action="reader-tool" data-tool="">Fechar</button></div><label for="document-search">Palavra ou expressão</label><input type="search" id="document-search" maxlength="160" value="'+escapeHtml(documentSearch60)+'" placeholder="Ex.: porcentagem" autocomplete="off"><div id="document-search-results">'+renderDocumentSearchResults60(l)+'</div></section>';}
function documentAction60(act,b){
 const l=lessonForTopic(activeLesson);if(view!=='lesson'||!l)return;
 if(act==='document-index'){if(window.matchMedia('(max-width:1099px)').matches){if(readerMobilePanel!=='left')workspaceToggle('left');}else{const k=workspacePreferences();k.p[k.left]=true;store();syncWorkspacePanels();}document.querySelector('#workspace-index .selected')?.focus({preventScroll:true});return;}
 if(act==='document-print'){window.print();return;}
 if(act==='document-fit'){const p=readerState().prefs;p.width=p.width==='wide'?'normal':'wide';store();rerenderReader();document.querySelector('[data-action="document-fit"]')?.focus({preventScroll:true});return;}
 if(act==='document-search-result'){
  const chapter=Number(b.dataset.chapter),paragraph=b.dataset.paragraph;
  if(!Number.isInteger(chapter)||!l.chapters[chapter])return;
  lessonReader(l).studyMode='theory';setReadingPage(chapter);
  requestAnimationFrame(()=>{const target=paragraph==='visual'?document.querySelector('.math-lab'):paragraph==='title'?document.querySelector('.reader-chapter'):document.getElementById('reader-passage-'+Number(paragraph));target?.scrollIntoView({block:'start'});if(target){highlightSearch63(target,documentSearch60);target.classList.add('document-search-hit');target.tabIndex=-1;target.focus({preventScroll:true});setTimeout(()=>target.classList.remove('document-search-hit'),2500);}});
 }
}
if(typeof document!=='undefined'){
document.addEventListener('input',event=>{
 const el=event.target;if(el.id!=='document-search'||view!=='lesson')return;
 const l=lessonForTopic(activeLesson);if(!l)return;documentSearch60=el.value.slice(0,160);document.getElementById('document-search-results').innerHTML=renderDocumentSearchResults60(l);
});
document.addEventListener('change',event=>{
 const el=event.target;if(view!=='lesson')return;
 if(el.dataset.action==='document-section'){
  const l=lessonForTopic(activeLesson),n=Number(el.value);if(!l)return;
  if(!Number.isInteger(n)||n<1||n>l.chapters.length+2){el.value=readingPage(l)+1;notify('Informe uma seção entre 1 e '+(l.chapters.length+2)+'.');return;}
  setReadingPage(n-1);
 }
 if(el.dataset.action==='document-zoom'){
  const size=Number(el.value);if(!Number.isFinite(size)||size<14||size>28)return;
  readerState().prefs.size=size;store();rerenderReader();document.getElementById('document-zoom')?.focus({preventScroll:true});
 }
});

}

if(typeof window!=='undefined')window.addEventListener('resize',()=>{const el=document.querySelector('.document-reader');if(el){el.style.setProperty('--document-header-height',readerTopInset60()+'px');syncWorkspacePanels();}},{passive:true});
function syncDocumentPanels60(el){
 const mobile=window.matchMedia('(max-width:1099px)').matches,side=mobile?readerMobilePanel:'',modal=!!side&&el.dataset.lawOpen!=='true';
 for(const [key,id]of [['left','workspace-index'],['right','workspace-tools']]){
  const panel=document.getElementById(id);if(!panel)continue;
  panel.setAttribute('role',modal&&side===key?'dialog':'complementary');
  if(modal&&side===key)panel.setAttribute('aria-modal','true');else panel.removeAttribute('aria-modal');
 }
 for(const child of el.querySelectorAll('.document-header,#reader-content,.reader-finish'))child.inert=modal;
}
if(typeof document!=='undefined')document.addEventListener('keydown',event=>{
 if(event.key!=='Tab'||view!=='lesson'||!readerMobilePanel||!window.matchMedia('(max-width:1099px)').matches||document.querySelector('#law-reader[open]'))return;
 const panel=document.getElementById(readerMobilePanel==='left'?'workspace-index':'workspace-tools');
 const items=[...panel.querySelectorAll('button,input,select,textarea,a[href],summary,[tabindex="0"]')].filter(el=>!el.disabled&&el.getClientRects().length&&!el.closest('[inert]'));
 const first=items[0],last=items.at(-1);if(!first)return;
 if(!panel.contains(document.activeElement)||(event.shiftKey&&document.activeElement===first)){event.preventDefault();(event.shiftKey?last:first).focus();}
 else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
});

if(typeof document!=='undefined')document.addEventListener('keydown',event=>{
 if(view==='lesson'&&event.key==='Enter'&&event.target.id==='document-section'){event.preventDefault();event.target.dispatchEvent(new Event('change',{bubbles:true}));}
});

if(typeof window!=='undefined')window.addEventListener('scroll',()=>{const header=document.querySelector('.document-header');if(header)header.classList.toggle('is-reading',window.scrollY>160);},{passive:true});

function highlightSearch63(target,query){
 document.querySelectorAll('mark.search-term63').forEach(mark=>mark.replaceWith(document.createTextNode(mark.textContent)));
 const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),term=fold(query.trim());if(!term)return;
 const walker=document.createTreeWalker(target,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode())if(!walker.currentNode.parentElement.closest('button,svg,textarea,input,script,style'))nodes.push(walker.currentNode);
 for(const node of nodes){const text=node.textContent,normalized=fold(text);let start=0,pos=normalized.indexOf(term);if(pos<0)continue;const fragment=document.createDocumentFragment();while(pos>=0){fragment.append(document.createTextNode(text.slice(start,pos)));const mark=document.createElement('mark');mark.className='search-term63';mark.textContent=text.slice(pos,pos+term.length);fragment.append(mark);start=pos+term.length;pos=normalized.indexOf(term,start);}fragment.append(document.createTextNode(text.slice(start)));node.replaceWith(fragment);}
}
