"""Headless V52 integration checks against an already running static server.
Requires Playwright and Chromium. Run: python scripts/check-v52-browser.py [URL]
Screenshots are written to /tmp; no student data or live site is used.
"""
import json
import os
import shutil
import sys
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:3000'
legacy = {
    'topicState': {'penal:26': 2}, 'notes': {'penal:26': 'Nota anterior V51'},
    'sessions': [{'minutes': 25, 'date': '2026-12-01'}], 'onboardingDone': True,
    'readingPositions': {'penal:26': 5},
    'reader': {'lessons': {'penal:26': {'done': [0, 4], 'notes': {'0': 'Nota de capítulo'}, 'recall': {'c0': 'known'}, 'marks': {'0': [0]}, 'offsets': {'5': 100}}}},
    'runs': [], 'flashcards': {'penal:26:c0': {'rating': 'known', 'step': 1, 'reviews': 2, 'dueAt': '2026-12-05'}},
}
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or shutil.which('chromium'), headless=True, args=['--no-sandbox'])
    context = browser.new_context(viewport={'width': 1440, 'height': 1000})
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(url)
    page.wait_for_function('state !== null')
    # The production app registers only on HTTPS; loopback is a secure context too.
    page.evaluate('navigator.serviceWorker.register("./sw.js")')
    page.wait_for_function('navigator.serviceWorker.controller !== null')
    # Seed a real legacy backup and reload through the application's normal boot path.
    page.evaluate('async () => {if(db) await new Promise((resolve,reject)=>{const tx=db.transaction("settings","readwrite");tx.objectStore("settings").clear();tx.oncomplete=resolve;tx.onerror=reject;});}')
    page.evaluate('(legacy) => localStorage.setItem("rota-study-state",JSON.stringify(legacy))', legacy)
    page.reload()
    page.wait_for_function('state !== null && state.contentRevisions?.penalV52')
    assert page.evaluate('state.readingPositions["penal:26"]===LESSONS["penal:26"].chapters.length')
    assert page.evaluate('state.notes["penal:26"]') == 'Nota anterior V51'
    assert page.evaluate('state.reader.lessons["penal:26"].notes[0]') == 'Nota de capítulo'
    assert page.evaluate('state.reader.lessons["penal:26"].marks[0]') == [0]
    assert page.evaluate('state.flashcards["penal:26:c0"].reviews') == 2
    ids = page.evaluate('Object.values(LESSONS).filter(l=>l.id.startsWith("penal:")).map(l=>l.id)')
    for lesson_id in ids:
        page.evaluate('(id)=>{activeLesson=id;view="lesson";render();}', lesson_id)
        assert page.locator('.reader-page').count() == 1
    page.evaluate('activeLesson="penal:23";view="lesson";state.readingPositions[activeLesson]=5;render();')
    page.locator('[data-action="study-mode"][data-mode="law"]').first.click()
    assert 'SINARM' in page.locator('#reader-content').inner_text().upper()
    assert page.locator('.law-verbatim').count() >= 5
    page.screenshot(path='/tmp/rota-v52-desktop.png', full_page=True)
    page.locator('[data-action="lesson-quiz"]:visible').first.click()
    page.wait_for_selector('[data-action="quiz-answer"]')
    total = page.evaluate('quiz.ids.length')
    assert total > 10
    # Answer one incorrectly and the rest correctly, via rendered controls.
    first = page.evaluate('quiz.ids[0]')
    expected_wrong_id = page.evaluate('quizFlashId(QUIZ_BANK[quiz.ids[0]])')
    for index in range(total):
        selected = page.evaluate('(index)=>{const q=QUIZ_BANK[quiz.ids[index]];return index===0?(q.correct+1)%5:q.correct;}', index)
        page.locator(f'[data-action="quiz-answer"][data-index="{selected}"]').click()
        if index < total - 1:
            page.locator('[data-action="quiz-next"]').click()
        else:
            page.locator('[data-action="quiz-finish"]').click()
    assert page.evaluate('quizStats().correct') == total - 1
    assert page.evaluate('state.runs[state.runs.length-1].correct') == total - 1
    assert page.evaluate('(id)=>Boolean(state.flashcards[id])', expected_wrong_id)
    assert f'{total-1}/{total}' in page.locator('body').inner_text()
    # A second run gets its own option mapping and still uses canonical answer indices.
    page.evaluate('startLessonQuiz("penal:23")')
    assert page.evaluate('Object.values(quiz.optionOrders).some(order=>order.some((value,i)=>value!==i))')
    assert page.evaluate('new Set(quiz.ids).size===quiz.ids.length')
    # Check every question with all five answer mappings and explanation correspondence.
    assert page.evaluate('quiz.ids.every((idx,pos)=>{const q=QUIZ_BANK[idx],display=quizDisplayQuestion(pos);return display.options[display.correct]===q.options[q.correct]&&display.explanations[display.correct]===q.explanations[q.correct]&&[0,1,2,3,4].every(i=>q.options[quizOriginalOption(pos,i)]===display.options[i]);})')
    page.set_viewport_size({'width': 390, 'height': 844})
    page.evaluate('quiz=null;activeLesson="penal:26";view="lesson";state.readingPositions[activeLesson]=12;render();')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
    page.screenshot(path='/tmp/rota-v52-mobile.png', full_page=True)
    await_controller = 'navigator.serviceWorker.controller !== null'
    page.wait_for_function(await_controller)
    context.set_offline(True)
    page.reload()
    page.wait_for_function('typeof V52_LAW_ADDITIONS !== "undefined" && state !== null')
    assert page.evaluate('LAW_TEXTS.CP.articles["168"].text.includes("Apropriar")')
    assert page.evaluate('LAW_TEXTS.L8069.articles["258-C"].text.includes("interdição")')
    assert page.evaluate('QUIZ_BANK.some(q=>q.id==="v52-apropriacao")')
    assert not errors, errors
    print(json.dumps({'lessons_rendered': len(ids), 'quiz_questions': total, 'expected_correct': total-1, 'legacy_progress': 'preserved', 'answer_mapping': 'passed', 'mobile_overflow': False, 'offline_reload': 'passed', 'page_errors': errors}, ensure_ascii=False))
    browser.close()
