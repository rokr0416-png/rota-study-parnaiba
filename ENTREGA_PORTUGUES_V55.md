# V55 — Desenvolvimento de Língua Portuguesa

Entrega de 02/12/2026. Esta etapa dá continuidade às disciplinas restantes, preservando o ambiente compartilhado da V54. A auditoria geral do curso fica reservada para o fechamento do conjunto, conforme solicitado.

## Conteúdo acrescentado

| Aula | ID | Capítulos | Questões |
|---|---|---:|---:|
| Compreensão, interpretação e inferência | port:0 | 4 | 10 |
| Gêneros textuais e documentos do serviço público | port:1 | 4 | 10 |
| Classes de palavras, tempos e modos verbais | port:2 | 4 | 10 |
| Termos da oração, coordenação e subordinação | port:3 | 5 | 10 |
| Concordância verbal e nominal | port:4 | 4 | 10 |
| Regência e crase | port:5 | 4 | 10 |
| Pontuação, organização do período e reescrita | port:6 | 4 | 10 |
| Coesão, coerência e significação | port:7 | 4 | 10 |
| Ortografia, acentuação e hífen | port:8 | 4 | 10 |
| Colocação dos pronomes átonos | port:13 | 3 | 10 |
| **Total** | | **40** | **100** |

Cada capítulo apresenta explicação, distinções contextualizadas, exemplo resolvido e recordação. Há 40 cartões de capítulo e 40 cartões de revisão final. As 500 alternativas têm comentários próprios. Os exercícios identificam a aula e o capítulo de fundamento. Os textos e situações são autorais, não questões oficiais da IGEDUC.

## Correspondência com o mapa de estudo

Os IDs já existentes no edital foram preservados. Os tópicos-base port:0 a port:7 têm aulas próprias. Ortografia (port:8) e colocação pronominal (port:13) também têm aulas próprias. Os demais desdobramentos apontam para as aulas pertinentes:

| Tópico do mapa | Aula |
|---|---|
| port:9 — documentos do serviço público | port:1 |
| port:10 — referenciação, substituição e conectores | port:7 |
| port:11 — tempos e modos verbais | port:2 |
| port:12 — coordenação e subordinação | port:3 |
| port:14 — significação e equivalência semântica | port:7 |
| port:15 — reorganização e formalidade | port:6 |

Todos os 16 tópicos têm acesso a conteúdo relacionado. A correspondência é de organização pedagógica; não certifica esgotamento de todas as exceções gramaticais nem calibração estatística da dificuldade pela banca. A avaliação geral de profundidade e cobertura está prevista para o fechamento.

## Referências consultadas

- [Edital atualizado em 01/12/2026, Anexo II, páginas 29–30](https://anexos-r2.selecao.net.br/uploads/797/concursos/190/anexos/55817e18-d856-44f6-a29c-17a628ca6b4f.pdf): programa efetivamente consultado nesta etapa.
- [Manual de Redação da Presidência da República, 3ª edição, 2018](https://www.gov.br/cidades/pt-br/midia/documentos/pdf/manualderedacao.pdf): atributos da redação, documentos, ortografia, sintaxe, concordância, regência, pontuação e semântica. O modelo federal não foi apresentado como regra municipal obrigatória.
- [Academia Brasileira de Letras — apresentação do Vocabulário Ortográfico](https://academia.org.br/nossa-lingua/vocabulario-ortografico): referência para consulta ortográfica. A indicação da ferramenta não significa consulta individual documentada de cada entrada.

## Integração e verificação da entrega

Os arquivos `portugues-v55.js` e `portugues-questoes-v55.js` são carregados depois da base anterior e antes de `app.js`, e estão incluídos no cache offline. As aulas não jurídicas usam `referenceType: 'study'`: oferecem teoria, revisão rápida e fontes de estudo, sem botão de lei seca. A mesma possibilidade fica disponível para as próximas disciplinas não jurídicas.

- `node scripts/verify-v55.cjs`: conteúdo anterior idêntico, IDs únicos, 10 questões por aula, cinco alternativas comentadas, capítulos de fundamento válidos, exercício para cada capítulo e ligação dos 16 tópicos.
- Verificações de compatibilidade das V52 e V53 preservadas.
- `python scripts/check-v55-browser.py`: renderiza os 40 capítulos, alterna teoria e revisão, responde às 100 questões pela interface com um erro proposital por aula, verifica as 500 correções, cartões, notas, dados anteriores, celular, desktop e recarga offline.

Nenhuma chave de armazenamento foi alterada. Não foram reordenados capítulos, questões ou cartões anteriores.
