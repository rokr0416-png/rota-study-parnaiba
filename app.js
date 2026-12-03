'use strict';
/* ROTA STUDY - protótipo independente com dados locais; sem serviços de terceiros. */
const STORE_NAME='rota-study-state';
const APP_VERSION=2;
const DARK_PRESETS={"graphite":{"name":"Focus · Grafite","desc":"Identidade oficial · índigo suave","colors":{"bg":"#171A22","side":"#1C202A","panel":"#20242F","panel-2":"#262B38","panel-3":"#393F4D","text":"#E7E9F0","muted":"#B0B7C7","muted2":"#B0B7C7","line":"#393F4D","line2":"#788397","accent":"#B1B6F1","accent-ink":"#22243A","glow":"#30354D"}},"nord":{"name":"Nord","desc":"Azul acinzentado","colors":{"bg":"#19212b","side":"#1e2834","panel":"#232e3b","panel-2":"#2b3746","panel-3":"#344251","text":"#dce5ed","muted":"#b9c7d5","muted2":"#a2b2c3","line":"#3b4959","line2":"#536477","accent":"#9fc3dd","accent-ink":"#172432","glow":"#2c4053"}},"amber":{"name":"Âmbar","desc":"Tons quentes","colors":{"bg":"#211e1b","side":"#27221e","panel":"#2c2723","panel-2":"#352e28","panel-3":"#40372f","text":"#eee3d5","muted":"#cfc0ae","muted2":"#b5a38e","line":"#4a4037","line2":"#665548","accent":"#dfba83","accent-ink":"#302317","glow":"#47392b"}},"lavender":{"name":"Lavanda","desc":"Roxo discreto","colors":{"bg":"#201d29","side":"#252131","panel":"#2c2737","panel-2":"#352f42","panel-3":"#40374e","text":"#e7e1ef","muted":"#c8bfd6","muted2":"#b2a6c3","line":"#494056","line2":"#625570","accent":"#c9b5ed","accent-ink":"#292039","glow":"#40344e"}},"charcoal":{"name":"Carvão","desc":"Monocromático","colors":{"bg":"#1b1b1b","side":"#202020","panel":"#262626","panel-2":"#2e2e2e","panel-3":"#373737","text":"#dfdfdf","muted":"#bdbdbd","muted2":"#a5a5a5","line":"#414141","line2":"#585858","accent":"#b8b8b8","accent-ink":"#202020","glow":"#393939"}}};

function normalizeDarkPreset(value){return typeof value==='string'&&Object.hasOwn(DARK_PRESETS,value)?value:'graphite';}
function applyDarkPreset(){document.body.dataset.darkPreset=normalizeDarkPreset(state.darkPreset);const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=state.theme==='light'?'#F5F5F8':DARK_PRESETS[document.body.dataset.darkPreset].colors.bg;}
function renderDarkPresets(){
 const current=normalizeDarkPreset(state.darkPreset);
 return '<div class="field dark-preset-field"><label>Paleta do modo escuro</label><p class="caption">Escolha uma combinação. A seleção ativa o tema escuro e é salva imediatamente. O leitor escuro utiliza a mesma paleta.</p><div class="dark-preset-grid" role="group" aria-label="Paletas escuras">'+Object.entries(DARK_PRESETS).map(([id,p])=>'<button type="button" class="dark-preset-card" data-action="dark-preset" data-preset="'+id+'" aria-pressed="'+(id===current)+'"><span class="dark-preset-preview" style="--preview-bg:'+p.colors.bg+';--preview-panel:'+p.colors.panel+';--preview-text:'+p.colors.text+';--preview-accent:'+p.colors.accent+'"><span class="dark-preset-mini"><i></i><i></i><b></b></span></span><span class="dark-preset-name"><strong>'+escapeHtml(p.name)+'</strong><small>'+escapeHtml(p.desc)+'</small></span></button>').join('')+'</div></div>';
}
function chooseDarkPreset(value){
 if(view!=='settings'||!Object.hasOwn(DARK_PRESETS,value))return;
 state.darkPreset=value;state.theme='dark';document.body.classList.remove('light');applyDarkPreset();
 const select=$('#setting-theme');if(select)select.value='dark';
 for(const el of document.querySelectorAll('[data-action="dark-preset"]'))el.setAttribute('aria-pressed',String(el.dataset.preset===value));
 store();notify('Paleta '+DARK_PRESETS[value].name+' aplicada.');
}

