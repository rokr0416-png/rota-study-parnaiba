"""Representações, teclado, temas, ampliação, progresso e funcionamento offline da V59."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import json,shutil,sys
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--ignore-certificate-errors'])
 c=b.new_context(viewport={'width':390,'height':844},ignore_https_errors=True);page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3011');page.wait_for_function('state!==null')
 page.evaluate('state.onboardingDone=true;store()')
 assert page.locator('meta[name="application-version"]').get_attribute('content')==(sys.argv[2] if len(sys.argv)>2 else 'V59')
 def chapter(id,n):
  page.evaluate('''([id,n])=>{activeLesson=id;view='lesson';readerMobilePanel='';state.readingPositions[id]=n;lessonReader(LESSONS[id]).studyMode='theory';render()}''',[id,n])
 ids=page.evaluate('Object.keys(MATH_VISUAL_V59)');checks=0
 for width in [320,768,1440]:
  page.set_viewport_size({'width':width,'height':1000})
  for theme in ['light','sepia','dark']:
   page.evaluate('theme=>{readerState().prefs.theme=theme;readerState().prefs.size=28}',theme)
   for id in ids:
    for n in range(page.evaluate('id=>LESSONS[id].chapters.length',id)):
     chapter(id,n);checks+=1
     assert page.locator('.math-lab').count()==1,(id,n)
     assert page.locator('.math-steps>li').count()==3
     assert not page.locator('.math-practice details').get_attribute('open')
     assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(id,n,width,theme)
     assert page.evaluate('''()=>[...document.querySelectorAll('.math-flow,.math-fractions,.math-venn,.math-table-wrap')].every(el=>el.getBoundingClientRect().right<=innerWidth+1)''')
     assert page.locator('.reader-passage').count()==page.evaluate('([id,n])=>LESSONS[id].chapters[n].paras.length',[id,n])
     summary=page.locator('.math-practice summary');summary.focus();page.keyboard.press('Enter')
     assert page.locator('.math-practice details').evaluate('el=>el.open')
     assert page.locator('.math-practice details>p').is_visible()
     page.keyboard.press('Space');assert not page.locator('.math-practice details').evaluate('el=>el.open')
 # User data survives reload; the theory/review switch does not create duplicate visual content.
 page.evaluate("lessonReader(LESSONS['rlm:0']).notes[1]='Nota preservada V59';lessonReader(LESSONS['rlm:0']).marks[1]=[0];store()")
 chapter('rlm:0',1)
 page.evaluate("lessonReader(LESSONS['rlm:0']).studyMode='review';render()")
 assert page.locator('.math-lab').count()==0
 page.evaluate("readerState().prefs.size=18;readerState().prefs.theme='dark';store()")
 page.set_viewport_size({'width':1440,'height':1100});chapter('rlm:0',1)
 page.locator('.math-lab').screenshot(path='/tmp/math-v59-desktop.png')
 page.set_viewport_size({'width':390,'height':844});chapter('rlm:6',0)
 page.locator('.math-lab').screenshot(path='/tmp/math-v59-mobile.png')
 page.evaluate('navigator.serviceWorker.register("./sw.js")');page.wait_for_function('navigator.serviceWorker.controller!==null')
 page.wait_for_function('async cache=>!!(await (await caches.open(cache)).match("./matematica-visual-v59.js"))',arg=sys.argv[3] if len(sys.argv)>3 else "rota-study-v59-matematica-1")
 c.set_offline(True);page.reload();page.wait_for_function('state!==null');chapter('rlm:0',1)
 assert page.locator('.math-fraction-bar').count()==3
 assert page.evaluate("lessonReader(LESSONS['rlm:0']).notes[1]")=='Nota preservada V59'
 assert page.evaluate("lessonReader(LESSONS['rlm:0']).marks[1]")==[0]
 assert page.locator('#reader-passage-0.is-marked').count()==1
 assert not errors,errors
 out={'status':'PASS','visualLessons':len(ids),'visualChapters':31,'renderings':checks,'widths':[320,768,1440],'themes':['light','sepia','dark'],'fontSize':28,'keyboardReveal':'passed','existingNotesAndMarks':'preserved','offline':'passed','errors':errors}
 Path('/tmp/rota-math-v59.json').write_text(json.dumps(out,ensure_ascii=False,indent=2));print(json.dumps(out));b.close()
