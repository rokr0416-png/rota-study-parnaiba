"""Gera hashes da versão depois das alterações dos arquivos publicados. Sem dependências."""
from pathlib import Path
import re,hashlib,json
root=Path(__file__).resolve().parents[1]
sw=root/'sw.js'
assets=re.findall(r"'([^']+)'",re.search(r'const ASSETS=\[(.*?)\];',sw.read_text(),re.S)[1])
assets=[a for a in assets if a!='./']
for f in ['icons/icon-180.png','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png']:
 if './'+f not in assets:assets.append('./'+f)
required=[a for a in assets if not a.startswith('./icons/') and a!='./icon.svg']
optional=[a for a in assets if a not in required]
hashes={a:hashlib.sha256((root/a.removeprefix('./')).read_bytes()).hexdigest() for a in assets}
head="const CACHE='rota-study-v65-acesso-2';\nconst ASSETS="+json.dumps(assets,separators=(',',':')).replace('"',"'")+";\nconst REQUIRED="+json.dumps(required,separators=(',',':'))+";\nconst OPTIONAL="+json.dumps(optional,separators=(',',':'))+";\nconst HASHES="+json.dumps(hashes,separators=(',',':'))+";\n"
body='''async function cacheVerified(cache,path){
 const response=await fetch(path+'?release='+HASHES[path],{cache:'reload'});
 if(!response.ok)throw new Error('Arquivo indisponível: '+path);
 const bytes=await response.clone().arrayBuffer();
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).map(b=>b.toString(16).padStart(2,'0')).join('');
 if(digest!==HASHES[path])throw new Error('Versão inconsistente: '+path);
 await cache.put(path,response);
}
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  // Os scripts atuais dependem de toda a base: somente uma versão íntegra pode ativar.
  await Promise.all(REQUIRED.map(path=>cacheVerified(cache,path)));
  await Promise.allSettled(OPTIONAL.map(path=>cacheVerified(cache,path)));
 })());
});
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE_UPDATE')self.skipWaiting();});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  await Promise.all((await caches.keys()).filter(key=>key.startsWith('rota-study-')&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);if(url.origin!==self.location.origin)return;
 const base=new URL('./',self.location.href),relative='./'+url.pathname.slice(base.pathname.length);
 if(!url.pathname.startsWith(base.pathname))return;
 const navigation=event.request.mode==='navigate'&&['./','./index.html'].includes(relative);
 const key=navigation?'./index.html':relative;
 if(!ASSETS.includes(key)||(url.search&&!navigation))return;
 // Os arquivos do cache são verificados por hash. Uma nova versão vem por outro worker.
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE),saved=await cache.match(key);
  if(saved)return saved;
  await cacheVerified(cache,key);return await cache.match(key);
 })());
});
'''
sw.write_text(head+body)
print('Cache V65: hashes de',len(assets),'arquivos preparados')