let db=null,state=null,view='contests',modalTopic=null,subjectFilter='all',quiz=null,toastTimeout=null,activeLesson=null;
let readerFocus=false,readerOwnFullscreen=false,readerFullscreenPending=false;
const $=q=>document.querySelector(q);
const escapeHtml=v=>String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const todayKey=()=>new Date().toLocaleDateString('sv-SE');
const dateNice=()=>new Intl.DateTimeFormat('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());
const getSubject=id=>SUBJECTS.find(s=>s.id===id);
const getTopic=id=>ALL_TOPICS.find(t=>t.id===id);
const getStatus=id=>Number(state.topicState[id]||0);
const statuses=['Não iniciado','Em estudo','Revisado','Dominado'];
const scorePct=(x,den)=>den?Math.round(100*x/den):0;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const defaultState=()=>({version:APP_VERSION,contentRevisions:{penalV52:true},minutes:120,days:[1,2,3,4,5],onboardingDone:false,weak:['rlm','port'],theme:'light',darkPreset:'graphite',font:15,topicState:{},notes:{},readingPositions:{},reader:{},sessions:[],runs:[],questionArchive:{},trackedTime:{},clockPrefs:{idle:5,show:true},doneTasks:{},dailyPlans:{},reviews:{},flashcards:{},contestDrafts:[],createdAt:new Date().toISOString()});
function openDb(){return new Promise(resolve=>{if(!('indexedDB' in window))return resolve(null);let request;try{request=indexedDB.open('rota-study-v1',1);}catch(e){return resolve(null)}request.onupgradeneeded=()=>request.result.createObjectStore('settings');request.onsuccess=()=>resolve(request.result);request.onerror=()=>resolve(null);});}
function loadDb(){if(!db)return Promise.resolve(null);return new Promise(resolve=>{const t=db.transaction('settings','readonly');const q=t.objectStore('settings').get(STORE_NAME);q.onsuccess=()=>resolve(q.result||null);q.onerror=()=>resolve(null);});}
function loadFallback(){try{return JSON.parse(localStorage.getItem(STORE_NAME)||'null')}catch(e){return null}}
function store(onSaved){clockMergeState622();let local=false;try{localStorage.setItem(STORE_NAME,JSON.stringify(state));local=true}catch(e){}if(!db){if(typeof onSaved==='function')onSaved(local);return;}try{const tx=db.transaction('settings','readwrite');tx.objectStore('settings').put(state,STORE_NAME);tx.oncomplete=()=>{if(typeof onSaved==='function')onSaved(true)};tx.onerror=()=>{if(typeof onSaved==='function')onSaved(local)};}catch(e){if(typeof onSaved==='function')onSaved(local);}}

function normalize(raw){const d=defaultState();if(!raw||typeof raw!=='object')return d;raw=migratePenalV52(raw);const s={...d,...raw};s.topicState=(raw.topicState&&typeof raw.topicState==='object')?raw.topicState:{};s.notes=(raw.notes&&typeof raw.notes==='object')?raw.notes:{};s.readingPositions=raw.readingPositions&&typeof raw.readingPositions==='object'&&!Array.isArray(raw.readingPositions)?raw.readingPositions:{};s.reader=normalizeReader(raw.reader);s.sessions=Array.isArray(raw.sessions)?raw.sessions.slice(-500):[];s.runs=Array.isArray(raw.runs)?raw.runs.slice(-200):[];s.doneTasks=(raw.doneTasks&&typeof raw.doneTasks==='object')?raw.doneTasks:{};s.dailyPlans=(raw.dailyPlans&&typeof raw.dailyPlans==='object'&&!Array.isArray(raw.dailyPlans))?raw.dailyPlans:{};s.reviews=(raw.reviews&&typeof raw.reviews==='object'&&!Array.isArray(raw.reviews))?raw.reviews:{};s.flashcards=normalizeFlashcards(raw.flashcards);s.trackedTime=normalizeClockData622(raw.trackedTime);s.clockPrefs=normalizeClockPrefs622(raw.clockPrefs);normalizeQuestionArchive621(s);s.contestDrafts=normalizeContestDrafts(raw.contestDrafts);for(const [lessonId,lesson] of Object.entries(s.reader.lessons)){for(const [key,rating] of Object.entries(lesson.recall)){const id=lessonId+':'+key;if(!s.flashcards[id])s.flashcards[id]={rating,step:0,dueAt:todayKey(),reviews:1};}}delete s.speechRate;s.weak=Array.isArray(raw.weak)?raw.weak.filter(x=>getSubject(x)):[];s.days=Array.isArray(raw.days)?raw.days.filter(x=>Number.isInteger(x)&&x>=0&&x<=6):[1,2,3,4,5];s.minutes=Number.isFinite(+raw.minutes)?Math.max(20,Math.min(480,+raw.minutes)):120;s.font=Number.isFinite(+raw.font)?Math.max(13,Math.min(18,+raw.font)):15;s.theme=['dark','light'].includes(raw.theme)?raw.theme:'light';s.darkPreset=normalizeDarkPreset(raw.darkPreset);return s;}
const ICONS={
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 printer:'<path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11h1"/>',
 fit:'<rect x="6" y="3" width="12" height="18" rx="1"/><path d="M2 9v6M22 9v6M2 12h6M16 12h6"/>',

 bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
 note:'<path d="M4 4h16v12l-5 5H4zM15 21v-5h5M8 9h8M8 13h5"/>',
 highlight:'<path d="m5 15 9-9 5 5-9 9H5zM3 22h18"/>',
 expand:'<path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5"/>',
 collapse:'<path d="M3 8h5V3M21 8h-5V3M16 21v-5h5M8 21v-5H3"/>',
 home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
 book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
 check:'<path d="m20 6-11 11-5-5"/>',
 quiz:'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
 chart:'<path d="M3 3v18h18"/><path d="m8 15 4-4 3 3 5-7"/>',
 settings:'<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a2 2 0 0 0 .4 2.2l.1.1-2.6 2.6-.1-.1A2 2 0 0 0 15 19.4l-1 .4v2.1h-4v-2.1l-1-.4a2 2 0 0 0-2.2.4l-.1.1-2.6-2.6.1-.1A2 2 0 0 0 4.6 15l-.4-1H2v-4h2.2l.4-1a2 2 0 0 0-.4-2.2l-.1-.1 2.6-2.6.1.1A2 2 0 0 0 9 4.6l1-.4V2h4v2.2l1 .4a2 2 0 0 0 2.2-.4l.1-.1 2.6 2.6-.1.1A2 2 0 0 0 19.4 9l.4 1H22v4h-2.2l-.4 1Z"/>',
 arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
 back:'<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
 flame:'<path d="M12 22c5 0 8-3.6 8-8 0-4.8-4.5-7.5-6.1-8.7.5 3.4-1.9 4.5-2.9 4.7C11 6 8 3 7 2c.5 4-3 7.5-3 12 0 4.4 3 8 8 8Z"/>',
 download:'<path d="M12 3v12m-4-4 4 4 4-4"/><path d="M5 17v4h14v-4"/>',
 upload:'<path d="M12 17V5m-4 4 4-4 4 4"/><path d="M5 19v2h14v-2"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7h.01"/>',
 pencil:'<path d="m16 4 4 4L8 20H4v-4Z"/>',
 layers:'<path d="m12 2 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 17l9 5 9-5"/>',
 lock:'<rect x="4" y="10" width="16" height="12" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
 chevron:'<path d="m9 18 6-6-6-6"/>',
 target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
 spark:'<path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3L12 3Z"/>'
};
function icon(name,size=18){return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||ICONS.info}</svg>`}
const MENU=[{id:'contests',label:'Concursos',icon:'target'},{id:'today',label:'Hoje',icon:'home'},{id:'lessons',label:'Aulas',icon:'book'},{id:'edital',label:'Meu edital',icon:'layers'},{id:'questions',label:'Questões',icon:'quiz'},{id:'review',label:'Revisão',icon:'clock'},{id:'progress',label:'Evolução',icon:'chart'},{id:'settings',label:'Ajustes',icon:'settings'}];
const navActive=m=>view===m.id||(m.id==='lessons'&&view==='lesson');
const navButton=(m,mobile=false)=>`<button type="button" class="${mobile?'mobile-item':'nav-btn'} ${navActive(m)?'active':''}" data-action="navigate" data-view="${m.id}" aria-label="${m.label}" ${navActive(m)?'aria-current="page"':''}>${icon(m.icon)}<span>${m.label}</span></button>`;
function subjPct(s){const items=ALL_TOPICS.filter(t=>t.subject===s.id);return scorePct(items.reduce((a,t)=>a+getStatus(t.id),0),items.length*3)}
function totalPct(){return scorePct(ALL_TOPICS.reduce((a,t)=>a+getStatus(t.id),0),ALL_TOPICS.length*3)}
function topicsDone(){return ALL_TOPICS.filter(t=>getStatus(t.id)>=2).length}
function studyMinutes(){return state.sessions.reduce((a,x)=>a+Number(x.minutes||0),0)}
function weeklyMinutes(){const cutoff=Date.now()-7*86400000;return state.sessions.filter(x=>new Date(x.date).getTime()>cutoff).reduce((a,x)=>a+Number(x.minutes||0),0)}
function avgQuiz(){return state.runs.length?Math.round(state.runs.reduce((a,r)=>a+(r.correct/r.total*100),0)/state.runs.length):null}
// Distribuição rotativa: nos 5 dias padrão, as 10 disciplinas aparecem a cada semana.
// Com outra quantidade de dias, a fila continua entre semanas sem esquecer matérias.
const SUBJECT_CYCLE=['ctb','const','penal','port','adm','dh','rlm','tic','reg','mun'];
const REVIEW_GAPS=[1,3,7,14,30,60];
function dateKeyFrom(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
function offsetDate(key,days){const [y,m,d]=key.split('-').map(Number);const dt=new Date(y,m-1,d+days,12);return dateKeyFrom(dt);}
function todayDone(){return getTasks().filter(t=>state.doneTasks[doneKey(t)]).length;}
function subjectsOn(date){
  const days=[...new Set(state.days)].sort((a,b)=>a-b);
  if(!days.includes(date.getDay()))return [];
  const dayIndex=days.indexOf(date.getDay());
  const monday=new Date(date.getFullYear(),date.getMonth(),date.getDate()-(date.getDay()+6)%7,12);
  const week=Math.round((Date.UTC(monday.getFullYear(),monday.getMonth(),monday.getDate())-Date.UTC(2025,0,6))/604800000);
  const start=(((week*days.length+dayIndex)*2)%SUBJECT_CYCLE.length+SUBJECT_CYCLE.length)%SUBJECT_CYCLE.length;
  const result=[SUBJECT_CYCLE[start],SUBJECT_CYCLE[(start+1)%SUBJECT_CYCLE.length]];
  return state.weak.includes(result[1])&&!state.weak.includes(result[0])?result.reverse():result;
}
function reviewDue(key=todayKey()){
  return ALL_TOPICS.filter(t=>getStatus(t.id)>0&&(!state.reviews[t.id]||!state.reviews[t.id].dueAt||state.reviews[t.id].dueAt<=key))
    .sort((a,b)=>(state.reviews[a.id]?.dueAt||'0000').localeCompare(state.reviews[b.id]?.dueAt||'0000')||a.order-b.order);
}
function scheduleFirstReview(topic){
  if(!topic||!getTopic(topic)||state.reviews[topic])return;
  state.reviews[topic]={steps:0,dueAt:offsetDate(todayKey(),1),lastReviewedAt:null};
}
function confirmReview(topic){
  if(!topic||!getTopic(topic))return;
  const previous=state.reviews[topic]||{steps:0};
  const steps=Math.min(5,Number(previous.steps||0)+1);
  state.reviews[topic]={steps,dueAt:offsetDate(todayKey(),REVIEW_GAPS[steps]),lastReviewedAt:new Date().toISOString()};
  if(getStatus(topic)<2)state.topicState[topic]=2;
}
function nextTopic(subId){
  return ALL_TOPICS.filter(t=>t.subject===subId).sort((a,b)=>getStatus(a.id)-getStatus(b.id)||a.order-b.order)[0];
}
function buildTasks(date){
  const chosen=subjectsOn(date);
  if(!chosen.length)return [];
  const minutes=state.minutes;
  // Mantém 25% para recordação/prática e distribui o restante pelos
  // pesos OFICIAIS das duas disciplinas, com um mínimo pedagógico de 34%.
  // Assim Trânsito (25 pts) recebe mais tempo sem negligenciar as de 5 pts.
  const studyBudget=Math.max(10,Math.round(minutes*.75));
  const w1=getSubject(chosen[0]).pts,w2=getSubject(chosen[1]).pts;
  const share=Math.max(.34,Math.min(.66,w1/(w1+w2)));
  const m1=Math.max(5,Math.round(studyBudget*share)),m2=studyBudget-m1;
  const s1=nextTopic(chosen[0]),s2=nextTopic(chosen[1]);
  const due=reviewDue(dateKeyFrom(date)).find(t=>t.id!==s1?.id&&t.id!==s2?.id);
  return [
    {id:'a',type:'study',minutes:m1,title:s1?.title||'Estudo orientado',subject:chosen[0],topic:s1?.id||null,kicker:'Aprender'},
    {id:'b',type:'study',minutes:m2,title:s2?.title||'Estudo orientado',subject:chosen[1],topic:s2?.id||null,kicker:'Avançar'},
    due?{id:'c',type:'review',minutes:minutes-m1-m2,title:due.title,subject:due.subject,topic:due.id,kicker:'Revisão pendente'}:
      {id:'c',type:'quiz',minutes:minutes-m1-m2,title:'Mini simulado de fixação',subject:'quiz',topic:null,kicker:'Praticar'}
  ];
}
function getTasks(){
  const key=todayKey();
  if(state.dailyPlans[key]&&Array.isArray(state.dailyPlans[key].tasks))return state.dailyPlans[key].tasks;
  const tasks=buildTasks(new Date());
  // Mantém a referência das tarefas concluídas antes da migração de versão.
  for(const task of tasks){
    const taskKey=key+':'+task.id;
    if(!state.doneTasks[taskKey])continue;
    const old=state.sessions.findLast(s=>s.task===taskKey);
    if(old){task.topic=old.topic||task.topic;task.title=old.label||task.title;task.minutes=Number(old.minutes)||task.minutes;if(task.id==='c'&&!old.topic)task.type='quiz';}
  }
  state.dailyPlans[key]={tasks,createdAt:new Date().toISOString()};
  const keys=Object.keys(state.dailyPlans).sort();
  keys.slice(0,Math.max(0,keys.length-120)).forEach(k=>delete state.dailyPlans[k]);
  store();
  return tasks;
}
function doneKey(t){return todayKey()+':'+t.id;}
function notifications(){return ''}
function render(){clockSync622();document.body.classList.toggle('reader-workspace',view==='lesson');if(view!=='lesson'&&readerFocus){readerFocus=false;readerExitNative();}document.body.classList.toggle('light',state.theme==='light');applyDarkPreset();document.documentElement.style.setProperty('--font-size',state.font+'px');
let name={contests:'Central de concursos',today:'Seu plano de hoje',edital:'Cobertura do edital',lessons:'Biblioteca de aulas',questions:'Área de questões',review:'Revisão inteligente',progress:'Diagnóstico de evolução',settings:'Sua rotina de estudos',lesson:'Aula orientada'}[view]||'Rota Study';
$('#app').innerHTML=`<div class="app-shell"><aside class="sidebar"><a class="brand" href="#inicio" data-action="navigate" data-view="contests"><span class="logo">R<span class="logo-dot">.</span></span><span><b>rota study</b><small>PREPARAÇÃO INTELIGENTE</small></span></a><span class="side-label">ESPAÇO DE ESTUDO</span><nav class="nav">${MENU.map(x=>navButton(x)).join('')}</nav><div class="side-bottom"><div class="track-tag"><span class="track-dot"></span><span class="track-copy"><strong>GCM Parnaíba</strong><small>IGEDUC · 2027</small></span></div><div class="footnote">Protótipo independente.<br>Seu progresso fica neste dispositivo.</div></div></aside><main class="main"><header class="topbar"><div class="topbar-desktop-title"><span class="eyebrow">${name}</span><span class="date">${cap(dateNice())}</span></div><div class="mobile-header"><span class="logo">R<span class="logo-dot">.</span></span><strong>rota study</strong></div><div class="top-actions">${view==='questions'||view==='review'?clockTimerMarkup622():''}<button class="top-quick contest-hub-quick" data-action="navigate" data-view="contests" aria-label="Central de concursos" title="Central de concursos">${icon('target',17)}</button><span class="pill top-local">${icon('lock',13)} Armazenamento local</span><button class="top-quick" data-action="navigate" data-view="settings" title="Abrir ajustes" aria-label="Abrir ajustes">${icon('settings',17)}</button></div></header><div class="view">${view==='contests'?renderContests():view==='today'?renderToday():view==='edital'?renderEdital():view==='lessons'?renderLessons():view==='questions'?renderQuestions():view==='review'?renderFlashcards():view==='progress'?renderProgress():view==='lesson'?renderLesson():renderSettings()}<div class="footer-note">ROTA STUDY · V64.0 · Seu espaço de estudo · ${new Date().getFullYear()}<br>Conteúdo em expansão: aulas e treinos temáticos com referências; simulados mistos ainda demonstrativos. Consulte fontes oficiais.</div></div></main></div><nav class="mobile-nav" aria-label="Navegação principal">${MENU.filter(x=>!['settings','contests'].includes(x.id)).map(x=>navButton(x,true)).join('')}</nav>${modalTopic?renderTopicModal():''}`;
 snipClear();syncReaderFocus();if(view==='lesson'){readerAppearance();paintSnips();}clockUpdateDisplay622();
}
function renderToday(){
  const tasks=getTasks(),completed=tasks.filter(t=>state.doneTasks[doneKey(t)]).length,qavg=avgQuiz(),due=reviewDue();
  const isRest=!tasks.length,planned=tasks.reduce((sum,t)=>sum+t.minutes,0);
  return `<div class="today-intro"><div><span class="kicker">${escapeHtml(cap(dateNice()))} · ORGANIZAÇÃO PESSOAL</span><h1 class="section-title">Seu plano para hoje.</h1><p class="lead">Um passo de cada vez, com tempo reservado para aprender, praticar e revisar.</p></div><button class="btn secondary small today-config" data-action="navigate" data-view="settings">${icon('settings',15)} Ajustar rotina</button></div>
<div class="today-summary panel flat"><div class="summary-progress"><div class="space"><div><span class="summary-eyebrow">SEU DIA</span><h2>${isRest?'Hoje é seu dia de descanso.':`Você tem ${planned} minutos planejados.`}</h2><p>${isRest?'Seu cronograma respeita os dias de estudo escolhidos. Você pode fazer uma revisão opcional.':completed===tasks.length?'Todas as metas foram concluídas. Bom trabalho!':`Você concluiu ${completed} de ${tasks.length} blocos. Priorize um de cada vez.`}</p></div><div class="summary-count"><strong>${completed}<span>/${tasks.length}</span></strong><small>metas</small></div></div><div class="progress-track summary-bar"><div class="progress-fill" style="width:${tasks.length?Math.round(completed/tasks.length*100):0}%"></div></div></div></div>
${state.onboardingDone?'':`<div class="setup-banner"><span>${icon('info',17)} A rotina inicial pode ser ajustada às suas dificuldades e horários.</span><button class="inline-link" data-action="navigate" data-view="settings">Personalizar ${icon('arrow',14)}</button></div>`}
<div class="quick-stats"><div class="panel stat compact-stat"><span>Unidades estudadas</span><strong class="accent">${totalPct()}%</strong><small>${topicsDone()} de ${ALL_TOPICS.length} tópicos revisados</small></div><div class="panel stat compact-stat"><span>Tempo monitorado hoje</span><strong>${clockFormat622(clockTotal622(x=>x.day===todayKey()))}</strong><small>Registro automático de atividade</small></div><div class="panel stat compact-stat"><span>Aproveitamento</span><strong>${qavg===null?'—':qavg+'%'}</strong><small>${state.runs.length} testes realizados</small></div></div>
${clockToday622(planned)}<div class="grid two today-columns"><section id="daily" class="panel flat daily-panel"><div class="space wrap"><div><span class="kicker">ROTINA</span><h2 class="h2">Metas de hoje</h2></div><span class="quiet-tag">${completed}/${tasks.length} concluídas</span></div><div class="daily-list">${tasks.length?tasks.map((t,n)=>{const done=!!state.doneTasks[doneKey(t)],subj=getSubject(t.subject);return `<div class="task ${done?'done':''}"><button class="task-check" data-action="toggle-task" data-task="${t.id}" aria-label="${done?'Desmarcar':'Concluir'} meta ${t.id}" title="${t.type==='quiz'?'Simulado: concluir ao finalizar as questões':'Marcar como concluída'}">${icon('check',14)}</button><div class="task-main"><span class="task-overline">BLOCO ${String(n+1).padStart(2,'0')} · ${escapeHtml(t.kicker)}</span><strong>${escapeHtml(t.title)}</strong><span class="meta">${t.minutes} minutos previstos${subj?' · '+escapeHtml(subj.short):''}</span></div><button class="btn small secondary task-cta" data-action="${t.type==='quiz'?'start-quiz':'open-topic'}" ${t.topic?'data-topic="'+t.topic+'"':''} ${t.type==='quiz'?'data-task="'+t.id+'"':''} data-count="10">${t.type==='quiz'?'Começar':'Abrir'} ${icon('arrow',13)}</button></div>`}).join(''):`<p class="caption">Sem metas obrigatórias hoje. Descanse ou faça uma revisão curta, se desejar.</p>`}</div><p class="caption panel-footnote">A conclusão de metas não adiciona minutos previstos ao tempo monitorado. ${tasks.length?'Alterações no plano são aplicadas a partir do dia seguinte.':''}</p></section>
<section class="panel flat coverage-panel"><div class="space wrap"><div><span class="kicker">REVISÃO</span><h2 class="h2">Recordação espaçada</h2></div><span class="quiet-tag">${due.length} pendente${due.length===1?'':'s'}</span></div>${due.length?`<p class="caption" style="margin:12px 0 16px">Reveja o que estudou antes de seguir para novos assuntos.</p><div class="review-mini">${due.slice(0,3).map(t=>`<button type="button" class="review-row" data-action="open-topic" data-topic="${t.id}"><span><strong>${escapeHtml(t.title)}</strong><small>${escapeHtml(getSubject(t.subject).short)}</small></span>${icon('chevron',16)}</button>`).join('')}</div>`:`<div class="review-empty">${icon('check',18)} Nenhuma revisão vencida. Os tópicos estudados serão agendados automaticamente.</div>`}<p class="caption panel-footnote">Revisões de tópicos e flashcards têm filas próprias. Avalie sua recordação para ajustar os intervalos.</p><button class="btn secondary block" data-action="navigate" data-view="review">Revisar flashcards · ${flashcardDueCount()} disponíveis ${icon('arrow',14)}</button><button class="inline-link" data-action="refresh-plan">${icon('calendar',14)} Replanejar hoje</button></section></div>
<div class="bottom-strip"><div><span class="kicker">COBERTURA</span><h2 class="h2">Dez disciplinas em rotação</h2><p class="caption">Os seus dias disponíveis determinam a ordem dos assuntos. Com cinco dias por semana, todas as disciplinas aparecem no plano semanal.</p></div><button class="btn secondary" data-action="navigate" data-view="edital">Ver edital ${icon('arrow',15)}</button></div>`;
}
function renderEdital(){
  const selected=SUBJECTS.find(s=>s.id===subjectFilter);
  const source=`<a href="${escapeHtml(EDITAL_REFERENCE.listing)}" target="_blank" rel="noopener noreferrer">Fonte oficial · IGEDUC ${icon('arrow',13)}</a>`;
  const pdf=`<a href="${escapeHtml(EDITAL_REFERENCE.pdf)}" target="_blank" rel="noopener noreferrer">Abrir Anexo II (PDF) ${icon('arrow',13)}</a>`;
  const intro=`<div class="kicker">GCM PARNAÍBA · EDITAL 001/2026</div><h1 class="section-title">Edital em estudo.</h1><p class="lead">Matriz de conteúdos conferida no edital da IGEDUC, com os assuntos divididos em unidades menores para orientar a rotina.</p>
  <section class="official-source panel flat"><div><span class="kicker">REFERÊNCIA DOCUMENTAL</span><strong>${escapeHtml(EDITAL_REFERENCE.name)}</strong><p class="caption">${escapeHtml(EDITAL_REFERENCE.annex)} · Conferência em ${escapeHtml(lawDate(EDITAL_REFERENCE.verified))}. Verifique eventuais retificações na banca.</p></div><div class="source-actions">${source}${pdf}</div></section>`;
  if(!selected){
    const rows=SUBJECTS.map(s=>{
      const pct=subjPct(s);
      return `<button type="button" class="discipline-card" data-action="filter-subject" data-id="${s.id}" aria-label="Ver tópicos de ${escapeHtml(s.name)}"><span class="symbol" aria-hidden="true">${escapeHtml(s.icon)}</span><span class="discipline-info"><strong>${escapeHtml(s.name)}</strong><small>${s.q} questões · ${s.pts.toLocaleString('pt-BR')} pontos · ${s.topics.length} unidades de estudo</small><span class="progress-track slim" aria-label="Progresso de ${escapeHtml(s.name)}"><span class="progress-fill" style="width:${pct}%"></span></span></span><span class="discipline-end"><b>${pct}%</b>${icon('chevron',16)}</span></button>`;
    }).join('');
    return intro+`<section class="exam-score panel flat"><div><span class="kicker">PROVA OBJETIVA · MATRIZ OFICIAL</span><div class="exam-numbers"><span><strong>60</strong><small>questões</small></span><span><strong>100</strong><small>pontos</small></span><span><strong>60</strong><small>mínimo exigido</small></span></div></div><p class="caption">30 questões de Conhecimentos Gerais (35 pontos) e 30 de Conhecimentos Específicos (65 pontos). Cada questão tem cinco alternativas; os pesos variam por disciplina.</p></section>
    <div class="section-row"><div><span class="kicker">COBERTURA DAS 10 DISCIPLINAS</span><h2 class="h2">Escolha a matéria para ver os assuntos.</h2></div><span class="quiet-tag">${ALL_TOPICS.length} unidades</span></div>
    <div class="discipline-list">${rows}</div><div class="alert" style="margin-top:15px"><b>Como contar o progresso:</b> a quantidade de unidades é uma divisão pedagógica, não o número de tópicos publicado pela IGEDUC. As ${Object.values(BASE_TOPIC_COUNTS).reduce((a,b)=>a+b,0)} unidades antigas foram mantidas com seus identificadores; os detalhamentos novos complementam a cobertura. O avanço percentual pode diminuir ao ampliar o mapa, sem apagar seu histórico.</div>`;
  }
  const detail=selected.topics.map((title,i)=>{
    const t=ALL_TOPICS.find(t=>t.subject===selected.id&&t.order===i);
    const st=getStatus(t.id);
    return `<div class="topic-row"><span class="topic-no">${(i<n?String(i+1).padStart(2,'0'):'•')}</span><div class="topic-mid"><strong>${escapeHtml(title)}</strong><div class="caption">${escapeHtml(statuses[st])} · ${t.origin==='annex-detail'?'Desdobramento do Anexo II':'Mapa original preservado'}</div></div><button class="btn secondary small" data-action="open-topic" data-topic="${escapeHtml(t.id)}" aria-label="Abrir ${escapeHtml(title)}">${icon('chevron',14)}</button></div>`;
  }).join('');
  return intro+`<button class="btn secondary small" data-action="filter-subject" data-id="all" style="margin-top:18px">${icon('back',15)} Todas as disciplinas</button>
    <section class="panel flat subject-detail"><div class="space wrap"><div><span class="kicker">CONTEÚDO PROGRAMÁTICO</span><h2 class="h2">${escapeHtml(selected.name)}</h2><p class="caption">${selected.q} questões · ${selected.pts.toLocaleString('pt-BR')} pontos · ${selected.topics.length} unidades</p></div><strong class="subject-pct">${subjPct(selected)}%</strong></div>
    <div class="progress-track" style="margin:16px 0"><div class="progress-fill" style="width:${subjPct(selected)}%"></div></div>
    <div class="alert"><b>Como estudar:</b> marque o nível de domínio depois de estudar, resolver questões e revisar. Cada item abre um espaço para anotações. Consulte sempre a fonte oficial vinculada acima.</div>
    <div class="topic-list">${detail}</div></section>`;
}
function lessonForTopic(id){return (typeof LESSONS!=='undefined'&&LESSONS[id])||null;}
const TOPIC_LESSON_LINKS={...(typeof COURSE_V56==='undefined'?{}:COURSE_V56.topicLinks),...(typeof PORT_V55_TOPIC_LINKS==='undefined'?{}:PORT_V55_TOPIC_LINKS),'ctb:10':'ctb:0','ctb:11':'ctb:0','ctb:12':'ctb:0','ctb:14':'ctb:9','ctb:15':'ctb:2','ctb:17':'ctb:6','ctb:18':'ctb:5','ctb:19':'ctb:6','ctb:20':'ctb:7','adm:8':'adm:0','adm:11':'adm:2','adm:9':'adm:4','adm:10':'adm:4','adm:14':'adm:13','adm:5':'adm:12','adm:16':'adm:6','const:7':'const:0','const:8':'const:1','const:9':'const:1','const:10':'const:1','const:11':'const:2','const:12':'const:6','const:13':'const:3','const:14':'const:3','const:15':'const:4','const:16':'const:5','penal:8':'penal:0','penal:9':'penal:1','penal:10':'penal:2','penal:11':'penal:1'};
function relatedLessonForTopic(id){return lessonForTopic(id)||lessonForTopic(TOPIC_LESSON_LINKS[id]);}
function relatedLessonsForTopic(id){const bundles={'mun:5':['mun:9','mun:10'],'adm:5':['adm:12','adm:13','adm:15'],'penal:3':['penal:3','penal:13','penal:31','penal:15','penal:30'],'penal:13':['penal:3','penal:13','penal:31'],'penal:15':['penal:15','penal:30'],'penal:4':['penal:18','penal:19'],'penal:5':['penal:23','penal:25'],'penal:6':['penal:26','penal:24'],'penal:7':['penal:29'],'penal:10':['penal:1','penal:2']};return bundles[id]?bundles[id].map(lessonForTopic).filter(Boolean):[relatedLessonForTopic(id)].filter(Boolean);}

/* Biblioteca: sequência pedagógica separada da numeração estável do edital. */
function lessonOrder(a,b){
 const order=typeof LESSON_SEQUENCE==='undefined'?[]:LESSON_SEQUENCE[getTopic(a.id)?.subject]||[];
 const rank=l=>{const i=order.indexOf(l.id);return i<0?1000+(getTopic(l.id)?.order??0):i;};
 return rank(a)-rank(b);
}
function libraryText(x){return String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
function renderLessons(){
 const all=typeof LESSONS==='undefined'?[]:Object.values(LESSONS);
 const base=SUBJECTS.map(s=>({s,items:all.filter(l=>getTopic(l.id)?.subject===s.id).sort(lessonOrder)})).filter(g=>g.items.length);
 const started=l=>readerDone(l)>0||readingPage(l)>0||getStatus(l.id)>0;
 const finished=l=>readerDone(l)===l.chapters.length;
 const search=libraryText(readerLibraryQuery.trim());
 const matches=l=>(!readerFavoritesOnly||lessonReader(l).favorite)&&
  (readerLibraryStatus==='all'||readerLibraryStatus==='new'&&!started(l)||readerLibraryStatus==='progress'&&started(l)&&!finished(l)||readerLibraryStatus==='done'&&finished(l))&&
  (!search||libraryText(l.title+' '+l.subtitle+' '+l.chapters.map(c=>c.title).join(' ')).includes(search));
 const groups=base.filter(g=>readerLibrarySubject==='all'||g.s.id===readerLibrarySubject).map(g=>({...g,visible:g.items.filter(matches)})).filter(g=>g.visible.length);
 const item=(l,index)=>{
  const stat=getStatus(l.id),count=QUIZ_BANK.filter(q=>q.lessonId===l.id).length,last=state.runs.filter(r=>r.lessonId===l.id).slice(-1)[0],done=readerDone(l),percent=Math.round(done/l.chapters.length*100);
  return `<article class="lesson-list-item"><div class="library-lesson-number">${String(index+1).padStart(2,'0')}</div><div class="lesson-list-copy"><div class="lesson-list-meta"><span>${icon('clock',14)} ${l.minutes} min</span><span>${l.chapters.length} capítulos</span><span>${count} questões</span><span class="lesson-status ${started(l)?'is-started':''}">${finished(l)?'Leitura concluída':started(l)?'Em andamento':'Não iniciada'}</span></div><h3>${escapeHtml(l.title)}</h3><p>${escapeHtml(l.subtitle)}</p><div class="library-progress-line"><progress max="100" value="${percent}" aria-label="Progresso de leitura"></progress><small class="caption">${done}/${l.chapters.length}${lessonReader(l).favorite?' · Favorita':''}</small></div>${last?`<small class="caption">Último treino: ${last.correct}/${last.total} acertos</small>`:''}</div><div class="lesson-list-actions"><button class="btn secondary" data-action="open-lesson" data-lesson="${escapeHtml(l.id)}">${finished(l)?'Revisar':started(l)?'Continuar':'Estudar'} ${icon('arrow',14)}</button><button class="btn ghost small" data-action="lesson-quiz" data-lesson="${escapeHtml(l.id)}">Questões ${icon('quiz',14)}</button></div></article>`;
 };
 const card=g=>{const complete=g.items.filter(finished).length;return `<button class="library-subject ${readerLibrarySubject===g.s.id?'selected':''}" data-action="reader-library-subject" data-subject="${g.s.id}" aria-pressed="${readerLibrarySubject===g.s.id}"><span class="library-subject-name"><span>${escapeHtml(g.s.icon)}</span>${escapeHtml(g.s.name)}</span><small>${g.items.length} aulas · ${complete} concluídas</small><progress max="${g.items.length}" value="${complete}" aria-label="Aulas concluídas"></progress></button>`;};
 const totalQ=QUIZ_BANK.filter(q=>q.lessonId&&all.some(l=>l.id===q.lessonId)).length;
 return `<div class="lesson-library"><div class="kicker">BIBLIOTECA DE ESTUDOS</div><h1 class="section-title">Aulas</h1><p class="lead">Escolha uma disciplina e siga a sequência de aprendizagem.</p><section class="panel flat lesson-library-summary"><div><strong>${all.length}</strong><small>Aulas disponíveis</small></div><div><strong>${all.filter(finished).length}/${all.length}</strong><small>Leituras concluídas</small></div><div><strong>${totalQ}</strong><small>Questões temáticas</small></div></section>${["all","mun"].includes(readerLibrarySubject)?'<p class="lesson-note">Legislação Municipal: o bloco da Lei nº 1.366/1992 (deveres, proibições, responsabilidades e disciplina) permanece pendente de texto integral.</p>':''}<div class="library-subject-head"><h2>Disciplinas</h2><button class="btn ghost small" data-action="reader-library-subject" data-subject="all" aria-pressed="${readerLibrarySubject==='all'}">Todas as disciplinas</button></div><div class="library-subject-grid">${base.map(card).join('')}</div><div class="reader-library-filter"><label class="library-search"><span class="caption">Buscar aula ou assunto</span><input id="library-search" data-action="reader-library-search" type="search" value="${escapeHtml(readerLibraryQuery)}" placeholder="Ex.: poder de polícia"></label><label class="library-status"><span class="caption">Situação</span><select data-action="reader-library-status">${[['all','Todas'],['new','Não iniciadas'],['progress','Em andamento'],['done','Concluídas']].map(([v,t])=>`<option value="${v}" ${readerLibraryStatus===v?'selected':''}>${t}</option>`).join('')}</select></label><button class="btn secondary small" data-action="reader-filter-favorites" aria-pressed="${readerFavoritesOnly}">${icon('bookmark',15)} ${readerFavoritesOnly?'Somente favoritas ✓':'Favoritas'}</button><button class="btn ghost small" data-action="reader-library-reset">Limpar filtros</button></div><div id="library-results">${groups.map(g=>`<details class="panel flat lesson-group library-group" ${readerLibrarySubject!=='all'||search||readerFavoritesOnly||readerLibraryStatus!=='all'?'open':''}><summary class="lesson-group-head"><div><h2>${escapeHtml(g.s.name)}</h2><p class="caption">${g.visible.length} de ${g.items.length} aulas · ${g.items.filter(finished).length} concluídas</p></div><span class="caption">${g.visible.reduce((n,l)=>n+l.minutes,0)} min · abrir</span></summary><div class="library-group-items">${g.visible.map(l=>item(l,g.items.indexOf(l))).join('')}</div></details>`).join('')}${!groups.length?'<div class="alert">Nenhuma aula corresponde aos filtros.</div>':''}</div><p class="caption lesson-library-note">Conteúdo em expansão · ${base.length} de ${SUBJECTS.length} disciplinas com aulas. <button class="btn ghost small" data-action="navigate" data-view="edital">Consultar meu edital ${icon('arrow',13)}</button>.</p></div>`;
}


/* Leitor interno: conteúdo original preservado, formatação segura e posição por aula. */
const READING_TERMS=['capacidade psicomotora alterada','alteração da capacidade psicomotora','multa multiplicada por dez','suspensão do direito de dirigir por 12 meses','detenção de seis meses a três anos','direito à contraprova','pelo menos dois sinais','ao menos dois sinais','competência privativa','competências privativas','listas privativas','delegação por convênio','maioria absoluta','consulta pública','30 dias','120 dias','dois anos','CONTRAN','SENATRAN','CETRAN','CONTRANDIFE','JARI','PRF','RENACH','RENAVAM','RENAINF','pré-teste','art. 165-A','art. 165','art. 306','art. 277','art. 24-A','art. 24','art. 22','art. 25'];
const READING_REFERENCES={
 'penal:0':[{"label":"Legalidade","chapter":0,"paragraphs":[0,1,2]},{"label":"Sucessão de leis","chapter":1,"paragraphs":[0,1,2]},{"label":"Tempo e ultratividade","chapter":2,"paragraphs":[0,1,2]},{"label":"Territorialidade e ubiquidade","chapter":3,"paragraphs":[0,1,2]},{"label":"Extraterritorialidade","chapter":4,"paragraphs":[0,1,2]}],
 'penal:1':[{"label":"Estrutura analítica","chapter":0,"paragraphs":[0,1,2]},{"label":"Causalidade e omissão","chapter":1,"paragraphs":[0,1,2]},{"label":"Dolo e culpa","chapter":2,"paragraphs":[0,1,2]},{"label":"Consumação e tentativa","chapter":3,"paragraphs":[0,1,2]},{"label":"Desistência e arrependimentos","chapter":4,"paragraphs":[0,1,2]},{"label":"Erros e imputabilidade","chapter":5,"paragraphs":[0,1,2]}],
 'const:5':[{"label":"Estrutura constitucional","chapter":0,"paragraphs":[0,1,2]},{"label":"Órgãos federais","chapter":1,"paragraphs":[0,1,2]},{"label":"Órgãos estaduais e penais","chapter":2,"paragraphs":[0,1,2]},{"label":"Guardas e jurisprudência","chapter":3,"paragraphs":[0,1,2]},{"label":"Segurança viária","chapter":4,"paragraphs":[0,1,2]},{"label":"Cooperação e direitos fundamentais","chapter":5,"paragraphs":[0,1,2]}],
 'const:3':[{"label":"Federação e vedações","chapter":0,"paragraphs":[0,1,2]},{"label":"Competências da União","chapter":1,"paragraphs":[0,1,2]},{"label":"Competência comum","chapter":2,"paragraphs":[0,1,2]},{"label":"Competência concorrente","chapter":3,"paragraphs":[0,1,2]},{"label":"Lei Orgânica","chapter":4,"paragraphs":[0,1,2]},{"label":"Atribuições e contas municipais","chapter":5,"paragraphs":[0,1,2]}],
 'const:4':[{"label":"Ingresso","chapter":0,"paragraphs":[0,1,2]},{"label":"Remuneração","chapter":1,"paragraphs":[0,1,2]},{"label":"Acumulação","chapter":2,"paragraphs":[0,1,2]},{"label":"Mandatos e regimes","chapter":3,"paragraphs":[0,1,2]},{"label":"Previdência e readaptação","chapter":4,"paragraphs":[0,1,2]},{"label":"Estabilidade","chapter":5,"paragraphs":[0,1,2]},{"label":"Controle e responsabilidade","chapter":6,"paragraphs":[0,1,2]}],
 'const:2':[{"label":"Nacionalidade originária e derivada","chapter":0,"paragraphs":[0,1,2]},{"label":"Naturalização e cargos privativos","chapter":1,"paragraphs":[0,1,2]},{"label":"Perda da nacionalidade e símbolos","chapter":2,"paragraphs":[0,1,2]},{"label":"Sufrágio e participação","chapter":3,"paragraphs":[0,1,2]},{"label":"Elegibilidade","chapter":4,"paragraphs":[0,1,2]},{"label":"Inelegibilidades e militares","chapter":5,"paragraphs":[0,1,2]},{"label":"Restrições e anterioridade","chapter":6,"paragraphs":[0,1,2]}],
 'const:6':[{"label":"Instrumentos de proteção","chapter":0,"paragraphs":[0,1,2]},{"label":"Habeas corpus","chapter":1,"paragraphs":[0,1,2]},{"label":"Habeas data","chapter":2,"paragraphs":[0,1,2]},{"label":"Mandado de segurança","chapter":3,"paragraphs":[0,1,2]},{"label":"Mandado de injunção","chapter":4,"paragraphs":[0,1,2]},{"label":"Ação popular","chapter":5,"paragraphs":[0,1,2]}],
 'const:0':[{"label":"Forma federativa","chapter":0,"paragraphs":[0,1,2]},{"label":"Fundamentos","chapter":1,"paragraphs":[0,1,2]},{"label":"Soberania popular e Poderes","chapter":2,"paragraphs":[0,1,2]},{"label":"Objetivos fundamentais","chapter":3,"paragraphs":[0,1,2]},{"label":"Relações internacionais","chapter":4,"paragraphs":[0,1,2]}],
 'const:1':[{"label":"Titularidade e aplicação","chapter":0,"paragraphs":[0,1,2]},{"label":"Legalidade e igualdade","chapter":1,"paragraphs":[0,1,2]},{"label":"Liberdades","chapter":2,"paragraphs":[0,1,2]},{"label":"Privacidade e domicílio","chapter":3,"paragraphs":[0,1,2]},{"label":"Propriedade e acesso à Justiça","chapter":4,"paragraphs":[0,1,2]},{"label":"Garantias processuais","chapter":5,"paragraphs":[0,1,2]},{"label":"Prisão e custódia","chapter":6,"paragraphs":[0,1,2]},{"label":"Direitos sociais","chapter":7,"paragraphs":[0,1,2]}],
 'adm:15':[{"label":"Fundamento constitucional","chapter":0,"paragraphs":[0,1,2]},{"label":"Risco administrativo e excludentes","chapter":1,"paragraphs":[0,1,2]},{"label":"Omissões e proteção","chapter":2,"paragraphs":[0,1,2]},{"label":"Prestadoras e terceiros","chapter":3,"paragraphs":[0,1,2]},{"label":"Direito de regresso","chapter":4,"paragraphs":[0,1,2]},{"label":"Segurança pública","chapter":5,"paragraphs":[0,1,2]}],
 'adm:6':[{"label":"Natureza e princípios","chapter":0,"paragraphs":[0,1,2]},{"label":"Competências","chapter":1,"paragraphs":[0,1,2,3]},{"label":"Organização e carreira","chapter":2,"paragraphs":[0,1,2]},{"label":"Investidura e formação","chapter":3,"paragraphs":[0,1,2]},{"label":"Controle e conduta","chapter":4,"paragraphs":[0,1,2]},{"label":"Prerrogativas e vedações","chapter":5,"paragraphs":[0,1,2]}],
 'adm:12':[{"label":"Conceito e titularidade","chapter":0,"paragraphs":[0,1,2]},{"label":"Prestação e delegação","chapter":1,"paragraphs":[0,1,2]},{"label":"Classificações e regime","chapter":2,"paragraphs":[0,1,2]},{"label":"Serviço adequado e continuidade","chapter":3,"paragraphs":[0,1,2]},{"label":"Fiscalização e intervenção","chapter":4,"paragraphs":[0,1,2]},{"label":"Extinção e reversão","chapter":5,"paragraphs":[0,1,2]}],
 'adm:13':[{"label":"Titularidade","chapter":0,"paragraphs":[0,1,2]},{"label":"Classificação","chapter":1,"paragraphs":[0,1,2]},{"label":"Afetação e desafetação","chapter":2,"paragraphs":[0,1,2]},{"label":"Proteção patrimonial","chapter":3,"paragraphs":[0,1,2]},{"label":"Alienação","chapter":4,"paragraphs":[0,1,2]},{"label":"Uso privativo","chapter":5,"paragraphs":[0,1,2]}],
 'adm:4':[{"label":"Poderes e deveres","chapter":0,"paragraphs":[0,1,2]},{"label":"Hierarquia e disciplina","chapter":1,"paragraphs":[0,1,2]},{"label":"Regulamentação","chapter":2,"paragraphs":[0,1,2]},{"label":"Ciclo de polícia","chapter":3,"paragraphs":[0,1,2]},{"label":"Delegação e guardas municipais","chapter":4,"paragraphs":[0,1,2]},{"label":"Abuso de poder","chapter":5,"paragraphs":[0,1,2]}],
 'adm:7':[{"label":"Espécies de agentes","chapter":0,"paragraphs":[0,1,2]},{"label":"Cargo, emprego e função","chapter":1,"paragraphs":[0,1,2]},{"label":"Concurso e confiança","chapter":2,"paragraphs":[0,1,2]},{"label":"Contratação temporária","chapter":3,"paragraphs":[0,1,2]},{"label":"Estabilidade e responsabilidade","chapter":4,"paragraphs":[0,1,2]},{"label":"Guardas municipais","chapter":5,"paragraphs":[0,1,2]}],
 'adm:2':[{"label":"Conceito de ato administrativo","chapter":0,"paragraphs":[0,1,2]},{"label":"Elementos e vícios","chapter":1,"paragraphs":[0,1,2]},{"label":"Competência e delegação","chapter":2,"paragraphs":[0,1,2]},{"label":"Vinculação e motivação","chapter":3,"paragraphs":[0,1,2]},{"label":"Atributos","chapter":4,"paragraphs":[0,1,2]},{"label":"Classificação","chapter":5,"paragraphs":[0,1,2]}],
 'adm:3':[{"label":"Autotutela e controle","chapter":0,"paragraphs":[0,1,2]},{"label":"Anulação","chapter":1,"paragraphs":[0,1,2]},{"label":"Revogação","chapter":2,"paragraphs":[0,1,2]},{"label":"Convalidação","chapter":3,"paragraphs":[0,1,2]},{"label":"Decadência e segurança jurídica","chapter":4,"paragraphs":[0,1,2]},{"label":"Outras formas de extinção","chapter":5,"paragraphs":[0,1,2]}],
 'adm:0':[{"label":"Função administrativa","chapter":0,"paragraphs":[0,1,2]},{"label":"Legalidade e finalidade","chapter":1,"paragraphs":[0,1,2]},{"label":"Impessoalidade e moralidade","chapter":2,"paragraphs":[0,1,2]},{"label":"Publicidade e eficiência","chapter":3,"paragraphs":[0,1,2]},{"label":"Motivação e proporcionalidade","chapter":4,"paragraphs":[0,1,2]},{"label":"Autotutela","chapter":5,"paragraphs":[0,1,2]}],
 'adm:1':[{"label":"Órgãos e entidades","chapter":0,"paragraphs":[0,1,2]},{"label":"Desconcentração e descentralização","chapter":1,"paragraphs":[0,1,2]},{"label":"Autarquias","chapter":2,"paragraphs":[0,1,2]},{"label":"Fundações","chapter":3,"paragraphs":[0,1,2]},{"label":"Empresas estatais","chapter":4,"paragraphs":[0,1,2,3]},{"label":"Controle finalístico","chapter":5,"paragraphs":[0,1,2]}],
 'ctb:9':[{"label":"CTB — Abrangência","chapter":0,"paragraphs":[0,1,2]},{"label":"CTB — Vias terrestres","chapter":1,"paragraphs":[0,1,2]},{"label":"CTB — Responsabilidade","chapter":2,"paragraphs":[0,1,2]},{"label":"CTB — Cidadania","chapter":3,"paragraphs":[0,1,2]},{"label":"CTB — Educação","chapter":4,"paragraphs":[0,1,2]}],
 'ctb:13':[{"label":"CTB — Circulação de pedestres","chapter":0,"paragraphs":[0,1,2]},{"label":"CTB — Travessia","chapter":1,"paragraphs":[0,1,2]},{"label":"CTB — Bicicletas","chapter":2,"paragraphs":[0,1,2]},{"label":"CTB — Proteção dos usuários","chapter":3,"paragraphs":[0,1,2]}],
 'ctb:16':[{"label":"CTB — Classificação","chapter":0,"paragraphs":[0,1,2]},{"label":"CTB — Características e peso","chapter":1,"paragraphs":[0,1,2]},{"label":"CTB — Segurança","chapter":2,"paragraphs":[0,1,2]},{"label":"CTB — Equipamentos","chapter":3,"paragraphs":[0,1,2]},{"label":"CTB — Identificação","chapter":4,"paragraphs":[0,1,2]}],
 'ctb:7':[{label:'CTB — defesa e recurso inicial',chapter:0,paragraphs:[0,1,2]},{label:'CTB — efeito suspensivo e admissibilidade',chapter:1,paragraphs:[0,1,2]},{label:'CTB — pagamento e protocolo',chapter:2,paragraphs:[0,1,2]},{label:'CTB — segunda instância',chapter:3,paragraphs:[0,1,2]},{label:'CTB — prescrição e encerramento',chapter:4,paragraphs:[0,1,2]}],
 'ctb:21':[{label:'CTB — regras gerais',chapter:0,paragraphs:[0,1,2]},{label:'CTB — agravantes e socorro',chapter:1,paragraphs:[0,1,2]},{label:'CTB — homicídio e lesão culposos',chapter:2,paragraphs:[0,1,2]},{label:'CTB — omissão e afastamento',chapter:3,paragraphs:[0,1,2]},{label:'CTB — crimes de condução',chapter:4,paragraphs:[0,1,2]},{label:'CTB e STJ — crimes de perigo',chapter:5,paragraphs:[0,1,2]},{label:'CTB — fraude e substituição',chapter:6,paragraphs:[0,1,2]}],
 'ctb:5':[{label:'CTB — penalidades e advertência',chapter:0,paragraphs:[0,1,2]},{label:'CTB — advertência por escrito',chapter:1,paragraphs:[0,1,2]},{label:'CTB — suspensão por pontos e específica',chapter:2,paragraphs:[0,1,2,3]},{label:'CTB — cassação e reciclagem',chapter:3,paragraphs:[0,1,2]},{label:'CTB — medidas e retenção',chapter:4,paragraphs:[0,1,2]},{label:'CTB — remoção e depósito',chapter:5,paragraphs:[0,1,2,3]}],
 'ctb:6':[{label:'CTB — agente e competência',chapter:0,paragraphs:[0,1,2]},{label:'CTB — auto de infração',chapter:1,paragraphs:[0,1,2]},{label:'CTB — notificação de autuação',chapter:2,paragraphs:[0,1,2]},{label:'CTB — defesa e indicação',chapter:3,paragraphs:[0,1,2]},{label:'CTB — notificação da penalidade',chapter:4,paragraphs:[0,1,2]},{label:'CTB — notificações eletrônicas e pagamento',chapter:5,paragraphs:[0,1,2]}],
 'ctb:3':[{label:'CTB — registro e transferência',chapter:0,paragraphs:[0,1,2]},{label:'CTB — alterações cadastrais',chapter:1,paragraphs:[0,1,2]},{label:'CTB — licenciamento e porte',chapter:2,paragraphs:[0,1,2]},{label:'CTB — habilitação e PPD',chapter:3,paragraphs:[0,1,2]},{label:'CTB — categorias e atualização de 2026',chapter:4,paragraphs:[0,1,2,3]},{label:'CTB — exames e renovação',chapter:5,paragraphs:[0,1,2]}],
 'ctb:4':[{label:'CTB — conceito de infração',chapter:0,paragraphs:[0,1,2]},{label:'CTB — multas e pontuação',chapter:1,paragraphs:[0,1,2]},{label:'CTB — responsabilidade',chapter:2,paragraphs:[0,1,2]},{label:'CTB — segurança na condução',chapter:3,paragraphs:[0,1,2]},{label:'CTB — velocidade e sinalização',chapter:4,paragraphs:[0,1,2]},{label:'CTB — registro e licenciamento',chapter:5,paragraphs:[0,1,2]}],
 'ctb:1':[{label:'CTB — deveres e circulação',chapter:0,paragraphs:[0,1,2]},{label:'CTB — preferência e prioridade',chapter:1,paragraphs:[0,1,2,3]},{label:'CTB — manobras e ultrapassagem',chapter:2,paragraphs:[0,1,2,3]},{label:'CTB — luzes e cruzamentos',chapter:3,paragraphs:[0,1,2]},{label:'CTB — parada e usuários vulneráveis',chapter:4,paragraphs:[0,1,2]},{label:'CTB — classificação e velocidade',chapter:5,paragraphs:[0,1,2]},{label:'CTB — transporte e competições',chapter:6,paragraphs:[0,1,2]}],
 'ctb:2':[{label:'CTB — implantação e espécies',chapter:0,paragraphs:[0,1,2]},{label:'CTB — hierarquia',chapter:2,paragraphs:[0,1,2]},{label:'CTB — validade da sinalização',chapter:3,paragraphs:[0,1,2,3]},{label:'CTB — engenharia de tráfego',chapter:4,paragraphs:[0,1,2]},{label:'CTB — obras e interdições',chapter:5,paragraphs:[0,1,2]}],
 'ctb:8':[{label:'CTB — enquadramentos e consequências',chapter:0,paragraphs:[0,1,2]},{label:'CTB — procedimentos e prova',chapter:1,paragraphs:[0,1]},{label:'Resolução CONTRAN — síntese da regulamentação abordada',chapter:2,paragraphs:[0,1,2]}],
 'ctb:0':[{label:'CTB — composição do SNT',chapter:0,paragraphs:[0,2]},{label:'CTB — funções normativas e recursais',chapter:1,paragraphs:[0,1]},{label:'CTB — competências e delegação',chapter:4,paragraphs:[0,1,2,3]},{label:'CTB — atuação municipal',chapter:5,paragraphs:[0,1,2,3]}]
};
function readingPage(l){const n=Number(state.readingPositions?.[l.id]||0);return Number.isInteger(n)?Math.max(0,Math.min(l.chapters.length+1,n)):0;}
function readingText(value){
 const input=String(value??'');
 const escaped=READING_TERMS.map(t=>t.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g,'\\$&')).sort((a,b)=>b.length-a.length);
 const pattern=new RegExp('(?<![\\p{L}\\p{N}])(?:'+escaped.join('|')+')(?![\\p{L}\\p{N}-])','giu');
 let out='',last=0;for(const m of input.matchAll(pattern)){out+=escapeHtml(input.slice(last,m.index))+'<strong>'+escapeHtml(m[0])+'</strong>';last=m.index+m[0].length;}return out+escapeHtml(input.slice(last));
}
function readingParagraph(p){
 const note=/^(Atenção à unidade|Atenção|Distinga cuidadosamente|Exemplo|Outro exemplo|Nos enunciados|Leia primeiro o verbo do comando):/i.exec(p);
 return note?'<div class="reading-note"><span class="reading-note-label">'+escapeHtml(note[1])+'</span><p>'+readingText(p.slice(note[0].length).trim())+'</p></div>':'<p>'+readingText(p)+'</p>';
}

function lawArticleRefs(n){
 return (typeof LAW_ARTICLE_LINKS==='undefined'?[]:LAW_ARTICLE_LINKS[n.id]||[]).map(([key,num])=>{const norm=typeof LAW_TEXTS==='undefined'?null:LAW_TEXTS[key];const art=norm?.articles?.[num];return {key,num,norm,art};});
}
function lawDate(date){return /^\d{4}-\d{2}-\d{2}$/.test(date||'')?date.split('-').reverse().join('/'):date||'não informada';}
function lawKindLabel(kind){return ({article:'Texto integral do artigo',excerpt:'Verbetes selecionados do anexo',súmula:'Enunciado da súmula',tese:'Tese de repercussão geral'})[kind||'article']||'Texto de referência';}
function renderLawArticle(n,selection=null,expanded=false){
 const refs=lawArticleRefs(n).filter(r=>!selection||(r.key===selection.key&&String(r.num)===selection.num)),valid=refs.filter(r=>r.art&&r.norm);
 if(typeof LAW_DOCTRINE_IDS!=='undefined'&&LAW_DOCTRINE_IDS.includes(n.id))return '<div class="law-original"><span class="law-caption">CONCEITO DOUTRINÁRIO</span><p class="caption">Classificação de estudo, não redação literal de um dispositivo. O comentário e a referência legislativa abaixo servem de apoio; não há artigo único a transcrever.</p></div>';
 if(!valid.length)return '<div class="law-original"><span class="law-caption">DISPOSITIVO REFERENCIADO</span><p class="caption">Texto integral ainda não disponível nesta base local. O comentário abaixo é uma síntese; consulte a fonte específica quando necessário.</p>'+(n.excerpt?'<blockquote>'+escapeHtml(n.excerpt)+'</blockquote><small class="caption">Trecho parcial anteriormente selecionado</small>':'')+'</div>';
 const kinds=[...new Set(valid.map(r=>r.norm.kind||'article'))],heading=kinds.length===1?lawKindLabel(kinds[0]):'Textos de referência';
 return '<div class="law-original"><span class="law-caption">DISPOSITIVO REFERENCIADO · '+escapeHtml(heading.toUpperCase())+'</span><p class="caption">'+escapeHtml(n.article)+' · abra os cartões para consultar.</p>'+valid.map(({key,num,norm,art})=>'<details class="law-full-article"'+(expanded?' open':'')+'><summary><strong>'+escapeHtml(norm.kind&&norm.kind!=='article'?art.title:(key==='R1031'?'Res. 1.031/2026':key.startsWith('L')&&key!=='LINDB'?'Lei '+key.slice(1):key)+' · '+art.title)+'</strong><span class="caption">'+escapeHtml(lawKindLabel(norm.kind))+'</span></summary><div class="law-full-content"><p class="caption law-version">Coleta em '+escapeHtml(lawDate(art.retrieved||norm.retrieved))+' · origem: '+escapeHtml(art.origin||norm.origin||'Planalto, via LawCodex/br')+'. Alterações posteriores não estão automaticamente incluídas.</p>'+(art.notice?'<p class="law-version caption">'+escapeHtml(art.notice)+'</p>':'')+'<div class="law-verbatim">'+art.text.split(/\n{2,}/).map((p,i)=>'<p '+snipAttrs('l:'+key+':'+num+':'+i,norm.title+' · '+art.title)+'>'+escapeHtml(p)+'</p>').join('')+'</div><a class="reader-source-link" href="'+escapeHtml(norm.source)+'" target="_blank" rel="noopener noreferrer">Conferir fonte oficial '+icon('arrow',13)+'</a>'+(norm.alternateSources||[]).filter(src=>src.url!==norm.source&&src.url!==art.updateSource).map(src=>'<a class="reader-source-link" href="'+escapeHtml(src.url)+'" target="_blank" rel="noopener noreferrer">Fonte oficial alternativa · '+escapeHtml(src.label)+' '+icon('arrow',13)+'</a>').join('')+(art.updateSource?'<a class="reader-source-link" href="'+escapeHtml(art.updateSource)+'" target="_blank" rel="noopener noreferrer">Conferir atualização pontual '+icon('arrow',13)+'</a>':'')+'</div></details>').join('')+(valid.length!==refs.length?'<p class="caption">Há dispositivos adicionais ainda não importados.</p>':'')+'</div>';
}
function renderLawNotes(l,page=null){
 const all=typeof LAW_NOTES==='undefined'?[]:(LAW_NOTES[l.id]||[]),notes=page===null?all:all.filter(x=>x.chapter===page);
 if(!notes.length)return '';
 return '<section class="law-study"><div class="law-study-head"><h3>'+(page===null?'Dispositivos desta aula':'Legislação comentada neste capítulo')+'</h3><p class="caption">Lei seca local, separada dos comentários. Abra somente os artigos que desejar consultar.</p></div>'+notes.map(n=>'<details class="law-card" id="law-'+escapeHtml(n.id)+'"><summary><span class="law-card-title"><span class="law-art">'+escapeHtml(n.article)+'</span><strong>'+escapeHtml(n.title)+'</strong></span></summary><div class="law-card-body">'+(typeof LAW_DOCTRINE_IDS!=='undefined'&&LAW_DOCTRINE_IDS.includes(n.id)?'':lawReaderButton(n))+' '+renderLawArticle(n)+'<div class="law-explanation"><span class="law-caption">ENTENDA A REGRA</span><p>'+readingText(n.comment)+'</p></div><div class="law-exam"><span class="law-caption">ATENÇÃO NA PROVA</span><p>'+readingText(n.trap)+'</p></div><div class="law-source"><span>Referência do comentário</span><a href="'+escapeHtml(n.url)+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(n.source)+' '+icon('arrow',13)+'</a></div></div></details>').join('')+'</section>';
}

function renderLawComparison(l,page){
 const sets={
  'penal:0':{page:3,title:'Tempo e lugar do crime',headers:['Critério','Teoria','Marco'],rows:[['Tempo (art. 4º)','Atividade','Ação ou omissão'],['Lugar (art. 6º)','Ubiquidade','Conduta e resultado efetivo ou pretendido']]},
  'penal:1':{page:4,title:'Tentativa, desistência e arrependimentos',headers:['Instituto','Situação','Consequência'],rows:[['Tentativa','Não consumação por fator alheio à vontade','Redução de 1/3 a 2/3, salvo exceção'],['Desistência voluntária','Interrupção voluntária da execução','Responde pelos atos já praticados'],['Arrependimento eficaz','Agente impede resultado','Responde pelos atos já praticados'],['Arrependimento posterior','Crime consumado; reparação nas condições legais','Redução de 1/3 a 2/3'],['Crime impossível','Impossibilidade absoluta','Tentativa não punida']]},
  'const:5':{page:3,title:'Competências constitucionais e limites das guardas',headers:['Órgão','Atribuição principal'],rows:[['PF','Polícia judiciária da União e demais funções do § 1º'],['PRF','Patrulhamento ostensivo das rodovias federais'],['Polícia Ferroviária Federal','Patrulhamento ostensivo das ferrovias federais'],['Polícias civis','Polícia judiciária e apuração penal, ressalvadas competência federal e infrações militares'],['Polícias militares','Polícia ostensiva e preservação da ordem pública'],['Bombeiros militares','Defesa civil e demais funções legais'],['Polícias penais','Segurança dos estabelecimentos penais'],['Guardas municipais','Proteção preventiva municipal e segurança urbana; sem polícia judiciária']]},
  'const:3':{page:3,title:'Repartição constitucional de competências',headers:['Dispositivo','Natureza','Entes'],rows:[['Art. 21','Material federal','União'],['Art. 22','Legislativa privativa','União; autorização estadual específica por LC'],['Art. 23','Material comum','União, Estados, DF e Municípios'],['Art. 24','Legislativa concorrente','União, Estados e DF'],['Art. 30, I e II','Interesse local e suplementação','Municípios']]},
  'const:4':{page:2,title:'Acumulação remunerada: redação vigente',headers:['Hipótese','Condição'],rows:[['Dois cargos de professor','Compatibilidade de horários e observância do teto'],['Professor e outro cargo de qualquer natureza','EC 138/2025; compatibilidade e teto'],['Dois cargos ou empregos privativos de profissionais de saúde','Profissões regulamentadas; compatibilidade e teto']]},
  'const:2':{page:4,title:'Idades mínimas constitucionais para elegibilidade',headers:['Idade','Cargos'],rows:[['35 anos','Presidente, Vice-Presidente e Senador'],['30 anos','Governador e Vice-Governador'],['21 anos','Deputado federal, estadual ou distrital; Prefeito, Vice-Prefeito e juiz de paz'],['18 anos','Vereador']]},
  'const:6':{page:5,title:'Remédios constitucionais: objeto e legitimidade',headers:['Instrumento','Objeto','Legitimidade em síntese'],rows:[['Habeas corpus','Liberdade de locomoção','Qualquer pessoa; Ministério Público'],['Habeas data','Acesso, retificação ou anotação de dados próprios','Titular das informações'],['Mandado de segurança','Direito líquido e certo residual','Titular; legitimados coletivos específicos'],['Mandado de injunção','Omissão regulamentar impeditiva','Titular; legitimados coletivos da Lei 13.300'],['Ação popular','Ato lesivo aos bens e valores coletivos constitucionais','Cidadão']]},
  'const:0':{page:4,title:'Fundamentos, objetivos e relações internacionais',headers:['Dispositivo','Função','Exemplos'],rows:[['Art. 1º','Fundamentos','Cidadania, dignidade, pluralismo político'],['Art. 2º','Separação dos Poderes','Legislativo, Executivo e Judiciário'],['Art. 3º','Objetivos','Desenvolvimento nacional; redução das desigualdades'],['Art. 4º','Relações internacionais','Prevalência dos direitos humanos; defesa da paz']]},
  'const:1':{page:3,title:'Ingresso em domicílio sem consentimento',headers:['Hipótese','Limite constitucional'],rows:[['Flagrante delito','Dia ou noite; fundadas razões, Tema 280'],['Desastre','Dia ou noite'],['Prestar socorro','Dia ou noite'],['Determinação judicial','Durante o dia']]},
  'adm:15':{page:4,title:'Responsabilidade da pessoa jurídica e do agente',headers:['Relação','Regime','Pressupostos'],rows:[['Vítima → pessoa jurídica','Objetiva, em regra','Atuação imputável, dano e nexo causal'],['Pessoa jurídica → agente','Subjetiva','Dolo ou culpa, além dos demais requisitos']]},
  'adm:6':{page:4,title:'Controle das guardas municipais',headers:['Controle','Responsável','Quando se exige'],rows:[['Interno disciplinar','Corregedoria','Efetivo superior a 50 ou uso de arma de fogo'],['Externo previsto no Estatuto','Ouvidoria independente','Todas as guardas municipais'],['Externo da atividade policial','Ministério Público','Nos termos da CF e do Tema 656/STF'],['Social','Colegiado municipal','Criação facultativa pelo Executivo']]},
  'adm:12':{page:1,title:'Concessão, permissão e autorização',headers:['Modalidade','Destinatários e regime'],rows:[['Concessão','Pessoa jurídica ou consórcio; licitação; contrato por prazo determinado'],['Permissão','Pessoa física ou jurídica; licitação; contrato de adesão precário'],['Autorização','Regime definido pela legislação setorial']]},
  'adm:13':{page:1,title:'Categorias dos bens públicos',headers:['Categoria','Destinação','Alienação'],rows:[['Uso comum','Utilização coletiva','Inalienável enquanto qualificado'],['Uso especial','Serviço ou estabelecimento público','Inalienável enquanto qualificado'],['Dominical','Patrimônio sem afetação específica','Possível observadas as exigências legais']]},
  'adm:4':{page:3,title:'Ciclo do poder de polícia',headers:['Fase','Função'],rows:[['Ordem','Estabelecer condições gerais'],['Consentimento','Autorizar atividade quando exigido'],['Fiscalização','Verificar cumprimento das normas'],['Sanção','Aplicar consequência legal após apuração']]},
  'adm:7':{page:2,title:'Ingresso e vínculos',headers:['Vínculo','Regra de ingresso ou exercício'],rows:[['Cargo efetivo','Concurso público'],['Emprego público','Concurso público, em regra; vínculo trabalhista'],['Cargo em comissão','Livre nomeação e exoneração; direção, chefia e assessoramento'],['Função de confiança','Exclusiva de ocupante de cargo efetivo'],['Contratação temporária','Hipótese legal de necessidade temporária de excepcional interesse público']]},
  'adm:2':{page:1,title:'Elementos de validade',headers:['Elemento','Pergunta central'],rows:[['Competência','Quem possui atribuição?'],['Finalidade','Qual fim público a norma prevê?'],['Forma','Como se exterioriza a decisão?'],['Motivo','Quais fatos e fundamentos jurídicos?'],['Objeto','Qual efeito jurídico imediato?']]},
  'adm:3':{page:3,title:'Anulação, revogação e convalidação',headers:['Instituto','Fundamento','Efeitos em regra'],rows:[['Anulação','Vício de legalidade','Ex tunc, com ressalvas'],['Revogação','Mérito de ato válido e revogável','Ex nunc'],['Convalidação','Vício sanável; requisitos do art. 55','Ex tunc']]},
  'adm:0':{page:2,title:'Princípios constitucionais da Administração',headers:['Princípio','Exigência central'],rows:[['Legalidade','Atuação nos limites do Direito'],['Impessoalidade','Critérios objetivos e finalidade pública'],['Moralidade','Probidade e boa-fé'],['Publicidade','Transparência, ressalvado sigilo legítimo'],['Eficiência','Qualidade e uso responsável de recursos']]},
  'adm:1':{page:4,title:'Entidades da Administração indireta',headers:['Entidade','Personalidade','Instituição / capital'],rows:[['Autarquia','Direito público','Criação por lei específica'],['Fundação pública','Pública ou privada','Regime de instituição correspondente'],['Empresa pública','Direito privado','Lei autorizadora; capital integralmente público'],['Sociedade de economia mista','Direito privado','Lei autorizadora; S.A.; maioria votante pública']]},
  'ctb:9':{page:4,title:'Educação para o trânsito: atribuições',headers:['Responsável','Atribuição'],rows:[['Integrantes do SNT','Coordenação educacional; campanhas permanentes'],['Órgãos executivos','Escolas Públicas de Trânsito, próprias ou por convênio'],['CONTRAN','Temas e cronogramas nacionais anuais'],['Ministério da Saúde','Campanha nacional de primeiros socorros, mediante proposta do CONTRAN']]},
  'ctb:13':{page:0,title:'Pedestres sem passagem ou acostamento utilizável',headers:['Via','Local de circulação','Sentido'],rows:[['Urbana','Bordo da pista, fila única','Art. 68, § 2º: sem exigência expressa de sentido contrário'],['Rural','Bordo da pista, fila única','Contrário ao deslocamento dos veículos']]},
  'ctb:16':{page:0,title:'Critérios de classificação do veículo',headers:['Critério','Exemplos'],rows:[['Tração','Automotor, propulsão humana, tração animal, reboque'],['Espécie','Passageiros, carga, misto, competição, tração, especial, coleção'],['Categoria','Oficial, representação diplomática/consular, particular, aluguel, aprendizagem']]},
  'ctb:7':{page:3,title:'Órgãos e prazos recursais',headers:['Etapa','Competência','Prazo'],rows:[['Primeira instância','JARI','24 meses do recebimento'],['Segunda instância municipal/estadual','CETRAN','24 meses do recebimento'],['Segunda instância distrital','CONTRANDIFE','24 meses do recebimento'],['Segunda instância federal','Colegiado do art. 289, I e parágrafo único','24 meses do recebimento']]},
  'ctb:21':{page:5,title:'Crimes de perigo: distinções relevantes',headers:['Artigo','Conduta','Requisito'],rows:[['309','Dirigir sem habilitação ou com direito cassado em via pública','Perigo de dano'],['310','Permitir, confiar ou entregar a direção nas situações legais','Dispensa perigo concreto (Súmula 575/STJ)'],['311','Velocidade incompatível em locais indicados na lei','Perigo de dano']]},
  'ctb:5':{page:2,title:'Suspensão por pontos em 12 meses',headers:['Condutor','Gravíssimas computadas','Limite'],rows:[['Regra geral','2 ou mais','20 pontos'],['Regra geral','1','30 pontos'],['Regra geral','Nenhuma','40 pontos'],['Atividade remunerada','Qualquer quantidade','40 pontos']]},
  'ctb:6':{page:4,title:'Prazos do processo administrativo',headers:['Etapa','Prazo','Referência'],rows:[['Expedição da autuação','Até 30 dias','Art. 281'],['Defesa prévia','Pelo menos 30 dias','Art. 281-A'],['Expedição da penalidade sem defesa','Até 180 dias','Art. 282, § 6º'],['Expedição da penalidade com defesa','Até 360 dias','Art. 282, § 6º'],['Recurso contra penalidade','Pelo menos 30 dias','Art. 282, § 4º']]},
  'ctb:3':{page:4,title:'Categorias de habilitação — regras gerais e exceções',headers:['Categoria','Veículo ou operação','Critério principal'],rows:[['A','Motorizados de duas ou três rodas','Com ou sem carro lateral'],['B','Veículos não abrangidos por A','PBT até 3.500 kg; até 8 passageiros'],['B — exceção de 2026','Elétricos ou híbridos de tração predominantemente elétrica','PBT até 4.250 kg; critérios do CONTRAN'],['C','Veículos de carga','PBT acima de 3.500 kg'],['D','Transporte de passageiros','Mais de 8 passageiros, excluído motorista'],['E','Combinação de veículos','Unidade acoplada ≥ 6.000 kg, lotação > 8 ou mais de uma unidade tracionada']]},
  'ctb:4':{page:1,title:'Natureza, multa-base e pontuação geral',headers:['Natureza','Multa-base','Pontos (regra geral)'],rows:[['Leve','R$ 88,38','3'],['Média','R$ 130,16','4'],['Grave','R$ 195,23','5'],['Gravíssima','R$ 293,47','7']]},
  'ctb:1':{page:5,title:'Velocidades máximas sem sinalização',headers:['Tipo de via','Automóveis, camionetas, caminhonetes e motocicletas','Demais veículos'],rows:[['Trânsito rápido','80 km/h','80 km/h'],['Arterial','60 km/h','60 km/h'],['Coletora','40 km/h','40 km/h'],['Local','30 km/h','30 km/h'],['Rodovia — pista dupla','110 km/h','90 km/h'],['Rodovia — pista simples','100 km/h','90 km/h'],['Estrada','60 km/h','60 km/h']]},
  'ctb:2':{page:2,title:'Ordem de prevalência',headers:['Prioridade','Instrução'],rows:[['1ª','Ordens do agente'],['2ª','Indicações do semáforo'],['3ª','Demais sinais'],['4ª','Normas gerais de trânsito']]},
  'ctb:8':{page:0,title:'Compare os três enquadramentos',headers:['Dispositivo','Natureza','Elemento central'],rows:[['Art. 165','Administrativa','Direção sob influência'],['Art. 165-A','Administrativa','Recusa ao procedimento'],['Art. 306','Penal','Capacidade psicomotora alterada']]},
  'ctb:0':{page:4,title:'Mapa de competências',headers:['Dispositivo','Regra','Atenção'],rows:[['Art. 22, § 2º','Privativa — Estado/DF','Lista específica'],['Art. 24, § 4º','Privativa — Município','Lista específica'],['Art. 24-A','Concorrente','Respeitar as listas privativas'],['Art. 24-A, parágrafo único','Delegação','Convênio do art. 25']]}
 };
 const t=sets[l.id];if(!t||t.page!==page)return '';
 return '<section class="law-comparison"><h3>'+escapeHtml(t.title)+'</h3><div class="law-table-scroll" tabindex="0" role="region" aria-label="'+escapeHtml(t.title)+'"><table><thead><tr>'+t.headers.map(h=>'<th scope="col">'+escapeHtml(h)+'</th>').join('')+'</tr></thead><tbody>'+t.rows.map(r=>'<tr><th scope="row">'+escapeHtml(r[0])+'</th>'+r.slice(1).map(v=>'<td>'+escapeHtml(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></section>';
}


function readerCanFullscreen(){return !!(document.fullscreenEnabled&&document.documentElement.requestFullscreen&&document.exitFullscreen);}
function readerExitNative(){
 if(readerOwnFullscreen&&document.fullscreenElement===document.documentElement){
  readerOwnFullscreen=false;
  try{Promise.resolve(document.exitFullscreen()).catch(()=>{});}catch(e){}
 }
}
function syncReaderFocus(){
 document.body.classList.toggle('reader-focus',readerFocus&&view==='lesson');if(view==='lesson')syncWorkspacePanels();
 const button=$('#reader-fullscreen');
 if(button){
  button.hidden=!readerCanFullscreen();
  const full=!!document.fullscreenElement;
  button.innerHTML=icon(full?'collapse':'expand',16)+(full?' Sair da tela cheia':' Tela cheia');
  button.setAttribute('aria-pressed',String(full));
  button.disabled=readerFullscreenPending;
 }
}
function setReaderFocus(on){
 if(view!=='lesson')return;
 const content=$('#reader-content'),before=content?.getBoundingClientRect?.().top;
 readerFocus=!!on;
 if(!readerFocus)readerExitNative();
 syncReaderFocus();
 // Keep the same paragraph and open law cards; do not redraw the reader.
 if(Number.isFinite(before)&&before<0&&content){
  const after=content.getBoundingClientRect().top;
  window.scrollBy?.(0,after-before);
 }
 const button=$(readerFocus?'#reader-exit-focus':'#reader-enter-focus');
 button?.focus?.({preventScroll:true});
}
async function toggleReaderFullscreen(){
 if(view!=='lesson'||!readerFocus||!readerCanFullscreen()||readerFullscreenPending)return;
 readerFullscreenPending=true;syncReaderFocus();
 try{
  if(document.fullscreenElement){await document.exitFullscreen();readerOwnFullscreen=false;}
  else{
   await document.documentElement.requestFullscreen();
   readerOwnFullscreen=document.fullscreenElement===document.documentElement;
   if(view!=='lesson'||!readerFocus)readerExitNative();
  }
 }catch(e){notify('Tela cheia indisponível neste navegador. O modo foco continua ativo.');}
 finally{readerFullscreenPending=false;syncReaderFocus();}
}
document.addEventListener('fullscreenchange',()=>{
 if(!document.fullscreenElement)readerOwnFullscreen=false;
 syncReaderFocus();
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&view==='lesson'&&readerFocus&&!readerMobilePanel&&!document.fullscreenElement&&!e.defaultPrevented){e.preventDefault();setReaderFocus(false);return;}
 if(view!=='lesson'||e.defaultPrevented||e.repeat||!e.shiftKey||e.altKey||e.ctrlKey||e.metaKey||e.target?.closest?.('input,textarea,select,button,a,[contenteditable]'))return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){const l=lessonForTopic(activeLesson);if(l){e.preventDefault();setReadingPage(readingPage(l)+(e.key==='ArrowLeft'?-1:1));}}
});

/* V15 Reader: independent reading progress, local annotations and recall. */
const readerObj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
function normalizeReader(raw){
 const r=readerObj(raw),p=readerObj(r.prefs),out={prefs:{theme:['system','light','sepia','dark'].includes(p.theme)?p.theme:'system',size:Number.isFinite(+p.size)?Math.max(14,Math.min(28,+p.size)):18,spacing:['compact','normal','wide'].includes(p.spacing)?p.spacing:'normal',width:['compact','normal','wide'].includes(p.width)?p.width:'normal',font:p.font==='sans'?'sans':'serif',left:p.left!==false,right:p.right===true,focusLeft:p.focusLeft!==false,focusRight:p.focusRight===true},lessons:{}};
 for(const l of Object.values(typeof LESSONS==='undefined'?{}:LESSONS)){
  const x=readerObj(readerObj(r.lessons)[l.id]),n=l.chapters.length,valid=(v,max)=>Number.isInteger(+v)&&+v>=0&&+v<max;
  const y={done:[...new Set((Array.isArray(x.done)?x.done:[]).map(Number).filter(v=>valid(v,n)))],favorite:x.favorite===true,notes:{},marks:{},recall:{},offsets:{},snippets:normalizeSnips(x.snippets),personalCards:normalizePersonalCards(x.personalCards),studyMode:normalizeStudyMode(x.studyMode),modeOffsets:normalizeModeOffsets(x.modeOffsets,n)};
  for(const [k,v] of Object.entries(readerObj(x.notes)))if(valid(k,n)&&typeof v==='string')y.notes[k]=v.slice(0,12000);
  for(const [k,v] of Object.entries(readerObj(x.marks)))if(valid(k,n)&&Array.isArray(v))y.marks[k]=[...new Set(v.map(Number).filter(i=>valid(i,l.chapters[+k].paras.length)))];
  for(const [k,v] of Object.entries(readerObj(x.recall)))if(/^(c\d+|f\d+)$/.test(k)&&['again','partial','known'].includes(v))y.recall[k]=v;
  for(const [k,v] of Object.entries(readerObj(x.offsets)))if(valid(k,n+2)&&Number.isFinite(+v))y.offsets[k]=Math.max(0,Math.min(100000,+v));
  out.lessons[l.id]=y;
 }return out;
}
function readerState(){if(!state.reader?.prefs||!state.reader?.lessons)state.reader=normalizeReader(state.reader);return state.reader;}
function lessonReader(l){const r=readerState();return r.lessons[l.id]||(r.lessons[l.id]={done:[],favorite:false,notes:{},marks:{},recall:{},offsets:{},snippets:[],personalCards:[],studyMode:'theory',modeOffsets:{law:{},review:{}}});}
function readerDone(l){return lessonReader(l).done.length;}
let readerMobilePanel='',readerTools='',readerRevealed=new Set(),readerScrollTimer=null,readerRestoring=false,readerScrollEpoch=0,readerFavoritesOnly=false,readerLibrarySubject='all',readerLibraryStatus='all',readerLibraryQuery='';
function captureReaderOffset(){
 if(view!=='lesson'||readerRestoring)return;const l=lessonForTopic(activeLesson),el=$('#reader-content');if(!l||!el?.getBoundingClientRect)return;
 studyOffsets(l,readingPage(l))[readingPage(l)]=Math.max(0,Math.round(-el.getBoundingClientRect().top+readerTopInset60()));store();
}
function restoreReaderOffset(l){
 const token=++readerScrollEpoch,offset=studyOffsets(l,readingPage(l))[readingPage(l)]||0;readerRestoring=true;
 const run=()=>{if(token!==readerScrollEpoch)return;const el=$('#reader-content');if(view==='lesson'&&activeLesson===l.id&&el?.getBoundingClientRect&&offset>0)window.scrollBy?.(0,el.getBoundingClientRect().top+offset-readerTopInset60());readerRestoring=false;};
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(run);else run();
}
function rerenderReader(){
 const el=$('#reader-content'),top=el?.getBoundingClientRect?.().top;
 const snapshot=editorialDisclosureSnapshot61(el);
 const optionsOpen=document.querySelector('.document-options')?.open;
 render();
 if(optionsOpen&&document.querySelector('.document-options'))document.querySelector('.document-options').open=true;
 const next=$('#reader-content');editorialRestoreDisclosure61(next,snapshot);
 if(Number.isFinite(top)&&next?.getBoundingClientRect)window.scrollBy?.(0,next.getBoundingClientRect().top-top);
}
function readerAppearance(){
 const p=readerState().prefs,el=$('.reader-page');if(!el)return;el.dataset.readerTheme=p.theme;el.dataset.readerSpacing=p.spacing;el.dataset.readerWidth=p.width;el.dataset.readerFont=p.font||'serif';el.style.setProperty('--reader-size',p.size+'px');el.style.setProperty('--document-header-height',readerTopInset60()+'px');syncEditorialPreferences61(el,p);syncWorkspacePanels();
}
function workspacePreferences(){const p=readerState().prefs;return {p,left:readerFocus?'focusLeft':'left',right:readerFocus?'focusRight':'right'};}
function syncWorkspacePanels(){const el=$('.reader-page');if(!el)return;const {p,left,right}=workspacePreferences();if(el.classList.contains('editorial-reader')&&!window.matchMedia('(max-width:1099px)').matches)readerMobilePanel='';el.dataset.mobilePanel=readerMobilePanel;const scrim=el.querySelector('.document-scrim');if(scrim)scrim.dataset.side=readerMobilePanel;el.dataset.readerLeft=String(p[left]!==false);el.dataset.readerRight=String(p[right]!==false);for(const b of el.querySelectorAll('[data-action="reader-panel"]')){const on=window.matchMedia('(max-width:1099px)').matches?readerMobilePanel===b.dataset.side:(b.dataset.side==='right'?el.dataset.readerRight==='true':p[left]!==false);b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-expanded',String(on));b.setAttribute('title',(on?'Ocultar ':'Mostrar ')+(b.dataset.side==='left'?'índice':'ferramentas'));}syncDocumentPanels60(el);}
function workspaceControls(){const {p,left,right}=workspacePreferences();return '<div class="workspace-panel-controls" aria-label="Layout da aula"><button class="btn ghost small" data-action="reader-panel" data-side="left" aria-label="Índice da aula" aria-controls="workspace-index" aria-pressed="'+(p[left]!==false)+'">'+icon('layers',15)+' <span>Índice</span></button><button class="btn ghost small" data-action="reader-panel" data-side="right" aria-label="Ferramentas da aula" aria-controls="workspace-tools" aria-pressed="'+(p[right]!==false)+'">'+icon('settings',15)+' <span>Ferramentas</span></button><label class="workspace-width-label">Largura <select data-action="reader-width" aria-label="Largura da leitura">'+[['compact','Compacta'],['normal','Confortável'],['wide','Ampla']].map(([v,t])=>'<option value="'+v+'" '+(p.width===v?'selected':'')+'>'+t+'</option>').join('')+'</select></label></div>';}
function workspaceToggle(side){if(view!=='lesson'||!['left','right'].includes(side))return;if(window.matchMedia('(max-width:1099px)').matches){if($('.reader-page')?.classList.contains('editorial-reader')){editorialToggleMobilePanel61(side);return;}readerMobilePanel=readerMobilePanel===side?'':side;render();if(readerMobilePanel){const panel=document.querySelector(readerMobilePanel==='left'?'#workspace-index':'#workspace-tools');panel?.scrollIntoView({block:'start'});panel?.querySelector('button')?.focus({preventScroll:true});}else document.querySelector('.workspace-normal-bar [data-side="'+side+'"]')?.focus({preventScroll:true});return;}const {p,left,right}=workspacePreferences(),key=side==='left'?left:right;p[key]=p[key]===false;store();syncWorkspacePanels();}
function readerToolbar(l){
 const r=lessonReader(l);
 return '<div class="reader-toolbar" aria-label="Ferramentas de leitura"><button class="btn ghost small" data-action="reader-tool" data-tool="search" aria-expanded="'+(readerTools==='search')+'">'+icon('search',16)+' Buscar</button>'+(editorialPilot61(l.id)?'':'<button class="btn ghost small" data-action="reader-tool" data-tool="appearance" aria-expanded="'+(readerTools==='appearance')+'"><b>Aa</b> Leitura</button>')+'<button class="btn ghost small" data-action="reader-favorite" aria-pressed="'+r.favorite+'">'+icon('bookmark',16)+' '+(r.favorite?'Favoritada':'Favoritar')+'</button><button class="btn ghost small" data-action="reader-tool" data-tool="notes" aria-expanded="'+(readerTools==='notes')+'">'+icon('note',16)+' Anotações</button><button class="btn ghost small" data-action="reader-tool" data-tool="snippets" aria-expanded="'+(readerTools==='snippets')+'">'+icon('highlight',15)+' Trechos</button></div>';
}
function readerToolPanel(l,page){
 const r=lessonReader(l),p=readerState().prefs;
 if(readerTools==='search')return renderDocumentSearch60(l);
 if(readerTools==='appearance')return '<section class="reader-tool-panel" aria-label="Preferências de leitura"><div class="reader-tool-heading"><strong>Preferências de leitura</strong><button class="btn ghost small" data-action="reader-tool" data-tool="">Fechar</button></div><div class="reader-pref-row"><span>Tamanho do texto</span><div><button class="btn secondary small" data-action="reader-size" data-delta="-2" '+(p.size<=14?'disabled':'')+' aria-label="Diminuir texto">A−</button> <strong>'+p.size+' px</strong> <button class="btn secondary small" data-action="reader-size" data-delta="2" '+(p.size>=28?'disabled':'')+' aria-label="Aumentar texto">A+</button></div></div><div class="reader-pref-row"><label for="reader-theme">Aparência</label><select id="reader-theme" data-action="reader-theme">'+[['system','Do aplicativo'],['light','Claro'],['sepia','Sépia'],['dark','Escuro']].map(([v,t])=>'<option value="'+v+'" '+(p.theme===v?'selected':'')+'>'+t+'</option>').join('')+'</select></div><div class="reader-pref-row"><label for="reader-spacing">Espaçamento</label><select id="reader-spacing" data-action="reader-spacing">'+[['compact','Compacto'],['normal','Normal'],['wide','Amplo']].map(([v,t])=>'<option value="'+v+'" '+(p.spacing===v?'selected':'')+'>'+t+'</option>').join('')+'</select></div>'+(editorialPilot61(l.id)?editorialFontControl61(p):'')+'<p class="caption">Ajustes exclusivos do leitor, salvos neste dispositivo.</p></section>';
 if(readerTools==='snippets')return '<section class="reader-tool-panel" aria-label="Trechos e flashcards pessoais"><div class="reader-tool-heading"><strong>Meus trechos</strong><button class="btn ghost small" data-action="reader-tool" data-tool="">Fechar</button></div>'+snipNotebook(l)+'</section>';
 if(readerTools==='notes')return '<section class="reader-tool-panel" aria-label="Caderno da aula"><div class="reader-tool-heading"><strong>Caderno da aula</strong><button class="btn ghost small" data-action="reader-tool" data-tool="">Fechar</button></div>'+(page<l.chapters.length?'<label for="reader-note">Anotação do capítulo '+(page+1)+'</label><textarea id="reader-note" data-action="reader-note" rows="4" maxlength="12000" placeholder="Escreva com suas palavras…">'+escapeHtml(r.notes[page]||'')+'</textarea><p class="caption"><span id="note-save63" role="status">Salvamento automático ao digitar.</span></p>'+(editorialPilot61(l.id)?'<p class="caption ed-note-count" id="ed-note-count">'+editorialNoteCount61(r.notes[page])+'</p>':'')+'':'<p class="caption">Abra um capítulo para escrever uma anotação.</p>')+'<div class="reader-notebook">'+l.chapters.map((ch,i)=>{const marks=r.marks[i]||[],note=r.notes[i]||'';return note||marks.length?'<details><summary>'+escapeHtml(ch.title)+' · '+marks.length+' destaque(s)</summary>'+(note?'<p class="reader-note-copy">'+escapeHtml(note)+'</p>':'')+marks.map(j=>'<blockquote>'+escapeHtml(ch.paras[j]||'')+'</blockquote>').join('')+'<button class="btn ghost small" data-action="reading-page" data-page="'+i+'">Ir ao capítulo '+icon('arrow',14)+'</button></details>':''}).join('')+'</div></section>';
 return '';
}
function readerParagraph(l,page,p,i){
 const marked=(lessonReader(l).marks[page]||[]).includes(i);
 const kind=editorialPilot61(l.id)?editorialCallout61(p):/^Exemplo(?: resolvido)?\s*:/i.test(p)?'example':/^Exceção\s*:/i.test(p)?'exception':/^Compare(?:ção)?\s*:/i.test(p)?'comparison':'';
 return '<div class="reader-passage '+(marked?'is-marked ':'')+(kind?'reader-callout reader-callout-'+kind:'')+'" id="reader-passage-'+i+'"><div class="reader-passage-text">'+(kind?editorialCalloutLabel631(kind,p):'')+'<div '+snipAttrs('t:'+page+':'+i,l.chapters[page].title)+'>'+readingParagraph(p)+'</div>'+lawReaderLinks(l,page,p)+'</div><button class="reader-mark" data-action="reader-mark" data-paragraph="'+i+'" aria-pressed="'+marked+'" aria-label="'+(marked?'Remover destaque':'Destacar parágrafo')+'" title="'+(marked?'Remover destaque':'Destacar parágrafo')+'">'+icon('highlight',15)+'</button></div>';
}
function readerRecallCard(l,key,q,answer){
 if(!answer)return '<p>'+escapeHtml(q)+'</p>';
 const status=lessonReader(l).recall[key],revealed=readerRevealed.has(l.id+':'+key);
 return '<section class="reader-recall-card"><span class="kicker">RECORDAÇÃO ATIVA</span><h3>'+escapeHtml(q)+'</h3>'+(revealed?'<div class="reader-answer" tabindex="-1" role="region" aria-label="Resposta revelada"><span class="ed-answer-label631">'+icon('check',14)+' Resposta revelada</span><p>'+readingText(answer)+'</p><p class="caption">Como foi sua resposta? Autoavaliação, não nota de prova.</p><div class="reader-recall-actions">'+[['again','Não lembrei'],['partial','Parcialmente'],['known','Lembrei']].map(([v,t])=>'<button class="btn secondary small" data-action="reader-recall-rate" data-key="'+key+'" data-rating="'+v+'" aria-pressed="'+(status===v)+'">'+t+'</button>').join('')+'</div></div>':'<p class="caption">Tente responder antes de consultar.</p><button class="btn secondary small" data-action="reader-recall-reveal" data-key="'+key+'">Revelar resposta</button>')+(status?'<p class="caption reader-recall-status">Última autoavaliação: '+({again:'Reforçar',partial:'Parcial',known:'Lembrou'}[status])+'</p>':'')+'</section>';
}
function readerChapterRecall(l,page){const q=typeof CHAPTER_RECALL==='undefined'?null:CHAPTER_RECALL[l.id]?.[page];return q?readerRecallCard(l,'c'+page,q[0],q[1]):'';}
function readerFinalRecall(l){const ans=typeof FINAL_RECALL_ANSWERS==='undefined'?[]:(FINAL_RECALL_ANSWERS[l.id]||[]);return l.recall.map((q,i)=>readerRecallCard(l,'f'+i,q,ans[i])).join('');}
function readerProgress(l){const done=readerDone(l),n=l.chapters.length;return '<div class="reader-real-progress"><div><strong>'+done+' de '+n+' capítulos lidos</strong><span>'+scorePct(done,n)+'%</span></div><div class="progress-track" role="progressbar" aria-label="Capítulos lidos" aria-valuemin="0" aria-valuemax="'+n+'" aria-valuenow="'+done+'"><div class="progress-fill" style="width:'+scorePct(done,n)+'%"></div></div></div>';}
function readerAction(act,b){
 const l=lessonForTopic(activeLesson);if(view!=='lesson'||!l)return;
 const r=lessonReader(l),p=readerState().prefs,page=readingPage(l),n=l.chapters.length;
 if(act==='reader-tool'){const t=b.dataset.tool,keys=workspacePreferences(),mobile=window.matchMedia('(max-width:1099px)').matches,editorial=editorialPilot61(l.id),wasOpen=readerMobilePanel==='right';
  if(mobile&&editorial){if(!wasOpen)editorialPanelOrigin61=t==='notes'?'notes':t==='search'?'search':'right';readerMobilePanel='right';}
  else{keys.p[keys.right]=true;if(mobile)readerMobilePanel='right';}
  readerTools=readerTools===t&&(!editorial||!mobile||wasOpen)?'':(['appearance','notes','snippets','search'].includes(t)?t:'');
 }
 else if(act==='reader-favorite'){r.favorite=!r.favorite;}
 else if(act==='reader-reset-appearance'&&editorialPilot61(l.id)){Object.assign(p,{theme:'system',size:18,spacing:'normal',width:'normal',font:'serif'});store();readerAppearance();return;}
 else if(act==='reader-size'){p.size=Math.max(14,Math.min(28,p.size+Number(b.dataset.delta||0)));}
 else if(act==='reader-mark'){const i=Number(b.dataset.paragraph);if(page>=n||!Number.isInteger(i)||i<0||i>=l.chapters[page].paras.length)return;const marks=r.marks[page]||[];r.marks[page]=marks.includes(i)?marks.filter(x=>x!==i):[...marks,i];}
 else if(act==='reader-complete'){if(page>=n||studyMode(l,page)!=='theory')return;const fresh=!r.done.includes(page);if(fresh)r.done.push(page);store(ok=>{if(fresh)notify(ok?'Capítulo '+(page+1)+' concluído · '+r.done.length+'/'+n+' lidos':'Capítulo concluído nesta sessão; não foi possível salvar.');});setReadingPage(page+1);return;}
 else if(act==='reader-uncomplete'){if(page>=n)return;r.done=r.done.filter(x=>x!==page);}
 else if(act==='reader-recall-reveal'||act==='reader-recall-rate'){
  const key=b.dataset.key,valid=page<n?key==='c'+page:page===n&&/^f\d+$/.test(key)&&Number(key.slice(1))<l.recall.length;
  if(!valid)return;
  if(act==='reader-recall-reveal')readerRevealed.add(l.id+':'+key);
  else {const rating=b.dataset.rating;if(!readerRevealed.has(l.id+':'+key)||!['again','partial','known'].includes(rating))return;r.recall[key]=rating;rateFlashcard(l.id+':'+key,rating);if(rating!=='known'){scheduleFirstReview(l.id);const review=state.reviews[l.id],tomorrow=offsetDate(todayKey(),1);if(review&&review.dueAt>tomorrow)review.dueAt=tomorrow;}}
 }else return;
 store();rerenderReader();
 if(act==='reader-recall-reveal'){const cards=[...document.querySelectorAll('.reader-recall-card .reader-answer')];const target=cards.find(el=>el.querySelector('[data-key="'+b.dataset.key+'"]'));target?.focus({preventScroll:true});}
 if(act==='reader-size'){const root=b.closest('.document-zoom')?$('.document-zoom'):$('#workspace-tools');const next=root?.querySelector('[data-action="reader-size"][data-delta="'+b.dataset.delta+'"]');(next&&!next.disabled?next:$('#document-zoom'))?.focus({preventScroll:true});}
 if(act==='reader-favorite')$('#workspace-tools [data-action="reader-favorite"]')?.focus({preventScroll:true});
 if(act==='reader-tool'){const panel=$('#workspace-tools');if(readerMobilePanel==='right'&&!editorialPilot61(l.id))panel?.scrollIntoView({block:'start'});(readerTools==='search'?$('#document-search'):readerTools==='notes'?$('#reader-note'):panel?.querySelector('.reader-tool-panel button')||panel?.querySelector('.workspace-close'))?.focus({preventScroll:true});}
}
document.addEventListener('input',e=>{const x=e.target;if(x?.dataset?.action==='reader-library-search'&&view==='lessons'){const pos=x.selectionStart;readerLibraryQuery=String(x.value).slice(0,200);render();const next=document.getElementById('library-search');if(next){next.focus({preventScroll:true});try{next.setSelectionRange(pos,pos);}catch(_){}}return;}if(x?.dataset?.action!=='reader-note'||view!=='lesson')return;const l=lessonForTopic(activeLesson);if(!l)return;const page=readingPage(l);if(page<l.chapters.length){lessonReader(l).notes[page]=String(x.value).slice(0,12000);const label=document.getElementById('note-save63');if(label)label.textContent='Salvando…';store(ok=>{if(label?.isConnected)label.textContent=ok?'Salvo neste dispositivo':'Não foi possível salvar. Exporte uma cópia das notas.';});}});
if(typeof window.addEventListener==='function'){
 window.addEventListener('scroll',()=>{if(view!=='lesson'||readerRestoring)return;clearTimeout(readerScrollTimer);readerScrollTimer=setTimeout(captureReaderOffset,300);},{passive:true});
 window.addEventListener('pagehide',captureReaderOffset);
}

function renderReaderFocusBar(l,page,total){
 return '<header class="reader-focus-bar"><div class="reader-focus-inner"><div class="reader-focus-title"><span class="kicker">MODO FOCO</span><strong>'+escapeHtml(l.title)+'</strong><span class="caption">Seção '+(page+1)+' de '+total+'</span></div><div class="reader-focus-actions">'+workspaceControls()+'<button id="reader-fullscreen" class="btn ghost small" data-action="reader-fullscreen" aria-pressed="false" '+(readerCanFullscreen()?'':'hidden')+'>'+icon('expand',16)+' Tela cheia</button><button id="reader-exit-focus" class="btn secondary small" data-action="reader-focus-exit">'+icon('collapse',16)+' Sair do foco</button></div></div><div class="reader-focus-progress" role="progressbar" aria-label="Capítulos lidos" aria-valuemin="0" aria-valuemax="'+l.chapters.length+'" aria-valuenow="'+readerDone(l)+'"><span style="width:'+scorePct(readerDone(l),l.chapters.length)+'%"></span></div></header>';
}

function readerLessonHeader(l,page,labels){return editorialPilot61(l.id)?renderEditorialHeader61(l,page,labels):renderDocumentHeader60(l,page,labels);}

function renderStudySource(src){
 if(src.unavailable)return '<p class="caption source-unavailable">'+escapeHtml(src.label)+'</p>';
 return '<a class="reader-source-link" target="_blank" rel="noopener noreferrer" href="'+escapeHtml(src.url)+'">'+escapeHtml(src.label)+' '+icon('arrow',14)+'</a>';
}
function quizFoundationLink(q){
 const l=lessonForTopic(q.lessonId);if(!l)return '';
 const chapter=Number.isInteger(q.chapter)&&q.chapter>=0&&q.chapter<l.chapters.length?q.chapter:null;
 return '<button class="btn secondary small quiz-foundation-link" data-action="open-lesson" data-lesson="'+escapeHtml(l.id)+'"'+(chapter===null?'':' data-chapter="'+chapter+'"')+'>'+(chapter===null?'Rever aula':'Rever fundamento · '+escapeHtml(l.chapters[chapter].title))+'</button>';
}
function renderGeneralReferences(l){
 return '<div class="reader-chapter"><span class="kicker">REFERÊNCIAS DE ESTUDO</span><h2>Fontes e organização da aula</h2><p>As explicações, os exemplos e as questões são autorais. As referências abaixo apoiam a compreensão dos assuntos e a conferência do programa do edital. Os links externos exigem conexão; a aula, a recordação e os exercícios ficam disponíveis offline após o primeiro carregamento.</p>'+l.sources.map(renderStudySource).join('')+'<p class="caption">Conteúdo organizado em '+escapeHtml(l.updated)+'. As questões são inéditas, não oficiais da IGEDUC.</p></div>';
}
function renderLesson(){
 const l=lessonForTopic(activeLesson||'ctb:8');if(!l)return '<div class="alert">Aula ainda não disponível.</div>';
 const t=getTopic(l.id),stat=getStatus(l.id),page=readingPage(l),n=l.chapters.length,labels=[...l.chapters.map(c=>c.title),'Recordação ativa','Referências e fontes'],isTheory=page<n,isRecall=page===n;
 const r=lessonReader(l);const nav=labels.map((label,i)=>'<button type="button" class="reader-index-item '+(page===i?'selected':'')+'" data-action="reading-page" data-page="'+i+'" '+(page===i?'aria-current="step"':'')+'><span>'+(r.done.includes(i)?icon('check',14):(i<n?String(i+1).padStart(2,'0'):'•'))+'</span><span>'+escapeHtml(label.replace(/^\d+\.\s*/,''))+'</span></button>').join('');
 const count=QUIZ_BANK.filter(q=>q.lessonId===l.id).length;
 const refs=READING_REFERENCES[l.id]||[];
 const chapter=isTheory?l.chapters[page]:null;
 const content=isTheory?renderStudyChapter(l,page):!isRecall&&!hasLawStudyMode(l)?renderGeneralReferences(l):isRecall?'<div class="reader-chapter"><span class="kicker">RECORDAÇÃO ATIVA</span><h2>Responda sem consultar a teoria</h2><p>Explique cada resposta com suas próprias palavras antes de iniciar o treino.</p>'+readerFinalRecall(l)+'<p class="caption">Se tiver dificuldade, retorne ao capítulo correspondente.</p></div>':'<div class="reader-chapter"><span class="kicker">CONSULTA DENTRO DO APP</span><h2>Referências comentadas</h2><p>Consulte os artigos integrais disponíveis na base local, separados dos comentários e identificados pela data da versão. Referências não importadas permanecem assinaladas.</p>'+renderLawNotes(l)+refs.map(r=>'<details class="reader-reference"><summary>'+escapeHtml(r.label)+'</summary>'+r.paragraphs.map(i=>l.chapters[r.chapter]?.paras[i]).filter(Boolean).map(readingParagraph).join('')+'</details>').join('')+'<details class="reader-reference"><summary>Fontes oficiais · '+escapeHtml(l.updated)+'</summary><p class="caption">A consulta externa é opcional. Os links permitem conferir a redação oficial e eventuais alterações.</p>'+l.sources.map(renderStudySource).join('')+'</details><p class="caption">Material original de estudo; questões inéditas, não oficiais da IGEDUC.</p></div>';
 return '<div class="lesson-page reader-page document-reader'+(editorialPilot61(l.id)?' editorial-reader':'')+'">'+readerLessonHeader(l,page,labels)+ '<div class="reader-layout"><button class="document-scrim" data-action="reader-panel" data-side="'+readerMobilePanel+'" aria-label="Fechar painel" tabindex="-1"></button><aside id="workspace-index" class="panel flat reader-index" aria-label="Conteúdo da aula"><div class="reader-index-heading"><span class="kicker">'+(editorialPilot61(l.id)?'TRILHA DE LEITURA':'DOCUMENTO')+'</span><h2>'+(editorialPilot61(l.id)?'Nesta aula':'Conteúdo da aula')+'</h2><button class="btn ghost small workspace-close" data-action="reader-panel" data-side="left">Fechar índice</button><small class="caption">'+n+' capítulos · Recordação · Fontes</small></div>'+readerProgress(l)+'<nav aria-label="Seções da aula">'+nav+'</nav><p class="caption reader-save-note">'+icon('check',13)+' Posição salva neste dispositivo.</p><p class="caption workspace-shortcuts">Shift + ← / → para trocar de seção.</p></aside><aside id="workspace-tools" class="panel flat workspace-tools" aria-label="Ferramentas da aula"><div class="workspace-tools-heading"><span class="kicker">SEU ESPAÇO</span><h2>Ferramentas de estudo</h2><button class="btn ghost small workspace-close" data-action="reader-panel" data-side="right">Fechar ferramentas</button></div>'+readerToolbar(l)+readerToolPanel(l,page)+'<div class="workspace-practice"><span class="kicker">FIXAÇÃO</span><button class="btn secondary block" data-action="flash-open-lesson" data-lesson="'+escapeHtml(l.id)+'">'+icon('layers',15)+' Flashcards desta aula</button><button class="btn secondary block" data-action="lesson-quiz" data-lesson="'+escapeHtml(l.id)+'">'+icon('quiz',15)+' Resolver '+count+' questões</button></div></aside><section class="panel flat reader-content" id="reader-content" aria-label="Conteúdo da aula" tabindex="-1">'+editorialOpening631(l,page,labels)+'<div class="reader-mobile-select"><label for="reading-select">Ir para seção</label><select id="reading-select" data-action="reading-select">'+labels.map((label,i)=>'<option value="'+i+'" '+(i===page?'selected':'')+'>'+(r.done.includes(i)?'✓ ':'')+escapeHtml(label)+'</option>').join('')+'</select></div>'+renderStudyMode(l,page)+''+(isTheory&&l.sourceAuditNotes?.[page]?'<p class="lesson-note source-audit-note">'+escapeHtml(l.sourceAuditNotes[page])+'</p>':'')+content+(isTheory?'<section class="chapter-next63" aria-label="Próximos passos"><h3>Verifique o que aprendeu</h3><button class="btn secondary small" data-action="chapter-recall">Responder à recordação</button> <button class="btn secondary small" data-action="chapter-practice">Praticar este capítulo</button><p class="caption">Depois, conclua a leitura para continuar a aula.</p></section>':'')+'<div class="reader-controls"><button class="btn secondary" data-action="reading-page" data-page="'+(page-1)+'" '+(page===0?'disabled':'')+'>'+icon('back',14)+' Anterior</button><span class="caption">'+(page<n?'Capítulo '+(page+1)+' de '+n:labels[page])+'</span>'+(isTheory&&studyMode(l,page)==='theory'?'<button class="btn" data-action="reader-complete">'+(r.done.includes(page)?'Continuar':'Concluir capítulo')+' '+icon('check',14)+'</button>':page<labels.length-1?'<button class="btn" data-action="reading-page" data-page="'+(page+1)+'">Continuar '+icon('arrow',14)+'</button>':'<button class="btn" data-action="lesson-quiz" data-lesson="'+escapeHtml(l.id)+'">Resolver questões '+icon('arrow',14)+'</button>')+'</div>'+(isTheory&&studyMode(l,page)==='theory'&&r.done.includes(page)?'<button class="btn ghost small reader-undo" data-action="reader-uncomplete">Desmarcar conclusão</button>':'')+'</section></div><section class="panel flat reader-finish"><div><h2>Fixe o conteúdo</h2><p class="caption">Capítulos lidos registram sua leitura. Pratique a recordação e resolva as '+count+' questões comentadas para verificar a compreensão.</p></div><div class="practice-feature-actions"><button class="btn secondary" data-action="register-lesson" data-lesson="'+escapeHtml(l.id)+'">'+icon('check',14)+' Registrar estudo</button><button class="btn" data-action="lesson-quiz" data-lesson="'+escapeHtml(l.id)+'">Resolver questões '+icon('arrow',14)+'</button></div></section></div>';
}
function setReadingPage(value){const l=lessonForTopic(activeLesson);if(!l||view!=='lesson')return;const n=Number(value);if(!Number.isInteger(n)||n<0||n>l.chapters.length+1)return;readerMobilePanel='';captureReaderOffset();clearTimeout(readerScrollTimer);state.readingPositions=state.readingPositions||{};state.readingPositions[l.id]=n;readerRevealed.clear();store();render();const el=$('#reader-content');el?.focus?.({preventScroll:true});el?.scrollIntoView?.({block:'start',behavior:'auto'});restoreReaderOffset(l);}

// Canonical question/answer indices remain stable for existing history and error cards.
function shuffled(values){const out=[...values];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function quizOptionOrders(ids){return Object.fromEntries(ids.map(index=>[QUIZ_BANK[index].id,shuffled([0,1,2,3,4])]));}
function quizOrder(position){const q=QUIZ_BANK[quiz.ids[position]];return quiz.optionOrders?.[q.id]||[0,1,2,3,4];}
function quizOriginalOption(position,displayIndex){return quizOrder(position)[displayIndex];}
function quizDisplayAnswer(position){const answer=quiz.answers[position];return answer===undefined?undefined:quizOrder(position).indexOf(answer);}
function quizDisplayQuestion(position){const q=QUIZ_BANK[quiz.ids[position]],order=quizOrder(position);return {...q,options:order.map(i=>q.options[i]),explanations:order.map(i=>q.explanations[i]),correct:order.indexOf(q.correct)};}

function startLessonQuiz(lessonId,chapter=null){
  const ids=shuffled(QUIZ_BANK.map((q,i)=>q.lessonId===lessonId&&(chapter===null||q.chapter===chapter)?i:-1).filter(i=>i>=0));
  if(!ids.length){notify('Módulo de questões indisponível.');return;}
  quiz={ids,index:0,answers:{},finished:false,wrongOnly:true,planTaskId:null,planDate:todayKey(),lessonId,mode:'lesson'};
  quiz.optionOrders=quizOptionOrders(ids);
  modalTopic=null;view='questions';render();window.scrollTo(0,0);
}
function renderQuestions(){if(quiz)return quiz.finished?renderQuizResults():renderQuizQuestion();if(errorTab621==='errors')return errorNav621()+renderErrorBook621();if(errorTab621==='history')return errorNav621()+renderErrorHistory621();return errorNav621()+`<div class="kicker">CENTRO DE PRÁTICA</div><h1 class="section-title">Treino no formato da prova.</h1><p class="lead">Questões com cinco alternativas, gabarito oculto durante o teste e correção individual de todas as opções.</p><section class="panel hero" style="min-height:210px"><div><span class="kicker">MODO EXAME</span><h1 style="font-size:2rem">Uma resposta.<br><em>Cinco possibilidades.</em></h1><p>Escolha a extensão do treino e avalie o que realmente domina.</p></div><div class="hero-stamp"><strong>A–E</strong><span>GABARITO OCULTO</span></div></section><div class="section-row"><div><h2 class="h2">Iniciar um simulado</h2><p>As 20 questões abaixo são demonstrativas e originais, não retiradas da IGEDUC.</p></div></div><div class="grid three"><div class="panel flat"><span class="kicker">RÁPIDO</span><h3>5 questões</h3><p class="caption">Ativação curta, ideal para revisar durante o dia.</p><button class="btn block secondary" data-action="start-quiz" data-count="5">Começar ${icon('arrow',15)}</button></div><div class="panel flat"><span class="kicker">MISTO</span><h3>10 questões</h3><p class="caption">Uma questão por disciplina, para manter a cobertura equilibrada.</p><button class="btn block" data-action="start-quiz" data-count="10">Começar ${icon('arrow',15)}</button></div><div class="panel flat"><span class="kicker">AMPLIADO</span><h3>20 questões</h3><p class="caption">Duas questões por disciplina, com correção completa ao final.</p><button class="btn block secondary" data-action="start-quiz" data-count="20">Começar ${icon('arrow',15)}</button></div></div><section class="panel flat practice-feature"><div><h2 class="h2">Treino por assunto</h2><p class="caption">Encontre as questões vinculadas a cada aula na biblioteca.</p></div><button class="btn secondary" data-action="navigate" data-view="lessons">Ver aulas ${icon('arrow',14)}</button></section><div class="alert" style="margin-top:20px"><b>Simulado oficial de 60 questões:</b> a estrutura está prevista, mas ainda não há um banco completo validado para reproduzi-lo. Não vamos simular questões faltantes nem inventar um ranking de alunos.</div>${state.runs.length?`<section class="panel flat" style="margin-top:18px"><h2 class="h2">Últimos resultados</h2><div class="timeline">${state.runs.slice(-4).reverse().map(r=>`<div class="timeline-row"><span class="timeline-icon">${icon('quiz')}</span><div><strong>${r.correct}/${r.total} acertos · ${scorePct(r.correct,r.total)}%</strong><small>${new Date(r.date).toLocaleString('pt-BR')} · ${r.kind==='lesson'?escapeHtml(lessonForTopic(r.lessonId)?.title||'Treino temático'):'Simulado demonstrativo'}</small></div></div>`).join('')}</div></section>`:''}`;}
function quizPool(count){const order=['ctb','port','const','penal','rlm','tic','reg','mun','adm','dh'];const first=order.map(cat=>QUIZ_BANK.findIndex(q=>q.cat===cat));const others=order.map(cat=>QUIZ_BANK.findIndex((q,i)=>q.cat===cat&&i!==first[order.indexOf(cat)]));return (count<=10?first.slice(0,count):first.concat(others)).filter(i=>i>=0);}
function renderQuizQuestion(){const q=quizDisplayQuestion(quiz.index),answer=quizDisplayAnswer(quiz.index),count=quiz.ids.length,responded=Object.keys(quiz.answers).length;return `<div class="quiz-wrap"><button class="btn ghost small" data-action="end-quiz">${icon('back',14)} Sair do simulado</button><div class="quiz-heading" style="margin-top:22px"><div class="space"><span class="quiz-label">QUESTÃO ${quiz.index+1} DE ${count}</span><span class="percent">${responded}/${count} respondidas</span></div><div class="progress-track" style="margin-top:12px"><div class="progress-fill" style="width:${scorePct(responded,count)}%"></div></div></div><div class="panel flat"><span class="kicker">${escapeHtml(getSubject(q.cat)?.name||q.cat)} · ${escapeHtml(q.topic)}</span><p class="quiz-question">${escapeHtml(q.q)}</p>${q.options.map((x,i)=>`<button type="button" class="opt ${answer===i?'active':''}" data-action="quiz-answer" data-index="${quizOriginalOption(quiz.index,i)}"><span class="letter">${'ABCDE'[i]}</span><span>${escapeHtml(x)}</span></button>`).join('')}<div class="space" style="margin-top:19px"><button class="btn secondary" data-action="quiz-prev" ${quiz.index===0?'disabled':''}>${icon('back',15)} Anterior</button>${quiz.index<count-1?`<button class="btn" data-action="quiz-next">Próxima ${icon('arrow',15)}</button>`:`<button class="btn" data-action="quiz-finish" ${responded<count?'disabled':''}>Finalizar e corrigir ${icon('check',15)}</button>`}</div></div><div class="panel flat" style="margin-top:12px"><div class="space wrap"><span class="caption">Navegue livremente. Sem gabarito até concluir.</span><span class="percent">${responded} de ${count}</span></div><div class="answer-navigator" style="margin-top:13px">${quiz.ids.map((_,i)=>`<button class="number-box ${quiz.answers[i]!==undefined?'answered':''} ${quiz.index===i?'current':''}" data-action="quiz-jump" data-index="${i}">${i+1}</button>`).join('')}</div></div></div>`;}
function quizStats(){let correct=0;let cats={};quiz.ids.forEach((j,i)=>{let q=QUIZ_BANK[j];let right=quiz.answers[i]===q.correct;correct+=right?1:0;cats[q.cat]??={correct:0,total:0};cats[q.cat].total++;cats[q.cat].correct+=right?1:0;});return {correct,total:quiz.ids.length,cats};}
function renderQuizResults(){let {correct,total,cats}=quizStats();const indices=quiz.ids.map((_,i)=>i).filter(i=>!quiz.wrongOnly||quiz.answers[i]!==QUIZ_BANK[quiz.ids[i]].correct);return `<div class="quiz-wrap"><div class="panel flat" style="text-align:center;padding:30px"><span class="kicker">${quiz.mode==='lesson'?'AULA · TESTE CONCLUÍDO':'SIMULADO CONCLUÍDO'}</span><h1 style="font-size:3.7rem;letter-spacing:-.08em;margin:11px 0">${correct}/${total}</h1><p class="lead" style="margin:0 auto">${scorePct(correct,total)}% de acertos · Gabarito comentado liberado</p><div class="space wrap" style="justify-content:center;margin-top:20px"><button class="btn" data-action="reset-quiz">Novo simulado</button><button class="btn secondary" data-action="navigate" data-view="progress">Ver evolução</button><button class="btn secondary" data-action="errors-tab" data-tab="errors">Caderno de erros</button><button class="btn secondary" data-action="errors-tab" data-tab="history">Histórico</button>${quiz.lessonId?`<button class="btn secondary" data-action="open-lesson" data-lesson="${quiz.lessonId}">Voltar à aula</button>`:''}</div></div><div class="grid two" style="margin-top:15px"><section class="panel flat"><h2 class="h2">Por disciplina</h2><div class="bars" style="margin-top:18px">${Object.entries(cats).map(([id,c])=>`<div class="barrow"><span class="label">${getSubject(id).short}</span><div class="progress-track"><div class="progress-fill ${c.correct===c.total?'green':''}" style="width:${scorePct(c.correct,c.total)}%"></div></div><span class="percent">${c.correct}/${c.total}</span></div>`).join('')}</div></section><section class="panel flat"><h2 class="h2">Próxima ação</h2><p class="caption">Os erros precisam revelar a regra que faltou, e não apenas qual letra estava correta.</p><div class="alert"><b>Correção:</b> abra cada questão. A plataforma explica por que cada alternativa A–E está correta ou incorreta.</div></section></div><div class="section-row"><h2 class="h2">Gabarito comentado</h2><label class="check-tile"><input type="checkbox" data-action="quiz-wrong-only" ${quiz.wrongOnly?'checked':''}> Só meus erros</label></div>${indices.length?indices.map(i=>{const q=quizDisplayQuestion(i),answer=quizDisplayAnswer(i),right=answer===q.correct;return `<section class="panel flat" style="margin-bottom:12px"><div class="space wrap"><span class="kicker">QUESTÃO ${i+1} · ${getSubject(q.cat).short}</span><span class="status ${right?'s3':''}">${right?'Acertou':'Revisar'}</span></div><h3 style="line-height:1.5">${escapeHtml(q.q)}</h3><p class="caption">Sua resposta: <b>${'ABCDE'[answer]}</b> · Correta: <b style="color:var(--green)">${'ABCDE'[q.correct]}</b></p>${q.options.map((op,k)=>`<div class="correction ${k===q.correct?'good':''}" data-result="${k===q.correct?'correct':answer===k?'incorrect':'other'}"><strong style="font-size:.82rem">${k===q.correct?'✓':'×'} ${'ABCDE'[k]}) ${escapeHtml(op)}${k===q.correct?' · Correta':''}${answer===k?' · Sua resposta':''}</strong><div class="expl">${escapeHtml(q.explanations[k])}</div></div>`).join('')}${q.source?`<p class="caption" style="margin-top:12px"><strong>Fundamento:</strong> ${escapeHtml(q.source)}</p>`:''}${quizFoundationLink(q)}</section>`}).join(''):`<div class="panel flat">Nenhuma resposta incorreta. Desmarque “Só meus erros” para ler todas as justificativas.</div>`}<button class="btn secondary block" data-action="reset-quiz">Voltar ao centro de questões</button></div>`;}
function renderProgress(){const avg=avgQuiz();const subjects=SUBJECTS.map(s=>({s,pct:subjPct(s)}));return `<div class="kicker">DIAGNÓSTICO DE EVOLUÇÃO</div><h1 class="section-title">Progresso que dá para medir.</h1><p class="lead">Acompanhe o que foi estudado e o desempenho nos exercícios. Nenhuma nota ou posição será inventada.</p><div class="grid four"><div class="panel stat"><span>Unidades em domínio</span><strong class="accent">${totalPct()}%</strong><small>Progresso nos itens cadastrados</small></div><div class="panel stat"><span>Tempo monitorado</span><strong>${clockFormat622(clockTotal622())}</strong><small>${clockFormat622(clockTotal622(x=>clockDays622(7).includes(x.day)))} nos últimos 7 dias</small></div><div class="panel stat"><span>Questões resolvidas</span><strong>${state.runs.reduce((a,r)=>a+r.total,0)}</strong><small>${state.runs.length} simulado(s)</small></div><div class="panel stat"><span>Taxa de acerto</span><strong>${avg===null?'—':avg+'%'}</strong><small>Histórico de simulados</small></div></div><div class="grid two" style="margin-top:17px;align-items:start"><section class="panel flat"><h2 class="h2">Por disciplina</h2><p class="caption">Progresso em relação aos tópicos cadastrados.</p><div class="bars" style="margin-top:22px">${subjects.map(({s,pct})=>`<div class="barrow"><span class="label">${escapeHtml(s.short)}</span><div class="progress-track"><div class="progress-fill ${pct===100?'green':''}" style="width:${pct}%"></div></div><span class="percent">${pct}%</span></div>`).join('')}</div></section><section class="panel flat"><h2 class="h2">Atividade recente</h2>${!state.sessions.length&&!state.runs.length?`<div class="alert" style="margin-top:15px"><b>Seu histórico começa com a primeira ação.</b> Conclua uma meta, registre uma aula ou faça um simulado.</div>`:`<div class="timeline" style="margin-top:12px">${[...state.sessions.map(x=>({date:x.date,title:x.label||'Estudo registrado',sub:`${x.minutes} min ${x.estimated?'previstos':'informados'}`,kind:'clock'})),...state.runs.map(x=>({date:x.date,title:x.kind==='lesson'?(lessonForTopic(x.lessonId)?.title||'Treino temático'):'Mini simulado concluído',sub:`${x.correct}/${x.total} acertos`,kind:'quiz'}))].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,9).map(x=>`<div class="timeline-row"><span class="timeline-icon">${icon(x.kind,16)}</span><div><strong>${escapeHtml(x.title)}</strong><small>${escapeHtml(x.sub)} · ${new Date(x.date).toLocaleDateString('pt-BR')}</small></div></div>`).join('')}</div>`}</section></div>${clockProgress622()}<div class="alert" style="margin-top:15px"><b>Sobre o ranking:</b> uma classificação real entre alunos exige usuários autenticados, armazenamento central e simulados padronizados. Nesta versão individual, não exibimos rankings fictícios.</div>`;}
function renderSettings(){return `<div class="kicker">PERSONALIZE SUA ROTINA</div><h1 class="section-title">Um plano que cabe na sua semana.</h1><p class="lead">Ajuste o tempo disponível, os dias de estudo e as matérias de maior dificuldade. Os dados ficam salvos no próprio navegador.</p><div class="grid two" style="align-items:start"><section class="panel flat"><h2 class="h2">Seus horários</h2><div class="field"><label for="setting-minutes">Minutos líquidos por dia</label><input id="setting-minutes" type="number" min="20" max="480" step="10" value="${state.minutes}"><small class="caption">Referência atual: ${state.minutes} min/dia.</small></div><div class="field"><label>Dias em que costuma estudar</label><div class="toggle-days">${['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map((d,i)=>`<button class="day-btn ${state.days.includes(i)?'on':''}" data-action="toggle-day" data-day="${i}" aria-pressed="${state.days.includes(i)}">${d}</button>`).join('')}</div></div><div class="field"><label>Assuntos em que você sente mais dificuldade</label><div class="option-grid">${SUBJECTS.map(s=>`<label class="check-tile"><input type="checkbox" data-action="toggle-weak" value="${s.id}" ${state.weak.includes(s.id)?'checked':''}><span>${escapeHtml(s.short)}</span></label>`).join('')}</div></div><button class="btn block" data-action="save-settings">${icon('check')} Salvar preferências</button></section><section class="panel flat"><h2 class="h2">Aparência</h2><div class="field"><label for="setting-theme">Tema</label><select id="setting-theme"><option value="dark" ${state.theme==='dark'?'selected':''}>Escuro</option><option value="light" ${state.theme==='light'?'selected':''}>Claro</option></select></div>${renderDarkPresets()}<div class="field"><label for="setting-font">Tamanho do texto</label><select id="setting-font">${[13,14,15,16,17,18].map(v=>`<option value="${v}" ${state.font===v?'selected':''}>${v}px ${v===15?'(padrão)':''}</option>`).join('')}</select></div>${clockSettings622()}<h2 class="h2" style="margin:28px 0 10px">Backup e privacidade</h2><p class="caption">O armazenamento é local (IndexedDB, com cópia de segurança local quando disponível). Exporte um JSON para guardar seu progresso fora deste navegador.</p><div class="grid" style="grid-template-columns:1fr 1fr;gap:9px"><button class="btn secondary" data-action="export">${icon('download')} Exportar</button><button class="btn secondary" data-action="import">${icon('upload')} Importar</button></div><input id="import-file" type="file" accept="application/json,.json" style="display:none"><div class="alert" style="margin-top:15px"><b>Importante:</b> apagar os dados do navegador pode apagar seu progresso local. Faça backups periódicos.</div></section></div>`;}
function renderTopicModal(){const t=getTopic(modalTopic);if(!t)return '';const s=getSubject(t.subject),status=getStatus(t.id);const note=state.notes[t.id]||'',related=relatedLessonsForTopic(t.id);return `<div class="modal-backdrop" data-action="close-overlay"><div class="modal" role="dialog" aria-modal="true" aria-label="Tópico ${escapeHtml(t.title)}" ><div class="modal-head"><div><span class="kicker">${escapeHtml(s.name)} · TÓPICO ${t.order+1}</span><h2>${escapeHtml(t.title)}</h2><span class="caption">Roteiro de estudo · ${escapeHtml(statuses[status])}</span></div><button class="btnX" data-action="close-modal" aria-label="Fechar">×</button></div><div class="lesson-note"><b>Orientação para este tópico</b><br>${escapeHtml(GUIDE[t.subject])}<br><br>Confira o conteúdo deste tópico no documento oficial e na legislação aplicável. Identifique a regra, a exceção e um caso concreto antes de praticar. ${related.length?'Aulas relacionadas, bibliografia e questões disponíveis abaixo.':(typeof V56_DEFERRED_TOPICS!=='undefined'&&V56_DEFERRED_TOPICS.includes(t.id)?'Lei nº 1.366/1992: conteúdo adiado até a obtenção do texto integral. Este tópico permanece pendente e ainda não tem aula nem questões próprias.':'Este tópico ainda não contém aula completa nem questões próprias.')}</div><p class="caption" style="margin:9px 0"><a href="${escapeHtml(EDITAL_REFERENCE.pdf)}" target="_blank" rel="noopener noreferrer">Consultar edital oficial, Anexo II ${icon('arrow',12)}</a></p>${related.map(l=>`<div class="lesson-ready"><div><strong>${escapeHtml(l.title)}</strong><small>Teoria, questões e comentários A–E</small></div><button class="btn small" data-action="open-lesson" data-lesson="${escapeHtml(l.id)}">Estudar ${icon('arrow',14)}</button></div>`).join('')}<div class="field"><label for="topic-status">Nível de domínio</label><select id="topic-status" data-action="update-topic" data-topic="${t.id}">${statuses.map((x,i)=>`<option value="${i}" ${status===i?'selected':''}>${escapeHtml(x)}</option>`).join('')}</select></div><div class="review-reminder">${state.reviews[t.id]?.dueAt?`Próxima revisão prevista: <b>${escapeHtml(state.reviews[t.id].dueAt.split('-').reverse().join('/'))}</b>`:status>0?'Este tópico está disponível para revisão.':'O primeiro estudo agenda uma revisão para o dia seguinte.'}</div><div class="field"><label for="topic-note">Minhas notas e fontes de consulta</label><textarea id="topic-note" placeholder="Registre a regra, as exceções e a fonte oficial consultada...">${escapeHtml(note)}</textarea></div><div class="space wrap"><button class="btn secondary" data-action="save-topic-note" data-topic="${t.id}">${icon('pencil')} Salvar anotações</button><button class="btn" data-action="study-topic" data-topic="${t.id}">${icon('clock')} Registrar 25 min estudados</button>${status>0?`<button class="btn secondary" data-action="review-topic" data-topic="${t.id}">${icon('check')} Registrei a revisão</button>`:''}</div><p class="footnote">Para textos legais, confira sempre a redação vigente. ${related.length?'Consulte as referências normativas da aula e a redação vigente.':'Aulas completas, videoaulas e PDFs estão em desenvolvimento para os demais assuntos.'}</p></div></div>`;}
function notify(s){let t=document.querySelector('.toast');if(t)t.remove();t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=s;document.body.appendChild(t);clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>t.remove(),2600);}
function addStudy(minutes,label,topic,task){state.sessions.push({date:new Date().toISOString(),minutes,label,topic:topic||null,task:task||null});state.sessions=state.sessions.slice(-500);}
function completeTask(id){
  const t=getTasks().find(x=>x.id===id);if(!t)return;
  if(t.type==='quiz'&&!state.doneTasks[doneKey(t)]){beginQuiz(10,t.id);notify('O bloco será concluído ao finalizar o simulado.');return;}
  const key=doneKey(t);
  if(t.type==='review'&&state.doneTasks[key]){notify('Revisão registrada. O agendamento já foi atualizado.');return;}
  if(state.doneTasks[key]){
    delete state.doneTasks[key];
    state.sessions=state.sessions.filter(s=>s.task!==key);
    notify('Meta desmarcada.');
  }else{
    state.doneTasks[key]=true;
    // Metas registram conclusão, não duração prevista.
    if(t.type==='review')confirmReview(t.topic);
    if(t.type==='study'&&t.topic){
      if(getStatus(t.topic)===0)state.topicState[t.topic]=1;
      scheduleFirstReview(t.topic);
    }
    notify('Meta concluída e registrada!');
  }
  store();render();
}
function beginQuiz(count,taskId=null){const n=Math.max(5,Math.min(20,Number(count)||10));quiz={ids:quizPool(n),index:0,answers:{},finished:false,wrongOnly:true,planTaskId:taskId,planDate:todayKey()};quiz.optionOrders=quizOptionOrders(quiz.ids);modalTopic=null;view='questions';render();window.scrollTo(0,0);}
function finishQuiz(){if(quiz?.finished)return;if(!quiz||Object.keys(quiz.answers).length!==quiz.ids.length){notify('Responda todas as questões antes de finalizar.');return;}quiz.finished=true;const stats=quizStats();recordQuizFlashcards(quiz);recordAttempt621(quiz,stats,state);if(quiz.planTaskId&&quiz.planDate===todayKey()){
  const t=getTasks().find(t=>t.id===quiz.planTaskId);
  if(t&&!state.doneTasks[doneKey(t)]){
    state.doneTasks[doneKey(t)]=true;
    // O tempo do simulado é monitorado automaticamente.
  }
}store();render();window.scrollTo(0,0);}
function exportData(){clockTick622();clockFlush622();clockMergeState622();const str=JSON.stringify({app:'Rota Study',exportDate:new Date().toISOString(),data:state},null,2);const blob=new Blob([str],{type:'application/json'});const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='rota-study-backup-'+todayKey()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000);notify('Backup exportado.');}
async function importData(file){if(!file)return;try{const parsed=JSON.parse(await file.text());const data=parsed.data??parsed;if(!data||typeof data!=='object'||!data.topicState||!Array.isArray(data.sessions)){throw Error('Estrutura de dados incompatível')}if(!confirm('Importar este backup substituirá o progresso atual neste navegador. Continuar?'))return;clockSuspend622();state=normalize(data);clockReplace622();store();render();clockResume622();notify('Backup importado com sucesso.');}catch(err){notify('Não foi possível importar: arquivo inválido.');}}
function navigate(to){if(!MENU.find(m=>m.id===to))return;if(to==='contests'){contestSelected=null;contestEditor=null;}if(to==='review'){flashSession.clear();flashRevealed=false;flashMode='due';flashLesson='all';}captureReaderOffset();view=to;modalTopic=null;quiz=null;render();window.scrollTo(0,0);}
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;const act=b.dataset.action;if(act==='navigate'){e.preventDefault();navigate(b.dataset.view);}else if(act==='scroll-tasks')$('#daily')?.scrollIntoView({behavior:'smooth',block:'start'});
else if(act.startsWith('contest-')){contestAction(act,b);}
else if(act==='flash-open-lesson'){const l=lessonForTopic(b.dataset.lesson);if(!l)return;navigate('review');flashMode='all';flashLesson=l.id;render();}
 else if(act.startsWith('flash-')){flashAction(act,b);}
 else if(act==='open-topic'){modalTopic=b.dataset.topic;render();}
