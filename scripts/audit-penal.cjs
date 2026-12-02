#!/usr/bin/env node
'use strict';

// Structural checks and review candidates, not a legal correctness certificate.
// Run from any directory: node scripts/audit-penal.cjs
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const context = vm.createContext({});
for (const file of ['data.js', 'lessons.js', 'law-texts.js', 'lesson-catalog.js', 'laws-v52.js', 'penal-v52.js', 'questions-v52.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
}
const data = vm.runInContext('({LESSONS, QUIZ_BANK, LAW_NOTES, LAW_ARTICLE_LINKS, LAW_TEXTS, CHAPTER_RECALL, FINAL_RECALL_ANSWERS, LESSON_SEQUENCE, ALL_TOPICS})', context);
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
// Evaluate only the pure routing declarations, never application boot or storage code.
const routing = app.slice(app.indexOf('function lessonForTopic('), app.indexOf('/* Biblioteca:'));
if (!routing.startsWith('function lessonForTopic(')) throw new Error('Topic routing declarations not found');
vm.runInContext(routing, context);
const lessons = Object.values(data.LESSONS).filter(l => l.id.startsWith('penal:'));
const questions = data.QUIZ_BANK.filter(q => q.lessonId?.startsWith('penal:'));
const errors = [];
const fail = (condition, message) => { if (!condition) errors.push(message); };
const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const grouped = new Map();
const duplicates = new Map();
const candidates = [];
const broadWords = /\b(?:sempre|nunca|automaticamente|qualquer|apenas|somente|exclusivamente)\b/i;
const allIds = data.QUIZ_BANK.map(q => q.id);
fail(new Set(allIds).size === allIds.length, 'Duplicate question IDs in global bank');
for (const q of questions) {
  fail(Boolean(data.LESSONS[q.lessonId]), `${q.id}: missing lesson`);
  fail(q.cat === 'penal', `${q.id}: incorrect subject`);
  fail(typeof q.q === 'string' && q.q.trim(), `${q.id}: missing stem`);
  fail(Array.isArray(q.options) && q.options.length === 5 && q.options.every(o => typeof o === 'string' && o.trim()), `${q.id}: expected five nonempty options`);
  fail(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < 5, `${q.id}: invalid correct answer`);
  fail(Array.isArray(q.explanations) && q.explanations.length === 5 && q.explanations.every(e => typeof e === 'string' && e.trim()), `${q.id}: missing explanations`);
  fail(typeof q.source === 'string' && q.source.trim(), `${q.id}: missing source`);
  fail(['lei', 'caso'].includes(q.mode), `${q.id}: unknown mode`);
  fail(new Set(q.options.map(normalize)).size === 5, `${q.id}: duplicate options`);
  if (!grouped.has(q.lessonId)) grouped.set(q.lessonId, []);
  grouped.get(q.lessonId).push(q);
  const key = normalize(q.q);
  if (!duplicates.has(key)) duplicates.set(key, []);
  duplicates.get(key).push(q.id);
  const marked = q.options.flatMap((o, i) => i !== q.correct && broadWords.test(o) ? [String.fromCharCode(65 + i)] : []);
  // These words can be legally necessary: this is a triage heuristic only.
  if (marked.length >= 3) candidates.push({ id: q.id, lessonId: q.lessonId, options: marked });
}
const noteIds = new Set();
const lessonRows = lessons.map(l => {
  fail(l.chapters.length > 0 && l.chapters.every(ch => ch.title && Array.isArray(ch.paras) && ch.paras.every(p => typeof p === 'string' && p.trim())), `${l.id}: malformed chapter`);
  fail(data.LESSON_SEQUENCE.penal.filter(id => id === l.id).length === 1, `${l.id}: missing or duplicated in pedagogical sequence`);
  const notes = data.LAW_NOTES[l.id] || [];
  fail(notes.length > 0, `${l.id}: no legal notes`);
  for (const n of notes) {
    fail(!noteIds.has(n.id), `${n.id}: duplicate legal note ID`);
    noteIds.add(n.id);
    fail(Number.isInteger(n.chapter) && Boolean(l.chapters[n.chapter]), `${n.id}: invalid chapter`);
    const links = data.LAW_ARTICLE_LINKS[n.id];
    fail(Array.isArray(links) && links.length > 0, `${n.id}: no article links`);
    for (const [law, article] of links || []) fail(Boolean(data.LAW_TEXTS[law]?.articles[article]?.text?.trim()), `${n.id}: missing ${law}/${article}`);
  }
  fail(data.CHAPTER_RECALL[l.id]?.length === l.chapters.length, `${l.id}: recall/chapter count mismatch`);
  for (const pair of data.CHAPTER_RECALL[l.id] || []) fail(pair.length === 2 && pair.every(t => typeof t === 'string' && t.trim()), `${l.id}: malformed chapter recall`);
  fail(l.recall.length === data.FINAL_RECALL_ANSWERS[l.id]?.length, `${l.id}: final recall answer count mismatch`);
  const qs = grouped.get(l.id) || [];
  fail(qs.length > 0, `${l.id}: no thematic questions`);
  return { id: l.id, title: l.title, chapters: l.chapters.length, questions: qs.length, law: qs.filter(q => q.mode === 'lei').length, cases: qs.filter(q => q.mode === 'caso').length, answers: Array.from({ length: 5 }, (_, i) => qs.filter(q => q.correct === i).length), notes: notes.length };
});
const topicRows = data.ALL_TOPICS.filter(t => t.subject === 'penal').map(t => {
  const ids = vm.runInContext(`relatedLessonsForTopic(${JSON.stringify(t.id)}).map(l=>l.id)`, context);
  fail(ids.length > 0, `${t.id}: no lesson route`);
  return { id: t.id, title: t.title, lessons: ids };
});
// Baseline inventory for documented edital ranges; absence is not a broken link.
const range = (first, last) => Array.from({ length: last - first + 1 }, (_, i) => String(first + i));
const articleInventory = [
  ['CP — Parte Geral selecionada', 'CP', [...range(1, 31), ...range(69, 72)]],
  ['CP — lacunas específicas identificadas', 'CP', ['135-A', '150', '168', '320', '321', '322']],
  ['Desarmamento — registro e porte', 'L10826', range(1, 6)],
  ['Desarmamento — crimes', 'L10826', range(12, 21)],
  ['Maria da Penha — atendimento', 'L11340', ['12', '12-C', '24-A']],
  ['Drogas — recorte expresso', 'L11343', ['28', ...range(33, 40)]],
  ['ECA — ato infracional e garantias', 'L8069', range(103, 109)],
  ['ECA — medidas socioeducativas', 'L8069', range(112, 125)],
  ['ECA — núcleo numérico do Título VII (não inclui artigos com letras)', 'L8069', range(225, 258)],
  ['Pessoa Idosa — recorte expresso', 'L10741', range(93, 108)],
  ['LBI — crimes', 'L13146', range(88, 91)],
  ['Abuso — núcleo numérico dos crimes (inclui números vetados; exige triagem jurídica)', 'L13869', range(9, 38)]
].map(([scope, law, expected]) => ({ scope, law, present: expected.filter(a => data.LAW_TEXTS[law]?.articles[a]), missing: expected.filter(a => !data.LAW_TEXTS[law]?.articles[a]) }));
const answerSequences = new Map();
for (const row of lessonRows) {
  const sequence = grouped.get(row.id).map(q => String.fromCharCode(65 + q.correct)).join('');
  if (!answerSequences.has(sequence)) answerSequences.set(sequence, []);
  answerSequences.get(sequence).push(row.id);
}
const report = {
  scope: 'Structural audit; educational coverage and legal correctness require manual review',
  totals: { topics: topicRows.length, lessons: lessons.length, chapters: lessons.reduce((n, l) => n + l.chapters.length, 0), questions: questions.length, law: questions.filter(q => q.mode === 'lei').length, cases: questions.filter(q => q.mode === 'caso').length, notes: noteIds.size, answers: Array.from({ length: 5 }, (_, i) => questions.filter(q => q.correct === i).length) },
  errors, lessons: lessonRows, topics: topicRows, articleInventory,
  identicalStems: [...duplicates.values()].filter(ids => ids.length > 1),
  presentation: { shuffledQuestions: app.includes('const ids=shuffled('), shuffledOptions: app.includes('quiz.optionOrders=quizOptionOrders(ids)'), canonicalAnswersPreserved: app.includes('quizOriginalOption(quiz.index,i)') },
  repeatedAnswerSequences: [...answerSequences].filter(([, ids]) => ids.length > 1).map(([sequence, lessonIds]) => ({ sequence, lessonIds })),
  distractorReview: { method: 'At least three incorrect alternatives contain an absolute or restrictive term; not an automatic difficulty judgment', candidates }
};
console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exitCode = 1;
