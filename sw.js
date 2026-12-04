const CACHE='rota-study-v642-biblioteca-1';
const ASSETS=['./','./index.html','./styles.css','./design-system-focus-v64.css','./leitor-documento-v60.css','./leitor-editorial-v61.css','./leitor-editorial-v61.js','./caderno-erros-v621.js','./caderno-erros-v621.css','./tempo-estudo-v622.js','./tempo-estudo-v622.css','./hoje-focus-v641.js','./biblioteca-focus-v642.js','./app.js','./leitor-documento-v60.js','./matematica-visual-v59.js','./data.js','./lessons.js','./law-texts.js','./lesson-catalog.js','./laws-v52.js','./penal-v52.js','./questions-v52.js','./transito-v53.js','./portugues-v55.js','./portugues-questoes-v55.js','./curso-v56-core.js','./rlm-v56.js','./rlm-questoes-v56.js','./tic-v56.js','./tic-questoes-v56.js','./direitos-humanos-v56.js','./direitos-humanos-questoes-v56.js','./regionais-v56.js','./regionais-questoes-v56.js','./municipais-v56.js','./municipais-questoes-v56.js','./referencias-v56.js','./notas-v56.js','./auditoria-v57.js','./revisao-v58-core.js','./revisao-transito-v58.js','./revisao-administrativo-v58.js','./revisao-constitucional-v58.js','./revisao-penal-v58.js','./revisao-demais-v58.js','./geografia-v58.js','./fontes-v58.js','./icon.svg','./manifest.webmanifest'];
self.addEventListener('install', event => {
 event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
 event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('rota-study-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);if(url.origin!==self.location.origin)return;
 event.respondWith(fetch(event.request).then(response=>{
  if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy)).catch(()=>{});}
  return response;
 }).catch(()=>caches.match(event.request)));
});