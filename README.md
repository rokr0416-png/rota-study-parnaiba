# ROTA STUDY — V52: correções da auditoria de Penal

A V52 amplia Direito Penal com 24 capítulos, 32 questões, textos oficiais offline e correções de navegação e treino. Consulte [as correções e validações](CORRECOES_V52.md) e [a auditoria original](AUDITORIA_PENAL_V52.md).

O aplicativo é estático, sem etapa de build. Sirva a pasta por HTTP para desenvolvimento; a publicação em HTTPS habilita o service worker. Publique todos os arquivos de aplicação listados no `sw.js`, incluindo `laws-v52.js`, `penal-v52.js` e `questions-v52.js`. Os dados dos estudantes continuam locais, sob a mesma chave; mantenha o domínio de origem para preservar o acesso ao progresso.

## Registro histórico da V5

Este release mantém o aplicativo da V4 (187 unidades de estudo, 20 questões demonstrativas e armazenamento local) e adiciona **uma aula real** com **10 questões inéditas** sobre Lei Seca — CTB 165, 165-A, 277 e 306; Resolução CONTRAN 1.031/2026.

## Novo na V5
- Acesso pela tela **Questões → Lei Seca → Ler aula** ou **Meu edital → Legislação de Trânsito → Crimes de trânsito e Lei Seca → Estudar**.
- Aula com 5 blocos detalhados de teoria, 5 prompts de recordação ativa e links para fontes normativas.
- 10 questões originais A–E: 5 de texto da lei e 5 de situações concretas; alternativas plausíveis e justificativas completas de cada alternativa (50 justificativas).
- Gabarito oculto durante a tentativa; revisão completa após finalizar, inclusive das alternativas incorretas, com fundamento indicado por questão.
- O resultado da aula fica identificado como **treino temático**, separado dos simulados demonstrativos no histórico.
- Registro manual de estudo da aula (45 minutos previstos) e agendamento da primeira revisão.
- `lessons.js` adicionado ao cache offline (versão V5 do service worker).

## Fontes e data
Revisão textual em 01/12/2026.
1. CTB compilado: https://anttlegis.antt.gov.br/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=7155&cod_modulo=161&link=S&numeroAto=00009503&orgao=NI&seqAto=000&tipo=LEI&valorAno=1997
2. Resolução CONTRAN 1.031/2026: https://anttlegis.antt.gov.br/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=7145&cod_modulo=420&numeroAto=00001031&orgao=CONTRAN%2FMT&seqAto=000&tipo=RES&valorAno=2026
3. Concurso e anexos oficiais: https://www.igeduc.org.br/informacoes/190

A Resolução nº 1.031/2026 expressamente revogou a nº 432/2013. O material é independente e não reproduz questões oficiais da IGEDUC. Necessária revisão periódica após retificações editalícias e alterações normativas.

## Integridade do progresso
Não houve renomeação de unidades pré-existentes (`ctb:8` foi preservado), alteração de chave de armazenamento ou migração destrutiva. A versão anterior usa `rota-study-state` em IndexedDB/localStorage. Faça backup JSON na tela **Ajustes** antes de atualizar e mantenha o domínio da Netlify. Os dados não são sincronizados entre dispositivos.

## Implantação
Netlify conectada ao GitHub `rokr0416-png/rota-study-parnaiba`, ramificação `main`, pasta de publicação `.`. Sem etapa de build. O novo arquivo `lessons.js` deve ser publicado com `index.html`, `app.js`, `data.js`, `styles.css`, `sw.js` etc.

## Limites
Apenas o módulo de Lei Seca recebeu aula completa e questões específicas nesta versão. As 20 questões anteriores permanecem demonstrativas; a plataforma ainda **não** dispõe de simulado completo de 60 questões com banco validado, videoaulas, autenticação ou ranking.
