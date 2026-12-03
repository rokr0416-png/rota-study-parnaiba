# V63 — leitura, prática e evolução dos erros

Implementação em 03/12/2026 sobre a V62.1, preservando a identidade editorial e os dados didáticos.

- Filtros do caderno recolhidos inicialmente, com indicação dos filtros ativos e preservação da abertura durante ajustes. A primeira questão ocupa menos espaço abaixo do cabeçalho no celular.
- Retreino de até 60 questões prioriza o menor número de tentativas registradas; desempate pela tentativa mais antiga e pelo identificador. Embaralhamento ocorre depois dessa seleção. Após concluir um lote, as questões menos praticadas ganham prioridade no seguinte. Resultados limitam-se às últimas 200 tentativas preservadas pelo histórico existente.
- Estados por questão: ainda precisa revisar, acertou no último treino e errou novamente. O histórico de erros não é apagado após um acerto. Detalhes mostram contagens e última tentativa. Resumo recolhível por assunto informa questões, erros registrados e acertos mais recentes; isso não constitui comprovação de domínio.
- Área de texto aproximada do índice no computador; títulos e espaços superiores ajustados no celular, mantendo preferências de fonte e tamanho.
- Fim de capítulo oferece recordação, prática somente das questões daquele capítulo e conclusão da leitura. A prática não marca conclusão automaticamente.
- Anotações indicam salvamento em andamento e confirmação após gravação no IndexedDB ou no armazenamento local de fallback. Falhas têm mensagem explícita.
- Busca destaca a expressão no destino com marcação textual, mantendo o texto original para seleção e flashcards.

## Verificações

Verificadores V60, V61 e V62 aprovados; conteúdo, IDs, capítulos, textos legais e banco de questões preservados. Testes de preferências, componentes didáticos, seleção/anotações, navegação móvel e regressões aprovados. Varredura completa: 101 aulas, 494 capítulos, 988 modos, 842 questões temáticas e 20 introdutórias; backup e offline aprovados.

`scripts/check-study-v63.py` valida distribuição dos lotes (70 erros, lote de 60, inclusão dos dez restantes no lote seguinte), estados após acerto, prática vinculada ao capítulo, confirmação de salvamento, integridade do texto após destaque e telas de 320 a 1440 px. Incluído na auditoria do GitHub Actions. Teste V62.1 de histórico/erros continua aprovado e adaptado ao filtro recolhível. Testes de versão/cache foram atualizados para V63, sem alterar exigências de conteúdo.
