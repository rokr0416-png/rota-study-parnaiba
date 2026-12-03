/* V58 — revisão editorial por questão e capítulo; identificadores preservados. */
const REVIEW_V58={questions:[],chapters:[],checkedLessons:[],sources:[]};
function reviewQuestion58(id,chapter,explanations){
 const q=QUIZ_BANK.find(q=>q.id===id);if(!q||!LESSONS[q.lessonId]?.chapters[chapter])throw Error('Revisão sem fundamento: '+id);
 if(REVIEW_V58.questions.some(r=>r.id===id))throw Error('Revisão repetida: '+id);
 if(explanations&&(explanations.length!==5||explanations.some(e=>typeof e!=='string'||!e.trim())))throw Error('Comentários incompletos: '+id);
 q.chapter=chapter;if(explanations)q.explanations=explanations;
 REVIEW_V58.questions.push({id,lessonId:q.lessonId,chapter,rewritten:!!explanations,basis:q.source});
}
function reviewChapter58(id,chapter,example){
 const ch=LESSONS[id]?.chapters[chapter];if(!ch||!example.startsWith('Exemplo resolvido:'))throw Error('Caso incompleto: '+id+':'+chapter);
 ch.paras.push(example);REVIEW_V58.chapters.push({id,chapter});
}
REVIEW_V58.newQuestions=[];
REVIEW_V58.statementEdits=[];
function addQuestion58(q){
 if(QUIZ_BANK.some(x=>x.id===q.id)||!LESSONS[q.lessonId]?.chapters[q.chapter]||q.options.length!==5||q.explanations.length!==5||new Set(q.options).size!==5||!Number.isInteger(q.correct)||q.correct<0||q.correct>4)throw Error('Questão nova inválida: '+q.id);
 q.cat=q.lessonId.split(':')[0];q.topic=LESSONS[q.lessonId].title;q.mode=q.mode||'caso';QUIZ_BANK.push(q);REVIEW_V58.newQuestions.push(q.id);
}
function clarifyQuestion58(id,text,reason){const q=QUIZ_BANK.find(q=>q.id===id);if(!q)throw Error(id);REVIEW_V58.statementEdits.push({id,before:q.q,after:text,reason});q.q=text;}
REVIEW_V58.paragraphEdits=[];
function replaceParagraph58(id,chapter,paragraph,text,reason){const ch=LESSONS[id]?.chapters[chapter];if(!ch||typeof ch.paras[paragraph]!=='string')throw Error('Parágrafo ausente');REVIEW_V58.paragraphEdits.push({id,chapter,paragraph,before:ch.paras[paragraph],after:text,reason});ch.paras[paragraph]=text;}
REVIEW_V58.distractorEdits=[];
function refineDistractor58(id,index,option,explanation,reason){
 const q=QUIZ_BANK.find(q=>q.id===id);if(!q||index===q.correct||!q.options[index]||!option||!explanation)throw Error('Distrator inválido: '+id);
 REVIEW_V58.distractorEdits.push({id,index,before:q.options[index],after:option,explanationBefore:q.explanations[index],explanationAfter:explanation,reason});
 q.options[index]=option;q.explanations[index]=explanation;if(new Set(q.options).size!==5)throw Error('Alternativa repetida: '+id);
}
