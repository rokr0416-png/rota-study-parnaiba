/* V62.1 — caderno de erros e histórico local. Sem dependências externas. */
let errorTab621='practice',errorSubject621='all',errorTopic621='all',errorDate621='',errorPage621=0,errorRun621=-1,errorWrongOnly621=true;
const ERROR_PAGE621=12, ERROR_BATCH621=60;
function archiveQuestion621(q){
 return {id:String(q.id),flashId:quizFlashId(q),cat:String(q.cat),topic:String(q.topic||''),lessonId:q.lessonId||null,chapter:Number.isInteger(q.chapter)?q.chapter:null,q:String(q.q),options:q.options.map(String),explanations:q.explanations.map(String),correct:q.correct,source:String(q.source||'')};
}
function archiveKey621(q){return q.flashId+'-'+snipHash(JSON.stringify(q));}
function validOrder621(order){return Array.isArray(order)&&order.length===5&&order.every(Number.isInteger)&&[0,1,2,3,4].every(i=>order.includes(i));}
function validAnswer621(a){return Number.isInteger(a)&&a>=0&&a<5;}
function validSnapshot621(q){
 return q&&typeof q==='object'&&['id','flashId','cat','topic','q','source'].every(k=>typeof q[k]==='string'&&q[k].length<=20000)&&/^quiz:[a-z0-9]+$/.test(q.flashId)&&validAnswer621(q.correct)&&['options','explanations'].every(k=>Array.isArray(q[k])&&q[k].length===5&&q[k].every(v=>typeof v==='string'&&v.length<=20000));
}
function normalizeQuestionArchive621(st){
 const raw=st.questionArchive&&typeof st.questionArchive==='object'?st.questionArchive:{},out={};
 st.runs=st.runs.filter(r=>r&&typeof r==='object').map(r=>{
  if(!Array.isArray(r.details))return r;
  const details=r.details.slice(0,842).filter(d=>d&&typeof d.key==='string'&&/^quiz:[a-z0-9]+-[a-z0-9]+$/.test(d.key)&&validOrder621(d.order)&&validAnswer621(d.answer)&&Object.hasOwn(raw,d.key)&&validSnapshot621(raw[d.key])&&archiveKey621(raw[d.key])===d.key).map(d=>{
   out[d.key]=raw[d.key];return {key:d.key,order:d.order.slice(),answer:d.answer};
  });
  return {...r,details,detailIncomplete:r.detailIncomplete===true||details.length!==r.total};
 });
 st.questionArchive=out;
}
function recordAttempt621(run,stats,st){
 st.questionArchive=st.questionArchive||{};
 const details=run.ids.map((index,i)=>{
  const q=archiveQuestion621(QUIZ_BANK[index]),key=archiveKey621(q);
  st.questionArchive[key]=q;
  const order=run.optionOrders?.[q.id];
  return {key,answer:run.answers[i],order:validOrder621(order)?order.slice():[0,1,2,3,4]};
 });
 st.runs.push({...stats,date:new Date().toISOString(),kind:run.mode==='lesson'?'lesson':run.mode==='errors'?'errors':'demo',lessonId:run.lessonId||null,details});
 st.runs=st.runs.slice(-200);
 normalizeQuestionArchive621(st);
}
function errorEntries621(st){
 const items=[],seen=new Set();
 for(let i=st.runs.length-1;i>=0;i--){
  const run=st.runs[i];
  for(const [position,d] of (run.details||[]).entries()){
   const q=st.questionArchive?.[d.key];if(!q||d.answer===q.correct)continue;
   seen.add(q.flashId);items.push({q,detail:d,date:run.date,run:i,position,legacy:false});
  }
 }
 for(const q of QUIZ_BANK){
  const id=quizFlashId(q);
  if(!seen.has(id)&&Object.hasOwn(st.flashcards||{},id)){
   seen.add(id);items.push({q:archiveQuestion621(q),detail:null,date:null,run:-1,position:-1,legacy:true});
  }
 }
 return items;
}
function errorLocalDate621(value){
 if(!value)return '';
 const date=new Date(value);return Number.isFinite(date.getTime())?date.toLocaleDateString('sv-SE'):'';
}
function filterErrorEntries621(items,subject,topic,date){
 const seen=new Set();
 return items.filter(x=>(subject==='all'||x.q.cat===subject)&&(topic==='all'||x.q.topic===topic)&&(!date||errorLocalDate621(x.date)===date)).filter(x=>{
  if(seen.has(x.q.flashId))return false;seen.add(x.q.flashId);return true;
 });
}
function filteredErrors621(){return filterErrorEntries621(errorEntries621(state),errorSubject621,errorTopic621,errorDate621);}
function errorRetryIds621(items){
 const index=new Map(QUIZ_BANK.map((q,i)=>[quizFlashId(q),i]));
 return [...new Set(items.map(x=>index.get(x.q.flashId)).filter(Number.isInteger))].slice(0,ERROR_BATCH621);
}
function errorRunTitle621(run){return run.kind==='lesson'?lessonForTopic(run.lessonId)?.title||'Treino por aula':run.kind==='errors'?'Treino de erros':'Simulado misto';}
function errorDateText621(value){return errorLocalDate621(value)?new Date(value).toLocaleString('pt-BR'):'Data não registrada';}
function errorNav621(){
 const n=filterErrorEntries621(errorEntries621(state),'all','all','').length;
 const tab=(id,label)=>'<button type="button" class="btn ghost small error-tab" data-action="errors-tab" data-tab="'+id+'" aria-pressed="'+(errorTab621===id)+'">'+label+'</button>';
 return '<nav class="error-nav" aria-label="Área de questões">'+tab('practice','Treinar')+tab('errors','Caderno de erros · '+n)+tab('history','Histórico')+'</nav>';
}
function errorQuestionCard621(item,number=null){
 const q=item.q,d=item.detail,order=d?.order||[0,1,2,3,4],correct=order.indexOf(q.correct),answer=d?order.indexOf(d.answer):null;
 const e=escapeHtml,letter=i=>'ABCDE'[i]||'—';
 const result=d?'Sua resposta: '+letter(answer)+' · Correta: '+letter(correct):'Alternativa marcada e data não registradas na versão anterior. Gabarito atual: '+letter(correct)+'.';
 const title=(number===null?'':('QUESTÃO '+number+' · '))+ (getSubject(q.cat)?.short||q.cat);
 return '<article class="error-entry"><details class="error-disclosure"><summary><div><span class="kicker">'+e(title)+'</span><span class="error-topic">'+e(q.topic)+'</span><h3>'+e(q.q)+'</h3><p class="caption">'+e(result)+'</p></div><span class="error-expand" aria-hidden="true">+</span></summary><div class="error-correction"><p class="caption">'+e(item.legacy?'Erro recuperado da revisão inteligente; ordem original desconhecida.':errorDateText621(item.date))+'</p>'+order.map((canonical,i)=>'<div class="correction '+(i===correct?'good':'')+'"><strong>'+letter(i)+') '+e(q.options[canonical])+(i===correct?' · Correta':'')+(answer===i?' · Sua resposta':'')+'</strong><div class="expl">'+e(q.explanations[canonical])+'</div></div>').join('')+(q.source?'<p class="caption"><strong>Fundamento:</strong> '+e(q.source)+'</p>':'')+quizFoundationLink(q)+'</div></details></article>';
}
function renderErrorBook621(){
 const entries=errorEntries621(state),items=filteredErrors621(),topics=[...new Set(entries.filter(x=>errorSubject621==='all'||x.q.cat===errorSubject621).map(x=>x.q.topic))].filter(Boolean).sort((a,b)=>a.localeCompare(b,'pt-BR'));
 const pages=Math.max(1,Math.ceil(items.length/ERROR_PAGE621));errorPage621=Math.max(0,Math.min(errorPage621,pages-1));
 const e=escapeHtml,select=(id,label,opts,value)=>'<label class="error-field">'+label+'<select data-action="errors-filter" data-key="'+id+'">'+opts.map(([v,t])=>'<option value="'+e(v)+'" '+(v===value?'selected':'')+'>'+e(t)+'</option>').join('')+'</select></label>';
 const retry=errorRetryIds621(items).length;
 return '<section class="error-area"><div class="error-heading"><span class="kicker">REVISÃO DIRECIONADA</span><h1 class="section-title">Caderno de erros</h1><p class="lead">Revise as questões em que teve dificuldade, abra as justificativas e refaça o treino.</p></div><div class="error-filter panel flat">'+select('subject','Disciplina',[['all','Todas'],...SUBJECTS.map(s=>[s.id,s.name])],errorSubject621)+select('topic','Assunto',[['all','Todos'],...topics.map(t=>[t,t])],errorTopic621)+'<label class="error-field">Data da tentativa<input type="date" data-action="errors-filter" data-key="date" value="'+e(errorDate621)+'"></label><button class="btn secondary small" data-action="errors-reset">Limpar filtros</button></div><div class="error-list-heading"><div><h2 class="h2">'+items.length+' questão(ões)</h2><p class="caption">Uma ocorrência por questão, a mais recente dentro dos filtros.</p></div><button class="btn" data-action="errors-retry" '+(retry?'':'disabled')+'>Refazer '+retry+' erro(s)</button></div>'+(retry===ERROR_BATCH621&&items.length>retry?'<p class="caption">Treinos limitados a 60 questões por sessão. Use os filtros para direcionar o próximo treino.</p>':'')+(items.length?items.slice(errorPage621*ERROR_PAGE621,(errorPage621+1)*ERROR_PAGE621).map(x=>errorQuestionCard621(x)).join(''):'<div class="panel flat"><h3>Nenhum erro nesta seleção</h3><p class="caption">Conclua um treino ou altere os filtros para encontrar suas questões.</p></div>')+(pages>1?'<div class="error-pagination"><button class="btn secondary" data-action="errors-page" data-delta="-1" '+(errorPage621===0?'disabled':'')+'>Anterior</button><span class="caption">Página '+(errorPage621+1)+' de '+pages+'</span><button class="btn secondary" data-action="errors-page" data-delta="1" '+(errorPage621>=pages-1?'disabled':'')+'>Próxima</button></div>':'')+'<p class="caption error-foot">Os erros antigos recuperáveis aparecem sem resposta marcada ou data. O caderno conserva questões já erradas mesmo após um acerto posterior.</p></section>';
}
function renderErrorHistory621(){
 const e=escapeHtml,run=state.runs[errorRun621];
 if(run){
  const details=(run.details||[]).map((d,i)=>({q:state.questionArchive?.[d.key],detail:d,date:run.date,position:i})).filter(x=>x.q);
  const visible=details.filter(x=>!errorWrongOnly621||x.detail.answer!==x.q.correct);
  return '<section class="error-area"><button class="btn ghost small" data-action="errors-history-back">← Voltar ao histórico</button><span class="kicker">TENTATIVA REGISTRADA</span><h1 class="section-title">'+e(errorRunTitle621(run))+'</h1><p class="lead">'+e(errorDateText621(run.date))+' · '+run.correct+'/'+run.total+' acertos</p>'+(run.detailIncomplete?'<p class="caption">Parte da correção não está disponível no backup.</p>':'')+'<label class="check-tile"><input type="checkbox" data-action="errors-wrong-only" '+(errorWrongOnly621?'checked':'')+'> Só meus erros</label>'+(visible.length?visible.map(x=>errorQuestionCard621(x,x.position+1)).join(''):'<p class="caption">'+(details.length?'Nenhuma questão errada nesta seleção.':'Esta tentativa antiga contém somente o resultado geral.')+'</p>')+'</section>';
 }
 return '<section class="error-area"><span class="kicker">SUAS TENTATIVAS</span><h1 class="section-title">Histórico de questões</h1><p class="lead">Reabra o gabarito das tentativas concluídas, mesmo depois de sair da página.</p>'+(state.runs.length?state.runs.map((r,i)=>({r,i})).reverse().map(({r,i})=>'<article class="error-history-row panel flat"><div><span class="kicker">'+e(errorDateText621(r.date))+'</span><h3>'+e(errorRunTitle621(r))+'</h3><p class="caption">'+r.correct+'/'+r.total+' acertos · '+scorePct(r.correct,r.total)+'%</p></div>'+(r.details?.length?'<button class="btn secondary small" data-action="errors-history-open" data-run="'+i+'">Abrir gabarito</button>':'<span class="caption">Somente resultado antigo</span>')+'</article>').join(''):'<p class="caption">Nenhuma tentativa concluída.</p>')+'<p class="caption error-foot">Histórico local das últimas 200 tentativas. Exporte o backup em Ajustes para guardar seus registros.</p></section>';
}
function openErrorTab621(tab){
 if(!['practice','errors','history'].includes(tab))return;
 captureReaderOffset();view='questions';modalTopic=null;quiz=null;errorTab621=tab;errorRun621=-1;errorPage621=0;render();window.scrollTo(0,0);
}
function errorAction621(act,b){
 if(act==='errors-tab'){openErrorTab621(b.dataset.tab);return;}
 if(view!=='questions'||quiz)return;
 if(act==='errors-reset'){errorSubject621='all';errorTopic621='all';errorDate621='';errorPage621=0;}
 else if(act==='errors-page'){errorPage621+=Number(b.dataset.delta)||0;}
 else if(act==='errors-history-open'){const i=Number(b.dataset.run);if(!Number.isInteger(i)||!state.runs[i]?.details?.length)return;errorRun621=i;errorWrongOnly621=true;}
 else if(act==='errors-history-back'){errorRun621=-1;}
 else if(act==='errors-retry'){
  const ids=shuffled(errorRetryIds621(filteredErrors621()));if(!ids.length)return;
  quiz={ids,index:0,answers:{},finished:false,wrongOnly:true,mode:'errors',optionOrders:quizOptionOrders(ids)};render();window.scrollTo(0,0);return;
 }else return;
 render();window.scrollTo(0,0);
}
if(typeof document!=='undefined')document.addEventListener('change',e=>{
 const b=e.target;if(view!=='questions'||quiz)return;
 if(b.dataset.action==='errors-wrong-only'){errorWrongOnly621=b.checked;render();return;}
 if(b.dataset.action!=='errors-filter')return;
 if(b.dataset.key==='subject'){errorSubject621=b.value;errorTopic621='all';}
 else if(b.dataset.key==='topic')errorTopic621=b.value;
 else if(b.dataset.key==='date')errorDate621=b.value;
 errorPage621=0;render();document.querySelector('[data-action="errors-filter"][data-key="'+b.dataset.key+'"]')?.focus({preventScroll:true});
});
