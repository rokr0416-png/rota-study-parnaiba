# V53 — Aprofundamento didático de Trânsito, etapa 1

**Data da revisão:** 02/12/2026. **Escopo:** aulas `ctb:9` (fundamentos, cidadania e educação) e `ctb:0` (Sistema Nacional de Trânsito e competências).

## Diagnóstico

Trânsito representa 10 questões e 25 pontos na prova. A V52 já possuía 13 aulas temáticas de Trânsito, 76 capítulos e 130 questões vinculadas. Nas duas aulas selecionadas, muitas correções indicavam apenas o artigo ou diziam que a opção estava errada, sem reconstruir a regra e o detalhe determinante. O conteúdo das aulas cobria os artigos, mas nem todos os capítulos ilustravam sua aplicação em um caso concreto.

A escolha desta etapa priorizou os fundamentos dos arts. 1º a 7º, 10 a 25 e 72 a 75 do CTB. Estes conhecimentos sustentam as aulas posteriores de fiscalização, penalidades e recursos. Este relatório não representa revisão jurídica integral de todo o material de Trânsito.

## Alterações

- Cada um dos 12 capítulos das duas aulas recebeu um exemplo resolvido com situação, dispositivo aplicável e distinção relevante. Os exemplos foram anexados ao fim dos capítulos, sem alterar parágrafos anteriores.
- Foram reescritas as 100 justificativas correspondentes às cinco alternativas das 20 questões dessas aulas. Enunciados, alternativas, ordem do banco, gabaritos, IDs, modos e fontes das questões foram preservados.
- Foram reforçadas distinções recorrentes: abrangência do CTB versus competência para autuar; função normativa, executiva e recursal do SNT; concorrência versus listas privativas e convênio; JARI versus CETRAN; educação permanente versus calendário nacional.
- O aplicativo e o cache offline foram identificados como V53; `transito-v53.js` entra após o banco V52 e antes da aplicação. O README foi atualizado para refletir a hospedagem real pelo GitHub Pages.

## Fonte normativa

[Lei nº 9.503/1997, texto consolidado divulgado pela ANTT](https://anttlegis.antt.gov.br/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=7155&cod_modulo=161&link=S&numeroAto=00009503&orgao=NI&seqAto=000&tipo=LEI&valorAno=1997), consultada diretamente em 02/12/2026. A conferência dirigida cobriu arts. 1º a 7º, 10, 12 a 17, 19, 22 a 25 e 72 a 75, incluindo a redação das listas de fiscalização e a previsão de convênio. O site do Planalto retornou erro 503 nesta consulta; não foi tratado como fonte efetivamente conferida nesta etapa.

## Validação

- `node scripts/verify-v53.cjs`: compara a V53 com o commit publicado da V52 e verifica 12 exemplos, 20 questões com correções ampliadas, estabilidade de capítulos antigos, cartões, notas, IDs, enunciados, alternativas e gabaritos.
- `node scripts/verify-v52.cjs`: regressões da V52 preservadas.
- Chromium local: os 12 exemplos aparecem no leitor; as 20 questões foram respondidas pelas opções exibidas, com 20 acertos; correções e alternativas continuam alinhadas após embaralhamento; viewport móvel sem rolagem horizontal; nenhum erro de JavaScript.
- O teste de integração da V52 também passou na V53, incluindo progresso anterior, treino de Penal e recarga offline.

## Continuação

Esta etapa aprofunda duas das 13 aulas de Trânsito. A revisão didática das outras 11 aulas e 110 questões vinculadas continua pendente; as contagens de conteúdo e a presença de palavras como “exemplo” serviram para triagem, não como prova automática de qualidade. Uma próxima etapa deve revisar primeiro Lei Seca, crimes de trânsito e as aulas de fiscalização, pela combinação de risco jurídico e aplicação prática.
