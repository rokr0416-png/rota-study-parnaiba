# V62.2 — tempo automático de estudo

Contabiliza milissegundos de atividade estimada em aula (por capítulo), exercícios em andamento e revisão com cartões disponíveis. Inatividade padrão 5 minutos, ajustável para 3/5/10/15. Pausa em aba oculta ou sem foco, descarta saltos de relógio superiores a 5 segundos para evitar contar suspensão. Reage a teclado, toque, cliques, rolagem por roda e entrada de texto. Salva a cada 15 segundos e ao trocar contexto; o último intervalo entre amostras pode não ser contabilizado ao sair. Exclusividade via Web Locks, com lease local de melhor esforço onde não houver suporte. Sem armazenamento local ou lock, não se promete contagem multiaba confiável. O cronômetro pode ficar oculto.

Diário agregado local por data/atividade/aula/capítulo em journal, espelhado no estado e no backup. Metas e conclusão da aula deixam de acrescentar duração prevista. Registros históricos manuais são preservados, exibidos separadamente. O painel Hoje usa o tempo do dia frente à meta, Evolução mostra hoje/7 dias/mês/acumulado, atividades, disciplinas e aulas/capítulos. Não é medição de atenção nem avaliação de aprendizado. Não envia dados a servidores.

Validação automatizada na branch antes de integrar main.

Correção após auditoria: o primeiro teste de troca de aba expirou aguardando a liberação do Web Lock no Chromium headless. A suspensão agora fica explícita até a retomada por foco/atividade, com solicitação cooperativa de transferência entre abas e teste de exclusão do lock seguido de blur/focus determinísticos. A execução em dispositivos físicos continua recomendada.
