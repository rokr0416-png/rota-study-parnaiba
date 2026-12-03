# Auditoria geral — Rota Study V57

**Data:** 02/12/2026, horário do usuário. **Base examinada:** V56, commit `c692eafd8834dc22ae2dfecbd05eb4b516fb1b66`. Registros de rede usam UTC e podem trazer 03/12/2026.

**Conclusão:** o aplicativo passou na varredura funcional, mas o curso ainda não deve ser considerado encerrado no padrão didático solicitado. Há correções antigas insuficientemente explicadas, falta de vínculo de capítulo em parte do banco e uma pendência documental adicional na geografia local. A Lei nº 1.366/1992 continua adiada por decisão do usuário.

## Alcance e método

1. Censo de todas as aulas, capítulos, questões, cartões, vínculos de tópicos e referências locais. O script `scripts/audit-course.cjs` gera a matriz e a fila de triagem em `scripts/course-audit-v57.json`.
2. Varredura funcional de todos os 494 capítulos nos 1.362 modos aplicáveis, 811 questões temáticas e 20 demonstrativas, incluindo embaralhamento e correspondência entre opção, gabarito cadastrado e justificativa. O teste é executado em perfil isolado e não usa dados reais de estudantes.
3. Revisão dirigida de conteúdo: enunciados, cinco alternativas e cálculos/lógica das 42 questões de RLM; comparação das seleções locais da Constituição, Código Penal, Lei nº 13.022/2014 e Lei nº 9.784/1999 com cópias oficiais; consulta ao CTB e à Resolução CONTRAN nº 1.031/2026; conferência dos indicadores regionais no IBGE; análise de casos de correções insuficientes e de distratores pouco plausíveis.
4. Verificação HTTP de 146 endereços da bibliografia e das referências legais da V56. Resposta 200 confirma acesso, não a pertinência ou atualização integral do documento. O registro distingue essa sondagem de downloads integrais.
5. Verificação adicional de acesso móvel e desktop, teclado, fontes alternativas, backup por exportação/importação, dados de estudo e recarga offline. O contraste foi medido em uma amostra do leitor nos três temas.

**Limite:** não foi realizada uma nova certificação jurídica individual de todas as 831 questões ou leitura editorial integral de cada parágrafo. O teste de pontuação não prova que o gabarito cadastrado seja juridicamente ou gramaticalmente correto. A auditoria fornece diagnóstico geral, evidências e critérios de fechamento; não autoriza declarar todo o curso juridicamente ou didaticamente aprovado.

## Inventário e cobertura estrutural

| Disciplina | Tópicos do mapa | Aulas | Capítulos | Questões temáticas | Questões sem capítulo explícito | Questões com comentário de menos de 40 caracteres* |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Português | 16 | 10 | 40 | 100 | 0 | 0 |
| Raciocínio Lógico | 15 | 9 | 31 | 42 | 0 | 0 |
| TIC | 20 | 7 | 28 | 28 | 0 | 1 |
| Regionais | 13 | 7 | 21 | 21 | 0 | 0 |
| Municipal | 14 | 4 | 15 | 15 | 0 | 0 |
| Trânsito | 22 | 13 | 76 | 130 | 130 | 90 |
| Administrativo | 17 | 10 | 60 | 100 | 100 | 98 |
| Constitucional | 17 | 7 | 45 | 70 | 70 | 67 |
| Penal | 32 | 24 | 145 | 272 | 272 | 239 |
| Direitos Humanos | 23 | 10 | 33 | 33 | 0 | 1 |
| **Total** | **189** | **101** | **494** | **811** | **572** | **496** |

*Essa medida serve para localizar comentários que merecem leitura, não para aprovar ou reprovar automaticamente uma questão. Um comentário curto pode ser suficiente; um longo pode continuar superficial ou errado. Foram localizados 1.533 comentários abaixo desse comprimento. A ausência de marcador explícito de exemplo/caso em 248 capítulos também é apenas triagem, pois exemplos podem aparecer de forma implícita.

185 tópicos dão acesso a pelo menos uma aula. Os quatro restantes são `mun:3`, `mun:4`, `mun:12` e `mun:13`, ligados ao bloco adiado da Lei nº 1.366/1992. Não houve vínculo de texto legal quebrado, questão órfã, ID de questão repetido ou inconsistência estrutural de alternativas, índices de gabarito e cartões nas verificações implementadas. Os três apontamentos doutrinários sem artigo único permanecem identificados como doutrina.

