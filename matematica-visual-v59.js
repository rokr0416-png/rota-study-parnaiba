/* Modelo visual de Matemática. Conteúdo independente dos índices de leitura existentes. */
const MATH_VISUAL_V59 = {};
function mathVisual59(id, title, intro, diagram, steps, warning, question, answer) {
 (MATH_VISUAL_V59[id.split('/')[0]] ||= {})[Number(id.split('/')[1])] = {title,intro,diagram,steps,warning,question,answer};
}
const mathFlow59 = (...items) => ({type:'flow',items});
const mathTable59 = (headers,rows) => ({type:'table',headers,rows});
mathVisual59('rlm:0/0','A expressão tem uma ordem de execução',
 'Em 18 − 2 × (3 + 4), cada etapa libera a operação seguinte. Acompanhe o que muda e o que permanece.',
 mathFlow59(['18 − 2 × (3 + 4)','1 · Agrupamento'],['18 − 2 × 7','2 · Multiplicação'],['18 − 14','3 · Subtração'],['4','Resultado']),
 [['Resolva o interior','3 + 4 = 7. Os parênteses tornam essa soma a primeira operação.'],['Mantenha o restante','Substitua somente o agrupamento por 7; depois calcule 2 × 7 = 14.'],['Confira a ordem','18 − 14 = 4. Em 24 ÷ 3 × 2, divisão e multiplicação empatam: siga da esquerda para a direita e obtenha 16.']],
 'Fazer 18 − 2 primeiro altera a expressão: essa subtração não está agrupada.',
 'Quanto vale 20 − 3 × (2 + 3)?','O agrupamento vale 5; 3 × 5 = 15; 20 − 15 = 5.');
mathVisual59('rlm:0/1','Somar frações é comparar partes do mesmo tamanho',
 'As três barras representam inteiros de mesmo tamanho. Ao dividir todos em 12 partes iguais, terços e quartos passam a ser comparáveis.',
 {type:'fraction',rows:[['1/3 = 4/12',4,12],['1/4 = 3/12',3,12],['1/3 + 1/4 = 7/12',7,12]]},
 [['Escolha uma unidade comum','O MMC de 3 e 4 é 12. Cada terço corresponde a 4 dessas partes; cada quarto, a 3.'],['Converta sem mudar o valor','1/3 × 4/4 = 4/12; 1/4 × 3/3 = 3/12.'],['Some as partes','4 partes + 3 partes = 7 partes de um total de 12. Por isso o denominador continua 12.']],
 'Somar numeradores e denominadores daria 2/7: isso troca o tamanho das partes e não representa a soma.',
 'Quanto é 1/2 + 1/6?','1/2 = 3/6. Portanto, 3/6 + 1/6 = 4/6 = 2/3.');
mathVisual59('rlm:0/2','O expoente conta fatores, não parcelas',
 'Veja por que multiplicar potências de mesma base permite somar os expoentes.',
 mathFlow59(['2³ × 2²','Duas potências'],['(2 × 2 × 2) × (2 × 2)','Cinco fatores iguais'],['2⁵ = 32','3 + 2 fatores']),
 [['Expanda o significado','2³ contém três fatores 2; 2² contém dois. O produto reúne os cinco.'],['Compare com uma soma','2³ + 2² = 8 + 4 = 12. A soma não reúne fatores em um único produto.'],['Observe o sinal','(−3)² = (−3) × (−3) = 9; −3² = −(3 × 3) = −9. A raiz principal √9 é 3, embora x² = 9 tenha soluções 3 e −3.']],
 'As regras dos expoentes dependem da operação e da base. √(9 + 16) = 5, enquanto √9 + √16 = 7.',
 'Quanto vale 3² × 3³?','São cinco fatores 3: 3⁵ = 243.');
mathVisual59('rlm:0/3','A segunda taxa usa uma nova base',
 'Um preço de R$ 200 aumenta 10% e, em seguida, recebe desconto de 10%. As bases não são iguais.',
 mathFlow59(['R$ 200','Base inicial'],['R$ 220','× 1,10 · aumento de R$ 20'],['R$ 198','× 0,90 · desconto de R$ 22']),
 [['Transforme a taxa em fator','Aumentar 10% significa manter 100% e acrescentar 10%: fator 1,10.'],['Atualize a base','O desconto é 10% de R$ 220, isto é, R$ 22, e não R$ 20.'],['Compare início e fim','198/200 = 0,99. O efeito conjunto foi redução de 1%.']],
 'Taxas sucessivas se combinam por multiplicação dos fatores; não se anulam por terem o mesmo número.',
 'R$ 300 com desconto de 20% passa a quanto? Qual aumento recupera o preço inicial?','300 × 0,80 = R$ 240. Para voltar a 300: 300/240 = 1,25, aumento de 25%.');
