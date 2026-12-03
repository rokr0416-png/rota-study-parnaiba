"""V64.1 Hoje: actions are grounded in the saved plan; last lesson, progress and mobile."""
import sys,shutil
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3010'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url);page.wait_for_function('state!==null')
 page.evaluate("""()=>{state.onboardingDone=true;state.dailyPlans[todayKey()]={tasks:[{id:'a',type:'study',topic:'const:1',title:'Direitos fundamentais',minutes:50,subject:'const',kicker:'Aprender'},{id:'b',type:'quiz',topic:null,title:'Treino de fixação',minutes:20,subject:'quiz',kicker:'Praticar'}]};state.doneTasks={};navigate('today')}""")
 assert 'Direitos fundamentais' in page.locator('.today-next641 h2').inner_text()
 assert page.locator('.today-next641 [data-action="open-lesson"]').count()==1
 assert page.locator('.today-rhythm641 strong').last.inner_text()=='0 / 2'
 assert page.locator('.today-resume641').count()==0
 page.locator('.today-next641 [data-action="open-lesson"]').click()
 assert page.evaluate("state.lastLesson")=='const:1'
 page.evaluate('setReadingPage(1);navigate("today")')
 assert 'Capítulo 2' in page.locator('.today-resume641').inner_text()
 page.locator('.today-resume641 [data-action="open-lesson"]').click()
 assert page.evaluate('readingPage(LESSONS[activeLesson])')==1
 page.evaluate('navigate("today")')
 prev=page.evaluate('state.sessions.length')
 page.locator('.today-check641[data-task="a"]').click()
 assert page.evaluate('state.sessions.length')==prev
 assert 'Treino de fixação' in page.locator('.today-next641 h2').inner_text()
 page.locator('.today-next641 [data-action="start-quiz"]').click()
 assert page.evaluate('quiz.planTaskId')=='b'
 page.evaluate('quiz.ids.forEach((j,i)=>quiz.answers[i]=QUIZ_BANK[j].correct);finishQuiz();navigate("today")')
 assert page.evaluate('getTasks().every(t=>state.doneTasks[doneKey(t)])')
 assert page.locator('.today-rhythm641 strong').last.inner_text()=='2 / 2'
 page.reload();page.wait_for_function('state!==null');page.evaluate('navigate("today")')
 assert page.evaluate('state.lastLesson')=='const:1'
 assert page.locator('.today-resume641').is_visible()
 for theme in ['light','dark']:
  for width in [320,390,768,1440]:
   page.set_viewport_size({'width':width,'height':900});page.evaluate('(t)=>{state.theme=t;render()}',theme)
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(theme,width)
 page.evaluate("state.dailyPlans[todayKey()]={tasks:[]};state.reviews={};state.flashcards={};state.reader={};state.topicState={};state.readingPositions={};render()")
 assert 'DESCANSO' in page.locator('.today-next641 .kicker').inner_text() or 'REVISÃO' in page.locator('.today-next641 .kicker').inner_text()
 assert not errors,errors
 b.close();print('V64.1 Hoje next action, plan, resume, responsive PASS')