Acesso a aula não certifica cobertura semântica de todos os detalhes do tópico. O banco misto de 20 questões continua demonstrativo; não foi convertido em simulado oficial de 60 questões.

## Achados confirmados e tratamento

### P1 — Correções antigas ainda não ensinam suficientemente o raciocínio

A insuficiência não decorre apenas do comprimento. Há casos concretos que identificam a opção ou citam o artigo sem reconstruir a regra e a razão do erro:

- `q44`, `ctb:1`, alternativa D: “III é falsa.” A correção deveria explicar que o seguro em favor de terceiros é exigido pelo art. 67, III, e por que a autorização da confederação não o dispensa.
- `q197`, `adm:4`, alternativa E: “Não é sanção.” Falta distinguir consentimento administrativo vinculado, que permite uma atividade conforme requisitos legais, de punição por infração.
- `q282`, `const:6`, alternativa correta: “Correta. Art. 23.” O estudante precisa compreender o prazo de 120 dias e o termo inicial na ciência do ato impugnado, sem trocar o marco pela prática do ato ou por prazo de outra ação.
- `q533`, `penal:27`: comentários como “Caput.”, “Lesão grave.” e “Resultado morte.” identificam categorias, mas pouco ajudam a compreender a diferença entre os resultados e as faixas de pena.

**Situação:** pendente de reescrita editorial. As 496 questões da triagem não foram automaticamente consideradas defeituosas nem corrigidas por acréscimo genérico de texto. A revisão deve examinar cada caso, preservar IDs/gabaritos quando corretos e explicar efetivamente as cinco alternativas. Trânsito ainda tem as 11 aulas e 110 questões de aprofundamento pendente registradas na V53.

### P1 — Geografia local precisa de reposição documental

O endereço histórico do EIA municipal retorna **HTTP 404**. A reposição de fonte acessível para a lista de limites e para a caracterização específica de relevo, clima e vegetação em `reg:1` não foi concluída. Não se substituiu a fonte por blog, material de outro município ou resultado de pesquisa tratado como documento integral.

**Corrigido nesta rodada:** o endereço deixou de ser apresentado como link acionável e passou a ser identificado como referência histórica indisponível. Os três capítulos de `reg:1` receberam avisos específicos, separando fatos apoiados no IBGE/Plano Diretor dos pontos locais que aguardam nova conferência documental. A lista de limites e o perfil físico local não receberam selo de validação.

O IBGE foi acessado e confirmou os valores usados no material: área 436,907 km² [2025], população censitária 162.159 [2022], densidade 371,15 hab./km² [2022], estimativa 171.342 [2026] e PIB per capita R$ 22.707,01 [2023]. Os anos continuam identificados, sem equiparar estimativa a censo nem PIB per capita a salário.

### P2 — Vínculo de capítulo ausente em 572 questões antigas

As questões antigas de Trânsito, Administrativo, Constitucional e Penal apontam a aula e, em muitos casos, o dispositivo, mas não têm o campo de capítulo. A plataforma não deve adivinhar esse vínculo por proximidade de palavras.

**Corrigido nesta rodada:** o gabarito passou a oferecer “Rever fundamento” com retorno direto ao capítulo nas 239 questões que já possuem vínculo explícito. Nas 572 restantes, “Rever aula” mantém a retomada da leitura sem inventar uma posição. O mapeamento preciso dessas questões permanece na fila de revisão editorial.

### P2 — Disponibilidade das fontes oficiais

Na sondagem dos 146 endereços da V56, 82 retornaram 200, 63 retornaram 503 e um retornou 404. Os 503 ocorreram em endereços do Planalto, incluindo variações de caixa do mesmo caminho. Isso não demonstra remoção permanente de 63 documentos, tampouco torna inválida a transcrição local já disponível offline.

**Corrigido nesta rodada:** incluídas alternativas oficiais da Câmara dos Deputados para Constituição Federal, Código Penal, Estatuto Geral das Guardas Municipais e Lei do Processo Administrativo Federal, efetivamente obtidas nesta rodada. As fontes originais, datas de coleta e transcrições anteriores foram preservadas. Adicionar um endereço alternativo não foi tratado como atualização automática de todos os dispositivos.

### P2 — Calibragem de distratores em parte do banco novo

