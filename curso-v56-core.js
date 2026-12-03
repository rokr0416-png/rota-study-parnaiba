/* V56 — cadastro de conteúdo autoral das cinco disciplinas restantes. */
const COURSE_V56={lessons:[],topicLinks:{},questions:[],sources:{}};
function chapterV56(title,paras,example,question,answer){return {title,paras:[...paras,'Exemplo resolvido: '+example],recall:[question,answer]};}
function lessonV56(id,title,objective,chapters,sources,{legal=false,links=[]}={}){
 if(LESSONS[id])throw Error('ID de aula ocupado: '+id);
 const lesson={id,title,objective,chapters:chapters.map((c,i)=>({title:(i+1)+'. '+c.title,paras:c.paras})),subtitle:'Explicação, exemplos resolvidos e prática comentada',minutes:chapters.length*12,updated:'02/12/2026',sources,referenceType:legal?'law':'study',recall:chapters.map(c=>c.recall[0])};
 LESSONS[id]=lesson;CHAPTER_RECALL[id]=chapters.map(c=>c.recall);FINAL_RECALL_ANSWERS[id]=chapters.map(c=>c.recall[1]);
 COURSE_V56.lessons.push(id);for(const link of links)COURSE_V56.topicLinks[link]=id;
 const subject=id.split(':')[0];if(!LESSON_SEQUENCE[subject])LESSON_SEQUENCE[subject]=[];LESSON_SEQUENCE[subject].push(id);
 return lesson;
}
function questionV56(id,chapter,stem,pairs){
 const n=COURSE_V56.questions.filter(q=>q.lessonId===id).length+1,correct=(n-1)%5,ordered=pairs.slice(),answer=ordered.shift();ordered.splice(correct,0,answer);
 if(pairs.length!==5||!LESSONS[id]?.chapters[chapter])throw Error('Questão incompleta: '+id);
 const q={id:'v56-'+id.replace(':','-')+'-'+n,lessonId:id,cat:id.split(':')[0],topic:LESSONS[id].title,chapter,mode:'caso',q:stem,correct,options:ordered.map(p=>p[0]),explanations:ordered.map(p=>p[1]),source:LESSONS[id].title+' — capítulo '+(chapter+1)+'. Questão autoral; referências na aula.'};
 QUIZ_BANK.push(q);COURSE_V56.questions.push(q);
}

const Q56=questionV56;