mathVisual59('rlm:9/0','A fatoração desmonta um número em primos',
 'Em cada linha, divida exatamente pelo primo indicado, até chegar a 1.',
 mathTable59(['Número','Divisor primo','Quociente'],[['72','2','36'],['36','2','18'],['18','2','9'],['9','3','3'],['3','3','1']]),
 [['Leia os fatores','Foram usados três fatores 2 e dois fatores 3: 72 = 2³ × 3².'],['Reconstrua o número','8 × 9 = 72. A multiplicação confirma a decomposição.'],['Use o teste adequado','7 + 2 = 9 confirma divisibilidade por 3 e por 9. A terminação 2 confirma por 2, mas exclui por 5.']],
 '1 não é primo: tem apenas um divisor positivo. O teste de divisibilidade não é um teste de primalidade.',
 'Qual é a fatoração de 60?','60 → 30 → 15 → 5 → 1, dividindo por 2, 2, 3 e 5. Logo, 60 = 2² × 3 × 5.');
mathVisual59('rlm:9/1','O número de kits precisa dividir os dois estoques',
 'Distribua 24 cadernos e 36 canetas em kits idênticos, usando tudo. A tabela compara quantidades possíveis de kits.',
 mathTable59(['Kits','Cadernos por kit','Canetas por kit'],[['4','6','9'],['6','4','6'],['12 · máximo','2','3']]),
 [['Encontre o divisor comum','24 = 2³ × 3 e 36 = 2² × 3². Os menores expoentes comuns dão 2² × 3 = 12.'],['Separe grupos de conteúdo','O MDC informa 12 kits. Divida cada estoque por 12: dois cadernos e três canetas por kit.'],['Confira a recomposição','12 × 2 = 24 e 12 × 3 = 36: não sobra material.']],
 'A palavra “maior” não basta para escolher MDC. O que decide é a necessidade de dividir exatamente cada estoque.',
 'Com 18 cadernos e 30 canetas, qual é o maior número de kits iguais?','MDC(18,30) = 6. Cada kit contém 3 cadernos e 5 canetas.');
mathVisual59('rlm:9/2','O reencontro aparece nas duas linhas do tempo',
 'Duas rondas saem juntas às 8h. Uma repete a saída a cada 12 minutos; outra, a cada 18.',
 mathTable59(['Ronda','Minutos após 8h'],[['A · a cada 12 min','0 → 12 → 24 → 36'],['B · a cada 18 min','0 → 18 → 36'],['Primeiro reencontro','36 min → 8h36']]),
 [['Procure um múltiplo comum','36 é múltiplo de 12 e de 18; nenhum positivo menor aparece nas duas listas.'],['Calcule pelo produto de primos','12 = 2² × 3; 18 = 2 × 3². MMC = 2² × 3² = 36.'],['Converta duração em horário','São 36 minutos depois das 8h: 8h36.']],
 'Se as rondas começarem em horários diferentes, compare os horários efetivos: o MMC sozinho não considera essa diferença inicial.',
 'Ciclos de 8 e 12 minutos começam juntos às 9h. Quando coincidem novamente?','MMC(8,12) = 24 minutos. O reencontro será às 9h24.');
mathVisual59('rlm:1/0','A taxa conecta as duas grandezas',
 'Com consumo constante, 150 km com 10 L significam 15 quilômetros a cada litro.',
 mathFlow59(['10 L → 150 km','÷ 10 em ambos'],['1 L → 15 km','Taxa: 15 km/L'],['15 L → 225 km','× 15 em ambos']),
 [['Identifique a razão','150 km ÷ 10 L = 15 km/L. A unidade indica o significado da taxa.'],['Reconstrua o cenário','Para 225 km, divida 225 km por 15 km/L: são 15 L.'],['Distinga a relação','Com esse modelo, dobrar a distância dobra o combustível: proporção direta. Para tarefa fixa com produtividade constante, dobrar pessoas pode reduzir o tempo à metade: inversa.']],
 'A proporcionalidade exige condições constantes e unidades compatíveis. Converter unidades faz parte da solução.',
 'O mesmo veículo precisará de quantos litros para 300 km?','300 ÷ 15 = 20 L, mantendo o consumo de 15 km/L.');
mathVisual59('rlm:1/1','Pessoa-hora torna visível a produtividade',
 'Quatro agentes fazem 120 cadastros em três horas. Primeiro encontre a produção por agente e por hora.',
 mathFlow59(['4 × 3 = 12','Pessoas-hora'],['120 ÷ 12 = 10','Cadastros por pessoa-hora'],['6 × 2 × 10 = 120','Nova equipe · novo tempo']),
 [['Normalize a produção','Os 120 cadastros foram produzidos por 12 pessoas-hora: taxa de 10 por pessoa-hora.'],['Monte o novo total','Seis agentes durante duas horas somam 12 pessoas-hora, produzindo os mesmos 120 cadastros.'],['Se a incógnita for o tempo','Para oito agentes fazerem 120: t = 120/(8 × 10) = 1,5 h, isto é, 1h30.']],
 'O modelo pressupõe produtividade individual constante, trabalhadores equivalentes e ausência de gargalos.',
 'À mesma taxa, oito agentes em duas horas fazem quantos cadastros?','8 × 2 × 10 = 160 cadastros.');
