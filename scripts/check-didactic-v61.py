"""V61.5 — didactic components and preserved content in the three pilot lessons."""
import sys,shutil
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3010'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1440,'height':900})
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url);page.wait_for_function('state !== null')
 for width in [320,390,768,1440]:
  page.set_viewport_size({'width':width,'height':900})
  for theme in ['light','dark','sepia']:
   for lesson in ['const:1','rlm:0','port:0']:
    page.evaluate('([id,theme])=>{activeLesson=id;view="lesson";state.readingPositions[id]=0;lessonReader(LESSONS[id]).studyMode="theory";Object.assign(readerState().prefs,{theme,size:18,width:"normal",spacing:"normal",right:false});readerMobilePanel="";render();}',[lesson,theme])
    assert page.locator('.editorial-reader .reader-chapter').is_visible()
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(width,theme,lesson)
    if lesson=='rlm:0':
     assert page.locator('.math-steps li').count()>0
     answer=page.locator('.math-practice details>p')
     assert not answer.is_visible()
     page.locator('.math-practice summary').click()
     assert answer.is_visible()
     page.evaluate('setReadingPage(1)')
     assert page.locator('.math-fraction-bar').count()==3
     assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    if lesson=='const:1':
     link=page.locator('#reader-content .law-reader-link').first
     assert link.is_visible()
     link.click()
     assert page.locator('#reader-content #law-reader').is_visible()
     assert not page.locator('#workspace-tools').is_visible()
     page.locator('#law-reader .law-inline-heading [data-action="law-reader-close"]').click()
     assert not page.locator('#law-reader').count()
 assert not errors,errors
 b.close()
 print('V61.5 didactic components PASS')
