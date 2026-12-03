"""V61.6 — contextual selection and note/card persistence. Browser validation."""
import sys,shutil
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3010'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1440,'height':900})
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url);page.wait_for_function('state !== null')
 for width in [390,1440]:
  page.set_viewport_size({'width':width,'height':900})
  page.evaluate('activeLesson="const:1";view="lesson";state.readingPositions[activeLesson]=0;const r=lessonReader(LESSONS[activeLesson]);r.studyMode="theory";r.notes[0]="Nota anterior";r.snippets=[];r.personalCards=[];readerState().prefs.right=false;readerMobilePanel="";render();')
  select='''()=>{const el=document.querySelector('#reader-content [data-snip-segment^="t:"]');el.scrollIntoView({block:"center"});const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){if(n.length>=6&&n.textContent.trim().length>=6)break;}const range=document.createRange();range.setStart(n,0);range.setEnd(n,Math.min(12,n.length));const s=window.getSelection();s.removeAllRanges();s.addRange(range);snipCapture();return s.toString();}'''
  quote=page.evaluate(select)
  assert page.locator('.ed-snip-toolbar').is_visible()
  page.locator('[data-action="snip-note"]').click()
  assert page.evaluate('lessonReader(LESSONS[activeLesson]).notes[0]').startswith('Nota anterior')
  assert quote in page.evaluate('lessonReader(LESSONS[activeLesson]).notes[0]')
  assert not page.locator('#workspace-tools').is_visible()
  page.evaluate(select)
  page.locator('[data-action="snip-mark"][data-color="blue"]').click()
  assert page.locator('mark[data-personal-highlight]').count()>0
  page.evaluate(select)
  page.locator('[data-action="snip-create"]').click()
  assert page.locator('[data-action="snip-save"]').is_disabled()
  page.locator('#snip-question').fill('Qual é a ideia principal?')
  assert page.locator('[data-action="snip-save"]').is_enabled()
  page.locator('[data-action="snip-save"]').click()
  assert page.evaluate('lessonReader(LESSONS[activeLesson]).personalCards.length')==1
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 page.reload();page.wait_for_function('state !== null')
 assert page.evaluate('lessonReader(LESSONS["const:1"]).personalCards.length')==1
 assert not errors,errors
 b.close()
 print('V61.6 contextual interactions PASS')