else if(act==='open-lesson'){if(!lessonForTopic(b.dataset.lesson))return;captureReaderOffset();activeLesson=b.dataset.lesson;readerTools='';readerMobilePanel='';readerRevealed.clear();modalTopic=null;quiz=null;view='lesson';const l=lessonForTopic(activeLesson),chapter=Number(b.dataset.chapter);if(b.hasAttribute('data-chapter')&&Number.isInteger(chapter)&&chapter>=0&&chapter<l.chapters.length){state.readingPositions[l.id]=chapter;lessonReader(l).studyMode='theory';store();}render();window.scrollTo(0,0);restoreReaderOffset(l);}
else if(act==='law-reader-open'){lawReaderOpen(b);}
else if(act==='law-reader-close'){lawReaderClose();}
else if(act.startsWith('document-')){documentAction60(act,b);}
else if(act==='reader-panel'){workspaceToggle(b.dataset.side);}
 else if(act==='reader-focus-enter'){setReaderFocus(true);}
else if(act==='reader-focus-exit'){setReaderFocus(false);}
else if(act==='reader-fullscreen'){toggleReaderFullscreen();}
else if(act==='study-mode'){switchStudyMode(b.dataset.mode);}
else if(act==='reading-page'){setReadingPage(b.dataset.page);}
else if(act==='reader-filter-favorites'){readerFavoritesOnly=!readerFavoritesOnly;render();}
else if(act==='reader-library-subject'){const v=b.dataset.subject;if(v==='all'||SUBJECTS.some(s=>s.id===v)){readerLibrarySubject=v;render();}}
else if(act==='reader-library-reset'){readerFavoritesOnly=false;readerLibrarySubject='all';readerLibraryStatus='all';readerLibraryQuery='';render();}
else if(['reader-tool','reader-favorite','reader-size','reader-reset-appearance','reader-mark','reader-complete','reader-uncomplete','reader-recall-reveal','reader-recall-rate'].includes(act)){readerAction(act,b);}
else if(act==='chapter-practice'){captureReaderOffset();startLessonQuiz(activeLesson,readingPage(LESSONS[activeLesson]));}
else if(act==='chapter-recall'){document.querySelector('.reader-recall-card')?.scrollIntoView({block:'center'});document.querySelector('.reader-recall-card button')?.focus({preventScroll:true});}
else if(act==='lesson-quiz'){captureReaderOffset();startLessonQuiz(b.dataset.lesson);}
else if(act==='back-to-topic'){captureReaderOffset();subjectFilter=getTopic(b.dataset.topic)?.subject||'all';view='edital';modalTopic=b.dataset.topic;render();window.scrollTo(0,0);}
else if(act==='register-lesson'){const l=lessonForTopic(b.dataset.lesson);if(!l)return;clockFlush622();if(getStatus(l.id)===0)state.topicState[l.id]=1;scheduleFirstReview(l.id);store();render();notify('Aula registrada. Revisão agendada.');}
else if(act==='close-modal'||act==='close-overlay'){if(act==='close-overlay'&&e.target!==b)return;modalTopic=null;render();}
else if(act==='filter-subject'){subjectFilter=b.dataset.id;render();}
else if(act==='toggle-task'){completeTask(b.dataset.task);}
else if(act==='refresh-plan'){if(todayDone()>0){notify('Conclua o dia com o plano atual: metas registradas não serão alteradas.');}else{delete state.dailyPlans[todayKey()];getTasks();store();render();notify('Plano de hoje recalculado.');}}
else if(act==='study-topic'){const t=getTopic(b.dataset.topic);if(!t)return;state.notes[t.id]=$('#topic-note')?.value||state.notes[t.id]||'';addStudy(25,t.title,t.id,null);if(getStatus(t.id)===0)state.topicState[t.id]=1;scheduleFirstReview(t.id);store();modalTopic=null;render();notify('25 minutos registrados. Próxima revisão agendada.');}
else if(act==='review-topic'){const t=getTopic(b.dataset.topic);if(!t)return;state.notes[t.id]=$('#topic-note')?.value||state.notes[t.id]||'';const task=getTasks().find(x=>x.type==='review'&&x.topic===t.id);if(task&&!state.doneTasks[doneKey(task)]){state.doneTasks[doneKey(task)]=true;/* A conclusão não adiciona tempo previsto. */}confirmReview(t.id);store();modalTopic=null;render();notify('Revisão registrada e próxima data agendada.');}
else if(act==='save-topic-note'){const t=getTopic(b.dataset.topic);state.notes[t.id]=$('#topic-note')?.value||'';store();notify('Anotações salvas.');}
else if(act.startsWith('errors-')){errorAction621(act,b);}
else if(act==='start-quiz'){beginQuiz(b.dataset.count,b.dataset.task||null);}
else if(act==='quiz-answer'){if(!quiz||quiz.finished||!validAnswer621(Number(b.dataset.index)))return;quiz.answers[quiz.index]=Number(b.dataset.index);render();}
else if(act==='quiz-prev'){quiz.index=Math.max(0,quiz.index-1);render();}
else if(act==='quiz-next'){quiz.index=Math.min(quiz.ids.length-1,quiz.index+1);render();}
else if(act==='quiz-jump'){quiz.index=Number(b.dataset.index);render();}
else if(act==='quiz-finish'){finishQuiz();}
else if(act==='end-quiz'){if(confirm('Sair do simulado? As respostas desta tentativa não serão registradas.')){const thematic=quiz?.mode==='lesson';quiz=null;if(thematic)view='lessons';render();window.scrollTo(0,0);}}
else if(act==='reset-quiz'){quiz=null;render();window.scrollTo(0,0);}
else if(act==='toggle-day'){const n=Number(b.dataset.day);state.days=state.days.includes(n)?state.days.filter(x=>x!==n):[...state.days,n].sort((a,b)=>a-b);store();render();}
else if(act==='dark-preset'){chooseDarkPreset(b.dataset.preset);}
else if(act==='save-settings'){state.minutes=Math.max(20,Math.min(480,Number($('#setting-minutes')?.value)||120));state.theme=$('#setting-theme')?.value==='light'?'light':'dark';state.font=Math.max(13,Math.min(18,Number($('#setting-font')?.value)||15));state.onboardingDone=true;store();render();notify('Preferências atualizadas. Replaneje hoje ou use o novo plano amanhã.');}
else if(act==='export'){exportData();}
else if(act==='import'){$('#import-file')?.click();}
});
document.addEventListener('change',e=>{const x=e.target;if(x.dataset.action==='reader-library-status'&&view==='lessons'){if(['all','new','progress','done'].includes(x.value))readerLibraryStatus=x.value;render();return;}if(x.dataset.action==='reader-width'&&view==='lesson'&&['compact','normal','wide'].includes(x.value)){readerState().prefs.width=x.value;store();readerAppearance();document.querySelectorAll('[data-action="reader-width"]').forEach(el=>el.value=x.value);return;}if(x.dataset.action==='flash-lesson'){flashLesson=x.value;flashSession.clear();flashRevealed=false;render();return;}if(view==='lesson'&&['reader-theme','reader-spacing','reader-font','reader-text-size'].includes(x.dataset.action)){const p=readerState().prefs;if(x.dataset.action==='reader-theme'&&['system','light','sepia','dark'].includes(x.value))p.theme=x.value;if(x.dataset.action==='reader-spacing'&&['compact','normal','wide'].includes(x.value))p.spacing=x.value;if(x.dataset.action==='reader-font'&&['serif','sans'].includes(x.value))p.font=x.value;if(x.dataset.action==='reader-text-size'){const v=Number(x.value);if(!Number.isFinite(v)||v<14||v>28)return;p.size=v;}store();readerAppearance();return;}if(x.dataset.action==='reading-select'){setReadingPage(x.value);return;}if(x.id==='import-file')importData(x.files?.[0]);if(x.dataset.action==='toggle-weak'){state.weak=x.checked?[...new Set([...state.weak,x.value])]:state.weak.filter(id=>id!==x.value);store();}if(x.dataset.action==='update-topic'){state.topicState[x.dataset.topic]=Number(x.value);if(Number(x.value)>0)scheduleFirstReview(x.dataset.topic);store();render();notify('Nível de domínio atualizado.')}if(x.dataset.action==='quiz-wrong-only'){quiz.wrongOnly=x.checked;render();}});

