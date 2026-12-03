"""Fluxos do leitor de documentos; perfil isolado, sem dados pessoais."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import json,shutil,sys
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3011'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--ignore-certificate-errors'])
 c=b.new_context(viewport={'width':1440,'height':1000},ignore_https_errors=True);page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url);page.wait_for_function('state!==null');page.evaluate('state.onboardingDone=true;store()')
 assert page.locator('meta[name="application-version"]').get_attribute('content')=='V60'
 assert page.locator('link[href="leitor-documento-v60.css"]').count()==1
 def lesson(id,n=0):
  page.evaluate('''([id,n])=>{activeLesson=id;view='lesson';readerMobilePanel='';state.readingPositions[id]=n;lessonReader(LESSONS[id]).studyMode='theory';render();window.scrollTo(0,0)}''',[id,n])
 lesson('rlm:0',1)
 assert page.locator('#workspace-index').is_visible()
 assert not page.locator('#workspace-tools').is_visible()
 page.locator('.document-search-button').click();page.locator('#document-search').fill('fracoes')
 assert page.locator('.document-search-result').count()>0
 page.locator('#document-search').fill('denominador')
 page.locator('.document-search-result[data-paragraph="0"]').first.click()
 assert page.evaluate('studyMode(LESSONS[activeLesson])')=='theory'
 page.wait_for_function('document.activeElement.classList.contains("document-search-hit")')
 assert page.evaluate('document.activeElement.id')=='reader-passage-0'
 # Search includes visual-only content and never inserts the user's query as markup.
 page.locator('#document-search').fill('barras')
 assert page.locator('.document-search-result[data-paragraph="visual"]').count()>0
 page.locator('#document-search').fill('<img src=x onerror=alert(1)>')
 assert page.locator('#document-search-results img').count()==0
 page.locator('#document-search').fill('zzzzsemresultado');assert '0 resultados' in page.locator('#document-search-results').inner_text()
 page.locator('.workspace-normal-bar [data-side="right"]').click()
 # Chapter navigation uses the index; supporting sections have descriptive labels.
 if not page.locator('#workspace-index').is_visible(): page.locator('.document-position').click()
 page.locator('#workspace-index [data-page="2"]').click()
 assert page.evaluate('readingPage(LESSONS[activeLesson])')==2
 assert page.locator('.document-position').inner_text()=='Capítulo 3 de 4'
 page.locator('.document-options').evaluate('el=>el.open=true')
 page.locator('#document-zoom').select_option('22.5')
 assert page.evaluate('readerState().prefs.size')==22.5
 assert page.locator('.reader-chapter p').first.evaluate('el=>getComputedStyle(el).fontSize')=='22.5px'
 page.locator('.document-options').evaluate('el=>el.open=true')
 page.locator('.document-zoom [data-delta="2"]').click()
 assert page.evaluate('document.activeElement.dataset.delta')=='2'
 assert page.evaluate('readerState().prefs.size')==24.5
 page.locator('.document-options').evaluate('el=>el.open=true')
 page.locator('[data-action="document-fit"]').click();assert page.evaluate('readerState().prefs.width')=='wide'
 page.locator('.document-options').evaluate('el=>el.open=true')
 page.locator('[data-action="document-fit"]').click();assert page.evaluate('readerState().prefs.width')=='normal'
 page.locator('.document-step[aria-label="Seção anterior"]').click();assert page.evaluate('readingPage(LESSONS[activeLesson])')==1
 page.locator('.reader-quick-note').click();page.locator('#reader-note').fill('Anotação no leitor V60')
 page.evaluate("lessonReader(LESSONS['rlm:0']).marks[1]=[0];store()")
 # Appearance, panel geometry and focus mode at all breakpoints.
 geometry=0
 for width in [320,390,768,1100,1440]:
  page.set_viewport_size({'width':width,'height':900})
  for theme in ['system','light','sepia','dark']:
   page.evaluate('(theme)=>{readerState().prefs.theme=theme;readerState().prefs.size=28;render()}',theme)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(width,theme)
   assert page.locator('.document-header').bounding_box()['width']<=width+1
   geometry+=1
  page.evaluate("readerMobilePanel='';render()")
  page.locator('#reader-enter-focus').click();assert page.locator('#reader-exit-focus').is_visible()
  # Opening a panel in focus mode must close only the panel on the first Escape.
  if width<1100:
   page.locator('.reader-quick-note').click();assert page.locator('#workspace-tools').get_attribute('aria-modal')=='true'
   assert page.locator('#reader-content').evaluate('el=>el.inert')
   first=page.locator('#workspace-tools .workspace-close');first.focus();page.keyboard.press('Shift+Tab')
   assert page.evaluate('document.querySelector("#workspace-tools").contains(document.activeElement)')
   page.keyboard.press('Escape');assert page.evaluate('readerFocus')
   assert not page.locator('#workspace-tools').is_visible()
   assert not page.locator('#reader-content').evaluate('el=>el.inert')
  page.locator('#reader-exit-focus').click();assert page.locator('#reader-enter-focus').is_visible()
 # Native print action and print-only layout.
 page.evaluate('window.print=()=>{window.__printed60=true}')
 page.locator('.document-options').evaluate('el=>el.open=true')
 page.locator('[data-action="document-print"]').click();assert page.evaluate('window.__printed60')
 page.emulate_media(media='print');assert not page.locator('.document-header').is_visible();assert page.locator('#reader-content').is_visible()
 page.pdf(path='/tmp/reader-v60-section.pdf',format='A4',print_background=True);page.emulate_media(media='screen')
 # Mobile legal consultation and modal panel dismissal.
 page.set_viewport_size({'width':390,'height':844});lesson('ctb:0',4)
 page.locator('#reader-content [data-action="law-reader-open"]').first.click();assert page.locator('#law-reader').is_visible()
 assert page.locator('#reader-content #law-reader').is_visible()
 assert not page.locator('#workspace-tools #law-reader').count()
 assert page.locator('.reader-page').get_attribute('data-law-open') is None
 page.locator('#law-reader [data-action="law-reader-close"]').click()
 page.locator('.workspace-normal-bar [data-side="left"]').click();assert page.locator('#workspace-index').get_attribute('aria-modal')=='true'
 page.locator('#workspace-index [data-page="2"]').click();assert page.evaluate('readingPage(LESSONS[activeLesson])')==2
 assert not page.locator('#workspace-index').is_visible()
 page.locator('.reader-quick-note').click();page.locator('.document-scrim').click(position={'x':5,'y':5})
 assert not page.locator('#workspace-tools').is_visible()
 # Capture representative live screens after content has settled.
 page.evaluate("readerState().prefs.theme='system';readerState().prefs.size=18;state.theme='light';render()")
 lesson('rlm:0',1);page.screenshot(path='/tmp/document-v60-mobile.png')
 page.set_viewport_size({'width':1440,'height':1000});page.evaluate('render();window.scrollTo(0,0)');page.screenshot(path='/tmp/document-v60-desktop.png')
 page.evaluate("state.theme='dark';render();window.scrollTo(0,0)");page.screenshot(path='/tmp/document-v60-dark.png')
 # Offline and persisted preferences, notes and marks.
 page.evaluate('navigator.serviceWorker.register("./sw.js")');page.wait_for_function('navigator.serviceWorker.controller!==null')
 page.wait_for_function('async()=>{const c=await caches.open("rota-study-v60-documento-3");return !!(await c.match("./leitor-documento-v60.css"))&&!!(await c.match("./leitor-documento-v60.js"))}')
 c.set_offline(True);page.reload();page.wait_for_function('state!==null');lesson('rlm:0',1)
 assert page.locator('.document-header').is_visible()
 assert page.evaluate("lessonReader(LESSONS['rlm:0']).notes[1]")=='Anotação no leitor V60'
 assert page.evaluate("lessonReader(LESSONS['rlm:0']).marks[1]")==[0]
 page.locator('.document-search-button').click();page.locator('#document-search').fill('fracoes');assert page.locator('.document-search-result').count()>0
 assert not errors,errors
 out={'status':'PASS','url':url,'responsiveThemeCombinations':geometry,'search':'accent-insensitive, visual content, chapter passage navigation, empty result and escaped query passed','sectionNavigation':'passed','zoomAndWidth':'passed','mobileKeyboardAndFocus':'passed','legalConsultation':'passed','printCurrentSection':'passed','notesAndMarks':'preserved','offline':'passed','errors':errors}
 Path('/tmp/rota-document-v60.json').write_text(json.dumps(out,ensure_ascii=False,indent=2));print(json.dumps(out,ensure_ascii=False));b.close()
