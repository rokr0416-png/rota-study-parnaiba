"""Shared reader integration: mobile/desktop, all available disciplines, persistent notes."""
import json,sys,shutil
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3010'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--ignore-certificate-errors'])
 context=b.new_context(viewport={'width':390,'height':844},ignore_https_errors=True)
 page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url,wait_until='domcontentloaded');page.wait_for_function('state !== null')
 ids=page.evaluate('Object.keys(LESSONS)')
 for lesson in ids:
  page.evaluate('(id)=>{activeLesson=id;view="lesson";readerMobilePanel="";state.readingPositions[id]=0;render();}',lesson)
  assert page.locator('#reader-content').is_visible(),lesson
  assert not page.locator('#workspace-tools').is_visible(),lesson
  assert page.locator('.reader-chapter h2').bounding_box()['y']<700,lesson
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),lesson
 page.evaluate('activeLesson="ctb:0";view="lesson";render();')
 page.locator('.reader-quick-note').click()
 assert page.locator('#reader-note').is_visible()
 page.locator('#reader-note').fill('Anotação de teste V54')
 assert page.evaluate('lessonReader(LESSONS["ctb:0"]).notes[0]')=='Anotação de teste V54'
 page.keyboard.press('Escape');assert not page.locator('#workspace-tools').is_visible()
 page.locator('.workspace-normal-bar [data-side="left"]').click()
 assert page.locator('#workspace-index').is_visible()
 page.locator('#workspace-index [data-page="2"]').click()
 assert not page.locator('#workspace-index').is_visible()
 assert page.evaluate('readingPage(LESSONS["ctb:0"])')==2
 page.reload();page.wait_for_function('state !== null')
 assert page.evaluate('state.reader.lessons["ctb:0"].notes[0]')=='Anotação de teste V54'
 assert page.evaluate('state.readingPositions["ctb:0"]')==2
 page.evaluate('activeLesson="ctb:0";view="lesson";state.readingPositions[activeLesson]=0;render();')
 assert page.locator('.reader-callout-example').count()>0
 # Legal consultation must remain usable while tools are collapsed.
 page.evaluate('setReadingPage(4)')
 links=page.locator('#reader-content [data-action="law-reader-open"]')
 assert links.count()>0
 links.first.click();assert page.locator('#law-reader').is_visible()
 assert page.locator('#reader-content #law-reader').is_visible()
 assert not page.locator('#workspace-tools #law-reader').count()
 assert page.locator('.reader-page').get_attribute('data-law-open') is None
 page.locator('#law-reader [data-action="law-reader-close"]').click()
 page.evaluate('setReadingPage(0)')
 for mode in ['law','review','theory']:
  page.locator('#reader-content [data-action="study-mode"][data-mode="'+mode+'"]').first.click()
  assert page.locator('[data-study-mode="'+mode+'"]').is_visible()
 page.locator('#reader-content [data-action="reader-mark"]').first.click()
 assert page.evaluate('lessonReader(LESSONS["ctb:0"]).marks[0].includes(0)')
 for width in [320,768,1100]:
  page.set_viewport_size({'width':width,'height':844});page.evaluate('render()')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),width
 page.set_viewport_size({'width':390,'height':844})
 for theme in ['dark','sepia','light']:
  page.evaluate('(theme)=>{readerState().prefs.theme=theme;render();}',theme)
  assert page.locator('.reader-page').get_attribute('data-reader-theme')==theme
 page.locator('[data-action="reader-complete"]').click()
 assert page.evaluate('lessonReader(LESSONS["ctb:0"]).done.includes(0)')
 assert page.evaluate('readingPage(LESSONS["ctb:0"])')==1
 page.screenshot(path='/tmp/rota-v54-mobile.png',full_page=True)
 page.set_viewport_size({'width':1440,'height':1000})
 page.evaluate('readerState().prefs.right=false;render();')
 assert page.locator('#workspace-index').is_visible()
 assert not page.locator('#workspace-tools').is_visible()
 page.locator('.workspace-normal-bar [data-side="right"]').click();assert page.locator('#workspace-tools').is_visible()
 page.locator('.workspace-normal-bar [data-side="right"]').click();assert not page.locator('#workspace-tools').is_visible()
 page.locator('.reader-compact-header [data-action="reader-focus-enter"]').click()
 assert page.locator('#reader-exit-focus').is_visible()
 page.locator('#reader-exit-focus').click()
 page.screenshot(path='/tmp/rota-v54-desktop.png',full_page=True)
 page.locator('.reader-finish [data-action="lesson-quiz"]').click()
 total=page.evaluate('quiz.ids.length')
 for i in range(total):
  correct=page.evaluate('(i)=>QUIZ_BANK[quiz.ids[i]].correct',i)
  page.locator('[data-action="quiz-answer"][data-index="'+str(correct)+'"]').click()
  page.locator('[data-action="quiz-next"]' if i<total-1 else '[data-action="quiz-finish"]').click()
 assert page.evaluate('quizStats().correct')==total
 page.evaluate('navigator.serviceWorker.register("./sw.js")')
 page.wait_for_function('navigator.serviceWorker.controller !== null')
 page.wait_for_function('(name)=>caches.has(name)',arg=sys.argv[3] if len(sys.argv)>3 else 'rota-study-v54-leitor-2')
 context.set_offline(True);page.reload();page.wait_for_function('state !== null')
 assert page.locator('meta[name="application-version"]').get_attribute('content')==(sys.argv[2] if len(sys.argv)>2 else 'V54')
 assert page.evaluate('state.reader.lessons["ctb:0"].notes[0]')=='Anotação de teste V54'
 assert not errors,errors
 print(json.dumps({'lessons':len(ids),'mobile':'passed','desktop':'passed','notes_and_position':'preserved','errors':errors}))
 b.close()
