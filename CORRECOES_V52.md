# V52 — Correções da auditoria de Direito Penal

Implementação local em 02/12/2026, sobre a V51 (`dd707c2`). Esta entrega corrige os achados documentados em `AUDITORIA_PENAL_V52.md`.

## Alterações

| Achado | Correção |
|---|---|
| Edital anterior | Referência atualizada para o PDF de 36 páginas publicado em 01/12/2026, com Anexo II nas páginas 29–32. |
| Rota de crime impossível | `penal:10` agora apresenta `penal:1` e `penal:2`. |
| CP 150, 168, 320–322 e 135-A | Explicações, aplicação, recordação, texto local e exercícios acrescentados às aulas correspondentes. |
| SINARM e porte | Complementos sobre cadastro, aquisição, registro e porte funcional, distinguindo critério populacional e requisitos de formação/fiscalização. |
| ECA selecionado | Oito capítulos complementares desenvolvem os blocos do Título VII, inclusive artigos com letras, notas de revogação e de constitucionalidade. Artigos 103–109 e 112–125 também estão completos na consulta local. |
| Abuso selecionado | Seis capítulos complementares desenvolvem os grupos de condutas ausentes e responsabilidades/procedimento; a consulta inclui arts. 1º–39 e 15-A, distinguindo vetos de tipos efetivos. |
| Textos explicados mas ausentes offline | Importados CP 135-A, 150, 168 e 320–322; Desarmamento 1º–6º e 16–18; Maria da Penha 12; recortes do ECA e de Abuso. Vínculos atualizados. |
| Parte Geral | Complementos sobre embriaguez fortuita com capacidade reduzida e orientação do STJ para multa no crime continuado. |
| Gabarito previsível | Cada novo treino tem ordem de alternativas própria; o treino temático também embaralha as perguntas. Respostas, estatísticas e cartões de erro usam índices canônicos. |
| Distratores frágeis | Revistos `q464`, `q502` e `q513`, mantendo IDs, enunciados e índices corretos. Acrescentados casos dos assuntos novos e sobre comunicabilidade de elementares. |
| Treinos limitados a dez itens | O início do treino temático aceita todos os itens da aula ampliada; o número exibido acompanha o banco. |

O embaralhamento não altera o banco em memória nem a resposta já registrada. A correção mostra as mesmas letras vistas naquela tentativa. As sequências antigas continuam no banco para preservar compatibilidade; sua ordem deixa de ser a sequência apresentada ao estudante.

## Quantitativos de Penal

| Item | V51 | V52 |
|---|---:|---:|
| Aulas | 24 | 24 |
| Capítulos | 121 | 145 |
| Questões | 240 | 272 |
| Notas legais | 121 | 145 |

Foram adicionados 24 capítulos, 32 questões originais, 48 cartões de recordação (24 de capítulo e 24 finais) e seis horas de estudo estimado. As questões novas incluem 13 de lei e 19 casos; o total temático de Penal é 133 de lei e 139 casos. Esses números não equivalem a certificação de qualidade ou cobertura percentual do edital.

## Fontes e consulta local

Foram importados **126 dispositivos**, dos quais **96 não existiam na base local** e 30 receberam o texto atualizado do recorte consultado. `laws-v52.js` conserva as notas editoriais oficiais, inclusive vetos, revogações e controle de constitucionalidade; fonte e data ficam identificadas por artigo. Números revogados ou vetados são registros de situação normativa, não crimes ensinados como vigentes.

As fontes estão em `scripts/laws-v52-sources.json`, com URL, data, artigos e SHA-256 do HTML consultado. `scripts/import-laws-v52.py` reproduz a extração dos textos atualizados da Câmara. Nova coleta exige `--retrieved YYYY-MM-DD`; `--cached` reproduz a coleta registrada e valida seu hash. O importador interrompe a operação se faltarem artigos esperados. É uma ferramenta manual; não é executado na abertura do aplicativo nem atualiza legislação automaticamente.

- [Edital atualizado — IGEDUC](https://anexos-r2.selecao.net.br/uploads/797/concursos/190/anexos/55817e18-d856-44f6-a29c-17a628ca6b4f.pdf).
- [Código Penal — Câmara](https://www2.camara.leg.br/legin/fed/declei/1940-1949/decreto-lei-2848-7-dezembro-1940-412868-normaatualizada-pe.html).
- [ECA — Câmara](https://www2.camara.leg.br/legin/fed/lei/1990/lei-8069-13-julho-1990-372211-normaatualizada-pl.html).
- [Abuso de Autoridade — Câmara](https://www2.camara.leg.br/legin/fed/lei/2019/lei-13869-5-setembro-2019-789094-normaatualizada-pl.html).
- [Desarmamento — Câmara](https://www2.camara.leg.br/legin/fed/lei/2003/lei-10826-22-dezembro-2003-490580-normaatualizada-pl.html).
- [Maria da Penha — Câmara](https://www2.camara.leg.br/legin/fed/lei/2006/lei-11340-7-agosto-2006-545133-normaatualizada-pl.html).
- [STJ — Crime Continuado II, tese 12](https://scon.stj.jus.br/SCON/jt/doc.jsp?livre=%2720%27+INPATH%28TIT%29+E+%27CONTINUADO%27+INPATH%28TIT%29).
- [STF — requisitos do porte funcional, novembro de 2026](https://noticias.stf.jus.br/postsnoticias/stf-mantem-regras-para-concessao-de-porte-de-arma-a-guardas-municipais).

## Compatibilidade e validação

IDs de aulas e tópicos, índices dos capítulos anteriores, índices de parágrafos, perguntas e respostas de recordação anteriores e posições das questões no banco foram preservados. Os capítulos são anexados. Uma migração idempotente remapeia apenas as antigas páginas finais de recordação/referências e seus deslocamentos; não remarca capítulos como concluídos. A chave permanece `rota-study-state`.

Comandos de verificação:

```sh
node scripts/audit-penal.cjs
node scripts/verify-v52.cjs
python scripts/test-import-laws-v52.py
python -m http.server 3000 --bind 0.0.0.0
# Em outro terminal, com Playwright e Chromium disponíveis:
python scripts/check-v52-browser.py http://127.0.0.1:3000
```

A auditoria verifica estrutura, referências, alternativas e cartões. O teste de compatibilidade compara com a V51 e verifica migração, rotas e correspondência entre alternativa exibida, índice canônico, gabarito e justificativa. O teste de navegador percorre as aulas de Penal, carrega progresso anterior, conclui um treino com um erro intencional, verifica o cartão de erro, testa leitura móvel e recarga offline.

## Limites da entrega

Os ajustes e resultados da revisão posterior estão em [REVISAO_V52.md](REVISAO_V52.md).

A revisão jurídica interna da V52 foi concluída e está documentada em REVISAO_JURIDICA_V52.md. Avaliação jurídica externa independente e calibração por respostas reais de estudantes não integram esta entrega. Não foi feita nova amostragem de provas IGEDUC nem reconferência integral das outras disciplinas. Não há declaração de cobertura integral certificada do curso.

Os novos arquivos estão no HTML e no cache `rota-study-v52-auditoria-penal-2`. A publicação foi solicitada pelo usuário e integra o fechamento desta entrega; sua efetivação é conferida pelo commit implantado e pelos arquivos servidos no endereço oficial.
