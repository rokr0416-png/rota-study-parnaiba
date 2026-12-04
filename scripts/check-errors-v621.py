"""V62.1: archive exact answers/order, legacy error recovery, retake and persistence."""
import shutil,sys
from playwright.sync_api import sync_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3010'
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
 ctx=b.new_context(viewport={'width':390,'height':844});page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(url);page.wait_for_function('state!==null')
 page.evaluate('state.onboardingDone=true;beginQuiz(5)')
 data=page.evaluate('''()=>{const q=QUIZ_BANK[quiz.ids[0]],answer=(q.correct+1)%5;const order=quizOrder(0).slice();return {answer,letter:"ABCDE"[order.indexOf(answer)],correct:"ABCDE"[order.indexOf(q.correct)],question:q.q}}''')
 page.evaluate('''()=>{quiz.ids.forEach((index,i)=>quiz.answers[i]=i===0?(QUIZ_BANK[index].correct+1)%5:QUIZ_BANK[index].correct);finishQuiz()}''')
 assert page.evaluate('state.runs.at(-1).details.length')==5
 page.locator('[data-action="errors-tab"][data-tab="errors"]').click()
 assert page.locator('.error-entry').count()==1
 assert data['question'] in page.locator('.error-entry summary').inner_text()
 assert 'Sua resposta: '+data['letter'] in page.locator('.error-entry summary').inner_text()
 assert 'Correta: '+data['correct'] in page.locator('.error-entry summary').inner_text()
 page.locator('.error-entry summary').click()
 assert page.locator('.error-entry .correction').count()==5
 page.locator('[data-tab="history"]').click()
 page.locator('[data-action="errors-history-open"]').click()
 assert page.locator('.error-entry').count()==1
 page.locator('[data-action="errors-wrong-only"]').uncheck()
 assert page.locator('.error-entry').count()==5
 page.evaluate('navigate("lessons");navigate("questions")')
 page.locator('[data-tab="errors"]').click()
 assert page.locator('.error-entry').count()==1
 page.evaluate('''()=>{const q=QUIZ_BANK.find(q=>!state.flashcards[quizFlashId(q)]);rateFlashcard(quizFlashId(q),"again");store();render()}''')
 assert page.locator('.error-entry').count()==2
 assert 'não registradas' in page.locator('.error-area').inner_text()
 page.locator('.error-filter-disclosure').evaluate('el=>el.open=true')
 page.locator('[data-action="errors-filter"][data-key="date"]').fill(page.evaluate('todayKey()'))
 assert page.locator('.error-entry').count()==1
 page.locator('[data-action="errors-reset"]').click()
 page.locator('[data-action="errors-retry"]').click()
 assert page.evaluate('quiz.mode')=='errors'
 assert page.evaluate('quiz.ids.length')==2
 page.evaluate('''()=>{quiz.ids.forEach((index,i)=>quiz.answers[i]=QUIZ_BANK[index].correct);finishQuiz()}''')
 assert page.evaluate('state.runs.at(-1).kind')=='errors'
 assert page.evaluate('state.runs.at(-1).correct')==2
 page.reload();page.wait_for_function('state!==null')
 page.evaluate('navigate("questions")')
 page.locator('[data-tab="errors"]').click()
 assert page.locator('.error-entry').count()==2
 assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
 page.locator('[data-tab="history"]').click()
 assert page.locator('[data-action="errors-history-open"]').count()==2
 page.evaluate('navigator.serviceWorker.register("./sw.js")')
 page.wait_for_function('navigator.serviceWorker.controller!==null')
 page.wait_for_function('async()=>{const c=await caches.open("rota-study-v642-biblioteca-1");return !!(await c.match("./caderno-erros-v621.js"))}')
 ctx.set_offline(True);page.reload();page.wait_for_function('state!==null')
 page.evaluate('navigate("questions")')
 page.locator('[data-tab="history"]').click()
 assert page.locator('[data-action="errors-history-open"]').count()==2
 page.locator('[data-action="errors-history-open"]').last.click()
 assert page.locator('.error-entry').count()==1
 assert data['question'] in page.locator('.error-entry summary').inner_text()
 assert not errors,errors
 b.close()
 print('V62.1 error book and attempt archive PASS')