mathVisual59('rlm:1/2','Partilhas: cada bloco representa a mesma quantia',
 'Divida R$ 600 na razão direta 2:3. As cinco unidades de peso devem repartir o total.',
 {type:'fraction',rows:[['Pessoa A · 2 unidades = R$ 240',2,5],['Pessoa B · 3 unidades = R$ 360',3,5]]},
 [['Some os pesos','2 + 3 = 5 unidades. Cada unidade vale 600/5 = R$ 120.'],['Construa as partes','A recebe 2 × 120 = 240; B recebe 3 × 120 = 360. A soma é R$ 600.'],['Compare com a divisão inversa','Inversamente a 2 e 3, os pesos são 1/2:1/3 = 3:2. Então A recebe R$ 360 e B, R$ 240.']],
 'Na partilha inversa, invertem-se os pesos antes da divisão; não se subtrai o peso do total.',
 'R$ 700 divididos inversamente a 2 e 5: quais são as partes?','1/2:1/5 = 5:2. Sete unidades de R$ 100 dão R$ 500 para o peso original 2 e R$ 200 para o peso original 5.');
mathVisual59('rlm:1/3','A média ponderada recompõe o total',
 'Um grupo tem 10 atendimentos com média de 8 minutos; outro, 20 com média de 5. Cada atendimento precisa ter o mesmo peso.',
 mathTable59(['Grupo','Quantidade × média','Tempo total'],[['A','10 × 8 min','80 min'],['B','20 × 5 min','100 min'],['Conjunto','30 atendimentos','180 min']]),
 [['Recupere os totais','Multiplique a média pelo tamanho de cada grupo: 80 e 100 minutos.'],['Divida pelo total de observações','(80 + 100)/(10 + 20) = 180/30 = 6 minutos.'],['Confira o peso','A média fica entre 5 e 8 e mais próxima de 5, pois esse grupo tem mais atendimentos.']],
 'A média simples de 8 e 5 daria 6,5 e trataria grupos diferentes como se tivessem o mesmo tamanho. Em velocidades, use distância total/tempo total.',
 'Dez notas têm média 6; vinte têm média 9. Qual é a média conjunta?','(10 × 6 + 20 × 9)/30 = 240/30 = 8.');
mathVisual59('rlm:2/0','Uma equação funciona como uma balança',
 'Uma taxa fixa de R$ 15 mais R$ 4 por unidade totaliza R$ 59. A incógnita x representa a quantidade de unidades.',
 mathTable59(['Lado esquerdo','Mesma operação','Lado direito'],[['15 + 4x','Igualdade inicial','59'],['4x','Subtrair 15 dos dois lados','44'],['x','Dividir os dois lados por 4','11']]),
 [['Traduza cada parcela','15 é a parte fixa; 4x varia com a quantidade. A igualdade fica 15 + 4x = 59.'],['Preserve o equilíbrio','Subtrair 15 de ambos os lados e dividir ambos por 4 preserva as soluções.'],['Teste na situação','15 + 4 × 11 = 59. A resposta é 11 unidades, não R$ 11.']],
 '“Passar para o outro lado” resume uma operação nos dois membros; não é uma troca de sinal sem fundamento.',
 'Uma taxa de R$ 12 mais R$ 3 por unidade totaliza R$ 39. Qual é a quantidade?','12 + 3x = 39 → 3x = 27 → x = 9 unidades.');
mathVisual59('rlm:2/1','Duas informações determinam duas incógnitas',
 'Há 12 veículos, entre motos e carros, com 34 rodas ao todo. Considere duas rodas por moto e quatro por carro.',
 mathTable59(['Situação','Veículos','Rodas'],[['Se todos fossem motos','12 motos','24'],['Trocar 1 moto por 1 carro','Mantém 12','Acrescenta 2'],['Faltam 34 − 24 = 10 rodas','10 ÷ 2 = 5 carros','7 motos + 5 carros']]),
 [['Escreva o sistema','m + c = 12 e 2m + 4c = 34. Cada equação traduz uma informação diferente.'],['Elimine uma incógnita','Multiplique a primeira por 2: 2m + 2c = 24. Subtraia-a da segunda: 2c = 10, logo c = 5.'],['Recupere e confira','m = 12 − 5 = 7. Sete motos e cinco carros somam 14 + 20 = 34 rodas.']],
 'Uma solução precisa satisfazer as duas equações e as condições de contagem: quantidades inteiras e não negativas.',
 'Dez veículos, motos e carros, somam 28 rodas. Quantos são carros?','Se fossem motos haveria 20 rodas. As 8 rodas adicionais correspondem a 4 carros; restam 6 motos.');
