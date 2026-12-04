"""V63.1: percurso, dados separados, retorno e acessibilidade."""
import sys,shutil
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3010');page.wait_for_function('state!==null')
 page.evaluate("activeLesson='const:1';view='lesson';state.readingPositions[activeLesson]=0;render()")
 assert page.locator('.ed-opening631').is_visible()
 page.locator('.ed-opening631').evaluate('el=>el.open=true')
 assert page.locator('.ed-opening631 .ed-step631[aria-current="step"]').count()==1
 assert page.locator('.ed-opening631').inner_text().find('Nenhum treino concluído')>=0
 assert not page.locator('.ed-objective631').evaluate('el=>el.open')
 page.locator('.ed-step631').nth(1).click()
 page.locator('.ed-opening631').evaluate('el=>el.open=true')
 assert page.evaluate('readingPage(LESSONS[activeLesson])')==1
 assert page.locator('.ed-step631[aria-current="step"]').get_attribute('data-page')=='1'
 page.locator('[data-action="reader-complete"]').click()
 assert page.evaluate('lessonReader(LESSONS[activeLesson]).done.includes(1)')
 page.locator('.ed-opening631').evaluate('el=>el.open=true')
 assert page.locator('.ed-step631.done[data-page="1"]').count()==1
 assert 'Nenhum treino concluído' in page.locator('.ed-practice631').inner_text()
 page.evaluate("startLessonQuiz('const:1');quiz.ids.forEach((j,i)=>quiz.answers[i]=QUIZ_BANK[j].correct);finishQuiz();activeLesson='const:1';view='lesson';quiz=null;render()")
 page.locator('.ed-opening631').evaluate('el=>el.open=true')
 assert 'acertos no último treino' in page.locator('.ed-practice631').inner_text()
 page.evaluate("setReadingPage(0)")
 page.locator('[data-action="reader-recall-reveal"]').first.click()
 assert page.locator('.ed-answer-label631').is_visible()
 assert page.locator('.reader-answer').evaluate('el=>el===document.activeElement')
 for width in [320,390,768,1440]:
  page.set_viewport_size({'width':width,'height':900})
  for theme in ['light','dark','sepia']:
   page.evaluate("(theme)=>{readerState().prefs.theme=theme;readerMobilePanel='';render()}",theme)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(width,theme)
 assert page.evaluate("editorialCallout61('Conceito: regra')")== 'concept'
 assert page.evaluate("editorialCallout61('Exercício: calcule')")== 'exercise'
 assert not errors,errors
 b.close();print('V63.1 percurso editorial PASS')
