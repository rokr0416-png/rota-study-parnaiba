# V54 — Ambiente compartilhado das aulas

Revisão de 02/12/2026. O leitor foi ajustado para as 54 aulas atuais e será utilizado automaticamente pelas próximas disciplinas.

## Comportamento

- Cabeçalho compacto mostra disciplina, título, capítulo atual e quantidade de capítulos lidos. Acesso à biblioteca e ao modo foco permanece no cabeçalho.
- Ferramentas são recolhidas por padrão para novos usuários. Preferências explícitas anteriores de painéis continuam respeitadas no computador.
- No celular, a barra da aula permite abrir índice, ferramentas e anotações. Os painéis têm fechamento explícito, aceitam Escape e o índice recolhe após escolher o capítulo. A navegação global sai da área de leitura.
- O objetivo fica em bloco expansível. Os três modos de estudo permanecem acessíveis. Os controles de avanço ficam ao alcance durante a leitura móvel.
- Parágrafos que começam explicitamente com `Exemplo:` ou `Exemplo resolvido:` recebem tratamento visual próprio; também há suporte a `Exceção:` e `Compare:`. O texto e os identificadores não são alterados.
- O progresso é descrito como capítulos lidos. A recordação continua identificada como autoavaliação, sem converter leitura em comprovação de domínio.

## Compatibilidade e verificação

Nenhuma aula, questão, gabarito, capítulo ou índice de parágrafo foi alterado. Chave de armazenamento e domínio continuam os mesmos. `verify-v52.cjs` e `verify-v53.cjs` conferem a compatibilidade dos conteúdos. `check-v54-browser.py` percorre as 54 aulas em celular e verifica índice, anotações persistentes, posição após recarga, conclusão de capítulo, modos de estudo, marcação de parágrafo, consulta legal, diferentes larguras, temas e modo foco. O cache foi atualizado para `rota-study-v54-leitor-1`.

O padrão foi incorporado ao `PADRAO_EDITORIAL.md`. Os destaques dependem da identificação editorial explícita; esta entrega não reescreve o conteúdo das demais disciplinas nem adiciona questões por capítulo.
