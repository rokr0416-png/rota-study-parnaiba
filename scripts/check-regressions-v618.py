"""V61.8 regressions: legal consultation and expanded details survive same-chapter actions."""
import sys,shutil
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3010'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1440,'height':900})
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url);page.wait_for_function('state !== null')
 page.evaluate('activeLesson="const:1";view="lesson";state.readingPositions[activeLesson]=0;lessonReader(LESSONS[activeLesson]).studyMode="theory";readerState().prefs.right=false;readerMobilePanel="";render();')
 link=page.locator('#reader-content .law-reader-link:visible').first
 link.click()
 assert page.locator('#reader-content #law-reader').is_visible()
 page.evaluate('rerenderReader()')
 assert page.locator('#reader-content #law-reader').is_visible()
 assert page.locator('[data-action="law-reader-open"][aria-expanded="true"]').count()==1
 page.locator('.editorial-header .reader-quick-note').click()
 assert page.locator('#reader-note').is_visible()
 assert page.locator('#reader-content #law-reader').is_visible()
 page.locator('#law-reader .law-inline-heading [data-action="law-reader-close"]').click()
 assert not page.locator('#law-reader').count()
 page.evaluate('activeLesson="rlm:0";state.readingPositions[activeLesson]=0;render()')
 page.locator('.math-practice summary').click()
 assert page.locator('.math-practice details').get_attribute('open') is not None
 page.evaluate('rerenderReader()')
 assert page.locator('.math-practice details').get_attribute('open') is not None
 assert not errors,errors
 b.close()
 print('V61.8 regression checks PASS')
