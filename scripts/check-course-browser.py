"""Full structural UI sweep; canonical scoring is not semantic validation of question answers. Uses an isolated profile."""
from playwright.sync_api import sync_playwright
import json,shutil,sys
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox','--ignore-certificate-errors'])
 c=b.new_context(viewport={'width':320,'height':844},ignore_https_errors=True);page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:3011');page.wait_for_function('state!==null');page.evaluate('state.onboardingDone=true;store()')
 assert page.locator('meta[name="application-version"]').get_attribute('content')=='V64.2'
 ids=page.evaluate('Object.keys(LESSONS)');out={'lessons':len(ids),'chapters':0,'modes':0,'questions':0,'issues':[]}
 for id in ids:
  result=page.evaluate('''id=>{const l=LESSONS[id],issues=[];let modes=0;activeLesson=id;view='lesson';readerMobilePanel='';for(let n=0;n<l.chapters.length;n++){state.readingPositions[id]=n;for(const mode of (hasLawStudyMode(l)&&!editorialPilot61(l.id)?['theory','law','review']:['theory','review'])){lessonReader(l).studyMode=mode;render();modes++;if(!document.querySelector('#reader-content'))issues.push([id,n,mode,'missing']);if(!document.querySelector('.editorial-reader'))issues.push([id,n,mode,'editorialMissing']);if(document.querySelector('[data-action="study-mode"][data-mode="law"]'))issues.push([id,n,mode,'duplicateLawTab']);if(studyMode(l)!==mode)issues.push([id,n,mode,'wrongMode']);if(document.documentElement.scrollWidth>innerWidth+1)issues.push([id,n,mode,'overflow']);if(document.querySelector('#reader-content').innerText.includes('undefined'))issues.push([id,n,mode,'undefined']);}}return {chapters:l.chapters.length,modes,issues}}''',id)
  for key in ['chapters','modes']:out[key]+=result[key]
  out['issues']+=result['issues']
  result=page.evaluate('''id=>{startLessonQuiz(id);const total=quiz.ids.length;for(let i=0;i<total;i++){const q=QUIZ_BANK[quiz.ids[i]],answer=i===0?(q.correct+1)%5:q.correct;document.querySelector('[data-action="quiz-answer"][data-index="'+answer+'"]').click();document.querySelector(i<total-1?'[data-action="quiz-next"]':'[data-action="quiz-finish"]').click();}const got=quizStats().correct,issues=[];if(got!==total-1)issues.push([id,'score',got,total]);document.querySelector('[data-action="quiz-wrong-only"]').click();if(document.querySelectorAll('.correction').length!==total*5)issues.push([id,'corrections']);const direct=document.querySelector('[data-action="open-lesson"][data-chapter]');if(direct){const expected=Number(direct.dataset.chapter);direct.click();if(activeLesson!==id||readingPage(LESSONS[id])!==expected||studyMode(LESSONS[id])!=='theory')issues.push([id,'foundationRoute'])}quiz=null;return {total,issues}}''',id)
  out['questions']+=result['total'];out['issues']+=result['issues']
 # Demonstrative bank is separate from lesson bank.
 Path('/tmp/rota-audit-browser-partial.json').write_text(json.dumps(out,ensure_ascii=False,indent=2))
 out['demo']=page.evaluate('''()=>{beginQuiz(20);const n=quiz.ids.length;for(let i=0;i<n;i++){const q=QUIZ_BANK[quiz.ids[i]];document.querySelector('[data-action="quiz-answer"][data-index="'+q.correct+'"]').click();document.querySelector(i<n-1?'[data-action="quiz-next"]':'[data-action="quiz-finish"]').click();}return {total:n,correct:quizStats().correct}}''')
 # Desktop entry points for every lesson, then real keyboard, notes, backup and offline flows.
 page.set_viewport_size({'width':1440,'height':1000})
 for id in ids:
  page.evaluate("id=>{activeLesson=id;view='lesson';state.readingPositions[id]=0;lessonReader(LESSONS[id]).studyMode='theory';render()}",id)
  assert page.locator('#workspace-index').is_visible(),id
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),id
 page.set_viewport_size({'width':390,'height':844})
 page.evaluate("activeLesson='ctb:0';view='lesson';state.readingPositions[activeLesson]=0;render()")
 page.locator('#reader-enter-focus').click();page.keyboard.press('Escape')
 assert page.evaluate('document.activeElement.id')=='reader-enter-focus'
 page.locator('.reader-quick-note').click();page.locator('#reader-note').fill('Nota de auditoria — preservação de dados')
 page.keyboard.press('Escape')
 page.evaluate("lessonReader(LESSONS['ctb:0']).marks[0]=[0];state.topicState['penal:26']=2;store();navigate('settings')")
 with page.expect_download() as download:page.locator('[data-action="export"]').click()
 download.value.save_as('/tmp/rota-audit-backup-v60.json')
 page.evaluate("lessonReader(LESSONS['ctb:0']).notes[0]='alterada para testar restauração';store()")
 page.on('dialog',lambda d:d.accept())
 page.locator('#import-file').set_input_files('/tmp/rota-audit-backup-v60.json')
 page.wait_for_function("state.reader.lessons['ctb:0'].notes[0]==='Nota de auditoria — preservação de dados'")
 assert page.evaluate("state.reader.lessons['ctb:0'].marks[0]")==[0]
 assert page.evaluate("state.topicState['penal:26']")==2
 page.reload();page.wait_for_function('state!==null')
 assert page.evaluate("state.reader.lessons['ctb:0'].notes[0]")=='Nota de auditoria — preservação de dados'
 page.evaluate("activeLesson='reg:1';view='lesson';state.readingPositions[activeLesson]=LESSONS[activeLesson].chapters.length+1;render()")
 assert page.locator('a[href*="EIA-2-PONTE"]').count()==0
 assert page.locator('.source-unavailable').count()==0
 assert page.locator('a[href*="A0_2207702_MM.pdf"]').count()>0
 page.evaluate('setReadingPage(2)')
 assert page.locator('.source-audit-note').count()==0
 assert page.locator('#reader-content').inner_text().find('2004')>=0
 page.evaluate("activeLesson='const:0';view='lesson';state.readingPositions[activeLesson]=0;lessonReader(LESSONS[activeLesson]).studyMode='law';render()")
 assert page.evaluate("studyMode(LESSONS[activeLesson])")=='theory'
 assert page.locator('#reader-content .reader-source-link').filter(has_text='Fonte oficial alternativa').count()>0
 assert page.locator('[data-action="study-mode"][data-mode="law"]').count()==0
 page.evaluate('navigator.serviceWorker.register("./sw.js")')
 page.wait_for_function('navigator.serviceWorker.controller!==null')
 page.wait_for_function('async()=>{const c=await caches.open("rota-study-v642-biblioteca-1");return !!(await c.match("./revisao-demais-v58.js"))}')
 c.set_offline(True);page.reload();page.wait_for_function('state!==null')
 assert page.evaluate('Object.keys(LESSONS).length')==101
 assert page.evaluate("state.reader.lessons['ctb:0'].notes[0]")=='Nota de auditoria — preservação de dados'
 out.update({'desktopEntries':len(ids),'backupRoundTrip':'passed','keyboardFocus':'passed','offline':'passed','geographicSource':'replaced','officialAlternative':'available'})
 assert out['lessons']==101,out['lessons']
 assert out['chapters']==494,out['chapters']
 assert out['modes']==988,out['modes']
 assert out['questions']==842,out['questions']
 assert out['demo']=={'total':20,'correct':20}
 out['errors']=errors
 Path('/tmp/rota-audit-browser-v60.json').write_text(json.dumps(out,ensure_ascii=False,indent=2));assert not out['issues'],out['issues']
 assert not errors,errors
 print(json.dumps(out,ensure_ascii=False));b.close()
