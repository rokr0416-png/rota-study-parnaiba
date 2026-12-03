"""V61.4 — preferences in place. Run against a local/hosted copy using Playwright."""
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
  page.evaluate('activeLesson="const:1";view="lesson";state.readingPositions[activeLesson]=0;readerState().prefs.right=false;readerMobilePanel="";render();')
  page.locator('.editorial-preferences summary').click()
  page.locator('#ed-pref-theme').select_option('dark')
  page.locator('#ed-pref-font').select_option('sans')
  page.locator('#ed-pref-text-size').select_option('24')
  page.locator('#ed-pref-spacing').select_option('wide')
  page.locator('#ed-pref-width').select_option('compact')
  assert page.locator('.editorial-preferences').get_attribute('open') is not None
  assert page.locator('.editorial-reader').get_attribute('data-reader-font')=='sans'
  assert page.locator('.editorial-reader').get_attribute('data-reader-spacing')=='wide'
  assert page.evaluate('getComputedStyle(document.querySelector(".reader-chapter p")).fontSize')=='24px'
  assert not page.locator('#workspace-tools').is_visible()
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),width
  page.locator('[data-action="reader-reset-appearance"]').click()
  assert page.locator('#ed-pref-text-size').input_value()=='18'
  assert page.locator('#ed-pref-font').input_value()=='serif'
  page.locator('#ed-pref-font').focus();page.keyboard.press('Escape')
  assert page.locator('.editorial-preferences').get_attribute('open') is None
 assert not errors,errors
 b.close()
 print('V61.4 preferences PASS')
