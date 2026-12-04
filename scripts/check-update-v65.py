"""Verifica atualização consentida, cache online/offline e integridade da instalação."""
import http.server,threading,functools,shutil
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
mode={'broken':False,'requests':0}
class Handler(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
 def do_GET(self):
  path=urlparse(self.path).path
  if path=='/app.js':
   mode['requests']+=1
   if mode['broken']:
    self.send_response(200);self.end_headers();self.wfile.write(b'/* wrong release */');return
  if path=='/icons/icon-180.png':self.send_error(404);return
  if path=='/sw.js':
   text=(root/'sw.js').read_text()+'\n// probe '+self.path
   self.send_response(200);self.send_header('Content-Type','application/javascript');self.end_headers();self.wfile.write(text.encode());return
  super().do_GET()
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
  c=b.new_context(viewport={'width':390,'height':844});page=c.new_page();base='http://127.0.0.1:'+str(server.server_port)
  page.goto(base);page.wait_for_function('state!==null');page.evaluate('registerStudyWorker65()')
  page.wait_for_function('navigator.serviceWorker.controller!==null')
  assert page.evaluate('caches.has("rota-study-v65-acesso-2")')
  # A missing optional icon must not prevent the course from being available offline.
  c.set_offline(True);page.goto(base+'/?utm_source=offline-test');page.wait_for_function('state!==null');assert page.evaluate('Object.keys(LESSONS).length')==101
  c.set_offline(False);requests=mode['requests'];page.reload();page.wait_for_function('state!==null');assert mode['requests']==requests
  page.evaluate("lessonReader(LESSONS['const:1']).notes[0]='Nota anterior à atualização';store()")
  page.evaluate('registerStudyWorker65()')
  page.evaluate("navigator.serviceWorker.register('./sw.js?revision=2')")
  page.wait_for_selector('#update-notice65');assert page.evaluate('!updateRequested65')
  with page.expect_navigation(wait_until='load'):page.locator('#apply-update65').click()
  page.wait_for_function("state!==null&&lessonReader(LESSONS['const:1']).notes[0]==='Nota anterior à atualização'")
  page.wait_for_function('!updateRequested65')
  # A required file with the wrong hash must never replace the active worker.
  mode['broken']=True
  page.evaluate("navigator.serviceWorker.register('./sw.js?revision=3');window.__badRedundant65=false;navigator.serviceWorker.getRegistration().then(r=>r.addEventListener('updatefound',()=>{const w=r.installing;w.addEventListener('statechange',()=>{if(w.state==='redundant')window.__badRedundant65=true})}))")
  page.wait_for_function('window.__badRedundant65===true')
  assert page.evaluate("navigator.serviceWorker.controller.scriptURL.includes('revision=2')")
  c.set_offline(True);page.reload();page.wait_for_function('state!==null');assert page.evaluate('Object.keys(LESSONS).length')==101
  assert page.evaluate("lessonReader(LESSONS['const:1']).notes[0]")=='Nota anterior à atualização'
  b.close();print('V65 atualização: consentimento, persistência, cache, ícone opcional e rejeição de arquivo inconsistente PASS')
finally:server.shutdown()
