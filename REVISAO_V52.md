# Revisão da V52 — 02/12/2026

> Registro intermediário. O fechamento jurídico e a preparação da publicação estão em [REVISAO_JURIDICA_V52.md](REVISAO_JURIDICA_V52.md).

## Resultado

Revisão interna das alterações de código e conteúdo da V52. Não foram identificadas regressões adicionais nos controles executados de navegação, respostas, histórico, migração e consulta offline. Foram corrigidos os pontos de manutenção e clareza abaixo.

## Ajustes aplicados

- **Data da coleta:** o importador usava uma data fixa mesmo em nova consulta. Coletas novas agora exigem `--retrieved YYYY-MM-DD`, com validação de data; reproduzir o cache conserva a data registrada.
- **Extração incompleta:** uma fonte com parte dos artigos ausente poderia gerar um arquivo parcial. A importação agora exige a presença dos artigos registrados para cada fonte e valida todas antes de gravar os arquivos de entrega.
- **Reprodução do cache:** o HTML local agora precisa corresponder ao SHA-256 e à URL registrados; uma cópia diferente não é apresentada como a coleta original.
- **Questão `q502`:** esclarecida a redação da alternativa correta para que a condição territorial se refira ao delegado, sem restringir a atuação judicial. ID, enunciado e índice do gabarito preservados. Conferência no [art. 12-D da Lei Maria da Penha, fonte oficial da Câmara](https://www2.camara.leg.br/legin/fed/lei/2006/lei-11340-7-agosto-2006-545133-normaatualizada-pl.html).

## Verificações

- Auditoria estrutural: 24 aulas, 145 capítulos e 272 questões de Penal; nenhum erro ou artigo ausente no inventário definido.
- Comparação com a V51: IDs e índices antigos preservados; migração idempotente; correspondência entre alternativa exibida, resposta canônica e justificativa aprovada.
- Importador: cinco testes de regressão aprovados, incluindo bloqueio de fonte incompleta, data inválida e cache divergente.
- Reprodução dos 126 dispositivos: hashes de `laws-v52.js` e do manifesto idênticos antes e depois; a revisão da ferramenta não alterou o conteúdo normativo importado.
- Chromium: 24 aulas renderizadas; treino com erro intencional corrigido como esperado, com cartão de erro; progresso anterior preservado; leitura móvel sem rolagem horizontal; recarga offline aprovada; nenhum erro de página.

## Limites

A revisão jurídica foi dirigida aos trechos alterados e às fontes consultadas. Não representa revisão jurídica independente de todo o curso, nova amostragem de provas IGEDUC ou calibração da dificuldade com dados de estudantes. As alterações continuam locais, sem publicação no GitHub Pages.
