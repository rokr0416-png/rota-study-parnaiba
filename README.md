# Rota Study — V65

Plataforma de estudo para o concurso de Guarda Civil Municipal de Parnaíba (PI), baseada no edital IGEDUC nº 001/2026. A versão publicada está em [GitHub Pages](https://rokr0416-png.github.io/rota-study-parnaiba/). O material é independente, com aulas e questões autorais; não reproduz questões oficiais da banca.

## Nesta versão

A V65 aplica as correções prioritárias da auditoria de usabilidade: início direto dos capítulos, Hoje simplificado, textos e controles maiores, navegação acessível, ícones PWA e atualização com aviso e verificação dos arquivos. Cronômetro e dados de estudo preservados. Veja [medições, testes e etapas restantes](MELHORIAS_USABILIDADE_V65.md).

A V63 aprimora o leitor editorial da V62.1: filtros compactos no caderno de erros, retreino por questões menos praticadas, evolução por questão e assunto, prática por capítulo, confirmação de salvamento das notas e destaque da expressão buscada. Consulte a [entrega e seus testes](MELHORIAS_ESTUDO_V63.md).

A V60 transforma o ambiente das 101 aulas em um leitor de documentos, com folha central sobre fundo neutro, índice lateral, barra fixa de navegação, zoom, ajuste de largura, busca e painel de anotações. A busca ignora diferenças de acentuação e alcança as explicações visuais de Matemática. A seção atual pode ser impressa pelo navegador. Conteúdo e dados de estudo foram preservados. Consulte a [revisão do leitor e seus testes](LEITOR_DOCUMENTO_V60.md).

A V59 reformula os 31 capítulos das nove aulas de Matemática e Raciocínio Lógico: barras de frações, diagramas de conjuntos, gráfico de parábola, reta de sinais, tabelas-verdade e etapas de cálculo. Cada capítulo inclui resolução comentada e um exercício curto com resposta revelável. Teoria, notas, marcações e questões existentes foram preservadas. Veja a [revisão do formato visual e seus testes](MATEMATICA_VISUAL_V59.md).

A V58 conclui o aprofundamento e a reposição de fontes apontados na auditoria: 572 questões antigas vinculadas a capítulos, 523 conjuntos de comentários ampliados, 290 exemplos resolvidos e 31 questões novas. O curso reúne 101 aulas, 494 capítulos e 862 questões (842 temáticas e 20 introdutórias). A Lei Municipal nº 1.366/1992 permanece adiada. Veja o [fechamento da revisão, fontes e testes](AUDITORIA_FECHAMENTO_V58.md).

A V56 acrescenta 37 aulas nas cinco disciplinas restantes, com 128 capítulos, 139 questões comentadas e 256 cartões de recordação. O bloco da Lei nº 1.366/1992 foi adiado pelo usuário e permanece sinalizado em Legislação Municipal. Consulte a [entrega e suas verificações](ENTREGA_DISCIPLINAS_V56.md).

A V55 acrescenta dez aulas de Português, 40 capítulos, 100 questões com todas as alternativas comentadas e 80 cartões de recordação. Os 16 tópicos da disciplina no mapa dão acesso às aulas correspondentes. O [registro da entrega](ENTREGA_PORTUGUES_V55.md) descreve fontes, limites e verificações. A [continuidade das disciplinas](PLANO_DISCIPLINAS.md) mantém a auditoria geral para o fechamento do conjunto.

A V54 aplica o novo ambiente de leitura a todas as disciplinas: cabeçalho compacto, ferramentas sob demanda, índice móvel, objetivos expansíveis e destaque dos exemplos. A revisão e os testes estão em [REVISAO_UI_V54.md](REVISAO_UI_V54.md).

A V53 inicia o aprofundamento didático de Legislação de Trânsito por **Fundamentos do CTB** (`ctb:9`) e **Sistema Nacional de Trânsito e competências** (`ctb:0`). Os 12 capítulos dessas aulas receberam casos resolvidos que identificam fatos, regra aplicável e diferença decisiva entre situações próximas. As justificativas das cinco alternativas das 20 questões vinculadas foram reescritas para explicar o raciocínio, preservando enunciados, alternativas, gabaritos, IDs e índices. A conferência normativa usou o [CTB consolidado divulgado pela ANTT](https://anttlegis.antt.gov.br/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=7155&cod_modulo=161&link=S&numeroAto=00009503&orgao=NI&seqAto=000&tipo=LEI&valorAno=1997), consultado em 02/12/2026. O escopo e a validação estão em [REVISAO_TRANSITO_V53.md](REVISAO_TRANSITO_V53.md).

A V52 ampliou Direito Penal com 24 capítulos e 32 questões e concluiu a [revisão jurídica interna dos acréscimos](REVISAO_JURIDICA_V52.md). Os aprofundamentos posteriores estão registrados nas entregas V53 a V58. O aplicativo não declara cobertura dos tópicos municipais expressamente adiados. Os simulados mistos ainda são demonstrativos.

## Desenvolvimento e publicação

O aplicativo é estático, sem etapa de build. Sirva esta pasta por HTTP para desenvolvimento. O `index.html` carrega os scripts na ordem necessária; `sw.js` lista os arquivos usados offline. A publicação ocorre a partir de `main`, na raiz do repositório, pelo GitHub Pages.

O progresso é salvo no próprio dispositivo sob `rota-study-state` (IndexedDB, com fallback para localStorage). As versões preservam domínio, chave, IDs e posições de capítulos e cartões. Para transferir dados entre dispositivos, use a exportação e importação em **Ajustes**. Novas versões oferecem um aviso de atualização; o aplicativo salva o estado antes de aplicar a troca. Após alterar arquivos publicados, prepare e valide os hashes com `python scripts/prepare-cache65.py` e `node scripts/verify-v65.cjs`.

## Padrões e fontes

- [Padrão editorial](PADRAO_EDITORIAL.md): explicação didática, aplicação em casos novos e correção que reconstrói o raciocínio.
- [Auditoria do edital](AUDITORIA_EDITAL.md): matriz histórica e referência para o documento atualizado em 01/12/2026.
- [Revisão jurídica interna da V52](REVISAO_JURIDICA_V52.md): alcance e limites da conferência anterior.

Textos normativos e decisões devem ser reconferidos quando houver nova retificação ou alteração legal.