/* V16 — Revisão adaptativa local. Cartões reutilizam as respostas do Reader e
 * as justificativas do banco; nunca são gerados a partir de texto não validado. */
let flashMode='due',flashLesson='all',flashRevealed=false;
const flashSession=new Set();
function normalizeFlashcards(raw){
 const out=Object.create(null);
 for(const [id,v] of Object.entries(readerObj(raw))){
  if(!/^[a-z0-9:._-]{1,160}$/i.test(id)||!v||typeof v!=='object'||!['again','partial','known'].includes(v.rating))continue;
  if(typeof v.dueAt!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v.dueAt))continue;
  out[id]={rating:v.rating,step:Math.max(0,Math.min(5,Math.floor(Number(v.step)||0))),dueAt:v.dueAt,reviews:Math.max(0,Math.min(100000,Math.floor(Number(v.reviews)||0)))};
 }
 return out;
}
function quizFlashId(q){
 let h=2166136261;const input=String(q.cat)+'|'+String(q.lessonId||'')+'|'+String(q.q);
 for(let i=0;i<input.length;i++)h=Math.imul(h^input.charCodeAt(i),16777619);
 return 'quiz:'+((h>>>0).toString(36));
}
function flashDeck(){
 const cards=[];
 for(const l of Object.values(LESSONS)){
  const rr=lessonReader(l),active=getStatus(l.id)>0||rr.done.length>0||Object.keys(rr.recall).length>0;
  const chapters=typeof CHAPTER_RECALL==='undefined'?[]:(CHAPTER_RECALL[l.id]||[]);
  const answers=typeof FINAL_RECALL_ANSWERS==='undefined'?[]:(FINAL_RECALL_ANSWERS[l.id]||[]);
  chapters.forEach((pair,i)=>{if(pair?.[0]&&pair?.[1])cards.push({id:l.id+':c'+i,lesson:l.id,title:l.title,q:pair[0],answer:pair[1],active,kind:'Capítulo '+(i+1)});});
  (l.recall||[]).forEach((q,i)=>{if(q&&answers[i])cards.push({id:l.id+':f'+i,lesson:l.id,title:l.title,q,answer:answers[i],active,kind:'Recordação final'});});
  for(const c of snipData(l).personalCards)cards.push({id:l.id+':personal:'+c.id,lesson:l.id,title:l.title,q:c.q,answer:c.answer,source:c.source,active:true,kind:'Flashcard pessoal'});
 }
 for(const q of QUIZ_BANK){
  const id=quizFlashId(q);if(!state.flashcards[id])continue;
  cards.push({id,lesson:q.lessonId||'mixed',title:lessonForTopic(q.lessonId)?.title||getSubject(q.cat)?.name||q.cat,q:q.q,options:q.options,answer:q.options[q.correct]+' — '+(q.explanations?.[q.correct]||''),active:true,kind:'Erro de questão'});
 }
 return cards;
}
function flashEligible(c){return c.active||!!state.flashcards[c.id];}
function flashIsDue(c){return flashEligible(c)&&(!state.flashcards[c.id]||state.flashcards[c.id].dueAt<=todayKey());}
function flashcardDueCount(){return flashDeck().filter(flashIsDue).length;}
function flashPriority(c){const v=state.flashcards[c.id];return v?.rating==='again'?0:v?.rating==='partial'?1:!v?2:3;}
function flashQueue(){
 return flashDeck().filter(c=>(flashLesson==='all'||c.lesson===flashLesson)&&(flashMode==='all'||flashIsDue(c))&&!flashSession.has(c.id)).sort((a,b)=>flashPriority(a)-flashPriority(b)||(state.flashcards[a.id]?.dueAt||'').localeCompare(state.flashcards[b.id]?.dueAt||'')||a.id.localeCompare(b.id));
}
function rateFlashcard(id,rating){
 if(!['again','partial','known'].includes(rating))return;
 const prior=state.flashcards[id],step=rating==='again'?0:rating==='partial'?Math.max(0,(prior?.step||0)-1):Math.min(5,prior?prior.step+1:0);
 const gaps=[1,3,7,14,30,60],days=rating==='again'?1:rating==='partial'?2:gaps[step];
 state.flashcards[id]={rating,step,dueAt:offsetDate(todayKey(),days),reviews:(prior?.reviews||0)+1};
 if(rating!=='known'&&!id.startsWith('quiz:')){
  const topic=id.replace(/:personal:s-[a-z0-9-]+$/,'').replace(/:[cf]\d+$/,'');if(getTopic(topic)){scheduleFirstReview(topic);const review=state.reviews[topic],tomorrow=offsetDate(todayKey(),1);if(review&&review.dueAt>tomorrow)review.dueAt=tomorrow;}
 }
}
function recordQuizFlashcards(run){
 run.ids.forEach((index,i)=>{
  const q=QUIZ_BANK[index];if(!q)return;const id=quizFlashId(q);
  if(run.answers[i]!==q.correct){rateFlashcard(id,'again');state.flashcards[id].dueAt=todayKey();}
  else if(state.flashcards[id])rateFlashcard(id,'known');
 });
 if(run.lessonId){const topic=run.lessonId;const wrong=run.ids.filter((index,i)=>run.answers[i]!==QUIZ_BANK[index].correct).length;
  if(getStatus(topic)===0)state.topicState[topic]=1;scheduleFirstReview(topic);
  if(wrong/run.ids.length>=0.3&&state.reviews[topic]){const tomorrow=offsetDate(todayKey(),1);if(state.reviews[topic].dueAt>tomorrow)state.reviews[topic].dueAt=tomorrow;}
 }
}
function renderFlashcards(){
 const deck=flashDeck(),due=deck.filter(flashIsDue).length,known=deck.filter(c=>state.flashcards[c.id]?.rating==='known').length,queue=flashQueue(),c=queue[0];
 const lessons=[...new Map(deck.map(x=>[x.lesson,x.title])).entries()];
 const btn=(mode,label)=>'<button class="btn secondary small" data-action="flash-mode" data-mode="'+mode+'" aria-pressed="'+(flashMode===mode)+'">'+label+'</button>';
 let body='<div class="panel flat flash-empty"><h2>'+ (flashSession.size?'Sessão concluída!':'Nenhum cartão disponível nesta seleção')+'</h2><p class="caption">'+(flashSession.size?'Suas avaliações foram salvas. Volte na próxima data indicada.':'Estude uma aula ou explore os cartões disponíveis.')+'</p><button class="btn secondary" data-action="flash-mode" data-mode="all">Explorar cartões</button></div>';
 if(c){const v=state.flashcards[c.id];body='<section class="panel flat flash-card" aria-label="Cartão de revisão"><div class="space wrap"><span class="kicker">'+escapeHtml(c.kind)+'</span><span class="quiet-tag">'+queue.length+' restantes nesta fila</span></div><p class="caption">'+escapeHtml(c.title)+'</p><h2 class="flash-question">'+escapeHtml(c.q)+'</h2>'+(c.options?'<div class="flash-options">'+c.options.map((o,i)=>'<p>'+String.fromCharCode(65+i)+') '+escapeHtml(o)+'</p>').join('')+'</div>':'')+(flashRevealed?'<div class="flash-answer"><span class="kicker">RESPOSTA</span><p>'+escapeHtml(c.answer)+'</p>'+(c.source?'<p class="caption">Fonte: '+escapeHtml(c.source)+'</p>':'')+'<p class="caption">Avalie sua recordação, não apenas o reconhecimento.</p><div class="flash-actions">'+[['again','Não lembrei · 1 dia'],['partial','Parcial · 2 dias'],['known','Lembrei']].map(([rating,label])=>'<button class="btn secondary" data-action="flash-rate" data-rating="'+rating+'" data-card="'+escapeHtml(c.id)+'">'+label+'</button>').join('')+'</div></div>':'<p class="caption">Responda mentalmente antes de revelar.</p><button class="btn block" data-action="flash-reveal">Revelar resposta</button>')+(v?'<p class="caption">Próxima revisão registrada: '+escapeHtml(v.dueAt.split('-').reverse().join('/'))+'</p>':'')+'<button class="btn ghost small" data-action="flash-skip">Pular por enquanto</button></section>';}
 return '<div class="kicker">MEMÓRIA ATIVA</div><h1 class="section-title">Revisão inteligente</h1><p class="lead">Recupere o conteúdo da memória e revise mais cedo aquilo que ainda não domina.</p><div class="quick-stats flash-stats"><div class="panel stat compact-stat"><span>Para revisar</span><strong>'+due+'</strong></div><div class="panel stat compact-stat"><span>Lembrados</span><strong>'+known+'</strong></div><div class="panel stat compact-stat"><span>Nesta sessão</span><strong>'+flashSession.size+'</strong></div></div><div class="panel flat flash-filter"><div class="flash-actions">'+btn('due','Para hoje')+btn('all','Explorar todos')+'</div><label class="caption" for="flash-lesson">Filtrar por aula</label><select id="flash-lesson" data-action="flash-lesson"><option value="all">Todas</option>'+lessons.map(([id,title])=>'<option value="'+escapeHtml(id)+'" '+(flashLesson===id?'selected':'')+'>'+escapeHtml(id==='mixed'?'Simulados mistos':title)+'</option>').join('')+'</select></div>'+body+'<p class="caption flash-foot">Os intervalos se adaptam às suas avaliações (1 a 60 dias). Os cartões usam as respostas das aulas, os erros registrados e os flashcards pessoais criados a partir de trechos. O domínio indicado é autoavaliado; não substitui uma prova.</p>';
}
function flashAction(act,b){
 if(view!=='review')return;
 if(act==='flash-mode'){flashMode=b.dataset.mode==='all'?'all':'due';flashSession.clear();flashRevealed=false;render();return;}
 const c=flashQueue()[0];if(!c)return;
 if(act==='flash-reveal')flashRevealed=true;
 else if(act==='flash-skip'){flashSession.add(c.id);flashRevealed=false;}
 else if(act==='flash-rate'){if(!flashRevealed||b.dataset.card!==c.id||!['again','partial','known'].includes(b.dataset.rating))return;rateFlashcard(c.id,b.dataset.rating);flashSession.add(c.id);flashRevealed=false;store();notify('Avaliação salva. Próxima revisão agendada.');}
 else return;render();
}

