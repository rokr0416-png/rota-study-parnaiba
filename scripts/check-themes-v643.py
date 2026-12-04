"""V64.3: two global themes, legacy backups, shared reader, persisted settings, offline."""
import sys,shutil
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
 ctx=b.new_context(viewport={'width':390,'height':844});page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3010');page.wait_for_function('state!==null')
 # Legacy dark palettes collapse to the canonical dark; the old global light choice wins over reader sepia.
 for old in ['graphite','nord','amber','lavender','charcoal']:
  assert page.evaluate("""(old)=>{const s=normalize({...state,theme:'dark',darkPreset:old,reader:{...state.reader,prefs:{...state.reader.prefs,theme:'sepia',size:22,font:'sans'}}});return s.theme==='dark'&&!Object.hasOwn(s,'darkPreset')&&!Object.hasOwn(s.reader.prefs,'theme')&&s.reader.prefs.size===22&&s.reader.prefs.font==='sans'}""",old)
 page.evaluate('navigate("settings")')
 assert page.locator('#setting-theme option').all_text_contents()==['Claro','Escuro']
 assert page.locator('.dark-preset-field,[data-action="dark-preset"]').count()==0
 page.locator('#setting-minutes').fill('90')
 page.locator('#setting-theme').select_option('dark')
 assert page.locator('#setting-minutes').input_value()=='90'
 assert page.evaluate("state.theme==='dark'&&!document.body.classList.contains('light')")
 assert page.locator('meta[name="theme-color"]').get_attribute('content')=='#171A22'
 page.evaluate("activeLesson='const:1';view='lesson';setReadingPage(1);render()")
 page.locator('.editorial-preferences summary').click()
 assert page.locator('#ed-pref-theme option').all_text_contents()==['Claro','Escuro']
 assert page.locator('#ed-pref-theme').input_value()=='dark'
 page.locator('#ed-pref-font').select_option('sans')
 page.locator('#ed-pref-text-size').select_option('22')
 page.locator('#ed-pref-theme').select_option('light')
 assert page.locator('.editorial-preferences').get_attribute('open') is not None
 assert page.locator('.editorial-reader').get_attribute('data-reader-theme')=='light'
 assert page.evaluate("state.theme==='light' && readingPage(LESSONS[activeLesson])===1")
 assert page.locator('#ed-pref-text-size').input_value()=='22'
 page.evaluate('navigate("settings")')
 assert page.locator('#setting-theme').input_value()=='light'
 page.locator('#setting-theme').select_option('dark')
 page.reload();page.wait_for_function('state!==null');page.evaluate('navigate("settings")')
 assert page.locator('#setting-theme').input_value()=='dark'
 assert page.evaluate("state.reader.prefs.size===22&&state.reader.prefs.font==='sans'")
 for theme in ['light','dark']:
  for width in [320,390,768,1440]:
   page.set_viewport_size({'width':width,'height':900})
   page.evaluate("(t)=>{setTheme643(t);navigate('settings')}",theme)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(theme,width)
 page.wait_for_function('navigator.serviceWorker.controller!==null')
 ctx.set_offline(True);page.reload();page.wait_for_function('state!==null')
 assert page.evaluate("state.theme==='dark'")
 assert not errors,errors
 b.close();print('V64.3 two themes, migration, reader synchronization, offline PASS')
