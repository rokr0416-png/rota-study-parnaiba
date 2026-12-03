# Entrega V56 — cinco disciplinas restantes

Esta entrega acrescenta 37 aulas, 128 capítulos, 139 questões A–E com todas as alternativas explicadas e 256 cartões de recordação. Mantém o leitor compartilhado da V54 e preserva IDs, capítulos, cartões e questões anteriores. Cada capítulo novo inclui explicação, exemplo resolvido, recordação e pelo menos uma questão própria.

| Disciplina | Aulas | Capítulos | Questões |
| --- | ---: | ---: | ---: |
| Raciocínio Lógico e Matemático | 9 | 31 | 42 |
| TIC | 7 | 28 | 28 |
| Direitos Humanos | 10 | 33 | 33 |
| Conhecimentos Regionais | 7 | 21 | 21 |
| Legislação Municipal | 4 | 15 | 15 |

## Pendência autorizada

O usuário adiou o bloco da Lei Municipal nº 1.366/1992 até obtermos seu texto integral. Os tópicos `mun:3`, `mun:4`, `mun:12` e `mun:13` permanecem sem aula e com aviso explícito. Não foram preenchidos com estatutos de outros municípios. As remissões à norma foram contextualizadas, sem inventar deveres, proibições ou sanções. Assim, a entrega das cinco disciplinas contém essa exceção expressa e não certifica cobertura integral de Legislação Municipal.

## Fontes e limites da conferência

- Edital IGEDUC atualizado em 02/12/2026: o programa foi comparado efetivamente a partir do título da disciplina de Português até o Anexo III, excluindo rodapés; os 15.787 caracteres normalizados são idênticos aos da versão de 01/12. O link do aplicativo foi atualizado.
- RLM: desenvolvimento e exercícios autorais; referências de estudo do IMPA/OBMEP. As contas de exemplos e gabaritos foram revistas, com verificações aritméticas independentes para expressões e proporcionalidade.
- TIC: referências primárias do CERT.br, documentação de suítes de escritório e ANPD. Aplicações de reconhecimento facial são apresentadas com limites de erro, viés e necessidade de verificação; alertas não equivalem a prova de culpa.
- Direitos Humanos: DUDH publicada pelo UNICEF; CADH promulgada pelo Decreto nº 678/1992; CPP, ECA, Leis nº 9.099/1995 e nº 7.960/1989 divulgados pela Câmara; súmulas e decisões do STF; tradução portuguesa das Regras de Mandela publicada pelo UNODC. A redação de 2026 do art. 310 do CPP é identificada e diferenciada de materiais anteriores.
- Regionais: histórico e indicadores do IBGE, registro do Iphan, Lei Orgânica, Plano Diretor e publicações municipais. Indicadores preservam anos e unidades: censo não é estimativa; PIB per capita não é salário individual. ICMBio é leitura ambiental complementar, sem substituir o recorte de fontes das questões estabelecido pelo edital. O endereço antigo do EIA municipal pode estar indisponível; essa condição aparece na referência, e as questões não dependem de seus valores numéricos.
- Municipal: Lei Orgânica consolidada em 15/10/2024 pela Câmara, LC nº 023/2013 e documentos das demais leis disponibilizados pela própria banca. As alterações de 2017, 2018, 2021 e 2025 são distinguidas: 52 cargos é referência histórica; a LC nº 053/2021 fixa 100; a LC nº 096/2025 retira o limite máximo de idade. A aula separa os 40% históricos do art. 28 da Lei nº 1.989/2003 dos 70% informados no edital de 2026 com remissão à Lei nº 2.681/2012.

`referencias-v56.js` contém seleções locais dos textos primários para consulta offline. Os trechos municipais são expressamente parciais e identificados por documento; não são apresentados como consolidações integrais. `scripts/laws-v56-sources.json` registra URLs, data da coleta e hashes dos arquivos consultados em 02/12/2026. O importador reproduz a seleção a partir desses arquivos locais e não atribui uma nova data de consulta automaticamente. Súmulas curtas estão identificadas separadamente em `notas-v56.js`.

## Validação desta entrega

- `node scripts/verify-v56.cjs`: vínculos dos tópicos disponíveis e dos quatro adiados, 37 aulas, 128 capítulos, 139 questões, alternativas, referências locais, cache e compatibilidade integral dos conteúdos anteriores.
- Verificadores V52, V53 e V55: aprovados, preservando os conjuntos anteriores e suas invariantes.
- `python scripts/check-v56-browser.py`: perfil isolado, abertura de todos os 128 capítulos, teoria/revisão e textos legais, resolução das 139 questões com um erro intencional por aula para conferir correções A–E e notas, navegação móvel, visualização desktop, anotações, marcações e progresso anteriores e recarga offline; nenhum erro JavaScript.
- Capturas móveis e desktop inspecionadas; arquivos novos incluídos no cache V56. O teste não acessa dados reais de estudantes.

Essas são verificações da entrega. A auditoria transversal de profundidade, cobertura, calibragem e fontes de todo o curso permanece na etapa de fechamento, junto aos aprofundamentos anteriores registrados no plano.