/* V37 — local legal reader; no change to stored progress. */
function lawReaderNotes(l,page){
 const notes=typeof LAW_NOTES==='undefined'?[]:(LAW_NOTES[l.id]||[]);
 return page<l.chapters.length?notes.filter(n=>n.chapter===page):notes;
}
function lawReaderNumbers(value){
 const numbers=new Set(),re=/\barts?\.?\s*(\d+[º°]?(?:\s*[-–]\s*[a-z])?(?:(?:\s*,\s*|\s+e\s+)\d+[º°]?(?:\s*[-–]\s*[a-z])?)*)/gi;
 for(const m of String(value??'').matchAll(re)){
  for(const x of m[1].matchAll(/\d+[º°]?(?:\s*[-–]\s*[a-z])?/gi))numbers.add(x[0].replace(/[º°\s]/g,'').replace('–','-').toUpperCase());
 }
 return numbers;
}
function lawReaderButton(n,key='',num='',label='Consultar lei seca'){
 return '<button type="button" class="law-reader-link" data-action="law-reader-open" data-note="'+escapeHtml(n.id)+'" data-key="'+escapeHtml(key)+'" data-num="'+escapeHtml(num)+'" aria-expanded="false">'+escapeHtml(label)+'</button>';
}
function lawReaderLinks(l,page,p){
 const numbers=lawReaderNumbers(p);if(!numbers.size)return '';
 const seen=new Set(),links=[];
 for(const n of lawReaderNotes(l,page)){
  const refs=lawArticleRefs(n);
  for(const {key,num,art} of refs){
   const id=key+':'+num;if(!numbers.has(String(num).toUpperCase())||seen.has(id)||!art)continue;
   seen.add(id);links.push(lawReaderButton(n,key,num,(key==='R1031'?'Res. 1.031/2026':key)+' · '+art.title));
  }
 }
 return links.length?'<div class="law-reader-links" aria-label="Dispositivos citados disponíveis na base local">'+links.join('')+'</div>':'';
}
/* V61.2 — consulta jurídica contextual no fluxo da aula, sem painel lateral. */
let inlineLawTrigger=null;
function lawReaderOpen(b,keepPosition=true){
 const l=lessonForTopic(activeLesson),content=$('#reader-content');
 if(view!=='lesson'||!l||!content?.contains(b))return;
 if(inlineLawTrigger===b&&$('#law-reader')){lawReaderClose();return;}
 const n=lawReaderNotes(l,readingPage(l)).find(x=>x.id===b.dataset.note);if(!n)return;
 const key=b.dataset.key||'',num=b.dataset.num||'',chosen=key&&num?lawArticleRefs(n).find(r=>r.key===key&&String(r.num)===num&&r.art&&r.norm):null;
 if((key||num)&&!chosen)return;
 const y=b.getBoundingClientRect().top;
 lawReaderClose(false);
 const panel=document.createElement('section');
 panel.id='law-reader';panel.className='law-inline-reader';
 panel.setAttribute('aria-labelledby','law-reader-title');
 panel.innerHTML='<div class="law-inline-heading"><div><span class="kicker">CONSULTA JURÍDICA</span><h3 id="law-reader-title">'+escapeHtml(chosen?chosen.art.title:n.title)+'</h3></div><button type="button" class="btn secondary small" data-action="law-reader-close">Fechar</button></div><p class="law-inline-norm">'+escapeHtml(chosen?chosen.norm.title:n.article)+'</p>'+renderLawArticle(n,chosen?{key,num}:null,true)+'<div class="law-reader-reference"><span class="law-caption">REFERÊNCIA DO COMENTÁRIO</span><a class="reader-source-link" target="_blank" rel="noopener noreferrer" href="'+escapeHtml(n.url)+'">'+escapeHtml(n.source)+' '+icon('arrow',13)+'</a></div><button type="button" class="btn ghost small law-inline-return" data-action="law-reader-close">Fechar consulta e voltar à leitura</button>';
 const anchor=b.closest('.law-reader-links')||b;
 anchor.after(panel);
 inlineLawTrigger=b;b.setAttribute('aria-expanded','true');b.setAttribute('aria-controls','law-reader');
 snipClear();paintSnips();
 if(keepPosition)window.scrollBy(0,b.getBoundingClientRect().top-y);
}
function lawReaderClose(restoreFocus=true){
 const panel=$('#law-reader'),trigger=inlineLawTrigger;
 if(!panel){inlineLawTrigger=null;return;}
 snipClear();panel.remove();inlineLawTrigger=null;
 if(trigger?.isConnected){
  trigger.setAttribute('aria-expanded','false');trigger.removeAttribute('aria-controls');
  if(restoreFocus){trigger.focus({preventScroll:true});if(trigger.getBoundingClientRect().top<readerTopInset60()||trigger.getBoundingClientRect().bottom>innerHeight)trigger.scrollIntoView({block:'center',behavior:'auto'});}
 }
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#snip-toolbar')){e.preventDefault();e.stopPropagation();snipClear();window.getSelection?.()?.removeAllRanges();return;}
 const panel=$('#law-reader');
 if(e.key==='Escape'&&panel&&(panel.contains(document.activeElement)||document.activeElement===inlineLawTrigger)){e.preventDefault();e.stopPropagation();lawReaderClose();}
},true);

