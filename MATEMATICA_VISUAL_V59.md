# Matemática visual — V59

Em 03/12/2026, as nove aulas de Matemática e Raciocínio Lógico receberam um novo percurso didático nos seus 31 capítulos. O leitor agora apresenta o exemplo visual, três etapas de resolução, o detalhe que muda a resposta e uma aplicação curta com solução revelável. A teoria completa vem em seguida, com os destaques existentes.

As representações incluem barras fracionadas, decomposição em fatores, quadros de proporcionalidade, transformação de equações, gráfico da função quadrática, reta de intervalos, tabelas-verdade, diagramas de inclusão/interseção, sequências e etapas de contagem/probabilidade. Diagramas têm equivalentes textuais; cores são acompanhadas de números, rótulos, traços ou padrões. O gráfico da parábola usa escalas horizontal e vertical distintas, explicitadas na legenda.

A camada `matematica-visual-v59.js` não altera os dados anteriores: IDs, capítulos, parágrafos, cartões e as 42 questões temáticas da disciplina são os mesmos. Os 31 exercícios curtos são atividades de estudo com autocorreção, sem pontuação ou registro de domínio. As demais disciplinas continuam com seu leitor atual. O cache V59 inclui o novo arquivo para uso offline.

## Validação

- `node scripts/verify-v59.cjs`: cobertura 9/9 aulas, 31/31 capítulos e comparação exata dos dados antes/depois da camada visual.
- `python scripts/check-math-v59.py URL`: 279 renderizações (31 capítulos × 3 larguras × 3 temas), com texto de 28 px; teclado para abrir/fechar respostas, ausência de transbordamento da página, notas/destaques preservados após recarga e representações disponíveis offline.
- `python scripts/check-course-browser.py URL`: varredura do curso completo, navegação das questões à teoria, exportação/importação, teclado e offline.
- Verificadores históricos V52, V53, V55, V56, V57 e V58; sintaxe JavaScript e `git diff --check`.
- Inspeção visual de frações, diagrama de conjuntos e parábola no navegador. A validação estrutural não mede aprendizagem; a eficácia didática também depende do uso pelos estudantes.

Resultados locais: `scripts/math-audit-v59.json`, `scripts/browser-audit-v59.json` e `scripts/course-audit-v59.json`. A publicação será conferida pelo conteúdo servido e pela execução dos testes visuais na plataforma pública.
