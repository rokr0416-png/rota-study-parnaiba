/* V57 — correções dirigidas da auditoria. Não certifica revisão jurídica integral. */
const V57_OFFICIAL_ALTERNATIVES={
 CF:{label:'Câmara dos Deputados — Constituição Federal atualizada',url:'https://www2.camara.leg.br/legin/fed/consti/1988/constituicao-1988-5-outubro-1988-322142-normaatualizada-pl.html'},
 CP:{label:'Câmara dos Deputados — Código Penal atualizado',url:'https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-2848-7-dezembro-1940-412868-normaatualizada-pe.html'},
 L13022:{label:'Câmara dos Deputados — Estatuto Geral das Guardas Municipais',url:'https://www2.camara.leg.br/legin/fed/lei/2014/lei-13022-8-agosto-2014-779152-normaatualizada-pl.html'},
 L9784:{label:'Câmara dos Deputados — Lei do Processo Administrativo Federal',url:'https://www2.camara.leg.br/legin/fed/lei/1999/lei-9784-29-janeiro-1999-322239-normaatualizada-pl.html'}
};
for(const [key,source] of Object.entries(V57_OFFICIAL_ALTERNATIVES))LAW_TEXTS[key].alternateSources=[source];
// Preserve the original bibliography and transcription dates. An alternative URL does not redates a snapshot.
for(const l of Object.values(LESSONS)){
 const alternatives=[];
 for(const source of l.sources){
  const normalized=source.url.toLowerCase().replace('https://planalto.gov.br','https://www.planalto.gov.br').replace(/compilado(?=\.htm)/,'');
  for(const [key,alternate] of Object.entries(V57_OFFICIAL_ALTERNATIVES)){
   const norm=LAW_TEXTS[key].source.toLowerCase().replace('https://planalto.gov.br','https://www.planalto.gov.br').replace(/compilado(?=\.htm)/,'');
   if(normalized===norm&&!l.sources.some(s=>s.url===alternate.url)&&!alternatives.some(s=>s.url===alternate.url))alternatives.push(alternate);
  }
 }
 for(const source of l.sources)if(source.url.includes('EIA-2-PONTE-RIO-IGARA')){
  source.unavailable=true;
  source.label='Prefeitura — EIA da segunda ponte sobre o Igaraçu: endereço histórico indisponível (HTTP 404 na auditoria de 02/12/2026). Fonte geográfica pendente de reposição.';
 }
 l.sources.push(...alternatives);
}
LESSONS['reg:1'].sourceAuditNotes={
 0:'Conferência documental: estado, região, código e área estão apoiados no IBGE consultado. A lista de limites municipais aguarda reposição de uma referência cartográfica oficial acessível.',
 1:'Conferência documental: as macrozonas ambientais estão apoiadas no Plano Diretor disponível. A caracterização específica do relevo citada no antigo diagnóstico municipal aguarda reposição da fonte.',
 2:'Fonte local pendente: o antigo EIA municipal usado para caracterizar clima e vegetação retorna HTTP 404. Esse perfil local ainda precisa de nova conferência documental. Os conceitos de tempo, clima e formações vegetais devem ser distinguidos dos dados específicos do município.'
};
