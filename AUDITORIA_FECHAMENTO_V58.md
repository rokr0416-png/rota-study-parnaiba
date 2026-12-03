# Fechamento da auditoria — V58

Escopo: concluir as pendências didáticas e de referências da V57, preservando progresso e histórico. A Lei Municipal nº 1.366/1992 continua adiada por decisão do usuário; seus quatro tópicos permanecem explicitamente pendentes. O fechamento não declara cobertura desses tópicos nem transforma os simulados introdutórios em prova oficial da banca.

## Conteúdo e revisão

- Segunda leitura individual das 811 questões temáticas anteriores e das 20 introdutórias: enunciado, cinco alternativas, índice correto, comentários e correspondência com a aula.
- As 572 questões antigas de Trânsito, Administrativo, Constitucional e Penal receberam capítulo explícito. Não se atribuiu capítulo por aproximação automática de palavras.
- 523 conjuntos de comentários foram ampliados: 2.615 explicações de alternativas. Comentários anteriores suficientemente claros foram preservados.
- 290 exemplos resolvidos foram anexados aos capítulos antigos, sem deslocar parágrafos existentes. Cada caso explica o fato, a regra e a diferença que resolve a questão.
- 31 questões novas cobrem capítulos que ficaram sem exercício próprio: Trânsito 10, Administrativo 8, Constitucional 4 e Penal 9. Os 494 capítulos possuem agora questão diretamente vinculada.
- Total: 101 aulas, 494 capítulos, 842 questões temáticas e 20 introdutórias, em 10 disciplinas. Os 185 tópicos disponíveis do mapa continuam acessíveis; somente os quatro tópicos adiados estão sem aula própria.

A revisão corrigiu uma ambiguidade real de regência: “necessitar” admite construções que poderiam permitir mais de uma resposta. A questão passou a usar “precisar de”, preservando o índice correto. Outra pergunta explicita que cobra a regência formal tradicional. Em Constitucional, um enunciado passou a descrever consulta sobre matéria específica, evitando sugerir substituição geral dos representantes. Em Trânsito, duas formulações foram precisadas sem alterar gabaritos.

Dezenove alternativas incorretas de Regionais, antes por vezes alheias ao assunto, foram substituídas por erros plausíveis sobre cronologia, território, sedimentação, zoneamento e símbolos. As novas explicações indicam por que cada raciocínio falha. Uma grafia foi corrigida em “Infração” na demonstração. Nenhum índice correto foi alterado.

O censo ainda sinaliza oito comentários com menos de 40 caracteres, em sete questões. Foram lidos: são distinções factuais concisas, como artigo vetado/revogado ou identificação de falso negativo. Não se acrescentou texto para satisfazer um tamanho mínimo. Contagem de caracteres e presença da palavra “exemplo” são triagem, não prova de qualidade.

## Conferência de fundamentos e fontes

A análise dos comentários usou os textos normativos e as decisões identificados nas aulas e os arquivos oficiais recolhidos nas revisões V52, V53, V56 e V57, com conferências adicionais na V58. O recorte permanece o do edital, com atenção à vedação de retroatividade de norma penal mais gravosa. A revisão é editorial e jurídica interna do material; alterações legislativas ou retificações futuras exigirão nova conferência.

Pontos explicitamente distinguidos: recusa administrativa e crime de embriaguez; art. 309 e art. 310 do CTB; percentual e excesso absoluto de velocidade; competência administrativa e legislativa; regra federal e regime municipal; anulação e revogação; culpa consciente e dolo eventual; oferecimento e recebimento da denúncia; justificante e excesso; pena básica, qualificadora e majorante; texto legal e controle de constitucionalidade.

As verificações adicionais incluem:

- CTB consolidado em PDF da Câmara: confirmou o art. 285, § 6º, com julgamento em 24 meses do recebimento pelo órgão julgador. A reprodução da ANTT omitira esse trecho; não se apagou a regra correta do curso. O PDF foi acrescentado como alternativa oficial em Trânsito.
- Texto integral oficial da Resolução CONTRAN nº 1.031/2026 na ANTT: arts. 2º, 11, 12 e 15 foram acrescentados à consulta offline e vinculados aos capítulos pertinentes. As transcrições anteriores foram mantidas.
- LEP, art. 112, em consolidação da Câmara: frações e requisitos conferidos, incluindo ressalva do tráfico privilegiado e análise temporal. O artigo foi incorporado à consulta local no capítulo de progressão.
- Súmula 575: enunciado conferido no Informativo 585 do próprio STJ, com disponibilização local e ligação ao capítulo sobre entrega da direção. A coleta direta foi bloqueada pelo portal; a conferência web da fonte oficial é registrada separadamente, sem confundir resposta HTTP com documento válido.
- Leis de Hediondos, Tortura, Pessoa Idosa e Inclusão: consolidações adicionais da Câmara obtidas. A comparação com os textos locais, somada aos arquivos oficiais de Desarmamento, Maria da Penha e Abuso, abrangeu 96 artigos, sem divergência substancial identificada na leitura e na comparação normalizada. Normalização é apoio à conferência, não certificação automática.
- Dados regionais: a ficha do IBGE conserva indicador, método e ano, distinguindo Censo 2022, estimativa 2026, densidade 2022 e PIB per capita 2023.

