/* V62.2 — tempo de atividade estimado, armazenamento exclusivamente local. */
const CLOCK_JOURNAL622='rota-study-time-v622',CLOCK_LOCK622='rota-study-time-owner-v622',CLOCK_HANDOFF622='rota-study-time-handoff-v622',CLOCK_SAVE622=15000;
const CLOCK_IDLE622=[3,5,10,15],CLOCK_KINDS622=['lesson','quiz','review'];
let clockSession622=0,clockHandoffAt622=0,clockContext622=null,clockLast622=0,clockWall622=0,clockActivity622=0,clockPending622={},clockSaved622=0,clockOwn622=false,clockRequest622=false,clockRelease622=null,clockPaused622=false,clockFallback622=false,clockSuspended622=false;
const clockClient622=Math.random().toString(36).slice(2)+'-'+Date.now().toString(36);
function normalizeClockPrefs622(p){return {idle:CLOCK_IDLE622.includes(p?.idle)?p.idle:5,show:p?.show!==false};}
function normalizeClockData622(raw){
 const out={};if(!raw||typeof raw!=='object'||Array.isArray(raw))return out;
 for(const [day,rows] of Object.entries(raw)){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||!rows||typeof rows!=='object'||Array.isArray(rows))continue;
  const valid={};
  for(const [key,value] of Object.entries(rows)){
   const parts=key.split('|');
   if(parts.length!==3||!CLOCK_KINDS622.includes(parts[0])||!/^[a-zA-Z0-9:_-]{1,100}$/.test(parts[1])||!/^(?:-1|[0-9]{1,4})$/.test(parts[2])||!Number.isFinite(value)||value<=0)continue;
   valid[key]=Math.min(86400000,Math.floor(value));
  }
  if(Object.keys(valid).length)out[day]=valid;
 }
 return out;
}
function clockMerge622(a,b){
 const out=normalizeClockData622(a);
 for(const [day,rows] of Object.entries(normalizeClockData622(b))){
  const dest=out[day]||(out[day]={});for(const [key,value] of Object.entries(rows))dest[key]=Math.max(dest[key]||0,value);
 }
 return out;
}
function clockReadJournal622(){try{return normalizeClockData622(JSON.parse(localStorage.getItem(CLOCK_JOURNAL622)||'{}'));}catch(e){return {};}}
function clockMergeState622(){if(state)state.trackedTime=clockMerge622(state.trackedTime,clockReadJournal622());}
function clockReplace622(){clockPending622={};try{localStorage.setItem(CLOCK_JOURNAL622,JSON.stringify(state.trackedTime||{}));}catch(e){}}
function clockDate622(wall){return new Date(wall).toLocaleDateString('sv-SE');}
function clockElapsed622(last,now,activity,idle,allowed){
 if(!allowed||!Number.isFinite(last)||!Number.isFinite(now)||now<last||now-last>5000)return 0;
 return Math.max(0,Math.floor(Math.min(now,activity+idle)-last));
}
function clockAccumulate622(target,key,start,end){
 // Split a short interval crossing local midnight, without counting future time.
 let cursor=start;
 while(cursor<end){
  const date=new Date(cursor),next=new Date(date.getFullYear(),date.getMonth(),date.getDate()+1).getTime(),stop=Math.min(end,next);
  if(stop<=cursor)break;
  const day=clockDate622(cursor),row=target[day]||(target[day]={});row[key]=(row[key]||0)+Math.floor(stop-cursor);cursor=stop;
 }
}
function clockContextKey622(){
 if(!state)return null;
 if(view==='lesson'&&lessonForTopic(activeLesson)){const l=lessonForTopic(activeLesson);return 'lesson|'+l.id+'|'+readingPage(l);}
 if(view==='questions'&&quiz&&!quiz.finished)return 'quiz|'+(quiz.lessonId||'mixed')+'|-1';
 if(view==='review'&&flashQueue().length)return 'review|'+(flashLesson==='all'?'mixed':flashLesson)+'|-1';
 return null;
}
function clockVisible622(){return !clockSuspended622&&document.visibilityState==='visible'&&document.hasFocus();}
function clockLease622(){
 try{const raw=JSON.parse(localStorage.getItem(CLOCK_LOCK622)||'null'),now=Date.now();
  if(raw&&raw.owner!==clockClient622&&raw.until>now){clockOwn622=false;return;}
  localStorage.setItem(CLOCK_LOCK622,JSON.stringify({owner:clockClient622,until:now+5000}));
  clockOwn622=JSON.parse(localStorage.getItem(CLOCK_LOCK622)||'null')?.owner===clockClient622;
 }catch(e){clockOwn622=false;}
}
function clockAcquire622(){
 if(clockOwn622||clockRequest622||!clockContext622||clockPaused622||!clockVisible622())return;
 if(!navigator.locks||clockFallback622){clockLease622();return;}
 const wall=Date.now();if(wall-clockHandoffAt622>=1500){clockHandoffAt622=wall;try{localStorage.setItem(CLOCK_HANDOFF622,JSON.stringify({client:clockClient622,at:wall}));}catch(e){}}
 clockRequest622=true;
 navigator.locks.request(CLOCK_LOCK622,{ifAvailable:true},lock=>{
  clockRequest622=false;
  if(!lock||!clockContext622||clockPaused622||!clockVisible622())return;
  clockOwn622=true;clockLast622=performance.now();clockWall622=Date.now();
  return new Promise(resolve=>{clockRelease622=resolve;});
 }).catch(()=>{clockRequest622=false;clockFallback622=true;clockLease622();});
}
function clockReleaseOwner622(){
 if(clockRelease622){const release=clockRelease622;clockRelease622=null;release();}
 else if(clockOwn622){try{const lease=JSON.parse(localStorage.getItem(CLOCK_LOCK622)||'null');if(lease?.owner===clockClient622)localStorage.removeItem(CLOCK_LOCK622);}catch(e){}}
 clockOwn622=false;
}
function clockFlush622(){
 if(!state)return;
 const pending=clockPending622;clockPending622={};
 if(!Object.keys(pending).length)return;
 clockMergeState622();
 for(const [day,rows] of Object.entries(pending)){
  const dest=state.trackedTime[day]||(state.trackedTime[day]={});
  for(const [key,ms] of Object.entries(rows))dest[key]=Math.min(86400000,(dest[key]||0)+ms);
 }
 try{localStorage.setItem(CLOCK_JOURNAL622,JSON.stringify(state.trackedTime));}catch(e){store();}
 clockSaved622=performance.now();
}
function clockTick622(now=performance.now(),wall=Date.now(),allowed=clockVisible622()){
 if(!state)return;
 const prefs=state.clockPrefs||normalizeClockPrefs622();
 const owner=clockOwn622;
 if(owner&&(!navigator.locks||clockFallback622))clockLease622();
 const delta=clockElapsed622(clockLast622,now,clockActivity622,prefs.idle*60000,allowed&&owner&&clockOwn622&&!!clockContext622&&!clockPaused622);
 if(delta&&clockWall622){clockAccumulate622(clockPending622,clockContext622,clockWall622,clockWall622+delta);clockSession622+=delta;}
 clockLast622=now;clockWall622=wall;
 if(now-clockSaved622>=CLOCK_SAVE622)clockFlush622();
 if(!allowed||!clockContext622||clockPaused622||now>=clockActivity622+prefs.idle*60000){clockFlush622();clockReleaseOwner622();}
 else clockAcquire622();
}
function clockSync622(){
 if(!state)return;
 clockTick622();
 const next=clockContextKey622();
 if(next!==clockContext622){
  clockFlush622();if((next||'').split('|').slice(0,2).join('|')!==(clockContext622||'').split('|').slice(0,2).join('|'))clockSession622=0;clockContext622=next;clockLast622=performance.now();clockWall622=Date.now();clockActivity622=clockLast622;
  if(!next)clockReleaseOwner622();else clockAcquire622();
 }
}
function clockActivityEvent622(e){
 if(!state||!clockContext622||!e.isTrusted||document.visibilityState!=='visible'||!document.hasFocus())return;
 if(clockSuspended622){clockResume622();}
 clockTick622();clockActivity622=performance.now();clockAcquire622();
}
function clockSuspend622(){clockSuspended622=true;if(!state)return;clockTick622(performance.now(),Date.now(),false);clockFlush622();clockReleaseOwner622();}
function clockResume622(){if(document.visibilityState!=='visible'||!document.hasFocus())return;clockSuspended622=false;if(!state)return;clockLast622=performance.now();clockWall622=Date.now();clockActivity622=clockLast622;clockAcquire622();}
function clockEntries622(){
 const rows=clockMerge622(state?.trackedTime,clockReadJournal622());
 for(const [day,items] of Object.entries(clockPending622)){const dest=rows[day]||(rows[day]={});for(const [key,ms] of Object.entries(items))dest[key]=(dest[key]||0)+ms;}
 return Object.entries(rows).flatMap(([day,items])=>Object.entries(items).map(([key,ms])=>{const [kind,lesson,chapter]=key.split('|');return {day,kind,lesson,chapter:Number(chapter),ms};}));
}
function clockTotal622(filter=()=>true){return clockEntries622().filter(filter).reduce((sum,x)=>sum+x.ms,0);}
function clockFormat622(ms,seconds=false){const n=Math.floor(ms/1000),h=Math.floor(n/3600),m=Math.floor(n/60)%60,s=n%60;return seconds?(h?h+':':'')+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0'):(h?h+'h ':'')+m+'min';}
function clockDays622(n){return Array.from({length:n},(_,i)=>{const d=new Date();d.setDate(d.getDate()-(n-1-i));return clockDate622(d.getTime());});}
function clockTimerMarkup622(){return '<span class="study-clock622" data-study-clock622 hidden title="Tempo de atividade estimado nesta sessão"><span class="study-clock-dot622" aria-hidden="true"></span><span data-clock-value622>00:00</span><span class="study-clock-status622" data-clock-status622></span></span>';}
function clockUpdateDisplay622(){
 if(!state)return;
 const elements=document.querySelectorAll('[data-study-clock622]');if(!elements.length)return;
 const enabled=state.clockPrefs?.show!==false,active=!!clockContext622&&clockOwn622&&!clockPaused622&&clockVisible622()&&performance.now()<clockActivity622+(state.clockPrefs?.idle||5)*60000;
 const parts=clockContext622?.split('|')||[],day=todayKey();
 const ms=clockTotal622(x=>x.day===day&&x.kind===parts[0]&&x.lesson===parts[1]);
 for(const el of elements){el.hidden=!enabled||!clockContext622;el.dataset.active=String(active);el.querySelector('[data-clock-value622]').textContent=clockFormat622(clockSession622,true);el.querySelector('[data-clock-status622]').textContent=active?' · Sessão':' · Pausado';el.title='Sessão: '+clockFormat622(clockSession622,true)+' · Hoje: '+clockFormat622(ms,true)+(active?'':' · Pausado');el.setAttribute('aria-label',el.title);}
}
function clockSettings622(){
 const p=state.clockPrefs||normalizeClockPrefs622();
 return '<section class="clock-settings622"><h2 class="h2">Tempo de estudo</h2><p class="caption">Registro automático somente nas aulas, questões em andamento e cartões de revisão. Não mede concentração.</p><label class="check-tile"><input type="checkbox" data-action="clock-show622" '+(p.show?'checked':'')+'> Mostrar cronômetro</label><div class="field"><label for="clock-idle622">Pausar após inatividade</label><select id="clock-idle622" data-action="clock-idle622">'+CLOCK_IDLE622.map(n=>'<option value="'+n+'" '+(p.idle===n?'selected':'')+'>'+n+' minutos</option>').join('')+'</select></div><p class="caption">Ocultar o cronômetro não desativa a medição. Trocar de aba ou perder o foco pausa o registro.</p></section>';
}
function clockToday622(planned){
 const ms=clockTotal622(x=>x.day===todayKey()),minutes=Math.floor(ms/60000),pct=planned?Math.min(100,Math.round(minutes/planned*100)):0;
 return '<section class="panel flat clock-summary622"><div><span class="kicker">TEMPO MONITORADO HOJE</span><h2>'+clockFormat622(ms)+'</h2><p class="caption">'+(planned?'Meta de tempo: '+planned+' min · '+pct+'%':'Dia sem meta obrigatória')+'</p></div>'+(planned?'<div class="progress-track" role="progressbar" aria-label="Meta de tempo de hoje" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><div class="progress-fill" style="width:'+pct+'%"></div></div>':'')+'</section>';
}
function clockProgress622(){
 const days=clockDays622(7),month=todayKey().slice(0,7),entries=clockEntries622(),total=entries.reduce((a,x)=>a+x.ms,0),today=entries.filter(x=>x.day===todayKey()).reduce((a,x)=>a+x.ms,0),weekly=entries.filter(x=>days.includes(x.day)).reduce((a,x)=>a+x.ms,0),monthly=entries.filter(x=>x.day.startsWith(month)).reduce((a,x)=>a+x.ms,0);
 const daily=days.map(day=>({day,ms:entries.filter(x=>x.day===day).reduce((a,x)=>a+x.ms,0)})),max=Math.max(60000,...daily.map(x=>x.ms));
 const kinds=[['lesson','Aulas'],['quiz','Questões'],['review','Revisões']].map(([k,label])=>[label,entries.filter(x=>x.kind===k&&days.includes(x.day)).reduce((a,x)=>a+x.ms,0)]);
 const subjects=SUBJECTS.map(s=>[s.short,entries.filter(x=>days.includes(x.day)&&x.lesson.split(':')[0]===s.id).reduce((a,x)=>a+x.ms,0)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
 const lessons=Object.values(LESSONS).map(l=>({id:l.id,title:l.title,ms:entries.filter(x=>x.kind==='lesson'&&x.lesson===l.id).reduce((a,x)=>a+x.ms,0)})).filter(x=>x.ms>0).sort((a,b)=>b.ms-a.ms);
 const legacy=state.sessions.reduce((sum,x)=>sum+Math.max(0,Number(x.minutes)||0),0);
 const e=escapeHtml;
 return '<section class="panel flat clock-progress622"><span class="kicker">REGISTRO AUTOMÁTICO</span><h2 class="h2">Tempo de atividade</h2><div class="clock-metrics622">'+[['Hoje',today],['Últimos 7 dias',weekly],['Este mês',monthly],['Acumulado',total]].map(([label,ms])=>'<div><span>'+label+'</span><strong>'+clockFormat622(ms)+'</strong></div>').join('')+'</div><h3>Últimos 7 dias</h3><div class="clock-days622">'+daily.map(x=>'<div><span>'+e(x.day.slice(8)+'/'+x.day.slice(5,7))+'</span><div class="progress-track"><div class="progress-fill" style="width:'+(x.ms/max*100)+'%"></div></div><strong>'+clockFormat622(x.ms)+'</strong></div>').join('')+'</div><h3>Por atividade · 7 dias</h3>'+kinds.map(([label,ms])=>'<div class="clock-row622"><span>'+label+'</span><strong>'+clockFormat622(ms)+'</strong></div>').join('')+(subjects.length?'<h3>Por disciplina · 7 dias</h3>'+subjects.map(([label,ms])=>'<div class="clock-row622"><span>'+e(label)+'</span><strong>'+clockFormat622(ms)+'</strong></div>').join(''):'')+(lessons.length?'<details class="clock-lesson-list622"><summary>Tempo acumulado por aula e capítulo</summary>'+lessons.map(l=>'<details><summary>'+e(l.title)+' · '+clockFormat622(l.ms)+'</summary>'+[...new Set(entries.filter(x=>x.kind==='lesson'&&x.lesson===l.id).map(x=>x.chapter))].sort((a,b)=>a-b).map(ch=>'<div class="clock-row622"><span>'+e(LESSONS[l.id].chapters[ch]?.title||(ch===LESSONS[l.id].chapters.length?'Recordação ativa':'Referências'))+'</span><strong>'+clockFormat622(entries.filter(x=>x.kind==='lesson'&&x.lesson===l.id&&x.chapter===ch).reduce((a,x)=>a+x.ms,0))+'</strong></div>').join('')+'</details>').join('')+'</details>':'')+'<p class="caption">Tempo estimado de atividade, não comprovação de concentração. Registros manuais/estimativas anteriores: '+legacy+' min (não somados ao cronômetro).</p></section>';
}
if(typeof document!=='undefined'){
 for(const type of ['pointerdown','keydown','wheel','touchstart','input'])document.addEventListener(type,clockActivityEvent622,{passive:true,capture:true});
 document.addEventListener('visibilitychange',()=>document.visibilityState==='hidden'?clockSuspend622():clockResume622());
 window.addEventListener('blur',clockSuspend622);window.addEventListener('focus',clockResume622);
 window.addEventListener('pagehide',clockSuspend622);window.addEventListener('pageshow',clockResume622);
 window.addEventListener('storage',e=>{
  if(e.key===CLOCK_JOURNAL622&&state){clockMergeState622();clockUpdateDisplay622();}
  if(e.key===CLOCK_HANDOFF622&&clockOwn622&&!clockVisible622())clockSuspend622();
 });
 document.addEventListener('change',e=>{
  const a=e.target.dataset.action;if(!state)return;
  if(a==='clock-show622'){state.clockPrefs.show=e.target.checked;store();clockUpdateDisplay622();}
  if(a==='clock-idle622'){const n=Number(e.target.value);if(CLOCK_IDLE622.includes(n)){clockTick622();state.clockPrefs.idle=n;store();}}
 });
 setInterval(()=>{if(!state||!clockContext622)return;clockTick622();clockUpdateDisplay622();},1000);
}
