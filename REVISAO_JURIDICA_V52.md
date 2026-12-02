# V52 — Fechamento da revisão jurídica

**Data:** 02/12/2026. **Resultado:** revisão jurídica interna da V52 concluída, com os ajustes descritos abaixo e validação técnica antes da publicação solicitada pelo usuário.

## Escopo conferido

- Os 24 capítulos acrescentados, os 32 exercícios novos e as três questões anteriores com distratores revisados (`q464`, `q502`, `q513`).
- Os 126 dispositivos do pacote offline V52, por nova consulta às cinco fontes oficiais da Câmara e comparação do conteúdo extraído com a versão incluída na aplicação.
- As decisões e orientações citadas nos complementos: porte funcional de guardas, condução coercitiva para interrogatório, classificação indicativa, sanções de suspensão no ECA e multa no crime continuado.
- A correspondência entre explicação, hipótese legal e solução dos exemplos, preservando a distinção entre descrição literal, interpretação e aplicação ao caso.

A comparação das fontes foi registrada em `scripts/v52-legal-review.json`, com data, URL, hash do HTML e quantidade de dispositivos. Todos os textos extraídos correspondem ao pacote offline. O HTML da Lei de Abuso apresentou alteração de hash sem alteração dos artigos extraídos; o registro conserva essa distinção.

## Matriz de conferência jurídica

| Bloco | Conferência e decisão editorial |
|---|---|
| CP 150 | Ingresso e permanência, consentimento, conceito de casa, figura qualificada, revogação do § 2º e leitura conjunta com a proteção constitucional do domicílio. |
| CP 168 | Posse/detenção anterior, apropriação dolosa, distinções de furto, estelionato e peculato; majorantes do § 1º. O mero atraso contratual não foi tratado como prova automática de crime. |
| CP 320–322 | Indulgência e dever de comunicar; patrocínio funcional de interesse privado; violência no exercício ou a pretexto da função. Conflitos com tipos especiais dependem de seus elementos; não se afirma cumulação automática. |
| CP 135-A | Exigência de garantia ou formulário como condição do atendimento emergencial; faixas da pena e resultados agravadores, sem dispensar nexo causal. |
| CP 26–28 | Distinção entre incapacidade inteira e capacidade reduzida, origem fortuita/força maior e faixas de redução. |
| Concurso e multa | Literalidade do art. 72 separada da orientação do STJ para continuidade delitiva, edição 20, teses 11–12. |
| SINARM | Função cadastral, aquisição, registro e distinção do porte. O afastamento do critério populacional não elimina formação, controle ou limites da autorização. |
| Porte funcional | ADI 7717, julgamento de 26/11/2026: explicitado que o STF não acolheu extensão geral do porte a todo o território nacional. Afastamento do critério populacional e abrangência territorial são questões diferentes. |
| ECA | Recortes 103–109, 112–125 e Título VII, incluindo artigos com letras. Artigos revogados identificados; natureza administrativa separada da penal; dever de comunicar suspeita distinguido da prova para condenação. |
| ECA digital | Conferidos os verbos dos arts. 240–241-E e a redação de 2026, com contexto/finalidade, representações digitais e aplicação temporal da lei. |
| ECA e constitucionalidade | Mantidas as notas da ADI 869 sobre sanções do art. 247, § 2º, e da ADI 2404 sobre vinculação horária no art. 254. Não se ensina a parte afastada como sanção aplicável. |
| Abuso de Autoridade | Sujeitos, finalidade específica, atos de custódia/investigação, efeitos e independência limitada das esferas. Números vetados não são apresentados como tipos vigentes. |
| Condução coercitiva | Esclarecimento das ADPFs 395 e 444: prévia intimação não legitima condução de investigado ou réu para interrogatório. A hipótese de testemunha deve ser examinada separadamente. |
| Questões revisadas | Art. 20-D da Lei 7.716, art. 12-D da Lei Maria da Penha e recorte dos arts. 33–37 no art. 40 da Lei de Drogas reconferidos. Gabaritos mantidos. |

## Explicação didática

Todos os 24 capítulos novos passaram a conter um exemplo resolvido. Cada exemplo apresenta situação, regra aplicável e detalhe que conduz à conclusão ou diferencia um caso próximo. Os exemplos foram anexados aos parágrafos, preservando as posições anteriores de capítulos, anotações e cartões.

As explicações sobre condução coercitiva e porte funcional foram ampliadas para evitar que a leitura isolada do texto legal ou de uma decisão anterior produza conclusão incorreta. A correspondência entre os exercícios e a teoria foi revisada no escopo acima.

## Fontes primárias

As cinco fontes legislativas estão relacionadas integralmente em `scripts/laws-v52-sources.json` e foram novamente consultadas nesta etapa. Referências adicionais:

- [STF — ADI 7717, porte dos guardas, 26/11/2026](https://noticias.stf.jus.br/postsnoticias/stf-mantem-regras-para-concessao-de-porte-de-arma-a-guardas-municipais/).
- [STF — ADPFs 395 e 444, condução para interrogatório](https://portal.stf.jus.br/noticias/verNoticiaDetalhe.asp?idConteudo=381510&ori=1).
- [STF — ADI 2404, classificação indicativa](https://portal.stf.jus.br/noticias/verNoticiaDetalhe.asp?idConteudo=324287).
- [STF — decisões sobre o ECA, incluindo ADI 869](https://noticias.stf.jus.br/postsnoticias/no-30o-aniversario-da-lei-julgamentos-no-stf-reforcam-importancia-do-eca-para-o-pais/).
- [STJ — Crime Continuado II, teses 11–12](https://scon.stj.jus.br/SCON/jt/doc.jsp?livre=%2720%27+INPATH%28TIT%29+E+%27CONTINUADO%27+INPATH%28TIT%29).
- [Planalto — Lei 7.716/1989, art. 20-D](https://www.planalto.gov.br/ccivil_03/leis/l7716.htm).
- [Câmara — Lei Maria da Penha, art. 12-D](https://www2.camara.leg.br/legin/fed/lei/2006/lei-11340-7-agosto-2006-545133-normaatualizada-pl.html).
- [Planalto — Lei de Drogas, art. 40](https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11343.htm).

## Validação e publicação

O fechamento mantém 24 aulas de Penal, 145 capítulos, 272 questões temáticas e 145 notas legais. O aplicativo identifica a versão V52 no HTML e no rodapé. O cache final é `rota-study-v52-auditoria-penal-2`.

São executados a auditoria estrutural, a comparação de compatibilidade com a V51, os testes do importador e os testes em Chromium com progresso anterior, correção de treino, viewport móvel e recarga offline. A publicação deve ser comprovada pelo commit em `main`, pela conclusão do build do GitHub Pages e pelos arquivos efetivamente servidos na URL oficial.

Esta conclusão cobre a revisão interna dos acréscimos e alterações da V52. Não é parecer profissional externo independente nem reconferência integral de todas as aulas anteriores ou de todo o curso. Atualizações posteriores das normas e decisões exigem nova consulta.
