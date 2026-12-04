"""V62.2 browser: actual ticking, chapter change, idle/focus, backup and exclusive owner."""
import sys,shutil,json,tempfile
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3010'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
 ctx=b.new_context(viewport={'width':390,'height':844});page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url);page.wait_for_function('state!==null')
 page.bring_to_front()
 page.evaluate('activeLesson="const:1";view="lesson";state.readingPositions[activeLesson]=0;render()')
 page.wait_for_function('clockOwn622')
 page.wait_for_timeout(1600)
 assert page.evaluate('clockTotal622(x=>x.kind==="lesson"&&x.chapter===0)')>0
 page.evaluate('setReadingPage(1)')
 page.wait_for_timeout(1600)
 assert page.evaluate('clockTotal622(x=>x.kind==="lesson"&&x.chapter===1)')>0
 page.evaluate('clockActivity622=performance.now()-301000;clockTick622()')
 assert not page.evaluate('clockOwn622')
 page.locator('#reader-content').click(position={'x':5,'y':5})
 page.wait_for_function('clockOwn622')
 page.evaluate('clockFlush622();navigate("progress")')
 assert page.locator('.clock-progress622').is_visible()
 assert page.evaluate('clockTotal622()')>0
 assert not page.evaluate('clockOwn622')
 page.evaluate('navigate("today")')
 assert page.locator('.today-rhythm641').is_visible()
 assert page.locator('.today-rhythm641 strong').first.inner_text()==page.evaluate('clockFormat622(clockTotal622(x=>x.day===todayKey()))')
 page.evaluate('navigate("settings")')
 page.locator('[data-action="clock-show622"]').uncheck()
 page.locator('#clock-idle622').select_option('10')
 page.evaluate('activeLesson="const:1";view="lesson";render()')
 assert not page.locator('.editorial-header [data-study-clock622]').is_visible()
 page.wait_for_function('clockOwn622')
 page.wait_for_timeout(1100)
 # The headless browser may report multiple pages as focused. First verify that the
 # second page cannot obtain the held Web Lock, then emulate a blur deterministically.
 second=ctx.new_page();second.on('pageerror',lambda e:errors.append(str(e)));second.goto(url);second.wait_for_function('state!==null');second.bring_to_front()
 second.evaluate('activeLesson="rlm:0";view="lesson";render()')
 assert not (page.evaluate('clockOwn622') and second.evaluate('clockOwn622'))
 page.evaluate('window.dispatchEvent(new Event("blur"))')
 page.wait_for_function('!clockOwn622 && clockSuspended622')
 second.evaluate('window.dispatchEvent(new Event("focus"))')
 second.wait_for_function('clockOwn622')
 assert not page.evaluate('clockOwn622')
 page.wait_for_timeout(1200)
 assert not page.evaluate('clockOwn622')
 second.evaluate('clockFlush622();navigate("questions");beginQuiz(5)')
 second.wait_for_function('clockOwn622');second.wait_for_timeout(1200)
 second.evaluate('clockFlush622();navigate("settings")')
 assert second.evaluate('clockTotal622(x=>x.kind==="quiz")')>0
 with second.expect_download() as download:second.locator('[data-action="export"]').click()
 with tempfile.NamedTemporaryFile(suffix='.json') as tmp:
  download.value.save_as(tmp.name)
  backup=json.load(open(tmp.name))
  assert backup['data']['trackedTime']
  assert backup['data']['clockPrefs']['idle']==10
 second.reload();second.wait_for_function('state!==null')
 assert second.evaluate('clockTotal622()')>0
 second.evaluate('navigate("settings")')
 assert second.locator('#clock-idle622').input_value()=='10'
 assert second.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 assert not errors,errors
 b.close();print('V62.2 study timer PASS')
