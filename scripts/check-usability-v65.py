"""V65: dobra inicial, foco, rótulos, Hoje e identidade preservada."""
import sys,shutil,json
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3031');page.wait_for_function('state!==null')
 page.evaluate("view='today';render()")
 assert page.locator('.today-rhythm641').count()==0
 assert page.locator('.today-empty-review65').is_visible()
 assert page.locator('.setup-banner').count()==0
 assert page.locator('.today-next641 .btn').bounding_box()['y']<700
 page.locator('.skip-content').focus();page.keyboard.press('Enter');assert page.evaluate('document.activeElement.id')=='main-content'
 assert 'Seu plano de hoje' in page.title()
 assert page.locator('.top-quick').first.bounding_box()['width']>=44
 assert page.locator('.today-check641').first.get_attribute('aria-label').startswith('01, ')
 page.evaluate("navigate('edital')")
 assert page.locator('.discipline-card').first.get_attribute('aria-label') is None
 for link in page.locator('.source-actions a').all():assert link.bounding_box()['height']>=44
 page.evaluate("navigate('questions')")
 assert page.locator('h1:visible').count()==1
 assert page.locator('[data-action="start-quiz"]').first.bounding_box()['y']<844
 page.locator('[data-action="start-quiz"]').first.click();assert page.locator('h1:visible').count()==1
 assert 'Questão 1' in page.title()
 positions=page.evaluate('''()=>{const out=[];quiz=null;readerState().prefs.size=18;for(const id of Object.keys(LESSONS)){activeLesson=id;view='lesson';state.readingPositions[id]=0;lessonReader(LESSONS[id]).studyMode='theory';render();window.scrollTo(0,0);const p=document.querySelector('.math-lab header p')||document.querySelector('.reader-passage p');out.push([id,p?.getBoundingClientRect().top]);}return out}''')
 assert all(isinstance(top,(int,float)) and top<844 for _,top in positions),[x for x in positions if x[1] is None or x[1]>=844]
 page.evaluate("activeLesson='const:1';render()")
 assert not page.locator('.ed-opening631').evaluate('el=>el.open')
 page.locator('.ed-opening631>summary').click();assert page.locator('.ed-progress631').is_visible()
 assert page.locator('.ed-objective631').is_visible()
 for width in [320,390,768,1366]:
  page.set_viewport_size({'width':width,'height':844})
  for theme in ['light','dark']:
   page.evaluate("theme=>{state.theme=theme;navigate('settings')}",theme)
   assert page.locator('meta[name="theme-color"]').get_attribute('content').lower()==page.evaluate("getComputedStyle(document.body).getPropertyValue('--bg').trim().toLowerCase()")
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(width,theme)
 assert page.locator('link[rel="apple-touch-icon"]').count()==1
 assert not errors,errors
 out={'status':'PASS','firstChapterVisible':len(positions),'maxFirstTextTop':max(y for _,y in positions),'skipLink':'passed','headingsAndTitles':'passed','labels':'passed','todayEmptyState':'passed','themeColor':'passed'}
 Path('/tmp/usability-v65.json').write_text(json.dumps(out,indent=2));print(json.dumps(out));b.close()