/* V39: exact text highlights and personal flashcards. */
const SNIP_COLORS={yellow:'Amarelo',green:'Lavanda',blue:'Azul',pink:'Rosa'};
const SNIP_KEYS=Object.keys(SNIP_COLORS);
let snipDraft=null,snipEditing=false;
function snipHash(t){let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return (h>>>0).toString(36);}
function snipValidId(id){return typeof id==='string'&&/^s-[a-z0-9-]{5,80}$/.test(id);}
function normalizeSnips(raw){
 const out=[],seen=new Set();
 for(const x of Array.isArray(raw)?raw:[]){
  if(out.length>=500||!x||!snipValidId(x.id)||seen.has(x.id)||!SNIP_KEYS.includes(x.color))continue;
  if(typeof x.segment!=='string'||!/^(t:\d+:\d+|l:[a-zA-Z0-9_-]+:[a-zA-Z0-9_-]+:\d+)$/.test(x.segment))continue;
  if(!Number.isInteger(x.start)||!Number.isInteger(x.end)||x.start<0||x.end<=x.start||x.end>1000000||typeof x.quote!=='string'||x.quote.length!==x.end-x.start||x.quote.length>1600||!x.quote.trim()||typeof x.hash!=='string'||!/^[a-z0-9]+$/.test(x.hash))continue;
  seen.add(x.id);out.push({id:x.id,segment:x.segment,start:x.start,end:x.end,quote:x.quote,hash:x.hash,color:x.color,source:String(x.source||'Trecho da aula').slice(0,350)});
 }return out;
}
function normalizePersonalCards(raw){
 const out=[],seen=new Set();
 for(const x of Array.isArray(raw)?raw:[]){
  if(out.length>=200||!x||!snipValidId(x.id)||seen.has(x.id)||typeof x.q!=='string'||typeof x.answer!=='string'||!x.q.trim()||!x.answer.trim()||x.q.length>240||x.answer.length>1600)continue;
  seen.add(x.id);out.push({id:x.id,q:x.q,answer:x.answer,source:String(x.source||'Trecho da aula').slice(0,350)});
 }return out;
}
function snipId(items){let id;do{id='s-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);}while(items.some(x=>x.id===id));return id;}
function snipData(l){const r=lessonReader(l);if(!Array.isArray(r.snippets))r.snippets=[];if(!Array.isArray(r.personalCards))r.personalCards=[];return r;}
function snipAttrs(segment,source){return 'data-snip-segment="'+escapeHtml(segment)+'" data-snip-source="'+escapeHtml(source)+'"';}
function snipMatches(m,text){return m.hash===snipHash(text)&&text.slice(m.start,m.end)===m.quote;}
function snipMerge(items,draft,color,id){
 const out=[];
 for(const m of items){
  if(m.segment!==draft.segment||m.hash!==draft.hash||m.end<=draft.start||m.start>=draft.end){out.push(m);continue;}
  if(m.start<draft.start)out.push({...m,end:draft.start,quote:m.quote.slice(0,draft.start-m.start)});
  if(m.end>draft.end)out.push({...m,id:m.start<draft.start?snipId([...items,...out]):m.id,start:draft.end,quote:m.quote.slice(draft.end-m.start)});
 }
 out.push({...draft,id,color});return out;
}
function paintSnips(){
 const l=lessonForTopic(activeLesson);if(view!=='lesson'||!l)return;
 const marks=snipData(l).snippets;
 for(const el of document.querySelectorAll('[data-snip-segment]')){
  for(const m of el.querySelectorAll('mark[data-personal-highlight]'))m.replaceWith(...m.childNodes);
  el.normalize();const text=el.textContent||'',matches=marks.filter(m=>m.segment===el.dataset.snipSegment&&snipMatches(m,text));
  if(!matches.length)continue;
  const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];let n,offset=0;
  while(n=w.nextNode()){nodes.push({node:n,start:offset,end:offset+n.length});offset+=n.length;}
  for(const p of nodes){
   const hits=matches.filter(m=>m.start<p.end&&m.end>p.start).sort((a,b)=>b.start-a.start);let limit=p.end;
   for(const m of hits){
    const a=Math.max(p.start,m.start),b=Math.min(limit,m.end);if(b<=a)continue;
    const target=p.node.splitText(a-p.start);target.splitText(b-a);
    const tag=document.createElement('mark');tag.dataset.personalHighlight=m.id;tag.dataset.color=m.color;tag.title=SNIP_COLORS[m.color];target.replaceWith(tag);tag.append(target);limit=a;
   }
  }
 }
}
function snipElement(n){return (n?.nodeType===1?n:n?.parentElement)?.closest?.('[data-snip-segment]')||null;}
function snipCapture(){
 if(view!=='lesson'||snipEditing)return;
 const l=lessonForTopic(activeLesson),sel=window.getSelection?.();if(!l||!sel||sel.isCollapsed||sel.rangeCount!==1)return;
 const r=sel.getRangeAt(0),el=snipElement(r.startContainer);
 if(!el||el!==snipElement(r.endContainer)){snipClear();return;}
 const before=document.createRange();before.selectNodeContents(el);before.setEnd(r.startContainer,r.startOffset);
 const start=before.toString().length,quote=r.toString(),text=el.textContent||'',end=start+quote.length;
 if(!quote.trim()||quote.length>1600||text.slice(start,end)!==quote){snipClear();return;}
 snipDraft={lesson:l.id,segment:el.dataset.snipSegment,source:el.dataset.snipSource||'Trecho da aula',start,end,quote,hash:snipHash(text)};
 snipShow(el,r);
}
function snipClear(){snipDraft=null;snipEditing=false;$('#snip-toolbar')?.remove();}
function snipShow(el,range){
 const host=$('.reader-page'),l=lessonForTopic(activeLesson);if(!host||!l)return;
 const editorial=editorialPilot61(l.id);
 let bar=$('#snip-toolbar');if(bar&&bar.parentElement===host&&!editorial)return;
 if(editorial){
  if(!bar||bar.parentElement!==host){bar?.remove();bar=document.createElement('section');bar.id='snip-toolbar';bar.className='snip-toolbar ed-snip-toolbar';bar.setAttribute('aria-label','Ações do trecho selecionado');host.append(bar);}
  const signature=editorialSelectionSignature61(snipDraft);
  if(bar.dataset.selectionSignature!==signature){bar.dataset.selectionSignature=signature;bar.innerHTML='<div class="snip-head"><strong>Trecho selecionado</strong><button type="button" class="btn ghost small" data-action="snip-cancel">Fechar</button></div>'+editorialSnipControls61(l);}
  positionEditorialSnip61(bar,range);return;
 }
 bar?.remove();bar=document.createElement('section');bar.id='snip-toolbar';bar.className='snip-toolbar';bar.setAttribute('aria-label','Ações do trecho selecionado');
 bar.innerHTML='<div class="snip-head"><strong>Trecho selecionado</strong><button type="button" class="btn ghost small" data-action="snip-cancel">Fechar</button></div><div class="snip-actions">'+SNIP_KEYS.map(c=>'<button type="button" class="snip-swatch" data-color="'+c+'" data-action="snip-mark" aria-label="Destacar em '+SNIP_COLORS[c]+'" title="'+SNIP_COLORS[c]+'"><span></span></button>').join('')+'<button type="button" class="btn secondary small" data-action="snip-create">'+icon('layers',15)+' Flashcard</button></div><p class="caption">Escolha a cor ou crie um cartão.</p>';host.append(bar);
}
function snipEditor(){
 const bar=$('#snip-toolbar');if(!bar||!snipDraft)return;snipEditing=true;
 const editorial=bar.classList.contains('ed-snip-toolbar');if(editorial){bar.classList.remove('ed-snip-anchored');bar.classList.add('ed-snip-editing');}
 bar.innerHTML='<div class="snip-head"><strong>Novo flashcard pessoal</strong><button type="button" class="btn ghost small" data-action="snip-cancel">Cancelar</button></div><label for="snip-question">Pergunta (com suas palavras)</label><textarea id="snip-question" maxlength="240" rows="2" placeholder="O que preciso lembrar?"></textarea>'+(editorial?'<p class="caption ed-card-count" id="ed-card-count">0 / 240</p>':'')+'<div class="snip-preview"><span class="kicker">RESPOSTA · TRECHO SELECIONADO</span><p>'+escapeHtml(snipDraft.quote)+'</p><small class="caption">'+escapeHtml(snipDraft.source)+'</small></div><button type="button" class="btn block" data-action="snip-save" '+(editorial?'disabled':'')+'>Salvar flashcard</button><p class="caption">O cartão entrará na revisão espaçada desta aula.</p>';$('#snip-question')?.focus({preventScroll:true});
}
function snipNotebook(l){
 const r=snipData(l);
 return '<div class="snip-notebook"><p class="caption">Selecione um trecho dentro de um único parágrafo da teoria ou da legislação (até 1.600 caracteres). Os dados ficam neste dispositivo.</p><h4>Trechos destacados · '+r.snippets.length+'</h4>'+(r.snippets.length?r.snippets.map(m=>'<article class="snip-item"><div class="snip-head"><span class="snip-tag" data-color="'+escapeHtml(m.color)+'">'+escapeHtml(SNIP_COLORS[m.color])+'</span><button class="btn ghost small" data-action="snip-delete-mark" data-id="'+escapeHtml(m.id)+'">Remover</button></div><blockquote>'+escapeHtml(m.quote)+'</blockquote><p class="caption">'+escapeHtml(m.source)+'</p></article>').join(''):'<p class="caption">Nenhum trecho destacado.</p>')+'<h4>Flashcards pessoais · '+r.personalCards.length+'</h4>'+(r.personalCards.length?r.personalCards.map(c=>'<article class="snip-item"><div class="snip-head"><strong>'+escapeHtml(c.q)+'</strong><button class="btn ghost small" data-action="snip-delete-card" data-id="'+escapeHtml(c.id)+'">Excluir</button></div><blockquote>'+escapeHtml(c.answer)+'</blockquote><p class="caption">'+escapeHtml(c.source)+'</p></article>').join(''):'<p class="caption">Nenhum flashcard pessoal.</p>')+'</div>';
}
function snipRefresh(l){const el=$('.snip-notebook');if(el)el.outerHTML=snipNotebook(l);}
function snipAct(act,b){
 if(act==='snip-cancel'){window.getSelection?.()?.removeAllRanges();snipClear();return;}
 const l=lessonForTopic(activeLesson);if(view!=='lesson'||!l)return;const r=snipData(l);
 if(act==='snip-delete-mark'||act==='snip-delete-card'){
  const id=b.dataset.id;if(!snipValidId(id))return;
  if(act==='snip-delete-mark'){r.snippets=r.snippets.filter(x=>x.id!==id);paintSnips();}
  else{if(!r.personalCards.some(x=>x.id===id)||!confirm('Excluir este flashcard pessoal e seu histórico de revisão?'))return;r.personalCards=r.personalCards.filter(x=>x.id!==id);delete state.flashcards[l.id+':personal:'+id];}
  store();snipRefresh(l);return;
 }
 if(!snipDraft||snipDraft.lesson!==l.id)return;
 if(act==='snip-note'&&editorialPilot61(l.id)){
  const page=readingPage(l);if(page>=l.chapters.length)return;
  const next=editorialAppendNote61(r.notes[page],snipDraft.quote,snipDraft.source);
  if(next.status!=='ok'){notify(next.status==='limit'?'A anotação chegou ao limite de 12.000 caracteres.':next.status==='duplicate'?'Este trecho já está na anotação.':'Selecione um trecho válido.');return;}
  r.notes[page]=next.value;store();const field=$('#reader-note');if(field){field.value=next.value;const count=$('#ed-note-count');if(count)count.textContent=editorialNoteCount61(next.value);}
  window.getSelection?.()?.removeAllRanges();snipClear();notify('Trecho adicionado à anotação do capítulo.');return;
 }
 if(act==='snip-create'){snipEditor();return;}
 if(act==='snip-save'){
  const q=($('#snip-question')?.value||'').trim();if(!q||q.length>240){$('#snip-question')?.focus();return;}
  if(r.personalCards.length>=200){notify('Limite de 200 cartões pessoais nesta aula.');return;}
  if(r.personalCards.some(x=>x.q===q&&x.answer===snipDraft.quote)){notify('Este cartão já existe.');return;}
  r.personalCards.push({id:snipId(r.personalCards),q,answer:snipDraft.quote,source:snipDraft.source});store();window.getSelection?.()?.removeAllRanges();snipClear();snipRefresh(l);notify('Flashcard salvo na revisão inteligente.');return;
 }
 if(act==='snip-mark'){
  const color=b.dataset.color;if(!SNIP_KEYS.includes(color))return;
  const {lesson,...draft}=snipDraft,updated=snipMerge(r.snippets,draft,color,snipId(r.snippets));
  if(updated.length>500){notify('Limite de 500 destaques nesta aula.');return;}
  r.snippets=updated;store();window.getSelection?.()?.removeAllRanges();snipClear();paintSnips();snipRefresh(l);notify('Trecho destacado.');
 }
}
document.addEventListener('selectionchange',snipCapture);
document.addEventListener('pointerdown',e=>{if(snipDraft&&!snipEditing&&!e.target.closest?.('#snip-toolbar'))snipClear();});
document.addEventListener('pointerup',()=>{if(view==='lesson'&&!snipEditing)snipCapture();});
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-action^="snip-"]');if(b)snipAct(b.dataset.action,b);});