mathVisual59('rlm:2/2','O produto nulo separa duas possibilidades',
 'Resolver x² − 7x + 12 = 0 é encontrar os valores de x que tornam a expressão igual a zero.',
 {type:'quadratic'},
 [['Procure os fatores','−3 e −4 somam −7 e têm produto 12. A expansão de (x − 3)(x − 4) recupera o polinômio.'],['Use a propriedade do produto nulo','Se o produto é zero, pelo menos um dos fatores é zero: x − 3 = 0 ou x − 4 = 0.'],['Se não for fácil fatorar','Use Δ = b² − 4ac e x = (−b ± √Δ)/(2a), com a ≠ 0. Aqui Δ = 49 − 48 = 1 e as raízes são (7 ± 1)/2.']],
 'A equação pode ter duas, uma ou nenhuma raiz real conforme Δ seja positivo, zero ou negativo. O contexto pode restringir as raízes aceitáveis.',
 'Quais são as raízes de x² − 5x + 6 = 0?','(x − 2)(x − 3) = 0. As raízes são 2 e 3.');
mathVisual59('rlm:2/3','O sinal muda ao atravessar cada raiz simples',
 'Para (x − 3)(x − 4) < 0, organize a reta em três intervalos. Nas raízes o produto vale zero.',
 {...mathTable59(['Fator','x < 3','3 < x < 4','x > 4'],[['x − 3','−','+','+'],['x − 4','−','−','+'],['Produto','+','− · solução','+']]),type:'signs'},
 [['Marque os pontos críticos','As raízes 3 e 4 dividem a reta. Em cada intervalo os fatores mantêm seu sinal.'],['Multiplique os sinais','Entre 3 e 4 há um fator positivo e outro negativo: o produto é negativo.'],['Decida as extremidades','Como se pede < 0, exclua 3 e 4. A solução é 3 < x < 4, também escrita ]3,4[. Se fosse ≤ 0, incluiria as raízes.']],
 'Encontrar as raízes não encerra uma inequação. Elas delimitam intervalos cujo sinal precisa ser analisado.',
 'Onde (x − 2)(x − 5) > 0?','Em x < 2 ou x > 5. Fora das duas raízes, os fatores têm sinais iguais. As raízes ficam excluídas.');
mathVisual59('rlm:3/0','Proposição é uma afirmação que pode ser verdadeira ou falsa',
 'A classificação depende de existir valor lógico definido, e não de a frase ser verdadeira.',
 mathTable59(['Enunciado','Proposição?','Por quê?'],[['12 é ímpar.','Sim · falsa','Afirmação com valor lógico'],['Feche a porta.','Não','Ordem'],['x é maior que 3.','Aberta','Depende do valor de x'],['7 é primo.','Sim · verdadeira','Afirmação com valor lógico']]),
 [['Separe afirmação de pedido','Perguntas, ordens e desejos não afirmam um fato com valor verdadeiro ou falso.'],['Observe as variáveis livres','“x > 3” precisa de um valor de x ou de um quantificador em um domínio definido para ser avaliada.'],['Não confunda falsidade com ausência de proposição','“12 é ímpar” continua sendo proposição, embora falsa.']],
 'A verdade da afirmação e sua classificação como proposição são perguntas diferentes.',
 '“9 é par” é uma proposição?','Sim. É uma afirmação com valor lógico falso; ser falsa não a impede de ser proposição.');
mathVisual59('rlm:3/1','Cada conectivo combina os valores de um jeito',
 'V significa verdadeiro e F, falso. Leia cada linha como uma combinação possível de P e Q.',
 mathTable59(['P','Q','P ∧ Q','P ∨ Q','¬P'],[['V','V','V','V','F'],['V','F','F','V','F'],['F','V','F','V','V'],['F','F','F','F','V']]),
 [['Conjunção: exige os dois','P ∧ Q só é verdadeira quando P e Q são verdadeiras.'],['Disjunção inclusiva: basta um','P ∨ Q é verdadeira com uma ou com as duas proposições verdadeiras. Só é falsa quando ambas são falsas.'],['Negação: inverte um valor','¬P troca V por F e F por V. Ela atua sobre a proposição indicada pelos parênteses.']],
 'O “ou” lógico inclusivo permite os dois. Uma disjunção exclusiva exige exatamente um verdadeiro e precisa ser distinguida no enunciado.',
 'Se P é falsa e Q é verdadeira, quanto valem P ∧ Q, P ∨ Q e ¬Q?','Respectivamente F, V e F.');
mathVisual59('rlm:3/2','A condicional falha quando a promessa é quebrada',
 'Em P → Q, a única linha falsa é aquela em que P acontece e Q não. Compare com a bicondicional, que exige valores iguais.',
 mathTable59(['P','Q','P → Q','P ↔ Q'],[['V','V','V','V'],['V','F','F','F'],['F','V','V','F'],['F','F','V','V']]),
 [['Localize a linha proibida','“Se P, então Q” exclui P verdadeiro com Q falso. Se P for falso, a condicional é verdadeira na lógica proposicional.'],['Leia a coluna inteira','Uma fórmula sempre V é tautologia; sempre F, contradição; com V e F, contingência. A coluna P → Q tem três V e um F: é contingência.'],['Compare exemplos','P ∨ ¬P é sempre V; P ∧ ¬P é sempre F. A bicondicional P ↔ Q é V quando os valores coincidem.']],
 'Na lógica, uma condicional verdadeira não afirma que seu antecedente ocorreu nem estabelece, por si só, uma causa real.',
 'Uma tabela tem quatro linhas, três V e uma F no resultado. Como se classifica a fórmula?','Contingência, porque pode ser verdadeira ou falsa conforme a combinação de valores.');