Há questões úteis para introdução que permitem eliminar alternativas por serem alheias ao assunto. Em `v56-reg-2-3`, por exemplo, uma pergunta sobre assoreamento oferece distratores envolvendo Poder Judiciário municipal, censo e tombamento. Isso reduz a exigência de distinguir processos geográficos próximos.

**Situação:** aprofundar distratores e casos de aplicação antes de usar esses exercícios como evidência de domínio para a prova. A revisão deve preservar o sentido correto e substituir erros pouco plausíveis por confusões reais ensinadas na aula. A amostra não fundamenta uma reprovação automática de todas as questões novas.

### Adiamento autorizado — Lei nº 1.366/1992

Os quatro tópicos permanecem sinalizados e sem substituição por estatuto de outro município. A falta desse bloco é uma restrição de cobertura conhecida, mantida por orientação do usuário, e não uma falha ocultada pela auditoria.

## Conferência jurídica dirigida

Foram obtidas novas cópias oficiais de CF, CP, Lei nº 13.022/2014, Lei nº 9.784/1999, CTB divulgado pela ANTT e Resolução nº 1.031/2026. URLs e hashes estão no registro de fontes. A comparação de seleções locais das quatro primeiras normas abrangeu 187 artigos. Diferenças de rubricas, notas editoriais, pontuação e rodapés foram identificadas e não foram confundidas com alteração de regra.

A extração automatizada de CTB exigiu cuidado adicional: o extrator desenvolvido para outros códigos não captura todos os blocos de penalidades e itens numéricos do HTML da ANTT. O texto da ANTT consultado também não apresentou o § 6º do art. 285 no trecho onde se esperava encontrá-lo. Nenhuma dessas ocorrências foi usada para apagar o texto da base ou declarar incorreto um gabarito. Uma alteração exige conferir o dispositivo e seu ato modificador em fonte adequada.

Não foi confirmado erro de gabarito no recorte dirigido desta rodada. Essa conclusão não se estende automaticamente às demais questões. A revisão jurídica anterior da V52 continua com seu próprio escopo e data; não foi rebatizada como nova revisão integral.

## Verificações e compatibilidade

- 101 aulas, 494 capítulos e 1.362 modos renderizados em 320 px sem transbordamento horizontal detectado.
- 811 questões temáticas percorridas com um erro intencional por aula; pontuação, embaralhamento e cinco comentários por questão alinhados. As 20 demonstrativas também foram percorridas.
- 101 entradas de aula verificadas em desktop. Retorno ao capítulo, teclado e foco, fontes alternativas e aviso de indisponibilidade testados.
- Exportação real de backup, importação e recarga preservaram nota, marcação e nível de tópico do perfil de teste.
- Recarga offline e dados salvos aprovados; nenhum erro JavaScript registrado.
- Na amostra de texto e legendas do leitor, os contrastes dos temas claro, sépia e escuro ficaram entre 5,62:1 e 15,85:1. Isso não constitui auditoria completa de acessibilidade de todos os componentes.
- `verify-v57.cjs` compara a V56 com o acréscimo da V57: aulas, parágrafos, enunciados, alternativas, gabaritos, cartões, transcrições legais e datas preservados; somente bibliografias, sinalização de fonte e navegação receberam os acréscimos previstos.
- Verificadores V52, V53, V55 e V56 aprovados nos respectivos escopos. `verify-v56.cjs` reproduz a camada V56 antes dos metadados adicionais da V57; estes são verificados separadamente.

## Ordem de fechamento

1. Aprofundar as 11 aulas restantes de Trânsito, em especial Lei Seca, crimes, fiscalização e recursos, explicando as cinco alternativas e ligando cada questão ao capítulo correto.
2. Aplicar o mesmo trabalho dirigido aos blocos antigos de Penal, Constitucional e Administrativo; usar a fila de triagem como roteiro, sem substituir avaliação editorial por contagem de caracteres.
3. Repor a fonte geográfica local e conferir os trechos sinalizados; manter a Lei nº 1.366/1992 adiada até a obtenção do texto integral.
4. Calibrar casos e distratores e ampliar a validação semântica antes de considerar fechado o banco ou implementar um simulado que pretenda reproduzir a prova oficial.

A auditoria desta rodada encerra o diagnóstico geral e as correções pontuais descritas. O fechamento didático e jurídico integral permanece pendente dos trabalhos identificados acima.