/* V40 — study lenses with independent chapter reading positions. */
const STUDY_MODES={theory:'Teoria completa',law:'Lei seca',review:'Revisão rápida'};
function normalizeStudyMode(v){return Object.hasOwn(STUDY_MODES,v)?v:'theory';}
function normalizeModeOffsets(raw,chapterCount){
 const out={law:{},review:{}};
 for(const mode of ['law','review']){
  for(const [key,value] of Object.entries(readerObj(readerObj(raw)[mode]))){
   if(/^\d+$/.test(key)&&Number(key)<chapterCount&&typeof value==='number'&&Number.isFinite(value))out[mode][key]=Math.max(0,Math.min(100000,value));
  }
 }
 return out;
}
function hasLawStudyMode(l){return l.referenceType!=='study';}
function studyMode(l,page=readingPage(l)){const mode=page<l.chapters.length?normalizeStudyMode(lessonReader(l).studyMode):'theory';return mode==='law'&&(!hasLawStudyMode(l)||editorialPilot61(l.id))?'theory':mode;}
function studyOffsets(l,page){
 const r=lessonReader(l),mode=studyMode(l,page);
 if(mode==='theory')return r.offsets;
 if(!r.modeOffsets)r.modeOffsets={law:{},review:{}};
 return r.modeOffsets[mode]||(r.modeOffsets[mode]={});
}
function renderStudyMode(l,page){
 if(page>=l.chapters.length)return '';
 const mode=studyMode(l,page);
 const descriptions={theory:'Explicações completas, exemplos e legislação comentada.',law:'Dispositivos vinculados ao capítulo, com jurisprudência separada e fonte identificada.',review:'Pontos essenciais extraídos dos comentários e alertas da aula.'};
 return '<section class="study-mode" aria-label="Modo de estudo"><div class="study-mode-label"><span class="kicker">MODO DE ESTUDO</span><span class="caption">Posição salva por modo</span></div><div class="study-mode-options" role="group" aria-label="Escolha como estudar">'+Object.entries(STUDY_MODES).filter(([k])=>k!=='law'||(hasLawStudyMode(l)&&!editorialPilot61(l.id))).map(([k,label])=>'<button type="button" class="study-mode-button" data-action="study-mode" data-mode="'+k+'" aria-pressed="'+(mode===k)+'">'+escapeHtml(label)+'</button>').join('')+'</div><p class="caption">'+escapeHtml(descriptions[mode])+'</p></section>';
}
function switchStudyMode(mode){
 const l=lessonForTopic(activeLesson);
 if(view!=='lesson'||!l||readingPage(l)>=l.chapters.length||!Object.hasOwn(STUDY_MODES,mode)||(mode==='law'&&(!hasLawStudyMode(l)||editorialPilot61(l.id)))||studyMode(l)===mode)return;
 captureReaderOffset();clearTimeout(readerScrollTimer);
 lessonReader(l).studyMode=mode;store();render();
 const el=$('#reader-content'),btn=el?.querySelector('[data-action="study-mode"][data-mode="'+mode+'"]');
 el?.scrollIntoView?.({block:'start',behavior:'auto'});restoreReaderOffset(l);
 btn?.focus({preventScroll:true});
}
function studyLawGroups(notes){
 const seen=new Set(),groups={article:[],jurisprudence:[],other:[]},missing=[],doctrine=[];
 for(const n of notes){
  if(typeof LAW_DOCTRINE_IDS!=='undefined'&&LAW_DOCTRINE_IDS.includes(n.id)){doctrine.push(n);continue;}
  const refs=lawArticleRefs(n);if(!refs.length){missing.push(n);continue;}
  for(const r of refs){
   if(!r.art||!r.norm){missing.push(n);continue;}
   const id=r.key+':'+r.num;if(seen.has(id))continue;seen.add(id);
   const kind=r.norm.kind||'article',group=kind==='article'?'article':['súmula','tese'].includes(kind)?'jurisprudence':'other';
   groups[group].push({...r,n});
  }
 }
 return {groups,missing:[...new Map(missing.map(n=>[n.id,n])).values()],doctrine};
}
function studyModeJump(mode,label){return '<button type="button" class="btn secondary small" data-action="study-mode" data-mode="'+mode+'">'+escapeHtml(label)+'</button>';}
function renderStudyLaw(l,page){
 const notes=lawReaderNotes(l,page),{groups,missing,doctrine}=studyLawGroups(notes);
 const group=(title,items)=>items.length?'<section class="study-law-group"><h3>'+escapeHtml(title)+' <span class="caption">· '+items.length+'</span></h3>'+items.map(({n,key,num})=>'<div class="study-law-item">'+renderLawArticle(n,{key,num:String(num)},true)+'</div>').join('')+'</section>':'';
 const count=Object.values(groups).reduce((a,x)=>a+x.length,0);
 return '<div class="study-mode-intro"><span class="kicker">CONSULTA NORMATIVA</span><p>'+ (count?'Leitura dos textos vinculados a este capítulo, sem os comentários da teoria. Dispositivos repetidos são apresentados uma única vez.':'Este capítulo não tem dispositivos integrais vinculados diretamente à base local. Não foram feitas associações automáticas.')+'</p><p class="caption">A data e a origem de cada texto estão indicadas abaixo. Esta consulta não constitui uma nova conferência integral de vigência.</p></div>'+group('Legislação',groups.article)+group('Jurisprudência · STF',groups.jurisprudence)+group('Outros textos de referência',groups.other)+(missing.length?'<section class="study-mode-notice"><h3>Referências sem texto integral</h3><ul>'+missing.map(n=>'<li>'+escapeHtml(n.article)+' — '+escapeHtml(n.title)+'</li>').join('')+'</ul></section>':'')+(doctrine.length?'<section class="study-mode-notice"><h3>Conceitos doutrinários</h3><p class="caption">Não correspondem a artigos de lei. Consulte a teoria para estudá-los.</p><ul>'+doctrine.map(n=>'<li>'+escapeHtml(n.title)+'</li>').join('')+'</ul></section>':'')+'<div class="study-mode-end">'+studyModeJump('theory','Voltar à teoria')+'</div>';
}
function renderStudyReview(l,page){
 const chapter=l.chapters[page],notes=lawReaderNotes(l,page);
 const useful=notes.filter(n=>n.comment||n.trap);
 const cards=useful.map(n=>'<article class="study-review-card"><div class="study-review-meta"><span class="kicker">'+escapeHtml(n.article)+'</span><h3>'+escapeHtml(n.title)+'</h3></div>'+(n.comment?'<p>'+readingText(n.comment)+'</p>':'')+(n.trap?'<div class="study-review-trap"><span class="law-caption">ATENÇÃO NA PROVA</span><p>'+readingText(n.trap)+'</p></div>':'')+(lawArticleRefs(n).some(r=>r.art&&r.norm)?lawReaderButton(n):'')+'</article>').join('');
 const recall=typeof CHAPTER_RECALL==='undefined'?null:CHAPTER_RECALL[l.id]?.[page];
 // If there is no commentary, use the existing recall answer as a labelled review point.
 // No invented rules or extraction of isolated sentences from the legal text.
 const fallback=!useful.length?(recall?.[1]?'<article class="study-review-card"><span class="kicker">PONTO DE RECORDAÇÃO</span><h3>'+escapeHtml(recall[0])+'</h3><p>'+readingText(recall[1])+'</p></article>':'<article class="study-review-card"><span class="kicker">TRECHO ORIGINAL DA TEORIA</span>'+readingParagraph(chapter.paras[0]||'')+'</article>'):'';
 return '<div class="study-mode-intro"><span class="kicker">REVISÃO DO CAPÍTULO</span><p>Retome os pontos de fixação do material original. Esta é uma revisão auxiliar, não substitui a aula completa.</p></div>'+cards+fallback+renderLawComparison(l,page)+(useful.length?readerChapterRecall(l,page):'')+'<div class="study-mode-end">'+studyModeJump('theory','Rever teoria completa')+(hasLawStudyMode(l)&&!editorialPilot61(l.id)?studyModeJump('law','Consultar lei seca'):'')+'</div>';
}
function renderStudyChapter(l,page){
 const ch=l.chapters[page],mode=studyMode(l,page);
 return '<div class="reader-chapter" data-study-mode="'+mode+'"><span class="kicker">CAPÍTULO '+(page+1)+' DE '+l.chapters.length+'</span><h2>'+escapeHtml(ch.title.replace(/^\d+\.\s*/,''))+'</h2>'+(mode==='law'?renderStudyLaw(l,page):mode==='review'?renderStudyReview(l,page):renderMathVisual59(l,page)+ch.paras.map((p,i)=>readerParagraph(l,page,p,i)).join('')+renderLawComparison(l,page)+renderLawNotes(l,page)+readerChapterRecall(l,page))+'</div>';
}