mathVisual59('rlm:4/0','Negar “e” cria um “ou” entre as negações',
 'Para negar “P e Q”, basta que pelo menos uma das duas falhe. A tabela confirma que as duas últimas colunas são iguais.',
 mathTable59(['P','Q','¬(P ∧ Q)','¬P ∨ ¬Q'],[['V','V','F','F'],['V','F','V','V'],['F','V','V','V'],['F','F','V','V']]),
 [['Negue o conjunto da afirmação','“O relatório é completo e correto” falha quando é incompleto, incorreto ou ambos.'],['Troque o conectivo e negue as partes','¬(P ∧ Q) equivale a ¬P ∨ ¬Q. Pela outra lei de De Morgan, ¬(P ∨ Q) equivale a ¬P ∧ ¬Q.'],['Respeite o alcance','¬¬P equivale a P. Use parênteses para mostrar exatamente qual proposição está sendo negada.']],
 'Negar apenas cada parte e manter o mesmo conectivo não produz a negação da afirmação original.',
 'Como negar “Ana dirige ou Bruno dirige”, com “ou” inclusivo?','Ana não dirige e Bruno não dirige. Para o “ou” ser falso, as duas possibilidades devem falhar.');
mathVisual59('rlm:4/1','Equivalência e negação têm funções diferentes',
 'Compare três formas ligadas a “Se há aprovação, há liberação”. P = aprovação; Q = liberação.',
 mathTable59(['Forma','Expressão','Significado'],[['Original','P → Q','Se P, então Q'],['Equivalente','¬Q → ¬P','Sem Q, não pode haver P'],['Equivalente','¬P ∨ Q','Ou P não ocorre, ou Q ocorre'],['Negação','P ∧ ¬Q','P ocorre, mas Q falha']]),
 [['Veja o cenário que a regra exclui','A regra proíbe aprovação sem liberação. Por isso esse cenário é sua negação.'],['Inverta e negue para a contrapositiva','Se não houve liberação, não houve aprovação: ¬Q → ¬P preserva o sentido lógico.'],['Distinga a recíproca','“Se há liberação, há aprovação” é Q → P e não decorre automaticamente de P → Q.']],
 'A contrapositiva é equivalente à original; a recíproca e a inversa, em geral, não são.',
 'Qual é a negação de “Se chove, a rua molha”?','Chove e a rua não molha: P ∧ ¬Q.');
mathVisual59('rlm:4/2','Um contraexemplo derruba uma afirmação universal',
 'Se a afirmação é “Todos os equipamentos passaram”, um único equipamento que não passou basta para negá-la.',
 {type:'dots',labels:['Passou','Passou','Não passou','Passou','Passou'],caption:'Há pelo menos uma falha. Assim, “todos passaram” é falso, mesmo que a maioria tenha passado.'},
 [['Identifique o quantificador','“Todos” exige que cada elemento do domínio satisfaça a propriedade.'],['Construa a negação mínima','Negar “todos passaram” significa “pelo menos um não passou”. Não exige que todos tenham falhado.'],['Compare os outros casos','Negar “algum passou” dá “nenhum passou”. Negar “nenhum passou” dá “algum passou”, mantendo o mesmo domínio.']],
 '“Nem todos” não significa “nenhum”. Uma única exceção já torna falsa a afirmação universal.',
 'Como negar “Todos os candidatos entregaram o documento”?','Pelo menos um candidato não entregou o documento.');
mathVisual59('rlm:5/0','Um contraexemplo testa a validade',
 'Considere o argumento: “Se estudo, sou aprovado. Fui aprovado. Logo, estudei”. Ele permite a combinação abaixo.',
 mathTable59(['Elemento','Valor no contraexemplo'],[['P · estudei','F'],['Q · fui aprovado','V'],['Premissa P → Q','V'],['Premissa Q','V'],['Conclusão P','F']]),
 [['Mantenha todas as premissas verdadeiras','Com P falso e Q verdadeiro, P → Q é verdadeiro e Q também.'],['Observe a conclusão','P é falso. Assim existe um caso com premissas verdadeiras e conclusão falsa.'],['Conclua sobre a forma','Esse caso basta para mostrar invalidade. Validade exige que nenhuma combinação permita essa quebra.']],
 'Um argumento inválido pode ter uma conclusão verdadeira em um caso real. O problema é ela não estar garantida pelas premissas.',
 'Premissas verdadeiras e conclusão falsa podem ocorrer em um argumento válido?','Não. Essa combinação é justamente o que a validade exclui.');