A fonte geográfica indisponível foi substituída. Limites municipais foram conferidos visualmente no mapa oficial IBGE de 2022. O diagnóstico da CPRM/SGB de 2004 está identificado como leitura física complementar histórica; números antigos não são apresentados como medições de 2026. Cinco parágrafos foram corrigidos mantendo seus índices. A página acessível do ICMBio complementa a descrição dos ambientes deltaicos. O antigo EIA de endereço inválido foi retirado e os avisos de reposição pendente foram resolvidos.

A restrição de fontes para questões regionais foi preservada: atos/publicações municipais, IBGE e registros oficiais de patrimônio. CPRM e ICMBio são leituras teóricas complementares, sem se tornarem fundamento exclusivo de novos fatos municipais cobrados nas questões.

Os endereços, hashes, tipos de resposta e bloqueios adicionais estão em [scripts/v58-sources.json](scripts/v58-sources.json). As datas originais das transcrições anteriores não foram artificialmente atualizadas.

## Compatibilidade e testes

A camada V58 registra revisões e alterações em `REVIEW_V58`. O verificador compara a base anterior com a versão final: IDs, índices corretos, alternativas preservadas salvo ajustes explicitamente registrados, capítulos, parágrafos anteriores salvo cinco correções geográficas, cartões de recordação, transcrições e notas normativas anteriores. Novos exemplos são anexados; novas notas não deslocam as existentes.

Verificações locais concluídas:

- `node scripts/verify-v52.cjs`, `verify-v53.cjs`, `verify-v55.cjs`, `verify-v56.cjs`, `verify-v57.cjs` e `verify-v58.cjs`.
- `node scripts/audit-course.cjs --output=scripts/course-audit-v58.json`: nenhuma inconsistência estrutural, nenhuma questão temática sem capítulo e nenhum tópico inesperadamente sem acesso.
- Varredura de navegador: 101 aulas, 494 capítulos e 1.362 renderizações de teoria, lei e revisão; 842 questões temáticas e 20 introdutórias; nenhuma falha de pontuação ou erro JavaScript.
- Leitor em 320, 390, 768, 1.100 e 1.440 pixels, ferramentas móveis, marcações, modos de leitura, foco por teclado e consulta normativa.
- Retorno do gabarito ao capítulo correspondente; embaralhamento com índices canônicos preservados; restauração de histórico anterior.
- Exportação/importação de backup, anotações, marcações e progresso mantidos após recarga; funcionamento offline com os novos arquivos no cache V58.
- Regressões de integração V52, V54, V55 e V56 executadas contra a V58. A seleção do botão de treino foi ajustada ao painel recolhido do leitor atual; os testes passaram a aceitar versão/cache de destino explicitamente, conservando os padrões históricos.

Os testes funcionais conferem execução, apresentação e correspondência com o gabarito armazenado. A revisão dos enunciados e fundamentos foi uma etapa separada; responder automaticamente pelo índice não foi tratado como validação semântica.

## Publicação

A versão é identificada como V58 e utiliza o cache `rota-study-v58-fechamento-1`. A atualização é publicada pelo GitHub Pages a partir de `main`. A conferência em produção foi concluída no conteúdo `1233437d5cc03f35f9d23d4aca6cdf18d4d8d79d`: [deploy aprovado](https://github.com/rokr0416-png/rota-study-parnaiba/actions/runs/47079702631), 11 arquivos principais com hashes idênticos aos locais e repetição integral da varredura pública. As 1.362 renderizações, 862 questões, backup, teclado e offline passaram sem erros. O registro está em [scripts/production-audit-v58.json](scripts/production-audit-v58.json).

## Pendência deliberadamente mantida

Lei Municipal nº 1.366/1992, tópicos `mun:3`, `mun:4`, `mun:12` e `mun:13`: continuam adiados até obtenção do texto integral do próprio Município. Não foram usados estatutos de cidades de nome semelhante para suprir essa fonte.
