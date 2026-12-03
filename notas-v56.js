/* Vínculos explícitos por capítulo. Comentários autorais separados dos textos de referência. */
const V56_CHAPTER_LAWS={
 'dh:0':[[['CF','5']],[['CF','5']],[['CF','5']]],
 'dh:1':[[['DUDH','1'],['DUDH','2'],['DUDH','3'],['DUDH','4'],['DUDH','5']],[['DUDH','6'],['DUDH','7'],['DUDH','8'],['DUDH','9'],['DUDH','10'],['DUDH','11'],['DUDH','12'],['DUDH','13']],[['DUDH','14'],['DUDH','15'],['DUDH','16'],['DUDH','17'],['DUDH','18'],['DUDH','19'],['DUDH','20'],['DUDH','21'],['DUDH','22'],['DUDH','23'],['DUDH','24'],['DUDH','25'],['DUDH','26'],['DUDH','27'],['DUDH','28'],['DUDH','29'],['DUDH','30']]],
 'dh:2':[[['CADH','1'],['CADH','2'],['CADH','4'],['CADH','5']],[['CADH','7']],[['CADH','8'],['CADH','25']],[['CADH','33'],['CADH','41'],['CADH','44'],['CADH','46'],['CADH','61'],['CADH','62'],['CADH','64']]],
 'dh:3':[[['CF','5'],['CPP','306']],[['CF','5']],[['CF','5'],['MANDELA','1'],['MANDELA','24']]],
 'dh:4':[[['CPP','301'],['CPP','302'],['CPP','303']],[['CPP','304'],['CPP','305'],['CPP','307'],['CPP','308'],['CPP','309']],[['CPP','306']],[['CPP','310']]],
 'dh:5':[[['CPP','244']],[['CF','5']],[['CPP','240'],['CPP','241'],['CPP','242'],['CPP','243'],['CPP','245']],[['CPP','246'],['CPP','247'],['CPP','248'],['CPP','249'],['CPP','250']]],
 'dh:6':[[['CF','5'],['MANDELA','1']],[['MANDELA','47'],['MANDELA','48']],[['MANDELA','1'],['MANDELA','2'],['MANDELA','24'],['MANDELA','43'],['MANDELA','44'],['MANDELA','45']]],
 'dh:17':[[['CPP','311'],['CPP','312'],['CPP','313']],[['L7960','1'],['L7960','2'],['L7960','3'],['L7960','5'],['L8072','2']],[['CPP','314'],['CPP','315'],['CPP','316'],['CPP','654'],['CF','5']]],
 'dh:21':[[['L9099','61'],['L9099','69']],[['L9099','70'],['L9099','71'],['L9099','72'],['L9099','73'],['L9099','74'],['L9099','75']],[['L9099','76'],['L11340','41']]],
 'dh:22':[[['L8069','106'],['L8069','107'],['L8069','171'],['L8069','172']],[['L8069','173'],['L8069','174']],[['L8069','175'],['L8069','176'],['L8069','177'],['L8069','178']]],
 'mun:0':[[['LOMPHB','1'],['LOMPHB','2'],['LOMPHB','3'],['LOMPHB','4p3']],[['LOMPHB','11I'],['LOMPHB','13']],[['LOMPHB','10']],[['LOMPHB','71I'],['LOMPHB','76']],[['LOMPHB','85'],['LOMPHB','86']]],
 'mun:2':[[['M010','1']],[['M1989','29']],[['M1989','30'],['M1989','31']],[['M1989','28p'],['M1989','34']]],
 'mun:9':[[['M023','1']],[['M010','1'],['M010','3']],[['M020','3'],['M053','8']]],
 'mun:10':[[['M053','8'],['M053','8A']],[['M053','8BI'],['M053','8BIII']],[['M096','1'],['M096','2']]]
};
for(const [id,chapters] of Object.entries(V56_CHAPTER_LAWS)){
 LAW_NOTES[id]=chapters.map((refs,chapter)=>{
  const l=LESSONS[id],noteId='v56-'+id.replace(':','-')+'-note-'+chapter;
  LAW_ARTICLE_LINKS[noteId]=refs;
  const source=l.sources.find(s=>s.url===LAW_TEXTS[refs[0][0]]?.source)||l.sources[0];
  return {id:noteId,chapter,article:refs.map(([k,n])=>k+' · '+n).join('; '),title:l.chapters[chapter].title,source:source.label,url:source.url,comment:CHAPTER_RECALL[id][chapter][1],trap:'Confira os requisitos e as ressalvas explicados no capítulo; o exemplo e a recordação são comentários autorais, separados do texto de referência.'};
 });
}
const V56_JURISPRUDENCE={
 STF145V56:{title:'STF — Súmula 145',source:'https://www.stf.jus.br/arquivo/cms/jurisprudenciaSumula/anexo/Enunciados_Sumulas_STF_1_a_736_Resumido.pdf',kind:'súmula',origin:'STF — coletânea oficial de enunciados',retrieved:'2026-12-02',articles:{text:{title:'Súmula 145',text:'Não há crime, quando a preparação do flagrante pela polícia torna impossível a sua consumação.'}}},
 SV11V56:{title:'STF — Súmula Vinculante 11',source:'https://www.stf.jus.br/arquivo/cms/jurisprudenciaSumulaVinculante/anexo/2020SmulaVinculante1a29e31a58Completocapaecontedo.pdf',kind:'súmula',origin:'STF — coletânea oficial de súmulas vinculantes',retrieved:'2026-12-02',articles:{text:{title:'Súmula Vinculante 11',text:'Só é lícito o uso de algemas em casos de resistência e de fundado receio de fuga ou de perigo à integridade física própria ou alheia, por parte do preso ou de terceiros, justificada a excepcionalidade por escrito, sob pena de responsabilidade disciplinar, civil e penal do agente ou da autoridade e de nulidade da prisão ou do ato processual a que se refere, sem prejuízo da responsabilidade civil do Estado.'}}}
};
Object.assign(LAW_TEXTS,V56_JURISPRUDENCE);
LAW_ARTICLE_LINKS['v56-dh-4-note-1'].push(['STF145V56','text']);
LAW_ARTICLE_LINKS['v56-dh-6-note-1'].push(['SV11V56','text']);