mathVisual59('rlm:5/1','Modus tollens elimina a origem de uma consequência necessária',
 'Se aprovação implica liberação, a ausência de liberação impede a aprovação.',
 mathFlow59(['P → Q','Se aprovado, então liberado'],['¬Q','Não foi liberado'],['∴ ¬P','Logo, não foi aprovado']),
 [['Assuma P para testar','Se a pessoa tivesse sido aprovada, a primeira premissa exigiria sua liberação.'],['Compare com a segunda premissa','Ela não foi liberada. Manter P produziria contradição com a consequência exigida.'],['Rejeite P','Conclua ¬P. Já P → Q e Q não autorizam P: outras condições poderiam levar a Q.']],
 'Negar o antecedente (¬P) não permite concluir ¬Q. A consequência pode ocorrer por outra condição.',
 'Se há pane, o alarme toca. O alarme não tocou. O que decorre dessas premissas?','Não houve pane. É modus tollens: P → Q; ¬Q; portanto ¬P.');
mathVisual59('rlm:5/2','Uma interseção fora de A é um contraexemplo',
 'Todo A é B. Algum B é C. A figura mostra que esse “algum” pode estar fora de A; logo, não é obrigatório que algum A seja C.',
 {type:'vennArgument'},
 [['Leia a inclusão','A está inteiramente dentro de B: todo elemento de A também pertence a B.'],['Posicione o elemento exigido','O ponto • está em B e em C, mas fora de A. Isso satisfaz “algum B é C”.'],['Teste a conclusão','Nesta disposição A e C não se encontram. Portanto “algum A é C” não é consequência necessária das premissas.']],
 '“Algum B” não identifica automaticamente um elemento de A. A inclusão não pode ser invertida.',
 'Todo A é B e todo B é C. É possível concluir que todo A é C?','Sim. A inclusão se encadeia: A está dentro de B, que está dentro de C.');
mathVisual59('rlm:6/0','A interseção entra nas duas contagens',
 'Em um grupo de 80 pessoas, 45 estudam A, 35 estudam B e 15 estudam ambos. Os números da figura são as regiões exclusivas.',
 {type:'vennCount'},
 [['Separe a região comum','Somente A: 45 − 15 = 30. Somente B: 35 − 15 = 20.'],['Some sem repetir pessoas','União: 30 + 15 + 20 = 65. É o mesmo que 45 + 35 − 15.'],['Complete o universo','Nenhum: 80 − 65 = 15. Exatamente um: 30 + 20 = 50.']],
 'A união inclui quem está nos dois conjuntos. “Exatamente um” exclui a interseção.',
 'Em 50 pessoas, 28 estudam A, 20 estudam B e 8 ambos. Quantas não estudam nenhum?','União = 28 + 20 − 8 = 40. Nenhum = 50 − 40 = 10.');
mathVisual59('rlm:6/1','As diferenças revelam o padrão proposto',
 'Na sequência 2, 5, 10, 17, as diferenças sucessivas são ímpares que aumentam de dois em dois.',
 mathFlow59(['2','Termo inicial'],['5','+ 3'],['10','+ 5'],['17','+ 7'],['26','+ 9']),
 [['Compare termos vizinhos','5 − 2 = 3; 10 − 5 = 5; 17 − 10 = 7. A diferença não é constante: não é uma PA.'],['Explicite a hipótese','Continuando o padrão de diferenças 3, 5, 7, 9, o próximo termo é 17 + 9 = 26.'],['Confira outra representação','Para n = 1, 2, 3, …, a regra aₙ = n² + 1 gera os termos mostrados e produz a₅ = 26.']],
 'Uma lista finita admite várias continuações. A resposta depende do padrão informado ou do critério justificável no contexto da questão.',
 'Sob a regra “somar os ímpares consecutivos 3, 5, 7, …”, qual termo vem depois de 26?','O incremento seguinte é 11; 26 + 11 = 37.');
mathVisual59('rlm:6/2','Do primeiro ao décimo termo há nove avanços',
 'Em uma PA com primeiro termo 7 e razão 4, cada passagem acrescenta quatro.',
 mathFlow59(['a₁ = 7','0 avanços'],['a₂ = 11','1 avanço'],['a₃ = 15','2 avanços'],['a₁₀ = 43','9 avanços']),
 [['Conte os intervalos','Entre as posições 1 e n existem n − 1 passagens. Por isso aₙ = a₁ + (n − 1)r.'],['Calcule o décimo termo','a₁₀ = 7 + 9 × 4 = 43. Multiplicar a razão por 10 contaria um avanço extra.'],['Visualize a soma por pares','7 + 43 = 50; 11 + 39 = 50, e assim por diante. Cinco pares dão S₁₀ = 250. Em geral, Sₙ = n(a₁ + aₙ)/2.']],
 'A fórmula da PA exige diferença constante. Uma sequência com diferenças 3, 5, 7 não tem razão fixa.',
 'Na PA 3, 8, 13, …, qual é o sexto termo?','Razão 5; cinco avanços: a₆ = 3 + 5 × 5 = 28.');
