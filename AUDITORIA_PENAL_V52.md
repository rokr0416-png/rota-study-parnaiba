# V52 — Auditoria de fechamento de Direito Penal

> Registro da auditoria sobre a V51, antes das correções. O estado posterior está documentado em [CORRECOES_V52.md](CORRECOES_V52.md); os achados abaixo preservam a evidência original.

Data: 02/12/2026. Base: `main`, commit `dd707c25f58795c0c744bba3ad7377f0fe1d3f26` (V51).

## Resultado

**Direito Penal ainda não tem cobertura integral do edital.** A estrutura cadastrada passou nos controles descritos abaixo, mas isso não equivale a aprovação jurídica ou pedagógica de todo o material. Esta entrega documenta a auditoria; não acrescenta aulas, não altera gabaritos e não publica uma versão do aplicativo.

O edital consultado nesta etapa é a atualização de **01/12/2026, com 36 páginas**, atualmente vinculada pela banca. O projeto ainda referencia o PDF anterior de 33 páginas. A seção de Penal está nas páginas 31–32 da atualização, e mantém os assuntos relevantes às lacunas apontadas aqui. Não se conclui desta comparação que todas as demais seções dos dois PDFs sejam iguais.

## Fontes efetivamente consultadas

- [Página do concurso na IGEDUC](https://www.igeduc.org.br/informacoes/190).
- [Edital atualizado em 01/12/2026 — Anexo II](https://anexos-r2.selecao.net.br/uploads/797/concursos/190/anexos/55817e18-d856-44f6-a29c-17a628ca6b4f.pdf).
- [Código Penal compilado — Planalto](https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm): aplicação da lei penal, imputabilidade, concurso de crimes e dispositivos relacionados às lacunas específicas.
- [ECA — Planalto](https://www.planalto.gov.br/ccivil_03/leis/l8069.htm): estrutura do Título VII e exemplos de infrações administrativas.
- [Lei de Abuso de Autoridade — Planalto](https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm): sujeitos, finalidade, efeitos e exemplos de tipos não importados.

A consulta foi dirigida aos pontos auditados. As datas de coleta herdadas em `law-texts.js` não foram tratadas como nova verificação de vigência. Não houve reconferência integral das leis especiais, de todas as alterações de 2026, de jurisprudência ou de retificações futuras.

## Inventário e integridade

| Item | Resultado |
|---|---:|
| Unidades de Penal no mapa | 32 |
| Aulas próprias | 24 |
| Capítulos | 121 |
| Questões temáticas | 240 |
| Questões de lei / casos | 120 / 120 |
| Notas legais | 121 |
| Recordações por capítulo | 121 |
| Gabaritos A / B / C / D / E | 48 / 48 / 48 / 48 / 48 |
| Enunciados idênticos após normalização | 0 |
| Erros nos controles estruturais executados | 0 |

As 32 unidades possuem rota para pelo menos uma aula; algumas compartilham aulas. Cada aula possui dez questões, cinco de lei e cinco casos. Foram verificados IDs globais de questões, cinco alternativas distintas, índice de resposta válido, cinco justificativas não vazias, fonte preenchida, sequência pedagógica, capítulo das notas, existência dos textos explicitamente vinculados e correspondência das respostas de recordação. Esses controles verificam estrutura e existência, não o mérito de cada justificativa ou a correspondência semântica de toda citação.

## Lacunas prioritárias de cobertura

| Prioridade | Achado e evidência | Encaminhamento |
|---|---|---|
| Alta | **Violação de domicílio (CP, art. 150):** sem tratamento próprio nas aulas de Penal, sem questão temática identificada e sem texto local. A abordagem de ingresso domiciliar na Lei de Abuso não substitui o tipo do CP. | Complementar `penal:14`, distinguindo os regimes. |
| Alta | **Apropriação indébita (CP, art. 168):** sem tratamento próprio nas aulas de Penal, sem questão temática identificada e sem texto local. Apropriação em estatutos especiais ou peculato não substituem esse assunto. | Complementar patrimônio em `penal:30` e sua rota `penal:15`. |
| Alta | **Condescendência criminosa, advocacia administrativa e violência arbitrária (CP, arts. 320–322):** não aparecem nas aulas/questões de Penal nem na base local. São assuntos expressos do edital. | Complementar `penal:18`; conferir também a interação do art. 322 com legislação especial e jurisprudência. |
| Alta | **SINARM:** ausência de desenvolvimento específico e de questões em `penal:23`. Registro, posse e porte são tratados resumidamente, mas os arts. 1º–6º não estão na base local. | Acrescentar funções do sistema, requisitos e distinções pertinentes; conferir porte funcional em fontes oficiais. |
| Alta | **ECA, Título VII:** `penal:26`, capítulo 5, reconhece ser uma seleção. Crimes e infrações administrativas não estão desenvolvidos integralmente. | Desdobrar conteúdo e prática; não indicar o módulo como integralmente concluído. |
| Alta | **Abuso de Autoridade:** `penal:29` seleciona tipos. Entre os exemplos ausentes da base local estão os arts. 15, 18, 19, 21, 23 e 24. Menção genérica a outros crimes não os desenvolve. | Criar matriz por tipo vigente e prática correspondente, distinguindo números vetados de dispositivos efetivos. |
| Média | **CP, art. 135-A:** `penal:31`, capítulo 5, apenas o remete a complemento futuro; não há texto local nem questão temática identificada. | Completar o bloco de periclitação com regra, resultados e aplicação. |

As ausências temáticas foram verificadas por busca e leitura dos módulos relacionados, além do inventário de artigos. Não se usou a ausência de um título como prova isolada de lacuna.

## Consulta offline: conteúdo explicado não significa artigo importado

- **Desarmamento:** arts. 16–18 são explicados no capítulo 4 de `penal:23`, mas faltam no texto local e nos vínculos de leitura desse capítulo. O vínculo existente com a Lei de Crimes Hediondos não disponibiliza os três tipos da Lei 10.826.
- **Maria da Penha:** o art. 12 é citado no atendimento de `penal:24`, mas não foi importado; o art. 12-C está disponível.
- **ECA, arts. 103–109:** faltam os textos dos arts. 107 e 109, embora haja explicação na teoria.
- **ECA, arts. 112–125:** faltam 113–116, 119, 120, 123 e 124. Vários conceitos aparecem na teoria; a ausência é do texto local, além da necessidade de conferir profundidade e prática.
- **ECA, Título VII:** a base contém apenas 227, 230, 243 e 244-B desse título. Não há importação dos tipos administrativos dos arts. 245 e seguintes. A lista exata a importar precisa considerar artigos com letras, alterações e revogações.
- **Pessoa Idosa:** os dezesseis números do recorte 93–108 estão presentes. **LBI:** os quatro artigos 88–91 estão presentes. Trata-se de presença estrutural, não certificação da redação vigente.
- **Drogas:** art. 28 e arts. 33–40 presentes. Isso não certifica integralidade dos parágrafos nem atualização jurisprudencial.

Nenhum dos vínculos já cadastrados em notas de Penal aponta para artigo inexistente. O problema é a seleção incompleta: artigos relevantes podem não ter sido cadastrados como vínculos e, portanto, não aparecem como referência quebrada.

## Parte Geral e rotas `penal:8` a `penal:11`

| Unidade | Aula acessível | Avaliação |
|---|---|---|
| `penal:8` — lei no tempo/espaço | `penal:0` | Núcleos desenvolvidos; texto local dos arts. 1º–12 presente. |
| `penal:9` — consumação, tentativa e arrependimentos | `penal:1`, capítulos 4–5 | Núcleos desenvolvidos e com prática temática. |
| `penal:10` — crime impossível, justificantes e excesso | `penal:2` | Rota incompleta: justificantes/excesso nesta aula; crime impossível está em `penal:1`, capítulo 4, que não integra a lista de aulas dessa unidade. |
| `penal:11` — imputabilidade | `penal:1`, capítulo 6 | Núcleo desenvolvido, mas a redução por embriaguez fortuita com capacidade diminuída (art. 28, § 2º) não é explicada expressamente; apenas o § 1º é resumido. |

As aulas `penal:0`, `penal:1`, `penal:2` e `penal:12` abordam os principais institutos gerais listados no edital. O inventário local inclui arts. 1º–31 e 69–72. Ainda assim, a compressão de erros, culpabilidade e imputabilidade em um capítulo merece aprofundamento. A regra do art. 72 é apresentada pela literalidade: a aplicação jurisprudencial ao crime continuado continua pendente de conferência específica, sem conclusão jurídica nesta auditoria.

## Questões: equilíbrio numérico com previsibilidade pedagógica

**Achado confirmado:** 19 das 24 aulas repetem a sequência **B–C–A–D–E–B–C–A–D–E**. `startLessonQuiz` seleciona as dez questões na ordem do banco, e `renderQuizQuestion` mantém a ordem das alternativas. Logo, a sequência aparece no treino; não é apenas coincidência em um banco embaralhado. O acerto pode ser influenciado pela memorização da posição.

**Triagem de dificuldade:** 36 questões têm pelo menos três alternativas incorretas com termos absolutos ou restritivos. Isso não prova facilidade: `q320`, por exemplo, usa “apenas” em combinações de assertivas legítimas. Não classificar automaticamente as 36 como defeituosas.

**Exemplos examinados manualmente:**

- `q502` (`penal:24`): alternativas que atribuem monitoração à própria ofendida ou a qualquer servidor são pouco plausíveis. Preferir, na revisão, diferenças reais de autoridade e circunstância territorial.
- `q513` (`penal:25`): a opção que amplia a majorante a crimes de qualquer lei especial é excessivamente abrangente. Preferir confusões plausíveis entre recortes dos artigos e fundamentos de aumento.
- `q464` (`penal:20`): alternativas baseadas quase exclusivamente em restrições temporais/institucionais favorecem reconhecimento superficial. Acrescentar casos de aplicação sem repetir a mesma habilidade.
- `q351` (`penal:12`): testa a literalidade da exceção das elementares; deve coexistir com casos que exijam identificar elementar, condição pessoal e conhecimento do concorrente.

Não foram encontrados enunciados literalmente duplicados após normalização. Isso não afasta repetição de formato, habilidade ou fundamento. Não há dados de resposta de estudantes nem amostragem nova de provas IGEDUC nesta etapa; não foi estimada dificuldade empírica ou fidelidade estatística à banca.

## Ordem recomendada para correção

1. Atualizar a referência do edital para a publicação vigente e corrigir a rota de `penal:10`, mantendo todos os IDs e posições de conteúdo existentes.
2. Fechar os assuntos expressos ausentes: CP 150, 168 e 320–322; SINARM; complemento do CP 135-A.
3. Completar a matriz do ECA e de Abuso por dispositivos vigentes, com fontes e questões próprias.
4. Importar e vincular artigos explicados mas indisponíveis offline; conferir texto e vigência antes de inseri-los.
5. Rever o padrão previsível de gabaritos, os distratores indicados e a profundidade da Parte Geral. Preservar IDs de questões e a correspondência entre alternativa, resposta e justificativa.
6. Fazer revisão jurídica independente e testes visuais após as correções, antes de declarar fechamento do módulo.

## Reprodução e limites

Executar `node scripts/audit-penal.cjs`. O comando emite JSON com contagens, rotas, inventário local, enunciados repetidos, padrões de gabarito e candidatos a revisão de distratores. Retorna erro apenas para falhas estruturais; lacunas e alertas pedagógicos são registrados separadamente. Os intervalos de ECA/Abuso no JSON são inventários numéricos, não listas de todos os tipos vigentes: podem incluir números vetados e omitir artigos com letras.

O relatório não substitui a leitura jurídica dos dispositivos e não transforma a aprovação estrutural em aprovação do módulo. Não houve teste visual, medição de aprendizagem, alteração do armazenamento, migração de progresso, mudança no service worker, push ou publicação nesta entrega.
