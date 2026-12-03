"""V61.7: mobile dock, panels, focus and law reading. Run with Playwright on a served copy."""
import sys,shutil
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3010'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':844})
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url);page.wait_for_function('state !== null')
 for width in [320,390,430,768,1440]:
  page.set_viewport_size({'width':width,'height':844})
  page.evaluate('activeLesson="const:1";view="lesson";state.readingPositions[activeLesson]=0;lessonReader(LESSONS[activeLesson]).studyMode="theory";Object.assign(readerState().prefs,{right:false,focusRight:false,size:18});readerMobilePanel="";readerTools="";render();')
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),width
  if width<=700:
   dock=page.locator('.editorial-header .document-toolbar')
   assert dock.is_visible()
   assert page.evaluate('getComputedStyle(document.querySelector(".editorial-header .document-toolbar")).position')=='fixed'
   assert page.locator('.editorial-header [data-side="right"]').is_visible()
   assert page.locator('.editorial-header .document-search-button').is_visible()
   assert page.locator('.editorial-header .reader-quick-note').is_visible()
   assert dock.bounding_box()['y']+dock.bounding_box()['height']<=845
   page.evaluate('window.scrollTo(0,600)')
   assert page.locator('.editorial-header .document-search-button').is_visible()
   page.locator('.editorial-header [data-side="left"]').click()
   assert page.locator('#workspace-index').is_visible()
   assert page.locator('#workspace-index').get_attribute('aria-modal')=='true'
   page.locator('#workspace-index [data-action="reading-page"][data-page="1"]').click()
   assert not page.locator('#workspace-index').is_visible()
   assert page.evaluate('readingPage(LESSONS[activeLesson])')==1
   page.locator('.editorial-header .reader-quick-note').click()
   assert page.locator('#reader-note').is_visible()
   assert page.evaluate('readerState().prefs.right')==False
   page.locator('#reader-note').fill('Nota mobile V61.7')
   page.locator('#workspace-tools .workspace-close').click()
   assert not page.locator('#workspace-tools').is_visible()
   assert page.evaluate('document.activeElement.classList.contains("reader-quick-note")')
   page.locator('.editorial-header .reader-quick-note').click()
   assert page.locator('#reader-note').input_value()=='Nota mobile V61.7'
   page.keyboard.press('Escape')
   assert not page.locator('#workspace-tools').is_visible()
   page.locator('#reader-enter-focus').click()
   assert page.locator('#reader-exit-focus').is_visible()
   assert dock.is_visible()
   page.locator('#reader-exit-focus').click()
   page.locator('.editorial-preferences summary').click()
   assert page.locator('#ed-pref-text-size').is_visible()
   page.locator('#ed-pref-text-size').select_option('24')
   page.locator('.editorial-preferences summary').click()
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   page.evaluate('setReadingPage(0)')
   link=page.locator('#reader-content .law-reader-link').first
   link.click()
   assert page.locator('#reader-content #law-reader').is_visible()
   assert not page.locator('#workspace-tools').is_visible()
   page.locator('.editorial-header [data-side="left"]').click()
   page.locator('#workspace-index .workspace-close').click()
   assert page.locator('#reader-content #law-reader').is_visible()
   page.locator('#law-reader .law-inline-heading [data-action="law-reader-close"]').click()
  else:
   assert page.locator('.editorial-header .document-toolbar').is_visible()
   assert page.evaluate('getComputedStyle(document.querySelector(".editorial-header .document-toolbar")).position')!='fixed'
 assert not errors,errors
 b.close()
 print('V61.7 mobile reader PASS')
