"""V63: fairness of error batches, progress, chapter practice, saving and search."""
import sys,shutil,json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':390,'height':844});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3022');page.wait_for_function('state!==null')
 page.evaluate('''()=>{state.onboardingDone=true;quiz={ids:QUIZ_BANK.slice(0,70).map((q,i)=>i),index:0,answers:{},mode:'errors'};quiz.optionOrders=quizOptionOrders(quiz.ids);quiz.ids.forEach((j,i)=>quiz.answers[i]=(QUIZ_BANK[j].correct+1)%5);finishQuiz();openErrorTab621('errors')}''')
 assert not page.locator('.error-filter-disclosure').evaluate('el=>el.open')
 page.screenshot(path='/tmp/study63-first.png')
 assert page.locator('.error-entry').first.bounding_box()['y']<600
 sets=page.evaluate('''()=>{const items=filteredErrors621(),first=errorRetryIds621(items);quiz={ids:first,index:0,answers:{},mode:'errors',optionOrders:quizOptionOrders(first)};first.forEach((j,i)=>quiz.answers[i]=QUIZ_BANK[j].correct);finishQuiz();return {first,next:errorRetryIds621(filteredErrors621()),missing:items.map(x=>QUIZ_BANK.findIndex(q=>quizFlashId(q)===x.q.flashId)).filter(i=>!first.includes(i)),progress:questionProgress63(quizFlashId(QUIZ_BANK[first[0]]))}}''')
 assert len(sets['first'])==60
 assert set(sets['missing']).issubset(sets['next'])
 assert sets['progress']['label']=='Acertou no último treino'
 page.evaluate("openErrorTab621('errors')")
 assert 'Acertou no último treino' in page.locator('.error-area').inner_text()
 page.screenshot(path='/tmp/study63-errors.png')
 page.evaluate("activeLesson='rlm:0';view='lesson';state.readingPositions[activeLesson]=1;render()")
 assert page.locator('.chapter-next63').is_visible()
 page.locator('[data-action="chapter-practice"]').click()
 assert page.evaluate("quiz.ids.every(i=>QUIZ_BANK[i].lessonId==='rlm:0'&&QUIZ_BANK[i].chapter===1)")
 page.evaluate("quiz=null;view='lesson';readerTools='';readerMobilePanel='';render()")
 original=page.locator('#reader-passage-0 .reader-passage-text').text_content()
 page.locator('[data-action="reader-tool"][data-tool="notes"]:visible').first.click()
 page.locator('#reader-note').fill('Minha anotação V63')
 page.wait_for_function('document.querySelector("#note-save63").textContent==="Salvo neste dispositivo"')
 page.keyboard.press('Escape')
 page.locator('[data-action="reader-tool"][data-tool="search"]:visible').first.click()
 page.locator('#document-search').fill('denominador')
 page.locator('.document-search-result[data-chapter="1"][data-paragraph="0"]').first.click()
 page.wait_for_selector('mark.search-term63')
 assert 'denominador' in page.locator('mark.search-term63').first.inner_text().lower()
 assert page.locator('#reader-passage-0 .reader-passage-text').text_content()==original
 for width in [320,390,768,1440]:
  page.set_viewport_size({'width':width,'height':900});page.evaluate("readerMobilePanel='';render()")
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),width
 page.evaluate('window.scrollTo(0,0)');page.screenshot(path='/tmp/study63-desktop.png')
 assert not errors,errors
 print(json.dumps({'status':'PASS','fairRetake':'all 10 previously excluded questions reached next batch','progress':'latest success preserved with errors','chapterPractice':'passed','noteSave':'confirmed','searchHighlight':'text preserved','responsive':'passed'}));b.close()