mathVisual59('rlm:7/0','Cada posição é uma etapa de escolha',
 'Uma senha tem duas letras de A a D, seguidas por um algarismo. Há repetição permitida e zero pode ocupar a última posição.',
 mathFlow59(['1ª letra','4 escolhas'],['2ª letra','4 escolhas · pode repetir'],['Algarismo','10 escolhas · 0 a 9'],['160 senhas','4 × 4 × 10']),
 [['Defina um resultado','Cada senha completa combina uma escolha de cada posição.'],['Multiplique as etapas','Para cada primeira letra há quatro segundas e dez algarismos: 4 × 4 × 10 = 160.'],['Altere só a restrição necessária','Sem repetir letras, a segunda posição teria três escolhas: 4 × 3 × 10 = 120.']],
 'Multiplique etapas de uma mesma construção. Some alternativas disjuntas; se houver sobreposição, corrija a dupla contagem.',
 'Quantas senhas de dois algarismos distintos são possíveis se zero pode iniciar?','10 × 9 = 90. Se o primeiro não pudesse ser zero, seriam 9 × 9 = 81.');
mathVisual59('rlm:7/1','Trocar a ordem pode ou não criar um novo resultado',
 'A escolha de Ana, Bia e Caio para uma comissão é uma só, mesmo que os nomes sejam listados em ordens diferentes.',
 mathTable59(['Sem cargos: mesmo grupo','Com cargos: atribuições diferentes'],[['Ana · Bia · Caio','Ana preside; Bia é vice; Caio é secretário'],['Bia · Ana · Caio','Bia preside; Ana é vice; Caio é secretário'],['As 3! = 6 ordens contam uma comissão','Cada ordem define uma atribuição']]),
 [['Conte as escolhas ordenadas','Para três posições entre seis pessoas: 6 × 5 × 4 = 120.'],['Remova as repetições se não houver cargos','Cada trio foi contado 3! = 6 vezes. Comissões: 120/6 = 20, isto é, C(6,3).'],['Escolha o modelo pelo resultado','Arranjo: selecionar e ordenar parte dos elementos. Permutação simples: ordenar todos os elementos distintos. Combinação: selecionar sem considerar a ordem.']],
 'Não escolha a fórmula apenas pela palavra “grupo”. Verifique se uma troca de posição muda o resultado contado.',
 'Quantas duplas sem cargos podem ser escolhidas entre cinco pessoas?','5 × 4 = 20 escolhas ordenadas; cada dupla aparece duas vezes. Logo, 20/2 = 10.');
mathVisual59('rlm:7/2','O complemento pode ser o caminho mais curto',
 'Duas moedas honestas e independentes produzem quatro resultados equiprováveis. C = cara; K = coroa.',
 mathTable59(['1ª moeda','2ª moeda','Ao menos uma cara?'],[['C','C','Sim'],['C','K','Sim'],['K','C','Sim'],['K','K','Não · complemento']]),
 [['Defina o espaço amostral','Os pares CC, CK, KC e KK têm probabilidade 1/4 cada.'],['Conte o evento','“Ao menos uma cara” inclui uma ou duas caras: três resultados, probabilidade 3/4.'],['Confira pelo complemento','O único caso excluído é nenhuma cara: KK, com 1/4. Logo, 1 − 1/4 = 3/4.']],
 '“Ao menos uma” inclui o caso com duas. Contar casos por divisão simples exige resultados equiprováveis.',
 'Qual é a probabilidade de ao menos uma cara em três moedas honestas independentes?','O complemento é KKK, com (1/2)³ = 1/8. Portanto, 1 − 1/8 = 7/8.');
mathVisual59('rlm:7/3','Sem reposição, a segunda chance depende da primeira',
 'Uma urna contém quatro bolas verdes e duas brancas. Para tirar duas verdes, acompanhe o ramo verde → verde.',
 mathFlow59(['4 verdes · 2 brancas','6 bolas antes da retirada'],['1ª verde: 4/6','Uma verde sai da urna'],['3 verdes · 2 brancas','5 bolas restantes'],['2ª verde: 3/5','Probabilidade condicionada']),
 [['Atualize a urna','Após uma verde sair, restam três verdes entre cinco bolas. Mudam numerador e denominador.'],['Multiplique ao longo do ramo','P(duas verdes) = P(1ª verde) × P(2ª verde | 1ª verde) = (4/6) × (3/5) = 2/5.'],['Compare com reposição','Se a bola voltasse antes da segunda retirada, seriam 4 verdes em 6 novamente. Nesse caso, a chance das duas seria (4/6)² = 4/9.']],
 'Sem reposição, as retiradas não são independentes. Não reutilize automaticamente a probabilidade inicial.',
 'Uma urna tem três bolas azuis e duas vermelhas. Qual a chance de duas azuis sem reposição?','(3/5) × (2/4) = 6/20 = 3/10. Após a primeira azul, restam duas azuis entre quatro bolas.');

