# V65 — correções prioritárias da auditoria V64.2

Base: 02a0dcf, revisão de 04/12/2026. Preserva conteúdo, IDs, notas, marcações, histórico, cronômetro automático e identidade Focus (índigo/grafite/lavanda, sem verde).

## Implementado

- Leitor: objetivo, leitura e desempenho ficam em um resumo expansível recolhido na abertura. O título grande da aula e a marca repetida foram retirados do corpo. O cabeçalho mantém o nome da aula; o capítulo é o título principal da leitura. Todos os dados do percurso continuam disponíveis no resumo.
- Hoje: remove Personalizar duplicado, mantém Ajustar rotina e a ação distinta Replanejar. Sem atividade ou metas concluídas, não exibe o cartão de indicadores zerados. Sem revisões, mostra uma linha em vez de um cartão vazio. Data deixa de ser duplicada no cabeçalho da tela.
- Tipografia e toque: metadados da biblioteca, textos auxiliares e formulários maiores; controles frequentes, dias da semana e links do edital têm pelo menos 44 px. Checkboxes mantêm a caixa nativa dentro do rótulo clicável de 44 px.
- Acessibilidade: link Pular para o conteúdo como primeiro foco, título de aba por tela/questão, um h1 na tela de entrada de Questões e no quiz. Rótulos de metas começam pelo número visível; os cartões de disciplina usam o próprio conteúdo como nome acessível.
- Questões e Evolução: remove o cartão promocional antes dos treinos e textos de implementação. Ressalvas ficam em Sobre esta versão no rodapé, preservando informação sobre simulados demonstrativos, fontes e armazenamento local.
- PWA: PNGs de 192 e 512 px, apple-touch-icon de 180 px e ícone maskable com área segura. Cor do navegador acompanha a paleta ativa. Compatibilidade em iPhone físico ainda não verificada.
- Atualização: cache primeiro para os arquivos conhecidos, todos verificados por SHA-256. Uma versão nova permanece aguardando e oferece Atualizar/Mais tarde. O botão salva estado e cronômetro antes de ativar e recarregar. Os scripts atuais continuam todos obrigatórios: falha em arquivo crítico rejeita a instalação e conserva o worker anterior. Ícones opcionais não bloqueiam a instalação.

## Medições e validação

Em const:1, 390×844, a primeira linha de teoria passou de 947 para aproximadamente 438 px; em 1366×850, de 917 para 490 px. O teste de abertura das 101 aulas encontrou o primeiro texto explicativo (incluindo a introdução visual de Matemática) até 532 px. Os parágrafos originais de Matemática continuam após o exemplo visual: eles não devem ser confundidos com o primeiro conteúdo explicativo.

Axe-core 4.10.3: 32 combinações de oito telas com desktop/celular e claro/escuro, sem violações nos conjuntos A/AA/boas práticas testados. A regra experimental de rótulo também ficou sem ocorrências. Não equivale a certificação de acessibilidade. Sem overflow entre 320 e 1366 px no conjunto verificado.

Verificadores de conteúdo V60/V61/V62 e cronômetro V62.2 passaram. Testes de preferências, didática, seleção/flashcards, navegação móvel, regressões, caderno de erros, prática por capítulo, biblioteca, Hoje e cores passaram. A varredura integral passou em 101 aulas, 494 capítulos, 988 modos, 842 questões temáticas e 20 introdutórias, com backup, foco e offline preservados.

Novos testes:
- verify-v65.cjs: hashes dos 53 arquivos e dimensões dos ícones.
- check-usability-v65.py: dobra das 101 aulas, Hoje vazio, navegação, títulos, controles, temas e expansão do percurso.
- check-update-v65.py: cache online/offline, atualização consentida com nota preservada, tolerância a ícone opcional ausente e rejeição de arquivo crítico com hash diferente.

## Preparação de versão

Após mudar um arquivo publicado, executar `python scripts/prepare-cache65.py` e `node scripts/verify-v65.cjs`. O gerador atual é específico da V65; uma versão futura deve usar um nome de cache novo antes de publicar. O verificador impede publicar hashes desatualizados. A instalação íntegra é intencional enquanto os scripts compartilham dependências globais.

## Etapas restantes

A1 e B3: separar catálogo/núcleo do conteúdo carregado por disciplina. Ainda há 40 scripts e a base completa na abertura; não foi atingida a meta proposta de núcleo abaixo de 300 KB gzip. Esta mudança exige reorganizar contratos globais de normalização, biblioteca, questões e revisão, com os testes de dados e offline.

B1/B2/B4/B5: consolidar CSS por componente, modularizar renderização conforme necessidade medida, organizar documentação e substituir confirmações nativas. Esta entrega não promete uma única folha CSS, três breakpoints ou redução do JavaScript inicial. Os tempos de 4G/3G da auditoria anterior não foram usados como resultados desta versão.
