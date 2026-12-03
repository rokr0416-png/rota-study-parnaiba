"""V64.0 Focus: official colors, semantics, theme overrides, every main view, mobile, offline."""
import sys,shutil,json
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3010'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
 ctx=b.new_context(viewport={'width':1440,'height':900});page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url);page.wait_for_function('state!==null')
 for theme,accent,bg,success in [('light','#4b518f','#f5f5f8','#315d91'),('dark','#b1b6f1','#171a22','#a9c8f0')]:
  page.evaluate("(theme)=>{state.theme=theme;state.darkPreset='graphite';state.onboardingDone=true;render()}",theme)
  actual=page.evaluate("()=>['--accent','--bg','--green'].map(k=>getComputedStyle(document.body).getPropertyValue(k).trim().toLowerCase())")
  assert actual==[accent,bg,success],(theme,actual)
  assert page.locator('meta[name="theme-color"]').get_attribute('content').lower()==bg
  for width in [320,390,768,1440]:
   page.set_viewport_size({'width':width,'height':900})
   for view in ['contests','today','lessons','edital','questions','review','progress','settings']:
    page.evaluate('(v)=>navigate(v)',view)
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(theme,width,view,page.evaluate("""()=>[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+1&&getComputedStyle(e).position!=='fixed'}).slice(0,12).map(e=>[e.tagName,e.className?.baseVal||String(e.className),Math.round(e.getBoundingClientRect().right)])"""))
   page.evaluate("activeLesson='const:1';view='lesson';readerMobilePanel='';readerState().prefs.theme='system';render()")
   reader=page.locator('.editorial-reader')
   assert reader.evaluate("(el)=>getComputedStyle(el).getPropertyValue('--ed-accent').trim().toLowerCase()")==accent
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(theme,width,'lesson')
  page.evaluate("navigate('questions');beginQuiz(5)")
  page.locator('[data-action="quiz-answer"]').first.click()
  assert page.locator('.opt.active').count()==1
  page.evaluate("quiz.ids.forEach((j,i)=>quiz.answers[i]=i===0?(QUIZ_BANK[j].correct+1)%5:QUIZ_BANK[j].correct);finishQuiz();quiz.wrongOnly=false;render()")
  assert page.locator('.correction.good').count()==5
  assert page.locator('.correction[data-result="incorrect"]').count()==1
  assert 'Sua resposta' in page.locator('.correction[data-result="incorrect"]').inner_text()
  assert page.locator('.correction[data-result="incorrect"]').evaluate("(el)=>getComputedStyle(el).borderTopColor")==('rgb(157, 64, 73)' if theme=='light' else 'rgb(240, 168, 176)')
  assert page.locator('.correction.good').first.evaluate("(el)=>getComputedStyle(el).borderTopColor")==('rgb(49, 93, 145)' if theme=='light' else 'rgb(169, 200, 240)')
 page.evaluate("state.theme='dark';state.darkPreset='nord';activeLesson='const:1';view='lesson';readerState().prefs.theme='system';render()")
 assert page.locator('.editorial-reader').evaluate("(el)=>getComputedStyle(el).getPropertyValue('--ed-accent').trim().toLowerCase()")=='#9fc3dd'
 page.evaluate("readerState().prefs.theme='light';readerAppearance()")
 assert page.locator('.editorial-reader').evaluate("(el)=>getComputedStyle(el).getPropertyValue('--ed-accent').trim().toLowerCase()")=='#4b518f'
 page.evaluate("readerState().prefs.theme='sepia';readerAppearance()")
 assert page.locator('.editorial-reader').evaluate("(el)=>getComputedStyle(el).getPropertyValue('--ed-accent').trim().toLowerCase()")=='#4b518f'
 assert page.evaluate("SNIP_COLORS.green")=='Lavanda'
 page.evaluate('navigator.serviceWorker.register("./sw.js")')
 page.wait_for_function('navigator.serviceWorker.controller!==null')
 page.wait_for_function('async()=>!!(await (await caches.open("rota-study-v642-biblioteca-1")).match("./design-system-focus-v64.css"))')
 ctx.set_offline(True);page.reload();page.wait_for_function('state!==null')
 assert page.locator('link[href="design-system-focus-v64.css"]').count()==1
 assert not errors,errors
 b.close();print('V64.0 Focus colors, all modules, responsive, offline PASS')
