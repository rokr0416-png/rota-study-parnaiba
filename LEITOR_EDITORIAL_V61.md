# Leitor editorial V61 — piloto

A branch mantém a V60 nas outras 98 aulas e aplica uma camada editorial independente a:
- const:1 — Direitos e garantias fundamentais;
- rlm:0 — Operações, frações e porcentagens;
- port:0 — Interpretação e compreensão textual.

A nova estrutura usa cabeçalho sem ícone de documento, progresso linear, índice lateral integrado, área de leitura sem moldura/sombra, modos como abas tipográficas, paletas neutras, exemplos com hierarquia discreta e controles de marcação contextuais. Mantém os IDs, ações, navegação, fontes, notas, seleção, questões e dados das aulas. A preferência opcional font (serif/sans) usa a normalização existente. As famílias Inter e Source Serif 4 usam fallback do sistema porque nenhum arquivo de fonte foi incorporado; a leitura não depende de rede externa. O cache inclui ambos os arquivos V61.

## Validação necessária antes do merge
- Executar node scripts/verify-v60.cjs e os verificadores de conteúdo existentes.
- Abrir as três aulas piloto em 320, 375, 768, 1280 e 1440 px; testar tema do aplicativo, claro, escuro e sépia, tamanhos e espaçamento.
- Testar índice, pesquisa, anotações, seleção de trechos, marcação, modo foco, lei seca, exemplos, recordação, conclusão, retomada, impressão e uso offline.
- Confirmar que as demais aulas mantêm V60, e que backups e dados existentes continuam válidos.

Esta é uma implementação piloto submetida para revisão. Testes de navegador e aprovação visual pendentes; não publicar na main antes deles.

## Refinamento V61.1 — consulta jurídica contextual

Nas aulas piloto, a barra de modos apresenta somente Teoria completa e Revisão rápida. A lei seca permanece no conteúdo do capítulo, nos cartões de legislação comentada, dispositivos citados e referências. O modo antigo de lei seca, se salvo, retorna à teoria no piloto, sem apagar posições, notas ou marcações. As aulas V60 mantêm o comportamento anterior até a migração editorial. O cache foi incrementado. Testes de navegador pendentes.

## V61.2 — consulta no fluxo da aula

Os botões de dispositivos citados agora expandem o texto legal diretamente abaixo da referência no conteúdo central, em todas as aulas. Não abrem Ferramentas nem diálogo, não alteram preferências dos painéis e não usam rolagem interna. A consulta pode ser fechada no topo, no fim ou pelo botão de origem. Textos, fontes, marcações e flashcards continuam usando a base local e os mesmos identificadores. Foram adicionadas asserções de integração; execução em navegador pendente.

## V61.3 — acabamento editorial

Refinamento restrito às três aulas piloto. Ajusta medida e ritmo do texto, hierarquia do título, abas, índice, estado ativo das ferramentas, legislação contextual sem molduras redundantes, revisão e recordação ativa. Mantém a consulta jurídica integrada ao conteúdo e a paleta aprovada. Preserva as opções de tamanho, fonte, espaçamento, largura e tema. Nenhum conteúdo ou banco foi alterado. Validação visual e testes de navegador ainda pendentes.

## V61.4 — personalização de leitura

O menu Aa no cabeçalho concentra aparência, tipografia, tamanho (14–28 px), espaçamento e largura, com amostra e restauração dos padrões. As mudanças atualizam a aparência sem reconstruir o conteúdo ou abrir Ferramentas. A impressão permanece no menu. As preferências existentes continuam salvas pelo mesmo mecanismo; nenhum conteúdo, marcação ou progresso é alterado pelo reset. As três aulas piloto mantêm o novo leitor. Fontes locais com fallback, sem dependência de rede. Testes em navegador pendentes.

## V61.5 — componentes didáticos

Distingue exemplos, comparações e alertas mediante marcadores já escritos no material, sem alterar o texto ou os IDs dos trechos. A cor âmbar suave é reservada a alertas e exceções, e acompanha os temas. Tabelas, fluxos matemáticos, frações, diagramas, etapas numeradas, exercícios de resposta oculta e legislação comentada recebem acabamento editorial e adaptação móvel. Nenhuma alteração em MATH_VISUAL_V59, aulas, banco de questões, textos legais ou armazenamento. Escopo: as três aulas piloto. Testes de navegador pendentes.

## V61.6 — anotações e interações

O menu contextual acompanha a seleção quando há espaço no desktop e usa um painel inferior no celular. Mostra o trecho e sua origem, oferece quatro cores, criação de flashcard e inclusão do trecho no caderno do capítulo sem abrir Ferramentas. O texto acrescentado conserva o conteúdo anterior; não corta anotações ao ultrapassar 12.000 caracteres. O editor de flashcards informa o limite de 240 caracteres e bloqueia envio vazio. As marcações usam o mesmo esquema, hashes e identificadores. Não há alterações na base didática ou no armazenamento. A interface nova permanece nas três aulas piloto. Testes de navegador pendentes.

## V61.7 — experiência móvel

Nas três aulas piloto, até 700 px, a barra de seis ações (Índice, Anterior, Próxima, Buscar, Anotar e Mais) fica na base da tela e o cabeçalho indica a seção, oferece Aa e mantém o modo foco. O leitor reserva a área inferior e respeita safe areas. Índice e ferramentas usam painéis inferiores; ao abrir/fechar pelo dock não se reconstrói a aula, não se altera a preferência desktop e o foco retorna ao controle de origem. Busca e anotações continuam disponíveis durante a rolagem. O menu Aa e seleção contextual respeitam o espaço útil. A consulta de lei continua no conteúdo. Em tablets, preserva o layout anterior com melhorias nas áreas de toque. Foram adicionados testes de navegador para 320/390/430/768/1440 px, mas a execução local está impedida pela indisponibilidade de DNS para github.com neste ambiente. Sem alterações à base didática ou ao armazenamento.

## V61.8 — auditoria e estabilização

Revisão estática encontrou três problemas: perda de expansões sem ID e da consulta jurídica ao redesenhar a aula, reconstrução redundante do menu contextual, e testes V60 incompatíveis com as novas opções e cache. Corrigidos e acrescentados casos de regressão. A aparência dos painéis agora usa a paleta do tema escolhido. A auditoria integral é configurada para rodar no GitHub Actions, em perfil de navegador isolado e sem dados de alunos. O navegador local está instalado, mas o clone do GitHub falhou por DNS. Não declarar aprovação nem promover V62 até confirmar os resultados reais. Nenhuma base didática foi alterada.

## Resultado V61.8 confirmado

GitHub Actions run 47177799061: todos os testes concluídos com sucesso, inclusive 101 aulas, 494 capítulos, 1.354 estados de modos (interface mista), 842 questões, backup e offline. Publicação Pages run 47177794343 concluída com sucesso. A auditoria estrutural não constitui validação semântica das questões.

## V62 — expansão para o catálogo

O leitor editorial agora é habilitado para toda aula registrada em LESSONS, e não apenas para as três referências piloto. Mantém IDs, hashes, dados, banco de questões, conteúdo, fontes e formato de armazenamento. O modo legado de lei seca é apresentado como teoria, com os dispositivos acessíveis no conteúdo e na legislação comentada. Mantém-se o modo revisão. A versão é validada em release/v62-editorial antes da integração a main. A auditoria exige 101 aulas, 494 capítulos, 988 estados de teoria/revisão, 842 questões e preservação de backup e offline. Nenhum arquivo de dados foi modificado.
