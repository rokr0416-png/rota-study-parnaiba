# Leitor de documentos — V60

A revisão de 03/12/2026 aplica uma interface inspirada em leitores de PDF às 101 aulas. A aula permanece organizada em capítulos, com as atividades e referências de estudo integradas ao leitor.

## Comportamento

- Folha central com margens e sombra discreta, sobre fundo neutro. A moldura acompanha o tema do aplicativo. O papel padrão é claro; as preferências explícitas de leitura claro, sépia e escuro continuam disponíveis.
- Barra fixa com nome da aula, índice, ferramentas, seção anterior/próxima, número editável da seção, zoom, ajuste de largura, busca, anotações e impressão. A navegação avança por capítulos, recordação e referências; o rodapé permite concluir o capítulo separadamente.
- Zoom relativo a 18 px, com reajuste do texto às dimensões disponíveis. Os botões mantêm o foco após a alteração. O ajuste de largura alterna entre a medida confortável e o espaço disponível.
- Busca local na aula, sem distinção de caixa ou acentos, incluindo explicações visuais de Matemática. Os resultados abrem a teoria no capítulo e no parágrafo correspondente; resultados visuais abrem o bloco visual. O trecho recebe indicação temporária e foco.
- Índice e ferramentas em painéis laterais no computador. No celular/tablet são diálogos sobrepostos com fundo externo, foco contido, fechamento por botão ou Escape e retorno ao controle. Ao sair de um painel no modo foco, esse modo permanece ativo.
- Impressão da seção atual, com estilos próprios que retiram a moldura e os controles. O diálogo de impressão é oferecido pelo navegador.
- Cálculo da retomada de posição considera a altura da nova barra. Consulta contextual às leis, marcações, notas, trechos, cartões e questões permanecem integrados.

## Compatibilidade e validação

A versão não modifica os objetos de aulas, questões, transcrições legais ou explicações visuais da V59. Preserva esquema de armazenamento, IDs e índices. Os novos JS/CSS são incluídos no cache `rota-study-v60-documento-1`.

- `node scripts/verify-v60.cjs`: comparação exata dos dados antes/depois da camada, normalização da busca, resultados visuais e presença dos arquivos no cache.
- `python scripts/check-document-v60.py URL`: busca, navegação até o parágrafo, número de seção e Enter, zoom/largura, 20 combinações de viewport/tema, foco e teclado, consulta às leis, impressão, notas/marcações e offline.
- `python scripts/check-course-browser.py URL`: 101 aulas, 494 capítulos, 1.362 renderizações por modo, 842 questões temáticas e 20 introdutórias; retorno ao fundamento, backup, teclado e offline.
- `python scripts/check-math-v59.py URL V60 rota-study-v60-documento-1`: 279 renderizações dos 31 capítulos visuais com texto ampliado, três larguras e três temas.
- Teste integrado do leitor V54 e verificadores de compatibilidade V52 a V59 aprovados. Inspeção de telas de computador/celular, moldura escura com papel claro e conteúdo extraído de um PDF gerado pela impressão.
- Sintaxe JavaScript e `git diff --check`.

Resultados locais: `scripts/document-audit-v60.json` e `scripts/browser-audit-v60.json`. Na publicação, conferir os arquivos servidos e repetir os testes na URL pública.

## Refinamento após análise de uso

Navegação identifica capítulos pelo mesmo total da aula; recordação e fontes têm nomes próprios. O índice abre pelo indicador do capítulo. Zoom, largura e impressão ficam em Opções, que permanece aberto durante os ajustes. No celular, busca e anotações têm rótulos; o título completo pode ser expandido, e a barra recolhe ações secundárias durante a leitura. Foram retiradas caixas redundantes e reduzidas margens internas, aproximando o índice da folha no computador. Os testes do leitor foram adaptados à navegação pelo índice.