function renderMathDiagram59(d) {
 const e=escapeHtml;
 if(d.type==='quadratic') return '<figure class="math-plot"><svg viewBox="0 0 400 230" role="img" aria-label="Gráfico de y = x² − 7x + 12 em torno das raízes: parábola voltada para cima, cruzando y = 0 em x = 3 e x = 4. Escalas horizontal e vertical distintas."><line x1="25" y1="135" x2="380" y2="135"/><path class="math-curve" d="M 50 15 Q 200 285 350 15"/><circle cx="150" cy="135" r="5"/><circle cx="250" cy="135" r="5"/><text x="150" y="160">3</text><text x="250" y="160">4</text><text x="375" y="125">x</text><text x="45" y="125">y = 0</text><text x="200" y="210">y = x² − 7x + 12</text></svg><figcaption>As raízes são os valores de x onde a curva cruza a linha y = 0. Entre 3 e 4, a curva fica abaixo dessa linha. Escalas dos eixos distintas; recorte em torno das raízes.</figcaption></figure>';
 if(d.type==='signs') return '<figure class="math-plot"><svg viewBox="0 0 400 110" role="img" aria-label="Reta real com solução entre 3 e 4. Círculos abertos excluem as duas extremidades."><line x1="20" y1="45" x2="380" y2="45"/><line class="math-interval" x1="150" y1="45" x2="250" y2="45"/><circle class="math-open" cx="150" cy="45" r="7"/><circle class="math-open" cx="250" cy="45" r="7"/><text x="150" y="78">3</text><text x="250" y="78">4</text><text x="200" y="103">3 &lt; x &lt; 4</text></svg><figcaption>Círculos abertos: os extremos não pertencem à solução.</figcaption></figure>'+renderMathDiagram59({...d,type:'table'});
 if(d.type==='flow') return '<ol class="math-flow">'+d.items.map(([value,label])=>'<li><strong>'+e(value)+'</strong><span>'+e(label)+'</span></li>').join('')+'</ol>';
 if(d.type==='table') return '<div class="math-table-wrap" role="region" aria-label="Quadro do exemplo" tabindex="0"><table class="math-table"><thead><tr>'+d.headers.map(h=>'<th scope="col">'+e(h)+'</th>').join('')+'</tr></thead><tbody>'+d.rows.map(row=>'<tr>'+row.map((v,i)=>i===0?'<th scope="row">'+e(v)+'</th>':'<td>'+e(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 if(d.type==='fraction') return '<div class="math-fractions">'+d.rows.map(([label,n,total])=>'<div><strong>'+e(label)+'</strong><div class="math-fraction-bar" aria-hidden="true" style="--parts:'+total+'">'+Array.from({length:total},(_,i)=>'<span class="'+(i<n?'filled':'')+'"></span>').join('')+'</div></div>').join('')+'</div>';
 if(d.type==='dots') return '<figure class="math-dots"><div>'+d.labels.map((label,i)=>'<span><b aria-hidden="true">'+(i===2?'×':'✓')+'</b>'+e(label)+'</span>').join('')+'</div><figcaption>'+e(d.caption)+'</figcaption></figure>';
 const count=d.type==='vennCount';
 const desc=count?'Universo de 80 pessoas: somente A tem 30, ambos têm 15, somente B tem 20 e fora dos dois há 15.':'A está dentro de B. C cruza B sem tocar A. O ponto está na interseção de B e C, fora de A. As áreas são ilustrativas.';
 return '<figure class="math-venn"><svg viewBox="0 0 400 220" role="img" aria-label="'+e(desc)+'"><rect class="math-universe" x="4" y="4" width="392" height="212" rx="12"/>'+(count?'<ellipse class="math-set" cx="157" cy="108" rx="105" ry="77"/><ellipse class="math-set math-set-other" cx="247" cy="108" rx="105" ry="77"/><text x="95" y="57">A</text><text x="300" y="57">B</text><text x="117" y="117">30</text><text x="202" y="117">15</text><text x="285" y="117">20</text><text x="70" y="204">Nenhum: 15</text>':'<ellipse class="math-set" cx="157" cy="108" rx="137" ry="95"/><ellipse class="math-set" cx="100" cy="112" rx="55" ry="53"/><ellipse class="math-set math-set-other" cx="312" cy="108" rx="75" ry="78"/><text x="100" y="120">A</text><text x="160" y="42">B</text><text x="335" y="120">C</text><text x="263" y="120">•</text>')+'</svg><figcaption>'+e(desc)+'</figcaption></figure>';
}
function renderMathVisual59(l,page) {
 const v=MATH_VISUAL_V59[l.id]?.[page];if(!v)return '';
 const e=escapeHtml;
 return '<section class="math-lab" aria-label="Explicação visual"><header><span class="kicker">ENTENDA VISUALMENTE</span><h3>'+e(v.title)+'</h3><p>'+e(v.intro)+'</p></header>'+renderMathDiagram59(v.diagram)+'<h4>Resolução comentada</h4><ol class="math-steps">'+v.steps.map(([title,text])=>'<li><strong>'+e(title)+'</strong><p>'+e(text)+'</p></li>').join('')+'</ol><aside class="math-warning"><strong>O detalhe que muda a resposta</strong><p>'+e(v.warning)+'</p></aside><div class="math-practice"><span class="kicker">AGORA É SUA VEZ</span><p>'+e(v.question)+'</p><details><summary>Conferir resposta e raciocínio</summary><p>'+e(v.answer)+'</p></details></div></section><h3 class="math-theory-title">Conceito e aprofundamento</h3>';
}