/* V42: contest registry. Drafts do not replace the active Parnaíba preparation. */
const PRIMARY_CONTEST_ID='gcm-parnaiba-2026';
const REUSABLE_SUBJECT_IDS=SUBJECTS.filter(s=>!['reg','mun'].includes(s.id)).map(s=>s.id);
let contestEditor=null,contestSelected=null;
function contestText(v,max){return typeof v==='string'?v.trim().slice(0,max):'';}
function contestUrl(v){const s=contestText(v,1200);return /^https?:\/\/[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?(?::[0-9]{1,5})?(?:[/?#][^\s\\]*)?$/i.test(s)?s:'';}
function contestTopicIds(raw){const valid=new Set(ALL_TOPICS.filter(t=>REUSABLE_SUBJECT_IDS.includes(t.subject)).map(t=>t.id));return [...new Set((Array.isArray(raw)?raw:[]).filter(id=>typeof id==='string'&&valid.has(id)))];}
function normalizeContestDrafts(raw){
 const out=[],seen=new Set();
 for(const d of Array.isArray(raw)?raw:[]){
  if(out.length>=30||!d||typeof d.id!=='string'||!/^draft-[a-z0-9-]{6,80}$/.test(d.id)||seen.has(d.id))continue;
  const name=contestText(d.name,100);if(!name)continue;seen.add(d.id);
  out.push({id:d.id,name,board:contestText(d.board,100),source:contestUrl(d.source),topicIds:contestTopicIds(d.topicIds),unmapped:contestText(d.unmapped,5000)});
 }return out;
}
function contestDrafts(){if(!Array.isArray(state.contestDrafts))state.contestDrafts=[];return state.contestDrafts;}
function newContestId(ds){let id;do{id='draft-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);}while(ds.some(d=>d.id===id));return id;}
function contestLessonMatches(id){const t=getTopic(id);if(!t||!REUSABLE_SUBJECT_IDS.includes(t.subject))return [];return [...new Map(relatedLessonsForTopic(id).filter(l=>l&&l.id&&REUSABLE_SUBJECT_IDS.includes(getTopic(l.id)?.subject)).map(l=>[l.id,l])).values()];}
function contestCoverage(d){const rows=contestTopicIds(d.topicIds).map(id=>({topic:getTopic(id),lessons:contestLessonMatches(id)}));return {rows,lessons:[...new Map(rows.flatMap(r=>r.lessons).map(l=>[l.id,l])).values()],mapped:rows.filter(r=>r.lessons.length).length};}
function contestPrimary(){return {id:PRIMARY_CONTEST_ID,name:'GCM Parnaíba',board:'IGEDUC',subjects:SUBJECTS.map(s=>({id:s.id,questions:s.q,points:s.pts})),topics:ALL_TOPICS.length};}


function contestBtn(act,label,id='',cls='secondary'){return '<button type="button" class="btn '+cls+'" data-action="'+act+'" data-id="'+escapeHtml(id)+'">'+escapeHtml(label)+'</button>';}
function renderContestForm(d){
 const selected=new Set(d?.topicIds||[]);
 return '<section class="panel flat contest-form"><div class="space wrap"><h1 class="section-title">'+(d?'Editar concurso':'Cadastrar concurso')+'</h1>'+contestBtn('contest-cancel','Cancelar','','ghost small')+'</div><form id="contest-form"><div class="grid two"><div class="field"><label for="contest-name">Nome</label><input id="contest-name" name="name" required maxlength="100" value="'+escapeHtml(d?.name||'')+'" placeholder="Ex.: CFO PMCE"></div><div class="field"><label for="contest-board">Banca (opcional)</label><input id="contest-board" name="board" maxlength="100" value="'+escapeHtml(d?.board||'')+'"></div></div><div class="field"><label for="contest-source">Link do edital (opcional)</label><input id="contest-source" type="url" name="source" maxlength="1200" value="'+escapeHtml(d?.source||'')+'"></div><h2 class="h2">Assuntos em comum</h2><p class="caption">Selecione somente assuntos equivalentes. As disciplinas locais de Parnaíba não são reutilizadas automaticamente. O edital não é validado pelo cadastro.</p><div class="contest-topic-groups">'+SUBJECTS.filter(s=>REUSABLE_SUBJECT_IDS.includes(s.id)).map(s=>{const ts=ALL_TOPICS.filter(t=>t.subject===s.id);return '<details class="contest-topic-group"><summary><strong>'+escapeHtml(s.name)+'</strong><span class="caption">'+ts.filter(t=>selected.has(t.id)).length+'/'+ts.length+' selecionados</span></summary><div class="contest-topic-list">'+ts.map(t=>'<label><input type="checkbox" name="topic" value="'+escapeHtml(t.id)+'" '+(selected.has(t.id)?'checked':'')+'><span>'+escapeHtml(t.title)+'</span></label>').join('')+'</div></details>';}).join('')+'</div><div class="field"><label for="contest-unmapped">Assuntos próprios ou ainda não mapeados</label><textarea id="contest-unmapped" name="unmapped" rows="4" maxlength="5000" placeholder="Um assunto por linha">'+escapeHtml(d?.unmapped||'')+'</textarea></div><button type="submit" class="btn">Salvar rascunho</button></form></section>';
}
function renderContestDetail(d){
 const c=contestCoverage(d);
 return '<div class="contest-detail"><div class="space wrap">'+contestBtn('contest-cancel','Todos os concursos','','ghost small')+contestBtn('contest-edit','Editar cadastro',d.id,'secondary small')+'</div><div class="kicker">PROJETO · RASCUNHO</div><h1 class="section-title">'+escapeHtml(d.name)+'</h1><p class="lead">'+escapeHtml(d.board||'Banca a definir')+'</p>'+(d.source?'<a class="reader-source-link" href="'+escapeHtml(d.source)+'" target="_blank" rel="noopener noreferrer">Abrir fonte informada</a>':'')+'<div class="contest-notice"><strong>Biblioteca compartilhada, não preparação independente</strong><p>Leituras e anotações usam o acervo atual. O planejamento, os simulados e o histórico continuam vinculados a GCM Parnaíba. A associação indica conteúdo relacionado, não cobertura integral do novo edital.</p></div><div class="quick-stats"><div class="panel stat compact-stat"><span>Assuntos selecionados</span><strong>'+c.rows.length+'</strong></div><div class="panel stat compact-stat"><span>Com aula relacionada</span><strong>'+c.mapped+'</strong></div><div class="panel stat compact-stat"><span>Aulas únicas</span><strong>'+c.lessons.length+'</strong></div></div><section class="panel flat contest-mapping"><h2 class="h2">Mapa de reaproveitamento</h2>'+(c.rows.length?c.rows.map(({topic,lessons})=>'<article class="contest-map-row"><div><strong>'+escapeHtml(topic.title)+'</strong><p class="caption">'+escapeHtml(getSubject(topic.subject)?.short||topic.subject)+'</p></div><div>'+(lessons.length?lessons.map(l=>'<div class="contest-map-lesson"><span>'+escapeHtml(l.title)+'</span><button class="btn secondary small quiz-foundation-link" data-action="open-lesson" data-lesson="'+escapeHtml(l.id)+'">Ler aula</button></div>').join(''):'<span class="quiet-tag">Aula pendente</span>')+'</div></article>').join(''):'<p class="caption">Nenhum assunto selecionado.</p>')+'</section><section class="panel flat contest-mapping"><h2 class="h2">Assuntos próprios</h2>'+(d.unmapped?'<ul>'+d.unmapped.split(/\r?\n/).filter(s=>s.trim()).map(s=>'<li>'+escapeHtml(s)+'</li>').join('')+'</ul>':'<p class="caption">Nenhuma pendência registrada.</p>')+'</section>'+contestBtn('contest-delete','Excluir rascunho',d.id,'ghost small')+'</div>';
}
function contestDraftCard(d){const c=contestCoverage(d);return '<article class="panel flat contest-card"><div class="space"><span class="contest-type">'+icon('layers',18)+'</span><span class="quiet-tag">Rascunho</span></div><h2>'+escapeHtml(d.name)+'</h2><p class="caption">'+escapeHtml(d.board||'Banca a definir')+'</p><div class="contest-card-stats"><div><strong>'+c.rows.length+'</strong><span>assuntos</span></div><div><strong>'+c.lessons.length+'</strong><span>aulas relacionadas</span></div></div><p class="caption">Edital não validado.</p><div class="contest-card-actions">'+contestBtn('contest-detail','Ver conteúdo',d.id)+contestBtn('contest-edit','Editar',d.id,'ghost small')+'</div></article>';}
function renderContests(){
 const ds=contestDrafts(),d=ds.find(x=>x.id===contestSelected),edit=ds.find(x=>x.id===contestEditor);if(contestEditor==='new'||edit)return renderContestForm(edit||null);if(d)return renderContestDetail(d);
 const p=contestPrimary();
 return '<div class="contest-hub"><div class="space wrap contest-hub-head"><div><span class="kicker">CENTRAL DE CONCURSOS</span><h1 class="section-title">Seus concursos</h1><p class="lead">Uma biblioteca de conteúdos, diferentes objetivos de preparação.</p></div>'+contestBtn('contest-new','+ Novo concurso','','')+'</div><div class="quick-stats"><div class="panel stat compact-stat"><span>Concursos cadastrados</span><strong>'+(1+ds.length)+'</strong></div><div class="panel stat compact-stat"><span>Aulas na biblioteca</span><strong>'+Object.keys(LESSONS).length+'</strong></div><div class="panel stat compact-stat"><span>Questões temáticas</span><strong>'+QUIZ_BANK.filter(q=>q.lessonId).length+'</strong></div></div><div class="contest-grid"><article class="panel flat contest-card contest-primary"><div class="space"><span class="contest-type">'+icon('target',20)+'</span><span class="quiet-tag">Preparação ativa</span></div><h2>'+escapeHtml(p.name)+'</h2><p class="caption">IGEDUC · Edital 001/2026</p><div class="contest-card-stats"><div><strong>'+p.subjects.length+'</strong><span>disciplinas</span></div><div><strong>'+p.topics+'</strong><span>unidades de estudo</span></div></div><div class="progress-track"><div class="progress-fill" style="width:'+totalPct()+'%"></div></div><p class="caption">Domínio registrado: '+totalPct()+'%</p><div class="contest-card-actions"><button class="btn" data-action="navigate" data-view="today">Continuar preparação '+icon('arrow',14)+'</button><button class="btn ghost small" data-action="navigate" data-view="edital">Meu edital</button></div></article>'+ds.map(contestDraftCard).join('')+'</div><section class="panel flat contest-reuse"><span class="kicker">BIBLIOTECA COMPARTILHADA</span><h2 class="h2">Estude o assunto uma vez.</h2><p>Associe assuntos equivalentes aos conteúdos já existentes. Aulas, legislação e questões não precisam ser copiadas. Conteúdos locais permanecem específicos de Parnaíba.</p><button class="btn secondary" data-action="navigate" data-view="lessons">Abrir biblioteca</button></section></div>';
}
function contestAction(act,b){
 if(view!=='contests')return;const ds=contestDrafts(),id=b.dataset.id,d=ds.find(x=>x.id===id);
 if(act==='contest-new'){if(ds.length>=30){notify('Limite de cadastros.');return;}contestEditor='new';contestSelected=null;}
 else if(act==='contest-detail'&&d){contestSelected=id;contestEditor=null;}
 else if(act==='contest-edit'&&d){contestSelected=id;contestEditor=id;}
 else if(act==='contest-cancel'){contestEditor=null;contestSelected=null;}
 else if(act==='contest-delete'&&d){if(!confirm('Excluir somente o cadastro? O progresso da biblioteca será preservado.'))return;state.contestDrafts=ds.filter(x=>x.id!==id);contestEditor=null;contestSelected=null;store();}
 else return;render();window.scrollTo(0,0);
}
document.addEventListener('submit',e=>{
 if(e.target.id!=='contest-form')return;e.preventDefault();if(view!=='contests'||!contestEditor)return;
 const fd=new FormData(e.target),name=contestText(fd.get('name'),100),raw=contestText(fd.get('source'),1200),source=contestUrl(raw);if(!name){notify('Informe o nome.');return;}if(raw&&!source){notify('Informe um link HTTP ou HTTPS válido.');return;}
 const ds=contestDrafts(),old=ds.find(x=>x.id===contestEditor);if(!old&&ds.length>=30)return;
 const d={id:old?.id||newContestId(ds),name,board:contestText(fd.get('board'),100),source,topicIds:contestTopicIds(fd.getAll('topic')),unmapped:contestText(fd.get('unmapped'),5000)};
 state.contestDrafts=normalizeContestDrafts(old?ds.map(x=>x.id===old.id?d:x):[...ds,d]);contestEditor=null;contestSelected=d.id;store();render();window.scrollTo(0,0);notify('Concurso salvo como rascunho.');
});
document.addEventListener('change',e=>{if(view!=='contests'||e.target.name!=='topic')return;const g=e.target.closest('.contest-topic-group'),n=g?.querySelector('summary .caption');if(n)n.textContent=g.querySelectorAll('input:checked').length+'/'+g.querySelectorAll('input[type="checkbox"]').length+' selecionados';});

// Inicialização não bloqueante: a interface abre mesmo se IndexedDB estiver indisponível.
(function boot(){
  try {
    state=normalize(loadFallback());
    render();
    store();
  } catch(error) {
    const root=document.getElementById('app');
    if(root)root.innerHTML='<div style="max-width:520px;margin:8vh auto;padding:28px;font-family:system-ui;color:#222631"><h1>ROTA STUDY</h1><p>Não foi possível iniciar o aplicativo neste visualizador.</p><p>Abra o arquivo em um navegador que execute JavaScript ou utilize uma versão hospedada em HTTPS.</p></div>';
    return;
  }
  // O armazenamento avançado é opcional e nunca impede o primeiro desenho da tela.
  const web=location.protocol==='http:'||location.protocol==='https:';
  if(!web)return;
  const guard=(promise,ms)=>Promise.race([promise,new Promise(resolve=>setTimeout(()=>resolve(null),ms))]);
  (async()=>{
    try {
      db=await guard(openDb(),1500);
      if(db){
        const saved=await guard(loadDb(),1500);
        // O estado salvo em localStorage tem prioridade quando ambos estão disponíveis.
        if(saved && !loadFallback() && !state.sessions.length && !state.runs.length && !Object.keys(state.topicState).length){
          state=normalize(saved);render();
        }
        store();
      }
      if('serviceWorker' in navigator && location.protocol==='https:'){
        navigator.serviceWorker.register('./sw.js').catch(()=>{});
      }
    } catch(error){/* IndexedDB e cache são opcionais. */}
  })();
})();
// V54: Escape closes the mobile reading panels and returns focus to their trigger.
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&view==='lesson'&&readerMobilePanel&&!e.defaultPrevented){const side=readerMobilePanel;if($('.reader-page')?.classList.contains('editorial-reader')){e.preventDefault();editorialToggleMobilePanel61(side);return;}readerMobilePanel='';render();document.querySelector('.workspace-normal-bar [data-action="reader-panel"][data-side="'+side+'"]')?.focus({preventScroll:true});}});
