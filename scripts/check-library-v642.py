"""V64.2: complete catalog, actual chapter progress, resume, favorites, search and mobile."""
import sys,shutil
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3010');page.wait_for_function('state!==null')
 page.evaluate('navigate("lessons")')
 assert page.locator('.library-item642').count()==101
 assert page.locator('.library-overview642 strong').first.inner_text()=='0 / 494'
 assert page.locator('.library-resume642').count()==0
 page.locator('.library-subject642[data-subject="const"]').click()
 assert page.locator('.library-group[data-subject="const"]').evaluate('e=>e.open')
 assert page.locator('.library-item642').count()==page.evaluate("Object.values(LESSONS).filter(l=>getTopic(l.id)?.subject==='const').length")
 row=page.locator('.library-item642[data-lesson-id="const:1"]')
 row.locator('[data-action="reader-library-favorite"]').click()
 assert row.locator('[data-action="reader-library-favorite"]').get_attribute('aria-pressed')=='true'
 page.locator('[data-action="reader-filter-favorites"]').click()
 assert page.locator('.library-item642').count()==1
 row.locator('[data-action="open-lesson"]').click()
 page.evaluate('setReadingPage(1);lessonReader(LESSONS[activeLesson]).done=[0];store();navigate("lessons")')
 assert 'Capítulo 2' in page.locator('.library-resume642').inner_text()
 assert row.get_attribute('data-status')=='progress'
 assert '1/8 lidos' in row.inner_text()
 assert page.locator('.library-overview642 strong').first.inner_text()=='1 / 494'
 page.locator('.library-resume642 [data-action="open-lesson"]').click()
 assert page.evaluate('readingPage(LESSONS[activeLesson])')==1
 page.evaluate('navigate("lessons")')
 page.locator('[data-action="reader-library-reset"]').first.click()
 page.locator('#library-search').fill('direitos fundamentais')
 assert page.locator('.library-item642[data-lesson-id="const:1"]').count()==1
 assert page.locator('.library-item642').count()<101
 page.locator('#library-search').fill('xyz inexistente 9922')
 assert page.locator('.library-empty642').is_visible()
 page.locator('.library-empty642 [data-action="reader-library-reset"]').click()
 assert page.locator('.library-item642').count()==101
 page.reload();page.wait_for_function('state!==null');page.evaluate('navigate("lessons")')
 assert page.evaluate("lessonReader(LESSONS['const:1']).favorite===true")
 assert page.locator('.library-resume642').is_visible()
 for theme in ['light','dark']:
  for width in [320,390,768,1440]:
   page.set_viewport_size({'width':width,'height':900})
   page.evaluate("(t)=>{state.theme=t;readerLibrarySubject='const';render()}",theme)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(theme,width)
 assert not errors,errors
 b.close();print('V64.2 library catalog, progress, favorites, resume, search, responsive PASS')
