/* V64.1 — Hoje: próxima ação, continuidade e ritmo. */
function todayLesson641(task){
 if(!task?.topic)return null;
 const candidates=relatedLessonsForTopic(task.topic);
 return candidates.length===1?candidates[0]:null;
}
function todayAction641(task,primary=false,label=null){
 const l=todayLesson641(task),e=escapeHtml;
 const attrs=task.type==='quiz'?'data-action="start-quiz" data-count="10" data-task="'+e(task.id)+'"':task.type==='study'&&l?'data-action="open-lesson" data-lesson="'+e(l.id)+'"':'data-action="open-topic" data-topic="'+e(task.topic||'')+'"';
 const text=label||(task.type==='quiz'?'Iniciar treino':task.type==='review'?'Revisar tópico':l&&state.lastLesson===l.id?'Retomar aula':'Abrir estudo');
 return '<button type="button" class="btn '+(primary?'':'secondary small')+'" '+attrs+(task.type!=='quiz'&&!task.topic?' disabled':'')+'>'+text+' '+icon('arrow',14)+'</button>';
}
function todayNext641(tasks,flashDue,due){
 const task=tasks.find(t=>!state.doneTasks[doneKey(t)]);
 return task?{kind:'task',task}:flashDue>0?{kind:'flash'}:due.length?{kind:'review',topic:due[0]}:{kind:tasks.length?'finished':'rest'};
}
function todayResume641(){
 const l=state.lastLesson&&lessonForTopic(state.lastLesson);
 if(!l)return '';
 const n=l.chapters.length,page=readingPage(l),done=readerDone(l),subject=getSubject(getTopic(l.id)?.subject)?.name||'Aula';
 const where=page<n?'Capítulo '+(page+1)+' de '+n:page===n?'Recordação ativa':'Referências e fontes';
 return '<section class="panel flat today-resume641" aria-label="Retomar última aula"><div><span class="kicker">ÚLTIMA AULA</span><p class="caption">'+escapeHtml(subject)+'</p><h2>'+escapeHtml(l.title)+'</h2><p class="caption">'+escapeHtml(where)+' · '+done+'/'+n+' capítulos lidos</p></div><div class="progress-track" role="progressbar" aria-label="Capítulos lidos" aria-valuemin="0" aria-valuemax="'+n+'" aria-valuenow="'+done+'"><div class="progress-fill" style="width:'+scorePct(done,n)+'%"></div></div><button class="btn secondary block" data-action="open-lesson" data-lesson="'+escapeHtml(l.id)+'">Retomar de onde parei '+icon('arrow',14)+'</button></section>';
}
function renderFocusToday641(){
 const tasks=getTasks(),done=tasks.filter(t=>state.doneTasks[doneKey(t)]).length,planned=tasks.reduce((a,t)=>a+Number(t.minutes||0),0),due=reviewDue(),flashDue=flashcardDueCount(),next=todayNext641(tasks,flashDue,due),ms=clockTotal622(x=>x.day===todayKey()),mins=Math.floor(ms/60000),pct=planned?Math.min(100,Math.round(ms/(planned*60000)*100)):0,e=escapeHtml;
 let title,desc,action,eyebrow;
 if(next.kind==='task'){
  const t=next.task,l=todayLesson641(t),subj=getSubject(t.subject);
  eyebrow='PRÓXIMO BLOCO · '+(t.kicker||'Estudo');
  title=t.title;desc=(subj?.name||'Treino misto')+' · '+t.minutes+' min previstos'+(l&&t.type==='study'?' · Capítulo '+Math.min(l.chapters.length,readingPage(l)+1)+' de '+l.chapters.length:'');
  action=todayAction641(t,true);
 }else if(next.kind==='flash'){
  eyebrow='REVISÃO DISPONÍVEL';title='Reforce o que aprendeu';desc=flashDue+' cartões disponíveis para hoje.';action='<button class="btn" data-action="navigate" data-view="review">Revisar flashcards '+icon('arrow',14)+'</button>';
 }else if(next.kind==='review'){
  eyebrow='REVISÃO DE TÓPICO';title=next.topic.title;desc='Retome um assunto que está na fila de revisão.';action='<button class="btn" data-action="open-topic" data-topic="'+e(next.topic.id)+'">Revisar tópico '+icon('arrow',14)+'</button>';
 }else{
  eyebrow=next.kind==='finished'?'PLANO CONCLUÍDO':'DIA DE DESCANSO';title=next.kind==='finished'?'Você concluiu o plano de hoje.':'Hoje é um dia de descanso.';desc='Você pode encerrar por aqui ou estudar no seu ritmo.';action='<button class="btn secondary" data-action="navigate" data-view="lessons">Explorar aulas '+icon('arrow',14)+'</button>';
 }
 const bar=(name,value,max,width)=>'<div class="progress-track" role="progressbar" aria-label="'+name+'" aria-valuemin="0" aria-valuemax="'+max+'" aria-valuenow="'+Math.min(max,value)+'"><div class="progress-fill" style="width:'+width+'%"></div></div>';
 const routine=tasks.length?tasks.map((t,i)=>{const completed=!!state.doneTasks[doneKey(t)],current=next.kind==='task'&&next.task.id===t.id;
  return '<article class="today-block641 '+(completed?'done':'')+(current?' current':'')+'"><button type="button" class="today-check641" data-action="toggle-task" data-task="'+e(t.id)+'" aria-pressed="'+completed+'" aria-label="'+(completed?'Desmarcar':'Concluir')+' bloco '+(i+1)+': '+e(t.title)+'">'+(completed?icon('check',16):String(i+1).padStart(2,'0'))+'</button><div class="today-block-copy641"><span>'+e(t.kicker)+' · '+t.minutes+' min previstos'+(current?' · Próximo':'')+(completed?' · Concluído':'')+'</span><strong>'+e(t.title)+'</strong></div>'+todayAction641(t,false,completed?'Reabrir':t.type==='quiz'?'Treinar':'Abrir')+'</article>';
 }).join(''):'<p class="caption">Nenhum bloco obrigatório para hoje.</p>';
 const resume=todayResume641();
 const review='<section class="panel flat today-reviews641"><span class="kicker">REVISÃO</span><h2 class="h2">Consolide a memória</h2><p class="caption">'+due.length+' tópico(s) na fila · '+flashDue+' flashcard(s) disponíveis</p>'+(due.length?'<div class="today-review-list641">'+due.slice(0,3).map(t=>'<button class="review-row" data-action="open-topic" data-topic="'+e(t.id)+'"><span><strong>'+e(t.title)+'</strong><small>'+e(getSubject(t.subject)?.short||'')+'</small></span>'+icon('chevron',14)+'</button>').join('')+'</div>':'')+'<button class="btn secondary block" data-action="navigate" data-view="review">Abrir revisão '+icon('arrow',14)+'</button></section>';
 return '<div class="today-focus641"><header class="today-head641"><div><span class="kicker">'+e(cap(dateNice()))+' · GCM PARNAÍBA</span><h1 class="section-title">Seu estudo de hoje.</h1><p class="lead">Uma etapa de cada vez.</p></div><button class="btn ghost small" data-action="navigate" data-view="settings">'+icon('settings',15)+' Ajustar rotina</button></header><section class="panel flat today-next641" aria-label="Próxima ação"><div class="today-next-copy641"><span class="kicker">'+e(eyebrow)+'</span><h2>'+e(title)+'</h2><p class="caption">'+e(desc)+'</p></div><div class="today-next-action641">'+action+'</div></section><section class="panel flat today-rhythm641" aria-label="Ritmo de hoje"><div><span class="caption">TEMPO MONITORADO</span><strong>'+clockFormat622(ms)+'</strong><small>'+(planned?planned+' min planejados · '+pct+'%':'Sem meta de tempo')+'</small>'+(planned?bar('Meta de tempo',mins,planned,pct):'')+'</div><div><span class="caption">BLOCOS CONCLUÍDOS</span><strong>'+done+'<span> / '+tasks.length+'</span></strong><small>'+(tasks.length?tasks.length-done+' restantes':'Dia livre')+'</small>'+(tasks.length?bar('Blocos concluídos',done,tasks.length,scorePct(done,tasks.length)):'')+'</div></section>'+(state.onboardingDone?'':'<div class="setup-banner"><span>Seu plano inicial pode ser ajustado aos seus horários.</span><button class="inline-link" data-action="navigate" data-view="settings">Personalizar</button></div>')+'<div class="today-layout641"><section id="daily" class="panel flat today-routine641"><div class="space wrap"><div><span class="kicker">ROTEIRO DO DIA</span><h2 class="h2">Seus blocos</h2></div><button class="btn ghost small" data-action="refresh-plan">Replanejar</button></div><div class="today-blocks641">'+routine+'</div><p class="caption today-note641">Concluir um bloco registra sua meta, sem acrescentar minutos previstos ao cronômetro.</p></section><div class="today-side641">'+resume+review+'</div></div><details class="panel flat today-overview641"><summary><span>Panorama da preparação</span><span class="caption">Ver detalhes</span></summary><div class="today-overview-grid641"><div><span class="caption">Progresso no edital</span><strong>'+totalPct()+'%</strong></div><div><span class="caption">Aproveitamento em questões</span><strong>'+(avgQuiz()===null?'—':avgQuiz()+'%')+'</strong></div></div><div class="space wrap"><button class="btn secondary small" data-action="navigate" data-view="progress">Ver evolução</button><button class="btn ghost small" data-action="navigate" data-view="edital">Meu edital</button></div></details></div>';
}
