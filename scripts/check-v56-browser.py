"""V56 integration checks on an isolated browser profile; no real student state is modified."""
import json,sys,shutil
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3011'
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--ignore-certificate-errors'])
 context=browser.new_context(viewport={'width':390,'height':844},ignore_https_errors=True)
 page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url,wait_until='domcontentloaded');page.wait_for_function('state !== null')
 assert page.locator('meta[name="application-version"]').get_attribute('content')==(sys.argv[2] if len(sys.argv)>2 else 'V56')
 page.evaluate('''()=>{readerState();state.onboardingDone=true;state.topicState['port:0']=2;state.notes['port:0']='Nota de tópico anterior';state.reader.lessons['ctb:0']={done:[0],favorite:true,notes:{0:'Anotação preservada'},marks:{0:[0]},recall:{c0:'known'},offsets:{},snippets:[],personalCards:[],studyMode:'theory',modeOffsets:{law:{},review:{}}};store();}''')
 page.reload();page.wait_for_function('state !== null')
 assert page.evaluate('state.notes["port:0"]')=='Nota de tópico anterior'
 assert page.evaluate('state.topicState["port:0"]')==2
 assert page.evaluate('state.reader.lessons["ctb:0"].notes[0]')=='Anotação preservada'
 assert page.evaluate('state.reader.lessons["ctb:0"].marks[0]')==[0]
 assert page.evaluate('Array.from({length:16},(_,i)=>relatedLessonsForTopic("port:"+i).length>0).every(Boolean)')
 ids=page.evaluate('COURSE_V56.lessons');chapters=0;total_questions=0
 for lesson in ids:
  size=page.evaluate('(id)=>LESSONS[id].chapters.length',lesson)
  for i in range(size):
   page.evaluate('([id,i])=>{activeLesson=id;view="lesson";state.readingPositions[id]=i;lessonReader(LESSONS[id]).studyMode="theory";render();}',[lesson,i])
   assert page.locator('.reader-callout-example').count()>=1,(lesson,i)
   legal=lesson.startswith(('dh:','mun:'))
   assert page.locator('.study-mode-options button').count()==(3 if legal else 2)
   if legal:
    page.locator('.study-mode-options [data-mode="law"]').click()
    assert page.locator('.law-full-content .law-verbatim').count()>0,(lesson,i)
    assert page.locator('.study-law-group').count()>0
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(lesson,i,'law')
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),(lesson,i)
   page.locator('.study-mode-options [data-mode="review"]').click()
   assert page.locator('[data-study-mode="review"] .study-review-card').count()>0
   chapters+=1
  page.evaluate('(id)=>{lessonReader(LESSONS[id]).studyMode="theory";state.readingPositions[id]=LESSONS[id].chapters.length+1;render();}',lesson)
  assert page.locator('#reader-content').get_by_text('Referências comentadas' if lesson.startswith(('dh:','mun:')) else 'Fontes e organização da aula',exact=True).is_visible()
  assert page.locator('#reader-content .reader-source-link').count()>0
  page.locator('.reader-finish [data-action="lesson-quiz"]').click()
  count=page.evaluate('quiz.ids.length');assert count==page.evaluate('(id)=>COURSE_V56.questions.filter(q=>q.lessonId===id).length',lesson)
  for i in range(count):
   answer=page.evaluate('(i)=>{const q=QUIZ_BANK[quiz.ids[i]];return i===0?(q.correct+1)%5:q.correct}',i)
   page.locator('[data-action="quiz-answer"][data-index="'+str(answer)+'"]').click()
   page.locator('[data-action="quiz-next"]' if i<count-1 else '[data-action="quiz-finish"]').click()
  assert page.evaluate('quizStats().correct')==count-1
  assert page.locator('.correction').count()==5
  page.locator('[data-action="quiz-wrong-only"]').uncheck()
  assert page.locator('.correction').count()==count*5
  total_questions+=count
  page.evaluate('quiz=null;view="lessons";render()')
 assert page.evaluate('state.runs.filter(r=>COURSE_V56.lessons.includes(r.lessonId)).length')==37
 for topic in ['mun:3','mun:4','mun:12','mun:13']:
  assert page.evaluate('(id)=>relatedLessonsForTopic(id).length',topic)==0
  page.evaluate('(id)=>{modalTopic=id;render()}',topic)
  assert page.locator('.modal .lesson-note').inner_text().find('conteúdo adiado')>=0
  page.evaluate('modalTopic=null;render()')
 page.evaluate('activeLesson="rlm:0";view="lesson";state.readingPositions[activeLesson]=0;render()')
 page.locator('.reader-quick-note').click();page.locator('#reader-note').fill('Resumo de frações')
 page.keyboard.press('Escape')
 page.locator('[data-action="reader-recall-reveal"]').first.click()
 page.locator('[data-action="reader-recall-rate"][data-rating="known"]').first.click()
 assert page.evaluate('state.flashcards["rlm:0:c0"].rating')=='known'
 page.screenshot(path='/tmp/rota-v56-mobile.png',full_page=True)
 page.set_viewport_size({'width':1440,'height':1000});page.evaluate('render()')
 assert page.locator('#workspace-index').is_visible()
 assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 page.screenshot(path='/tmp/rota-v56-desktop.png',full_page=True)
 page.evaluate('navigator.serviceWorker.register("./sw.js")');page.wait_for_function('navigator.serviceWorker.controller !== null')
 page.wait_for_function('(name)=>caches.has(name)',arg=sys.argv[3] if len(sys.argv)>3 else 'rota-study-v56-disciplinas-1')
 page.wait_for_function('async(name)=>{const c=await caches.open(name);return !!(await c.match("./notas-v56.js"))}',arg=sys.argv[3] if len(sys.argv)>3 else 'rota-study-v56-disciplinas-1')
 context.set_offline(True);page.reload();page.wait_for_function('state !== null')
 assert page.evaluate('COURSE_V56.lessons.length')==37
 assert page.evaluate('COURSE_V56.questions.length')==139
 assert page.evaluate('QUIZ_BANK.filter(q=>q.id.startsWith("v55-")).length')==100
 assert page.evaluate('state.reader.lessons["rlm:0"].notes[0]')=='Resumo de frações'
 assert page.evaluate('state.reader.lessons["ctb:0"].notes[0]')=='Anotação preservada'
 assert not errors,errors
 print(json.dumps({'new_lessons':len(ids),'chapters_rendered':chapters,'questions_answered':total_questions,'previous_state':'preserved','mobile_and_desktop':'passed','offline':'passed','page_errors':errors}))
 browser.close()
