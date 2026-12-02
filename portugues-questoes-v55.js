/* Questões autorais: o primeiro par informado contém a solução; a posição canônica é balanceada de forma determinística. */
const PORT_V55_QUESTION_COUNTS={};
function portQuestionV55(lessonId,chapter,stem,choices){
 const number=(PORT_V55_QUESTION_COUNTS[lessonId]||0)+1;PORT_V55_QUESTION_COUNTS[lessonId]=number;
 const correct=(number-1)%5,ordered=choices.slice(),right=ordered.shift();ordered.splice(correct,0,right);
 QUIZ_BANK.push({id:'v55-'+lessonId.replace(':','-')+'-'+number,cat:'port',topic:LESSONS[lessonId].title,lessonId,chapter,mode:'caso',q:stem,options:ordered.map(c=>c[0]),correct,explanations:ordered.map(c=>c[1]),source:'Aula '+LESSONS[lessonId].title+', capítulo '+(chapter+1)+'. Texto e questão autorais; referências na aula.'});
}
const P55=portQuestionV55;
P55('port:0',0,'Leia: “Desde a abertura do posto, parte dos atendimentos passou a ocorrer no bairro.” Qual afirmação é sustentada pelo trecho?',[
 ['Alguns atendimentos passaram a ocorrer no bairro após a abertura do posto.','“Parte” limita a quantidade e “desde” estabelece uma referência temporal; a alternativa conserva os dois elementos.'],
 ['Todos os atendimentos do município foram transferidos para o bairro.','“Parte” não equivale a “todos”; a transferência total não é informada.'],
 ['O novo posto é a única causa de redução das filas.','O texto não menciona filas nem comprova causalidade exclusiva.'],
 ['Nenhum atendimento ocorria no bairro antes da abertura.','O início de parte dos atendimentos nessa configuração não exclui outras formas de atendimento anteriores.'],
 ['O posto só atende moradores do próprio bairro.','O local dos atendimentos não informa uma restrição quanto à residência dos usuários.']]);
P55('port:0',0,'“Os testes reduziram o tempo médio de resposta, mas não eliminaram os atrasos.” Qual alternativa extrapola o texto?',[
 ['Depois dos testes, nenhum atendimento apresentou atraso.','A frase afirma que os atrasos não foram eliminados; a alternativa transforma redução da média em ausência total de atrasos.'],
 ['O tempo médio de resposta caiu com os testes.','Essa é a informação central da primeira oração, sem generalização indevida.'],
 ['Ainda ocorreram atrasos após os testes.','A expressão “não eliminaram” sustenta a permanência de atrasos.'],
 ['Redução da média e eliminação de atrasos são resultados diferentes.','A oposição entre as orações evidencia justamente essa distinção.'],
 ['A melhora registrada não foi suficiente para acabar com os atrasos.','A formulação preserva a melhora e o limite explicitamente apresentado no trecho.']]);
P55('port:0',1,'“A manutenção deve ser periódica. Equipamentos sem revisão acumulam falhas e interrompem o serviço.” A relação entre as frases é:',[
 ['Uma recomendação seguida de uma razão que a sustenta.','A primeira defende periodicidade; a segunda apresenta um problema que justifica essa medida.'],
 ['Um fato comprovado seguido de uma correção desse mesmo fato.','A segunda frase não corrige nem nega a necessidade apresentada na primeira.'],
 ['Duas instruções sobre a ordem exata de execução da manutenção.','Não há etapas ou ordem operacional; há uma posição e sua justificativa.'],
 ['Uma conclusão seguida da definição técnica de “periodicidade”.','A segunda não define periodicidade: descreve um risco associado à ausência de revisão.'],
 ['Uma narrativa em que os acontecimentos são situados em horários específicos.','O trecho argumenta de modo geral, sem narrar uma sequência datada.']]);
P55('port:0',1,'Um artigo trata do transporte coletivo e defende que a integração tarifária facilita o acesso ao serviço. Nesse caso, tema e tese são, respectivamente:',[
 ['Transporte coletivo; a integração tarifária facilita o acesso.','O primeiro nomeia o assunto; o segundo formula a posição defendida sobre ele.'],
 ['Integração tarifária facilita o acesso; transporte coletivo.','A ordem foi invertida: uma proposição defendida não é apenas o rótulo do assunto.'],
 ['Transporte coletivo; qualquer dado estatístico citado no artigo.','Um dado pode sustentar a tese, mas não substitui a posição efetivamente defendida.'],
 ['A conclusão do último parágrafo; o título, obrigatoriamente.','Tema e tese dependem do conteúdo e da função, não de posições fixas no texto.'],
 ['O autor do artigo; os passageiros mencionados.','Pessoas citadas não correspondem, nessa descrição, ao assunto geral e à posição defendida.']]);
P55('port:0',2,'“A inspeção voltou a ocorrer às segundas-feiras.” Que informação é pressuposta por “voltou a”?',[
 ['A inspeção já ocorrera às segundas-feiras em momento anterior.','“Voltou a” apresenta a prática como retomada, pressupondo uma ocorrência anterior nessa configuração.'],
 ['A inspeção nunca ocorrera antes.','A ausência de ocorrência anterior é incompatível com a ideia de retomada.'],
 ['A inspeção ocorrerá diariamente a partir de agora.','A frase indica segunda-feira, sem ampliar a frequência para todos os dias.'],
 ['A mudança decorreu de ordem judicial.','O trecho não apresenta a causa institucional da retomada.'],
 ['Todas as inspeções anteriores foram inválidas.','A expressão temporal não atribui validade ou invalidade aos atos anteriores.']]);
P55('port:0',2,'Leia: “O motorista afirmou que o sinal estava apagado. O relatório não confirma essa condição.” Assinale a leitura correta.',[
 ['O relatório registra uma declaração sem a apresentar como confirmação própria.','A atribuição ao motorista e a ressalva sobre a confirmação precisam ser mantidas juntas.'],
 ['O relatório confirma que o sinal estava apagado.','A segunda frase nega expressamente a existência dessa confirmação.'],
 ['O relatório demonstra que o motorista mentiu.','Ausência de confirmação não comprova falsidade da declaração.'],
 ['O redator presenciou o sinal apagado.','O trecho atribui a informação ao motorista, sem informar observação direta do redator.'],
 ['O sinal foi reparado antes da chegada do motorista.','Não há informação sobre reparo nem sobre esse encadeamento temporal.']]);
P55('port:0',3,'Qual reescrita preserva “O acesso poderá ser interrompido durante a vistoria”?',[
 ['É possível que o acesso seja interrompido enquanto ocorrer a vistoria.','A possibilidade e o intervalo temporal permanecem; a interrupção não é apresentada como certa.'],
 ['O acesso será necessariamente interrompido antes da vistoria.','A frase troca possibilidade por certeza e “durante” por “antes”.'],
 ['A vistoria foi cancelada porque o acesso foi interrompido.','Acrescenta cancelamento, causalidade e fatos passados que não aparecem no original.'],
 ['O acesso já foi interrompido para impedir a vistoria.','Transforma possibilidade futura em fato concluído e inventa uma finalidade.'],
 ['Somente após a vistoria o acesso poderá ser interrompido.','O intervalo foi deslocado de “durante” para “somente após”, alterando o sentido.']]);
P55('port:0',3,'“A equipe atenderá o pedido se houver disponibilidade.” Qual conclusão respeita a formulação?',[
 ['A disponibilidade é apresentada como condição para o atendimento.','A oração com “se” estabelece uma condição e não declara que ela já se realizou.'],
 ['O atendimento já foi executado.','O futuro condicionado não informa execução anterior.'],
 ['A disponibilidade foi verificada e confirmada.','A frase estabelece uma hipótese, sem afirmar sua confirmação.'],
 ['O atendimento ocorrerá mesmo sem disponibilidade.','Isso elimina a condição expressa pela oração com “se”.'],
 ['O pedido foi indeferido definitivamente.','Não há decisão de indeferimento no enunciado, apenas uma condição de atendimento.']]);
P55('port:0',0,'“O serviço atende moradores e visitantes.” Qual alternativa introduz uma restrição ausente?',[
 ['O serviço atende exclusivamente moradores.','“Exclusivamente” retira os visitantes, que são expressamente incluídos no texto.'],
 ['Visitantes também são atendidos.','A coordenação inclui os visitantes no conjunto de destinatários.'],
 ['Moradores estão entre as pessoas atendidas.','Essa leitura conserva uma das categorias mencionadas.'],
 ['O atendimento alcança as duas categorias indicadas.','A frase enumera moradores e visitantes sem excluir uma delas.'],
 ['O texto menciona moradores e visitantes como destinatários.','A alternativa apenas identifica os grupos explicitamente citados.']]);
P55('port:0',1,'Em um texto argumentativo, um exemplo concreto pode:',[
 ['Sustentar uma tese ao ilustrar uma razão pertinente ao que se defende.','A função depende do vínculo do exemplo com a posição defendida, não de sua mera presença.'],
 ['Substituir automaticamente qualquer tese, mesmo sem relação com o assunto.','Um exemplo precisa ser pertinente e não constitui, por si, a posição geral defendida.'],
 ['Transformar o texto inteiro em narrativa, independentemente de seu propósito.','Uma sequência narrativa pode integrar um texto cuja finalidade predominante é argumentar.'],
 ['Demonstrar obrigatoriamente uma regra universal apenas por ser concreto.','Um caso isolado não prova automaticamente uma generalização para todas as situações.'],
 ['Eliminar a necessidade de identificar quem sustenta a afirmação.','O leitor ainda deve distinguir a voz do autor de declarações ou exemplos atribuídos a terceiros.']]);

P55('port:1',0,'Um documento relata uma vistoria, descreve o espaço e recomenda reparos. A análise adequada é:',[
 ['O gênero pode ser relatório, com diferentes tipos de organização no mesmo documento.','Finalidade e circulação caracterizam o gênero; narração, descrição e recomendação podem coexistir.'],
 ['A presença de descrição impede que seja um relatório.','Relatórios podem descrever objetos e espaços necessários ao registro da atividade.'],
 ['Cada tipo textual exige um documento separado.','Um gênero pode combinar sequências de diferentes tipos sem perder sua identidade.'],
 ['A recomendação transforma todas as frases anteriores em ordens.','A função de um trecho não altera automaticamente a função dos demais.'],
 ['A palavra “vistoria” determina, sozinha, o gênero.','O gênero depende do uso, da finalidade e da organização, não de uma única palavra.']]);
P55('port:1',0,'No aviso “Aguarde a chamada e apresente o documento ao atendente”, predomina a intenção de:',[
 ['Orientar ações do destinatário.','As formas verbais indicam procedimentos esperados do leitor, característica da organização injuntiva.'],
 ['Narrar uma sequência que já ocorreu.','As ações são orientadas ao destinatário, sem serem relatadas como fatos passados.'],
 ['Descrever características físicas do atendente.','Não são apresentadas características do profissional; são dadas instruções.'],
 ['Defender uma tese por meio de dados estatísticos.','O aviso não oferece dados nem constrói uma argumentação desse tipo.'],
 ['Expressar dúvida sobre a existência do documento.','O enunciado pede apresentação do documento, sem formular dúvida sobre sua existência.']]);
P55('port:1',1,'“A equipe encontrou o portão aberto. Uma vizinha declarou que ele estava fechado às 6h.” Qual reescrita mantém as fontes das informações?',[
 ['A abertura foi observada pela equipe; o fechamento às 6h foi relatado por uma vizinha.','A alternativa separa percepção direta e declaração de terceiro conforme o texto.'],
 ['A equipe observou o portão fechado às 6h.','O horário e o fechamento foram atribuídos à vizinha, não à percepção direta da equipe.'],
 ['A vizinha confirmou que a equipe abriu o portão.','O trecho não atribui a abertura à equipe nem apresenta essa confirmação.'],
 ['O relatório comprova quem abriu o portão.','O estado do portão não identifica o responsável pela abertura.'],
 ['A equipe constatou que o depoimento era falso.','O enunciado não informa apuração da veracidade do relato.']]);
P55('port:1',1,'Qual registro apresenta maior precisão sobre uma conduta observada?',[
 ['“Às 10h, a pessoa tentou abrir a porta três vezes e deixou o local.”','Horário e ações observáveis permitem compreender o que foi registrado sem substituir fatos por impressão vaga.'],
 ['“A pessoa tinha uma atitude muito suspeita.”','O julgamento é vago e não descreve quais ações sustentariam essa avaliação.'],
 ['“A pessoa certamente pretendia cometer um delito.”','A certeza sobre intenção não decorre, por si, de observação externa não especificada.'],
 ['“A pessoa era esquisita, como já se esperava.”','A formulação combina juízo subjetivo e expectativa sem descrever a conduta.'],
 ['“A pessoa agiu mal durante algum tempo.”','Não esclarece a ação, o horário ou o critério da avaliação.']]);
P55('port:1',2,'Um ofício diz: “Encaminho os documentos para análise e solicito resposta até sexta-feira.” Qual é sua finalidade expressa?',[
 ['Encaminhar documentos e solicitar resposta dentro do prazo indicado.','Os dois verbos explicitam as ações comunicativas; nenhuma delas equivale a aprovar os documentos.'],
 ['Comunicar que a análise foi concluída e aprovada.','O texto encaminha para análise; não informa que ela já terminou.'],
 ['Confirmar que a resposta foi recebida na sexta-feira anterior.','O prazo é pedido para a resposta, sem declaração de recebimento passado.'],
 ['Determinar a destruição dos documentos após a análise.','O texto pede análise e resposta; não determina destruição dos documentos em nenhum momento.'],
 ['Informar que o destinatário recusou o pedido.','A recusa não é mencionada; a mensagem contém uma solicitação.']]);
P55('port:1',2,'Sobre a utilização do Manual de Redação da Presidência em um órgão municipal, é adequado afirmar:',[
 ['Ele pode servir de referência linguística; sua aplicação como padrão local obrigatório depende das normas pertinentes.','A referência federal não prova, por si, a existência de obrigação municipal específica.'],
 ['Todas as suas regras de organização são automaticamente normas municipais.','Não se deve inferir obrigatoriedade local apenas da existência de um manual federal.'],
 ['Um e-mail oficial dispensa clareza porque não é documento em papel.','O suporte não afasta a necessidade de compreender finalidade e informação transmitida.'],
 ['A finalidade de um ofício é sempre idêntica à de qualquer relatório.','Encaminhar, solicitar, informar e relatar são funções distintas conforme o contexto.'],
 ['Usar um modelo formal permite omitir o assunto comunicado.','A padronização não substitui os dados necessários para entender a mensagem.']]);
P55('port:1',3,'Qual redução mantém integralmente o conteúdo de “Venho por meio desta informar que a entrega ocorrerá às 16h”?',[
 ['“Informo que a entrega ocorrerá às 16h.”','A fórmula introdutória redundante foi retirada, preservando a ação comunicada e o horário.'],
 ['“A entrega ocorreu às 16h.”','O futuro foi convertido em passado, alterando a informação temporal.'],
 ['“Informo que a entrega foi cancelada.”','A alternativa substitui a ocorrência anunciada por cancelamento.'],
 ['“A entrega talvez ocorra em outro dia.”','Introduz dúvida e altera o momento, sem apoio no original.'],
 ['“Informo que a entrega ocorrerá.”','Embora concisa, omite o horário e não mantém integralmente o conteúdo solicitado.']]);
P55('port:1',3,'Na comunicação oficial, formalidade se relaciona principalmente a:',[
 ['Adequação ao contexto, à norma-padrão e à finalidade da mensagem.','Formalidade envolve adequação e precisão; não depende de palavras raras ou períodos excessivamente longos.'],
 ['Aumento do número de palavras independentemente da informação.','Extensão não é critério de adequação; excesso pode comprometer clareza e concisão.'],
 ['Substituição de dados por elogios ao destinatário.','Elogios não substituem informações necessárias à finalidade pública do documento.'],
 ['Uso obrigatório de expressões cujo sentido o leitor desconhece.','A linguagem deve ser compreensível; obscuridade não é requisito de formalidade.'],
 ['Ausência de qualquer responsabilidade pela precisão dos relatos.','Formalidade é compatível com rigor e não dispensa atribuir corretamente as informações.']]);
P55('port:1',1,'Um relatório informa: “Não foi possível identificar o horário da falha.” Qual edição altera indevidamente o conteúdo?',[
 ['“A falha ocorreu às 7h.”','A edição fornece um horário que o relatório declarou não ter identificado.'],
 ['“O horário da falha não pôde ser identificado.”','A voz passiva conserva a impossibilidade de identificar o horário.'],
 ['“A identificação do horário da falha não foi possível.”','A nominalização mantém a mesma limitação informacional.'],
 ['“Não se conseguiu identificar o horário da falha.”','A formulação mantém a ausência de identificação, sem acrescentar horário.'],
 ['“O relatório registra que não foi possível identificar o horário da falha.”','A atribuição explicita a fonte, conservando a informação principal.']]);
P55('port:1',2,'A resposta “Acusamos o recebimento de sua solicitação” permite concluir que:',[
 ['O órgão informa ter recebido a solicitação.','A mensagem confirma recebimento, sem declarar análise, deferimento ou execução.'],
 ['A solicitação foi atendida integralmente.','Receber um pedido não equivale a executar o que ele pede.'],
 ['O pedido foi negado definitivamente.','A confirmação de recebimento não informa decisão favorável ou desfavorável sobre o pedido.'],
 ['A providência solicitada já foi concluída.','O término da providência não é informado por essa confirmação.'],
 ['Todas as informações apresentadas foram verificadas.','O recebimento não comprova verificação do conteúdo.']]);
P55('port:2',0,'Em “Os três relatórios completos chegaram”, as palavras “três” e “completos” são, respectivamente:',[
 ['Numeral e adjetivo.','“Três” quantifica os relatórios; “completos” atribui uma característica ao substantivo.'],
 ['Artigo e substantivo.','O artigo é “os”; o substantivo central é “relatórios”.'],
 ['Pronome e advérbio.','“Três” expressa número e “completos” varia com o nome, sem modificar verbo ou adjetivo.'],
 ['Adjetivo e verbo.','A primeira palavra indica quantidade exata; a segunda não expressa processo verbal.'],
 ['Preposição e conjunção.','Nenhuma dessas duas palavras funciona como ligação entre termos ou orações nesse uso.']]);
P55('port:2',0,'Compare “o plantonista chegou” e “o agente plantonista chegou”. A palavra “plantonista” funciona, respectivamente, como:',[
 ['Substantivo e adjetivo.','No primeiro caso, nomeia a pessoa; no segundo, caracteriza o substantivo “agente”.'],
 ['Adjetivo em ambos os casos, porque a forma não mudou.','A classe no contexto pode mudar mesmo quando a grafia é idêntica.'],
 ['Verbo e substantivo.','Não há flexão nem emprego verbal de “plantonista” na primeira oração.'],
 ['Artigo e pronome.','A determinação é feita por “o”; “plantonista” não retoma um antecedente como pronome.'],
 ['Advérbio em ambos os casos, por indicar circunstância.','A palavra nomeia ou caracteriza a pessoa, sem indicar circunstância do verbo.']]);
P55('port:2',1,'Em “As salas estavam muito limpas”, “muito” é:',[
 ['Advérbio que intensifica o adjetivo e permanece invariável.','O alvo da intensidade é “limpas”; “muito” não quantifica diretamente o substantivo.'],
 ['Adjetivo que deveria concordar com “salas”.','A intensidade recai sobre a característica, não sobre a quantidade de salas.'],
 ['Pronome que substitui o nome “salas”.','O nome está expresso e “muito” não o substitui nesse uso.'],
 ['Numeral que informa a quantidade exata de salas.','Intensidade não fornece quantidade exata de elementos.'],
 ['Conjunção que liga duas orações.','O termo não conecta orações e não há segunda oração a ligar.']]);
P55('port:2',1,'Em qual alternativa “que” retoma um nome anterior, funcionando como pronome relativo?',[
 ['“Li o comunicado que chegou hoje.”','“Que” retoma “comunicado” e introduz uma oração que o caracteriza.'],
 ['“A chefe afirmou que chegaria hoje.”','A oração completa “afirmou”; esse “que” não retoma um substantivo anterior.'],
 ['“É necessário que todos aguardem.”','A oração é substantiva e funciona como sujeito; “que” não retoma um nome.'],
 ['“Espero que o sistema funcione.”','O trecho iniciado por “que” completa o verbo “espero”, sem antecedente nominal.'],
 ['“Solicitou que a equipe aguardasse.”','A oração exprime o conteúdo solicitado; não caracteriza um nome retomado.']]);
P55('port:2',2,'“Quando o turno começou, a técnica já havia conferido os dados.” A forma “havia conferido” indica:',[
 ['Ação concluída antes do início do turno.','O mais-que-perfeito composto situa a conferência antes de outro fato passado, “começou”.'],
 ['Ação posterior ao início do turno, necessariamente ainda futura.','O trecho apresenta anterioridade em relação a um fato passado, não um futuro necessário.'],
 ['Ordem para que a técnica confira os dados.','A construção é narrativa e não apresenta forma de comando.'],
 ['Hipótese sem relação temporal com o início do turno.','A expressão “quando” e o “já” estabelecem a referência temporal entre os fatos.'],
 ['Conferência em curso, sem informação sobre conclusão anterior.','“Havia conferido” apresenta conclusão anterior, diferente de “conferia”.']]);
P55('port:2',2,'Em “Durante aquele mês, o supervisor verificava os registros diariamente”, o imperfeito “verificava” apresenta:',[
 ['Uma prática habitual no período passado indicado.','“Diariamente” e a referência ao mês sustentam o valor de hábito passado.'],
 ['Uma ação futura posterior ao momento da fala.','O tempo e o contexto situam a prática no passado, não no futuro.'],
 ['Uma obrigação formal dirigida ao leitor.','A frase relata uma prática; não formula uma ordem ao destinatário.'],
 ['Uma ação necessariamente única e pontual.','O marcador “diariamente” indica repetição e afasta essa leitura de ocorrência única.'],
 ['Uma anterioridade marcada por mais-que-perfeito composto.','A forma é imperfeito simples; não contém auxiliar mais particípio.']]);
P55('port:2',3,'Assinale a correlação adequada à hipótese apresentada.',[
 ['“Se houvesse recursos, o setor ampliaria o atendimento.”','O imperfeito do subjuntivo combina com o futuro do pretérito na hipótese formulada.'],
 ['“Se haver recursos, o setor ampliará o atendimento.”','Na condição futura existencial, a forma apropriada é “se houver”, e não o infinitivo “haver”.'],
 ['“Se houvessem recursos, o setor ampliaria o atendimento.”','“Haver” existencial é impessoal e deve ficar no singular: “houvesse recursos”.'],
 ['“Se houverem recursos, o setor ampliará o atendimento.”','No sentido de existir, “haver” permanece singular, inclusive no futuro do subjuntivo.'],
 ['“Se houver recursos, o setor ampliariam o atendimento.”','“O setor” é singular e não admite o verbo “ampliariam” nessa concordância.']]);
P55('port:2',3,'Qual passiva mantém o sentido e o tempo de “A equipe organizou as pastas”?',[
 ['“As pastas foram organizadas pela equipe.”','O sujeito paciente é plural; auxiliar e particípio mantêm o passado e a concordância.'],
 ['“As pastas serão organizadas pela equipe.”','A forma “serão” desloca para o futuro uma ação apresentada como concluída no passado em “organizou”.'],
 ['“A equipe foi organizada pelas pastas.”','A alternativa inverte os papéis e atribui às pastas a organização da equipe.'],
 ['“As pastas foram organizada pela equipe.”','O particípio deve concordar com “pastas”: “organizadas”.'],
 ['“As pastas foi organizadas pela equipe.”','O auxiliar deve concordar com o sujeito plural: “foram”.']]);
P55('port:2',3,'No aviso “Por favor, mantenha o portão fechado”, a forma imperativa é empregada para:',[
 ['Solicitar uma conduta ao destinatário.','A forma orienta uma ação; “por favor” contribui para o tom de pedido.'],
 ['Afirmar que o portão sempre esteve fechado.','A frase solicita manutenção do estado, sem narrar toda a história do portão.'],
 ['Comprovar que a conduta já foi cumprida.','A orientação não garante, por si, execução posterior.'],
 ['Expressar uma hipótese no pretérito mais-que-perfeito.','O trecho contém orientação presente ao leitor, sem essa forma verbal passada.'],
 ['Descrever exclusivamente a cor do portão.','O enunciado trata de uma conduta, não de atributo cromático.']]);
P55('port:2',2,'Compare “o atendimento encerrou às 17h” e “o atendimento encerrava às 17h”. Sem outro contexto, a distinção mais adequada é:',[
 ['A primeira apresenta evento concluído; a segunda pode indicar rotina passada.','O perfeito apresenta a ocorrência como concluída; o imperfeito admite habitualidade conforme o contexto.'],
 ['A segunda necessariamente anuncia um horário futuro.','O imperfeito não é, nessa construção, anúncio necessário de futuro.'],
 ['As duas formas são sempre intercambiáveis em qualquer narrativa.','A escolha do aspecto interfere na leitura de evento concluído, duração ou hábito.'],
 ['A primeira contém subjuntivo e a segunda imperativo.','Ambas são formas do indicativo; não há comando nem subjuntivo nessas formas.'],
 ['A primeira afirma que o atendimento nunca mais será aberto.','A conclusão de um evento passado não implica fechamento definitivo.']]);

P55('port:3',0,'Em “Chegaram à unidade os materiais solicitados”, o sujeito e seu núcleo são:',[
 ['“Os materiais solicitados”; “materiais”.','O termo posposto é aquilo que chegou e controla a concordância plural.'],
 ['“À unidade”; “unidade”.','A expressão indica destino, sem constituir o sujeito que chegou.'],
 ['“Chegaram”; o próprio verbo.','O verbo integra o predicado; não é sujeito de si mesmo.'],
 ['“Solicitados”; apenas esse adjetivo.','“Solicitados” caracteriza “materiais”, que é o núcleo do grupo nominal.'],
 ['Não há sujeito porque o verbo está no início.','A posição inicial do verbo não o torna impessoal.']]);
P55('port:3',0,'“Revisamos os anexos antes do envio.” O sujeito é:',[
 ['Oculto, recuperável como “nós” pela forma verbal no contexto apresentado.','A desinência de primeira pessoa do plural permite recuperar o sujeito não expresso.'],
 ['“Os anexos”, por serem o termo imediatamente após o verbo.','Os anexos são o objeto da revisão, não quem a realiza na voz ativa.'],
 ['“Antes do envio”, por indicar quando ocorreu a ação.','A expressão é circunstancial e não controla a concordância do verbo.'],
 ['Inexistente, pois todo sujeito precisa estar escrito.','A norma admite sujeito oculto recuperável pela flexão e pelo contexto.'],
 ['“Envio”, porque é o último substantivo da frase.','A posição final e a classe de substantivo não bastam para caracterizar sujeito.']]);
P55('port:3',1,'Em “A servidora entregou o protocolo ao cidadão”, os complementos de “entregou” são:',[
 ['Objeto direto “o protocolo” e objeto indireto “ao cidadão”.','O primeiro designa o que foi entregue; o segundo, introduzido pela preposição exigida, indica o destinatário.'],
 ['Dois sujeitos, um de coisa e outro de pessoa.','A servidora é sujeito; os demais termos completam o verbo.'],
 ['Objeto indireto “o protocolo” e objeto direto “ao cidadão”.','A classificação foi invertida: “ao cidadão” tem a preposição exigida pelo verbo.'],
 ['Predicativo e vocativo, respectivamente.','Não há atribuição de característica nem chamamento nesses termos.'],
 ['Dois adjuntos de tempo.','Os complementos designam objeto entregue e destinatário, não momento da ação.']]);
P55('port:3',1,'Compare “o setor necessita de apoio” e “a necessidade de apoio cresceu”. “De apoio” completa, respectivamente:',[
 ['Um verbo e um substantivo.','“Necessita” é verbo; “necessidade” é nome. A relação com o termo regente diferencia os complementos.'],
 ['Dois verbos, porque a preposição é igual.','Na segunda oração, “de apoio” vincula-se ao substantivo “necessidade”.'],
 ['Dois sujeitos inexistentes.','O uso de preposição não indica ausência de sujeito nem transforma o complemento em sujeito.'],
 ['Um numeral e um advérbio.','Nenhum dos termos regentes indicados tem essas classes no contexto.'],
 ['Dois vocativos.','Não há chamamento; os termos preposicionados completam sentidos.']]);
P55('port:3',2,'Em “Senhores, a apresentação começará agora”, “Senhores” exerce função de:',[
 ['Vocativo.','O termo chama os destinatários; “a apresentação” é o sujeito de “começará”.'],
 ['Sujeito de “começará”.','O verbo se refere à apresentação, e não ao grupo chamado.'],
 ['Objeto direto.','O termo não completa a ação verbal; funciona como chamamento.'],
 ['Complemento nominal de “apresentação”.','Não há relação de complementação com esse substantivo.'],
 ['Adjunto adverbial de tempo.','A circunstância temporal é expressa por “agora”, não por “Senhores”.']]);
P55('port:3',2,'Em “Os fiscais permaneceram atentos”, “atentos” funciona como:',[
 ['Predicativo do sujeito.','A característica é atribuída aos fiscais por intermédio de “permaneceram”.'],
 ['Objeto direto de “permaneceram”.','O verbo liga o sujeito a uma característica, sem apresentar esse termo como objeto de ação.'],
 ['Vocativo isolado.','Não há chamamento aos fiscais por meio da palavra “atentos”.'],
 ['Adjunto adverbial invariável.','O termo é adjetivo e concorda com o sujeito plural.'],
 ['Conjunção que introduz nova oração.','Não há verbo nem oração introduzida pelo adjetivo.']]);
P55('port:3',3,'Em “Os dados foram conferidos; portanto, o envio foi autorizado”, o conectivo apresenta:',[
 ['Conclusão.','A autorização é apresentada como decorrente da conferência dos dados.'],
 ['Condição ainda não realizada.','O trecho não estabelece uma hipótese com “se”, mas uma conclusão.'],
 ['Alternância entre ações mutuamente excludentes.','As ações são relacionadas como fundamento e conclusão, sem escolha entre elas.'],
 ['Concessão a um obstáculo.','Não se afirma que a autorização ocorreu apesar da conferência.'],
 ['Finalidade da conferência, com resultado apenas pretendido.','A segunda oração apresenta autorização realizada, não apenas objetivo pretendido.']]);
P55('port:3',4,'Em “É indispensável que os registros sejam legíveis”, a oração iniciada por “que” tem valor:',[
 ['Substantivo e função de sujeito.','O que é indispensável? Que os registros sejam legíveis. A oração ocupa a função de sujeito.'],
 ['Adjetivo, retomando o nome “indispensável”.','“Indispensável” é adjetivo; a oração não é relativa com antecedente nominal.'],
 ['Adverbial de lugar.','A oração não localiza o fato; apresenta o conteúdo considerado indispensável.'],
 ['Coordenado adversativo.','A oração completa uma estrutura da principal, sem oposição entre coordenadas.'],
 ['Vocativo.','Uma oração subordinada substantiva não se torna chamamento nesse contexto.']]);
P55('port:3',4,'“Os pedidos que estavam completos foram encaminhados.” Sem vírgulas, a oração relativa:',[
 ['Restringe o conjunto aos pedidos que estavam completos.','A relativa seleciona os pedidos completos; o texto não afirma o envio de todos os pedidos existentes.'],
 ['Afirma necessariamente que todos os pedidos estavam completos.','Essa leitura generalizante seria favorecida por uma explicativa sobre o conjunto referido, não pela restritiva.'],
 ['Expressa a causa explícita de todos os pedidos estarem completos.','A oração caracteriza e delimita pedidos, sem explicar a causa de estarem completos.'],
 ['Funciona como vocativo dirigido aos pedidos.','Não há chamamento; há caracterização de um nome.'],
 ['Indica que nenhum pedido foi encaminhado.','A principal afirma encaminhamento do grupo delimitado.']]);
P55('port:3',4,'No trecho “Ao terminar o plantão, a equipe registrou os dados”, a oração reduzida estabelece, nesse contexto:',[
 ['Relação temporal, equivalente a “quando terminou o plantão”.','“Ao + infinitivo” situa o registro no momento de término do plantão nesse enunciado.'],
 ['Condição contrária ao fato, equivalente a “se não terminasse”.','A alternativa acrescenta negação e hipótese inexistentes no trecho.'],
 ['Concessão, equivalente a “embora não terminasse”.','O original não apresenta obstáculo nem nega o término.'],
 ['Comparação entre a equipe e o plantão.','Não há comparação de características ou graus entre esses elementos.'],
 ['Definição do significado de “dados”.','A oração situa temporalmente a ação; não define o substantivo.']]);
P55('port:4',0,'Assinale a frase adequada à concordância com o núcleo do sujeito.',[
 ['“A conferência dos documentos terminou cedo.”','O núcleo singular “conferência” controla “terminou”; “dos documentos” não altera essa relação.'],
 ['“A conferência dos documentos terminaram cedo.”','O plural do complemento não deve atrair o verbo cujo sujeito tem núcleo singular.'],
 ['“As conferências do documento terminou cedo.”','O sujeito tem núcleo plural “conferências”, exigindo “terminaram”.'],
 ['“O conjunto de fichas foram entregue.”','O núcleo é “conjunto”; na construção dada, a forma regular é “foi entregue”.'],
 ['“Os dados da conferência foi revisado.”','O núcleo plural “dados” exige “foram revisados”, com auxiliar e particípio no plural.']]);
P55('port:4',0,'Qual opção apresenta concordância correta com sujeito posposto?',[
 ['“Faltaram duas assinaturas no formulário.”','“Duas assinaturas” é sujeito plural de “faltaram”, mesmo vindo após o verbo.'],
 ['“Faltou duas assinaturas no formulário.”','“Faltar” é pessoal e deve concordar com o sujeito plural nessa construção.'],
 ['“Chegou ao posto os novos equipamentos.”','“Os novos equipamentos” é sujeito plural e exige “chegaram”.'],
 ['“Surgiu novas dúvidas na reunião.”','O sujeito posposto “novas dúvidas” requer a forma plural “surgiram”.'],
 ['“Restou muitos protocolos pendentes.”','“Muitos protocolos” controla o verbo pessoal, que deve ser “restaram”.']]);
P55('port:4',1,'Assinale a construção correta com “haver” no sentido de existir.',[
 ['“Pode haver alterações no cronograma.”','O verbo impessoal mantém o auxiliar no singular, apesar do complemento plural.'],
 ['“Podem haver alterações no cronograma.”','A impessoalidade de “haver” alcança o auxiliar: “pode haver”.'],
 ['“Houveram alterações no cronograma.”','No sentido de existir, “haver” permanece no singular: “houve”.'],
 ['“Haviam muitas alterações previstas.”','O emprego existencial exige “havia”, sem concordância com o complemento.'],
 ['“Devem haver novas alterações.”','A locução deve manter o singular: “deve haver novas alterações”.']]);
P55('port:4',1,'Qual substituição mantém correção e sentido de “Havia vários registros incompletos”?',[
 ['“Existiam vários registros incompletos.”','“Existir” é pessoal e passa ao plural para concordar com “vários registros”.'],
 ['“Existia vários registros incompletos.”','Na troca por verbo pessoal, a concordância deve ser ajustada ao sujeito plural.'],
 ['“Haviam vários registros incompletos.”','O plural viola a impessoalidade de “haver” com sentido existencial.'],
 ['“Faziam vários registros incompletos.”','Além da mudança de verbo e sentido, essa frase não conserva a informação existencial original.'],
 ['“Existirão vários registros incompletos.”','A frase pode ser gramatical, mas desloca a existência passada para o futuro.']]);
P55('port:4',1,'Assinale a frase adequada ao uso impessoal de “fazer”.',[
 ['“Deve fazer três meses desde a última atualização.”','“Fazer” indica tempo decorrido e mantém o auxiliar no singular.'],
 ['“Devem fazer três meses desde a última atualização.”','O plural é inadequado na locução com “fazer” impessoal.'],
 ['“Fazem três meses desde a última atualização.”','A duração transcorrida é expressa por “faz”, no singular.'],
 ['“Fizeram três meses desde a última atualização.”','Nessa construção temporal impessoal, não há sujeito plural que autorize “fizeram”.'],
 ['“Faziam três meses desde a última atualização.”','O verbo temporal impessoal permanece singular: “fazia”.']]);
P55('port:4',2,'Na norma-padrão, qual par está corretamente flexionado?',[
 ['“Arquivam-se protocolos”; “precisa-se de servidores”.','A primeira é passiva com sujeito plural; a segunda indetermina sujeito e conserva o singular.'],
 ['“Arquiva-se protocolos”; “precisam-se de servidores”.','A primeira exige plural com o sujeito paciente; a segunda exige singular na indeterminação.'],
 ['“Arquivam-se protocolos”; “precisam-se de servidores”.','A primeira está adequada, mas “precisar de” com sujeito indeterminado fica no singular.'],
 ['“Arquiva-se protocolos”; “precisa-se de servidores”.','A segunda está adequada; a primeira deve concordar com “protocolos”.'],
 ['“Arquivam-se protocolo”; “precisam-se de servidor”.','O sujeito singular da passiva pede “arquiva-se”; a indeterminação pede “precisa-se”.']]);
P55('port:4',2,'Em “Analisam-se solicitações”, o plural do verbo se explica porque:',[
 ['“Solicitações” é sujeito paciente e equivale a “solicitações são analisadas”.','A possibilidade de passiva analítica evidencia o sujeito paciente plural na construção.'],
 ['“Se” sempre exige verbo no plural.','A forma com “se” pode ter outros empregos, inclusive sujeito indeterminado com verbo singular.'],
 ['“Solicitações” é objeto indireto introduzido por preposição.','Não há preposição exigida; o termo é sujeito paciente na análise passiva.'],
 ['A oração é sem sujeito e impessoal.','A passiva possui sujeito, que controla o plural do verbo.'],
 ['O plural decorre apenas da posição do verbo antes do nome.','É a relação de concordância com o sujeito, não a simples ordem linear, que exige o plural.']]);
P55('port:4',3,'Assinale a concordância nominal correta.',[
 ['“As imagens seguem anexas ao relatório.”','“Anexas” é adjetivo e concorda com o substantivo feminino plural “imagens”.'],
 ['“As imagens seguem anexo ao relatório.”','Sem a locução “em anexo”, o adjetivo precisa concordar: “anexas”.'],
 ['“As imagens seguem anexos ao relatório.”','O gênero masculino é incompatível com o substantivo feminino “imagens”.'],
 ['“A imagem segue anexas ao relatório.”','“Imagem” é feminino singular e requer a forma “anexa”; não há substantivo plural que justifique “anexas”.'],
 ['“As imagens segue em anexo ao relatório.”','A locução “em anexo” é invariável, mas o verbo deve concordar: “seguem”.']]);
P55('port:4',3,'Qual frase distingue corretamente “meio” e “meia”?',[
 ['“A agente estava meio cansada após meia hora de trabalho.”','“Meio” intensifica o adjetivo e não varia; “meia” indica metade da unidade feminina “hora”.'],
 ['“A agente estava meia cansada após meia hora.”','O intensificador de “cansada” é advérbio invariável: “meio”.'],
 ['“A agente estava meio cansada após meio hora.”','A quantidade fracionária acompanha “hora” e exige feminino: “meia hora”.'],
 ['“As agentes estavam meias cansadas após meia hora.”','O advérbio não recebe plural nem feminino nessa função.'],
 ['“As agentes estava meio cansadas após meia hora.”','O sujeito plural requer “estavam”; a invariabilidade do advérbio não altera a concordância verbal.']]);
P55('port:4',3,'Assinale a frase correta.',[
 ['“Vossa Senhoria informou que as cópias estão bastante legíveis.”','O tratamento exige terceira pessoa; “bastante” intensifica o adjetivo e permanece invariável.'],
 ['“Vossa Senhoria informastes que as cópias estão bastante legíveis.”','O tratamento pede terceira pessoa, e não a forma de segunda pessoa do plural.'],
 ['“Vossa Senhoria informou que as cópias estão bastantes legíveis.”','Como intensificador de “legíveis”, “bastante” é invariável.'],
 ['“Vossa Senhoria informou que as cópias está bastante legível.”','O sujeito plural “cópias” exige “estão” e “legíveis”.'],
 ['“Vossa Senhoria informaram que a cópia está bastante legível.”','O tratamento singular não autoriza o plural “informaram”.']]);

P55('port:5',0,'Na regência formal tradicional, a frase que expressa corretamente a ideia de presenciar é:',[
 ['“O servidor assistiu à sessão.”','“Assistir”, no sentido de presenciar, rege “a”; com “a sessão”, ocorre a fusão indicada por crase.'],
 ['“O servidor assistiu a sessão”, com “a” apenas como artigo.','Nessa interpretação explicitada, falta a preposição exigida pelo verbo no registro pedido.'],
 ['“O servidor assistiu da sessão.”','“De” não é a preposição exigida nesse sentido.'],
 ['“O servidor assistiu pela sessão.”','A construção não corresponde à regência formal de presenciar uma sessão.'],
 ['“O servidor assistiu com a sessão.”','“Com” não introduz o complemento exigido nesse uso de “assistir”.']]);
P55('port:5',0,'Qual construção emprega adequadamente “aspirar” no sentido de desejar?',[
 ['“A candidata aspira ao cargo.”','No sentido de pretender ou desejar, a regência formal pede a preposição “a”.'],
 ['“A candidata aspira o cargo”, com objeto direto nesse sentido.','A construção direta está associada a outro sentido, como sorver o ar, na distinção normativa estudada.'],
 ['“A candidata aspira do cargo.”','O complemento de desejo não é introduzido por “de” nessa regência.'],
 ['“A candidata aspira pelo o cargo.”','A forma é inadequada tanto pela preposição escolhida quanto pela sequência “pelo o”.'],
 ['“A candidata aspira com o cargo.”','A preposição “com” não estabelece a relação de complemento pretendida.']]);
P55('port:5',0,'Assinale a construção adequada à regência de “preferir”.',[
 ['“Prefiro o atendimento presencial ao remoto.”','A comparação se organiza por “preferir algo a outra coisa”, com “a + o” em “ao”.'],
 ['“Prefiro mais o atendimento presencial do que o remoto.”','A construção formal estudada dispensa “mais” e usa “a”, não “do que”.'],
 ['“Prefiro o atendimento presencial do que o remoto.”','O segundo termo deve ser introduzido por “a” nessa regência.'],
 ['“Prefiro mais o atendimento presencial ao remoto.”','O verbo já exprime preferência; o intensificador comparativo “mais” é inadequado ao padrão solicitado.'],
 ['“Prefiro o atendimento presencial pelo remoto.”','“Pelo” não estabelece a comparação exigida pelo verbo.']]);
P55('port:5',1,'Complete na norma-padrão: “Este é o documento ___ a equipe necessita.”',[
 ['“de que”.','“Necessitar de” mantém a preposição antes do pronome relativo que retoma “documento”.'],
 ['“que”, sem preposição.','A omissão elimina a preposição exigida pelo verbo nessa construção.'],
 ['“a que”.','A preposição exigida por “necessitar”, no enunciado, é “de”.'],
 ['“ao qual”.','“Ao” contém a preposição “a”, diferente da exigida pelo verbo.'],
 ['“cujo”.','“Cujo” deve estabelecer posse e ligar-se ao possuído; não substitui “de que” nessa estrutura.']]);
P55('port:5',1,'Assinale o uso correto do relativo e da regência.',[
 ['“Esta é a orientação à qual me referi.”','“Referir-se a” exige preposição; a forma feminina “a qual” permite a fusão “à qual”.'],
 ['“Esta é a orientação à que me referi.”','Antes de “que” nessa estrutura há apenas preposição, sem artigo para formar crase.'],
 ['“Esta é a orientação de que me referi.”','A regência de “referir-se” pede “a”, não “de”.'],
 ['“Esta é a orientação cuja a chefe citou.”','“Cuja” não recebe artigo logo depois nem introduz posse adequadamente nessa oração.'],
 ['“Esta é a orientação o qual me referi.”','Faltam preposição e concordância do relativo com o antecedente feminino.']]);
P55('port:5',2,'Qual alternativa justifica a diferença em “visitou a unidade” e “retornou à unidade”?',[
 ['“Visitar” tem objeto direto; “retornar a” pede preposição, que se funde com o artigo feminino.','O nome feminino aparece nas duas frases, mas só a segunda reúne os dois elementos que formam crase.'],
 ['Todo substantivo feminino exige crase, e a primeira frase está errada.','A presença de nome feminino não cria automaticamente a preposição necessária.'],
 ['“Visitou” indica passado e verbos passados nunca admitem crase.','O tempo verbal não é o critério para presença de preposição e artigo.'],
 ['“Retornou” está no singular e por isso exige acento grave.','Número do verbo não determina a fusão entre preposição e artigo.'],
 ['A crase depende apenas de haver uma pausa na leitura.','O acento grave indica uma relação estrutural, e não uma pausa respiratória.']]);
P55('port:5',2,'Assinale o emprego correto do “a”.',[
 ['“O parecer se refere a normas antigas.”','O “a” singular precede um plural sem artigo; não se forma “às” nessa construção.'],
 ['“O parecer se refere à normas antigas.”','O artigo plural necessário seria “as”; a forma singular “à” não combina com esse plural.'],
 ['“A equipe começou à revisar o parecer.”','Não se emprega crase antes de verbo no infinitivo nessa estrutura.'],
 ['“O documento foi entregue à um servidor.”','O artigo indefinido masculino “um” não fornece o artigo feminino que formaria crase.'],
 ['“A equipe visitou à unidade.”','“Visitar” é transitivo direto nesse uso e não exige preposição “a”.']]);
P55('port:5',3,'Em “A observação se refere àquele documento”, o acento grave ocorre porque:',[
 ['A preposição exigida por “referir-se a” se funde com o “a” inicial de “aquele”.','A crase com demonstrativo pode ocorrer mesmo que o nome seguinte seja masculino.'],
 ['“Documento” é um substantivo feminino.','“Documento” é masculino; a fusão envolve o demonstrativo, não um artigo feminino diante do nome.'],
 ['Toda palavra iniciada por “a” recebe acento após qualquer verbo.','A preposição precisa ser exigida pela relação sintática; a inicial sozinha não basta.'],
 ['O verbo está no presente do indicativo.','O tempo verbal não explica essa fusão de vogais.'],
 ['“Aquele” é pronome pessoal átono.','“Aquele” é demonstrativo; a regra não é de colocação de pronome átono.']]);
P55('port:5',3,'Qual frase mantém o paralelismo da indicação de horário?',[
 ['“O setor funciona das 9h às 15h.”','“Das” contém “de + as” e “às” contém “a + as”, formando construções paralelas.'],
 ['“O setor funciona das 9h à 15h.”','A indicação plural “15h” requer “às”, não a forma singular “à”.'],
 ['“O setor funciona desde às 9h.”','A preposição “desde” dispensa um segundo “a”; escreve-se “desde as 9h”.'],
 ['“O setor começa à atender às 9h.”','O primeiro acento é inadequado antes do infinitivo “atender”.'],
 ['“O setor funciona dàs 9h às 15h.”','A contração de “de + as” é “das”, sem acento grave.']]);
P55('port:5',1,'Em “o arquivo cujas páginas foram digitalizadas”, o relativo “cujas”:',[
 ['Estabelece posse e concorda com “páginas”.','O possuidor é “arquivo”; o possuído “páginas” determina feminino plural do relativo.'],
 ['Concorda com “arquivo” e por isso deveria ser “cujo”.','A concordância é feita com o elemento possuído que segue o relativo.'],
 ['Exige artigo imediatamente após ele: “cujas as páginas”.','A construção normativa não admite artigo imediatamente depois de “cujo”.'],
 ['Funciona como conjunção sem relação com o nome anterior.','O termo é relativo possessivo e estabelece vínculo com “arquivo”.'],
 ['Indica necessariamente causa da digitalização.','A relativa caracteriza as páginas do arquivo; não apresenta causa da ação.']]);
P55('port:6',0,'Assinale a frase cuja pontuação mantém a relação entre sujeito e verbo.',[
 ['“Os relatórios das últimas inspeções foram enviados ontem.”','O sujeito completo se liga ao verbo sem vírgula indevida, apesar de conter vários termos.'],
 ['“Os relatórios das últimas inspeções, foram enviados ontem.”','A vírgula separa o sujeito do verbo sem delimitar uma intercalação.'],
 ['“Os relatórios, das últimas inspeções foram enviados ontem.”','A vírgula isolada rompe a estrutura do sujeito sem completar uma intercalação.'],
 ['“Os relatórios das últimas inspeções foram, enviados ontem.”','A vírgula rompe a locução passiva “foram enviados” sem justificativa.'],
 ['“Os relatórios das últimas inspeções foram enviados, ao setor.”','A vírgula separa o verbo do complemento de destino na ordem direta sem motivo apresentado.']]);
P55('port:6',0,'Em “A equipe, segundo o registro, chegou às 8h”, o par de vírgulas:',[
 ['Isola uma expressão intercalada.','As duas vírgulas delimitam “segundo o registro” e não representam separação arbitrária entre sujeito e verbo.'],
 ['Transforma “a equipe” em vocativo.','A equipe é sujeito de “chegou”; a expressão intercalada não a converte em chamamento.'],
 ['Separa dois sujeitos compostos.','Há um sujeito simples e uma expressão que atribui a informação a um registro.'],
 ['Indica que o registro chegou às 8h.','O sujeito da chegada permanece “a equipe”, não o substantivo da intercalação.'],
 ['É obrigatório porque todo sujeito singular exige duas vírgulas.','A razão é a intercalação; sujeito singular não exige esse isolamento por si só.']]);
P55('port:6',0,'Qual pontuação marca corretamente um chamamento?',[
 ['“Colegas, confiram os dados antes do envio.”','A vírgula isola o vocativo “Colegas”, dirigido aos destinatários da orientação.'],
 ['“Os colegas, conferiram os dados.”','A vírgula separa sujeito e verbo, em vez de marcar chamamento.'],
 ['“Os dados, foram conferidos pelos colegas.”','O sujeito paciente foi separado indevidamente do verbo.'],
 ['“Confiram, os dados antes do envio.”','A vírgula rompe a relação entre o verbo e o objeto direto.'],
 ['“Os colegas conferiram, os dados.”','O objeto direto não é separado do verbo por vírgula nessa ordem comum.']]);
P55('port:6',1,'Compare: I. “Os agentes que participaram do treinamento chegaram.” II. “Os agentes, que participaram do treinamento, chegaram.” A mudança de pontuação:',[
 ['Altera a leitura da relativa: restritiva em I e explicativa em II.','I seleciona os participantes; II apresenta a participação como informação sobre o conjunto referido.'],
 ['É apenas respiratória e nunca altera o alcance da informação.','A pontuação interfere no caráter restritivo ou explicativo da oração adjetiva.'],
 ['Faz de “agentes” objeto direto em II.','“Os agentes” permanece sujeito; a mudança afeta a relativa que o caracteriza.'],
 ['Transforma I em pergunta e II em ordem.','As duas construções são declarativas, sem interrogativa nem imperativo.'],
 ['Torna II obrigatoriamente incorreta por haver vírgulas antes do verbo.','As vírgulas delimitam uma oração explicativa intercalada; não são separação arbitrária de sujeito e verbo.']]);
P55('port:6',1,'Assinale a pontuação adequada à oração adverbial anteposta.',[
 ['“Quando a chuva cessou, a vistoria começou.”','A vírgula delimita a oração temporal anteposta em relação à principal.'],
 ['“Quando, a chuva cessou a vistoria começou.”','A vírgula separa a conjunção de sua oração, deixando sem marca a fronteira pertinente.'],
 ['“Quando a chuva, cessou a vistoria começou.”','A pontuação separa o sujeito “a chuva” de “cessou”.'],
 ['“Quando a chuva cessou a vistoria, começou.”','A posição da vírgula rompe a principal e confunde os limites das orações.'],
 ['“Quando a chuva cessou, a vistoria, começou.”','A primeira vírgula é adequada, mas a segunda separa sujeito e verbo sem intercalação.']]);
P55('port:6',2,'Em “A vistoria exigiu três itens: formulário, identificação e autorização”, os dois-pontos:',[
 ['Introduzem a enumeração previamente anunciada.','“Três itens” prepara a lista que especifica seus elementos.'],
 ['Separam um sujeito de seu verbo.','O sujeito e o verbo aparecem antes; a lista especifica o objeto já anunciado.'],
 ['Indicam necessariamente uma citação literal de terceiro.','No contexto apresentado, o sinal introduz uma enumeração, não uma fala atribuída.'],
 ['Expressam negação da lista que vem depois.','Não há negação; os itens detalham a informação anunciada.'],
 ['Substituem a crase antes de palavras femininas.','Dois-pontos são sinal de pontuação e não substituem fusão de preposição e artigo.']]);
P55('port:6',2,'Sobre ponto e vírgula e dois-pontos, é correto afirmar:',[
 ['A escolha depende da estrutura e da relação entre os segmentos do período.','Os sinais organizam relações distintas; sua troca não é automaticamente equivalente.'],
 ['São intercambiáveis em qualquer posição, sem mudança de leitura.','Enumeração anunciada, explicação e separação de coordenadas exigem análise própria.'],
 ['Ambos devem ser colocados entre qualquer verbo e seu objeto.','A pontuação não autoriza romper indiscriminadamente relações sintáticas essenciais.'],
 ['Aspas sempre comprovam ironia, dispensando contexto.','Aspas também marcam citações e menção a expressões; o efeito depende do uso.'],
 ['Parênteses eliminam a necessidade de coerência do comentário.','Um comentário isolado ainda deve ser compreensível e pertinente à mensagem.']]);
P55('port:6',3,'Qual reescrita conserva “O departamento poderá encaminhar a resposta amanhã”?',[
 ['“A resposta poderá ser encaminhada amanhã pelo departamento.”','A passiva mantém possibilidade, tempo indicado, ação e participantes.'],
 ['“A resposta foi encaminhada ontem pelo departamento.”','A alternativa muda a modalidade e o momento para fato passado concluído.'],
 ['“O departamento encaminhará obrigatoriamente a resposta amanhã.”','A possibilidade vira obrigação e certeza, alterando o compromisso assumido.'],
 ['“A resposta poderá encaminhar o departamento amanhã.”','O papel dos participantes é invertido e a resposta passa indevidamente a agente.'],
 ['“O departamento já aprovou o pedido.”','Encaminhar resposta não equivale a aprovar pedido, e o passado não foi informado.']]);
P55('port:6',3,'Em qual reescrita há aumento indevido de certeza em relação a “A medida pode reduzir as filas”?',[
 ['“A medida certamente eliminará todas as filas.”','Possibilidade de redução vira certeza de eliminação total, modificando modalidade e quantidade.'],
 ['“É possível que a medida reduza as filas.”','A alternativa preserva o caráter de possibilidade e a ação de reduzir.'],
 ['“As filas podem ser reduzidas pela medida.”','A passiva conserva a possibilidade sem prometer eliminação.'],
 ['“Há possibilidade de redução das filas com a medida.”','A nominalização mantém a hipótese de redução.'],
 ['“A medida tem a possibilidade de reduzir as filas.”','A formulação continua apresentando um resultado possível, sem convertê-lo em certeza.']]);
P55('port:6',3,'O efeito de deslocar “só” em uma frase deve ser avaliado porque:',[
 ['A palavra pode passar a restringir outro elemento, alterando o alcance da informação.','“Só a equipe verificou” restringe quem verificou; outra posição pode restringir a ação, conforme o contexto.'],
 ['Todo deslocamento de “só” transforma o verbo em impessoal.','Posição de um restritor não determina impessoalidade verbal.'],
 ['“Só” exige sempre crase na palavra seguinte.','A crase depende de fusão de vogais na estrutura adequada, sem essa exigência geral.'],
 ['A presença de “só” elimina qualquer possibilidade de ambiguidade.','A posição do restritor pode criar ou manter mais de uma leitura contextual.'],
 ['A correção gramatical garante equivalência em qualquer posição.','Uma frase pode continuar gramatical e restringir uma informação diferente.']]);

P55('port:7',0,'“O fiscal recebeu o formulário e o arquivou.” O segundo “o” retoma:',[
 ['O formulário.','O pronome funciona como objeto direto de “arquivou” e recupera o objeto recebido.'],
 ['O fiscal.','O fiscal é sujeito das ações; o objeto arquivado é o formulário.'],
 ['O local da fiscalização.','Nenhum local foi apresentado como referente no trecho.'],
 ['O horário do recebimento.','O enunciado não fornece horário e o pronome não funciona como expressão temporal.'],
 ['A ação de receber, necessariamente.','Nesse uso, o pronome retoma a entidade “formulário”, não toda a ação anterior.']]);
P55('port:7',0,'“A chefe avisou a coordenadora de que ela precisava revisar o relatório.” Para eliminar a ambiguidade supondo que a revisão cabe à coordenadora, deve-se escrever:',[
 ['“A chefe avisou a coordenadora de que a coordenadora precisava revisar o relatório.”','A repetição explicita o referente pretendido, eliminando a concorrência entre dois antecedentes femininos.'],
 ['“A chefe avisou a coordenadora de que a mesma precisava revisar o relatório.”','“A mesma” pode continuar dependendo de interpretação e não garante desambiguação.'],
 ['“A chefe avisou a coordenadora de que ela mesma precisava revisar o relatório.”','O reforço “mesma” não identifica de modo inequívoco qual das duas mulheres é o referente.'],
 ['“A chefe precisava revisar o relatório e avisou a coordenadora.”','A reescrita atribui a revisão à chefe, contrariando a intenção indicada no comando.'],
 ['“Ela precisava revisar o relatório.”','A retirada dos antecedentes deixa o referente dependente de contexto, sem explicitar a coordenadora.']]);
P55('port:7',0,'Em “A providência foi esta: suspender o envio”, “esta” aponta para uma informação:',[
 ['Posterior, funcionando como referência catafórica.','O conteúdo da providência aparece depois do demonstrativo: “suspender o envio”.'],
 ['Anterior, necessariamente já descrita no trecho.','No trecho fornecido, o conteúdo é apresentado após o demonstrativo.'],
 ['Temporal equivalente a “ontem”.','“Esta” aponta para um conteúdo textual, sem localizar um fato no dia anterior.'],
 ['Inexistente, pois pronomes não se relacionam com trechos inteiros.','Demonstrativos podem apontar para informações que serão desenvolvidas no texto.'],
 ['Que exige um verbo no plural.','O demonstrativo singular não impõe plural nem determina a concordância de qualquer verbo.']]);
P55('port:7',1,'Qual substituição conserva a relação de “Havia dificuldades; contudo, o trabalho prosseguiu”?',[
 ['“Havia dificuldades; porém, o trabalho prosseguiu.”','“Porém” mantém a oposição entre a dificuldade e a continuidade do trabalho.'],
 ['“Havia dificuldades; portanto, o trabalho prosseguiu.”','“Portanto” apresenta conclusão, alterando a relação adversativa do original.'],
 ['“Havia dificuldades porque o trabalho prosseguiu.”','A oração passa a explicar a existência das dificuldades por uma causa, sem equivalência.'],
 ['“Havia dificuldades para que o trabalho prosseguisse.”','O trecho passa a expressar finalidade, diferente da oposição.'],
 ['“Se havia dificuldades, o trabalho prosseguiu.”','A construção introduz condição ou enquadramento condicional, sem manter a oposição explicitada.']]);
P55('port:7',1,'Em “Embora estivesse escuro, a equipe concluiu a inspeção”, a primeira oração expressa:',[
 ['Concessão: uma circunstância que não impediu a conclusão.','A escuridão é apresentada como obstáculo superado, e não como condição de realização.'],
 ['Causa obrigatória da conclusão.','“Embora” não afirma que a escuridão provocou a conclusão.'],
 ['Finalidade pretendida pela equipe.','Estar escuro não é apresentado como objetivo da ação.'],
 ['Condição cuja realização ainda é incerta.','A oração concessiva apresenta um obstáculo, não um requisito hipotético com “se”.'],
 ['Alternância entre duas inspeções.','O período não oferece escolha entre ações alternativas.']]);
P55('port:7',1,'“Foram instaladas barreiras para que a passagem permanecesse livre.” O trecho apresenta:',[
 ['A finalidade da instalação, sem garantir isoladamente que o objetivo foi alcançado.','“Para que” introduz o resultado pretendido, cuja realização não decorre automaticamente da intenção.'],
 ['Uma consequência necessariamente já comprovada.','A finalidade expressa um objetivo e não comprova, por si só, seu alcance.'],
 ['Uma negação de que barreiras foram instaladas.','A principal afirma a instalação; a oração final não a nega.'],
 ['Uma comparação de quantidade entre barreiras e passagens.','Não há estrutura comparativa nem quantificação entre esses elementos.'],
 ['Uma citação literal sem qualquer relação entre as orações.','O conectivo estabelece uma relação explícita de finalidade.']]);
P55('port:7',2,'Qual substituição altera o sentido de “O setor retificou a informação”?',[
 ['Trocar “retificou” por “ratificou”.','“Retificar” indica corrigir; “ratificar” indica confirmar, mudando a ação informada.'],
 ['Trocar “retificou” por “corrigiu”.','Na leitura apresentada, “corrigir” preserva a ação de retificação.'],
 ['Reescrever como “A informação foi retificada pelo setor”.','A passiva mantém a ação e seus participantes.'],
 ['Escrever “O setor fez uma correção na informação”.','A nominalização conserva o sentido central de corrigir.'],
 ['Reescrever como “Houve uma retificação da informação pelo setor”.','A construção mantém a ideia de retificação, sem convertê-la em confirmação.']]);
P55('port:7',2,'O texto informa apenas que “um veículo bloqueava a passagem”. Qual reescrita acrescenta especificidade não fornecida?',[
 ['“Uma motocicleta bloqueava a passagem.”','Motocicleta é uma espécie de veículo; o texto original não identifica essa espécie.'],
 ['“A passagem estava bloqueada por um veículo.”','A passiva conserva a categoria geral informada.'],
 ['“Havia um veículo bloqueando a passagem.”','A existência e a ação permanecem, sem indicar o tipo do veículo.'],
 ['“O bloqueio da passagem era causado por um veículo.”','A formulação mantém o participante sem detalhar sua espécie.'],
 ['“Um veículo impedia a passagem.”','No contexto, “impedia” conserva a informação central de bloqueio sem estreitar a categoria.']]);
P55('port:7',3,'“Nem todos os formulários estavam assinados.” É correto concluir:',[
 ['Pelo menos um formulário não estava assinado.','Negar que todos estejam assinados exige uma exceção, sem excluir assinaturas em parte do grupo.'],
 ['Nenhum formulário estava assinado.','A negação da totalidade não é equivalente à negação de qualquer ocorrência.'],
 ['Todos os formulários estavam assinados.','A afirmação contradiz diretamente “nem todos”.'],
 ['Exatamente metade estava assinada.','O texto não quantifica a proporção de formulários assinados.'],
 ['Apenas um formulário estava assinado.','O enunciado não determina quantos estavam assinados.']]);
P55('port:7',3,'“Todos os requerimentos foram examinados, mas alguns foram indeferidos.” A leitura coerente é:',[
 ['Examinar não implica deferir, de modo que as duas informações são compatíveis.','A segunda oração limita o resultado favorável, sem negar o exame de todos os pedidos.'],
 ['Há contradição necessária porque todo exame equivale a deferimento.','Exame e decisão favorável são ações distintas.'],
 ['Nenhum requerimento foi examinado.','A principal afirma expressamente exame de todos os requerimentos.'],
 ['A palavra “alguns” determina que todos foram indeferidos.','No enunciado, o indeferimento é atribuído a uma parte, sem determinar esse resultado para o conjunto.'],
 ['O período não possui coesão por conter o conectivo “mas”.','“Mas” estabelece uma oposição pertinente à expectativa de resultado, sem criar incoerência.']]);
P55('port:8',0,'Assinale a grafia correta.',[
 ['“A análise identificou uma exceção ao procedimento.”','“Análise” é grafada com “s” e “exceção” com “ç”, conforme a ortografia dessas palavras.'],
 ['“A análize identificou uma exceção ao procedimento.”','“Análize” substitui indevidamente o “s” da grafia “análise”.'],
 ['“A análise identificou uma excessão ao procedimento.”','A forma adequada é “exceção”; a semelhança com “excesso” não autoriza “excessão”.'],
 ['“A análise identificou uma esceção ao procedimento.”','A grafia estabelecida é “exceção”, com “x”; a pronúncia não autoriza a troca pela letra “s”.'],
 ['“A analise identificou uma exceção ao procedimento”, usando “analise” como substantivo.','O substantivo é “análise”, com acento; “analise” pode ser forma verbal em outro contexto.']]);
P55('port:8',0,'Complete: “O equipamento estava em ___ estado e funcionava ___.”',[
 ['“mau”; “mal”.','“Mau” caracteriza “estado”, opondo-se a “bom”; “mal” modifica “funcionava”, opondo-se a “bem”.'],
 ['“mal”; “mau”.','As funções foram invertidas: o adjetivo deve caracterizar o estado e o advérbio, o funcionamento.'],
 ['“mau”; “mau”.','A primeira forma é adequada, mas o verbo pede o advérbio “mal” na segunda lacuna.'],
 ['“mal”; “mal”.','A segunda forma é adequada; para caracterizar “estado”, usa-se o adjetivo “mau”.'],
 ['“maus”; “males”.','“Estado” é singular e a circunstância de “funcionava” não é expressa pelo plural do substantivo “mal”.']]);
P55('port:8',0,'Qual frase distingue corretamente tempo transcorrido e futuro?',[
 ['“O cadastro foi atualizado há três dias e será revisto daqui a duas semanas.”','“Há” marca tempo já decorrido; “a” integra a indicação de tempo futuro.'],
 ['“O cadastro foi atualizado a três dias e será revisto daqui há duas semanas.”','As formas foram invertidas: “há” no passado e “a” na indicação futura.'],
 ['“O cadastro foi atualizado há três dias e será revisto daqui há duas semanas.”','A primeira forma está adequada, mas “daqui a” marca o futuro sem verbo “haver”.'],
 ['“O cadastro foi atualizado à três dias e será revisto daqui a duas semanas.”','Não ocorre crase diante dessa indicação temporal masculina plural.'],
 ['“O cadastro foi atualizado a três dias e será revisto daqui a duas semanas.”','O passado transcorrido pede “há três dias” na construção apresentada.']]);
P55('port:8',1,'“Médico” e “trânsito” são acentuados porque:',[
 ['São proparoxítonas.','Em ambas, a sílaba tônica é a antepenúltima; todas as proparoxítonas recebem acento.'],
 ['São oxítonas terminadas em “o”.','A tonicidade está na antepenúltima sílaba de ambas, portanto não são oxítonas terminadas em “o”.'],
 ['São monossílabos tônicos.','Ambas possuem mais de uma sílaba, afastando essa classificação.'],
 ['Contêm obrigatoriamente um hiato tônico em “i”.','O acento se explica pela posição tônica, não por essa regra de hiato.'],
 ['Toda palavra com mais de cinco letras deve ser acentuada.','O número de letras não constitui critério geral de acentuação.']]);
P55('port:8',1,'Qual par é acentuado pela regra das oxítonas terminadas em “e” e “em”, respectivamente?',[
 ['“café” e “também”.','As duas têm a última sílaba tônica e terminações contempladas pela regra indicada.'],
 ['“público” e “também”.','“Público” é proparoxítona, não oxítona terminada em “e”.'],
 ['“relatório” e “médico”.','O primeiro é paroxítona na classificação adotada e o segundo é proparoxítona.'],
 ['“pá” e “pó”.','São monossílabos tônicos e não apresentam as terminações pedidas.'],
 ['“saída” e “país”.','Os acentos se justificam pela regra de hiato, não pela combinação pedida.']]);
P55('port:8',2,'Assinale o conjunto grafado conforme as regras atuais.',[
 ['“ideia”, “heroico”, “herói”.','Paroxítonas com “éi/ói” perdem o acento nesses casos; a oxítona “herói” o conserva.'],
 ['“idéia”, “heróico”, “herói”.','Os dois primeiros acentos pertencem à grafia anterior à mudança nessas paroxítonas.'],
 ['“ideia”, “heroico”, “heroi”.','A oxítona “herói” mantém o acento no ditongo aberto.'],
 ['“idéia”, “heroico”, “heroi”.','O primeiro recebe acento indevido e o último perde o acento devido.'],
 ['“ideia”, “heróico”, “heroi”.','“Heroico” não recebe esse acento, enquanto “herói” deve conservá-lo.']]);
P55('port:8',2,'Qual frase distingue adequadamente passado e presente de “poder”?',[
 ['“Ontem a equipe pôde entrar; hoje não pode.”','“Pôde” indica passado e conserva acento diferencial; “pode” é presente.'],
 ['“Ontem a equipe pode entrar; hoje não pôde.”','As formas não correspondem às referências temporais explicitadas na leitura pretendida.'],
 ['“Ontem a equipe pôde entrar; hoje não pôde”, usando o último verbo como presente.','O último “pôde” também seria passado, não a forma presente indicada no comando.'],
 ['“Ontem a equipe podê entrar; hoje não pode.”','“Podê” não é a grafia dessa forma verbal passada.'],
 ['“Ontem a equipe pôde entrar; hoje não póde.”','A forma do presente é “pode”, sem acento; “póde” não é grafia adequada dessa flexão verbal.']]);
P55('port:8',3,'Assinale o conjunto com grafia adequada quanto ao hífen.',[
 ['“micro-ondas”, “autoescola”, “antissocial”.','Há mesma vogal em “micro-ondas”, vogais diferentes em “autoescola” e duplicação de “s” em “antissocial”.'],
 ['“microondas”, “auto-escola”, “anti-social”.','As três formas desconsideram as regras prefixais aplicáveis a esses exemplos.'],
 ['“micro-ondas”, “auto-escola”, “antissocial”.','A vogal final de “auto” difere da inicial de “escola”; a união usual é “autoescola”.'],
 ['“microondas”, “autoescola”, “antisocial”.','“Micro-ondas” pede hífen e “antissocial” exige duplicação do “s”.'],
 ['“micro-ondas”, “autoescola”, “anti social”.','O elemento prefixal não fica separado por espaço nesse vocábulo; escreve-se “antissocial”.']]);
P55('port:8',3,'Complete: “Não compreendi ___ o envio falhou. O setor explicou o ___ da falha.”',[
 ['“por que”; “porquê”.','A primeira lacuna introduz pergunta indireta; a segunda é substantivo determinado pelo artigo “o”.'],
 ['“porque”; “por que”.','A primeira não introduz uma causa afirmada, e a segunda exige a forma substantivada.'],
 ['“porquê”; “porque”.','Na primeira falta a função substantiva; na segunda há artigo que pede o substantivo “porquê”.'],
 ['“por quê”; “por que”.','A primeira ocorrência não está em posição tônica final; a segunda não é uma pergunta sobre motivo.'],
 ['“porque”; “porquê”.','A segunda forma é adequada, mas a pergunta indireta requer “por que” separado.']]);
P55('port:8',3,'Em qual opção o emprego está correto?',[
 ['“A reunião foi adiada porque faltou energia.”','“Porque” introduz a causa afirmada do adiamento.'],
 ['“A reunião foi adiada porquê faltou energia.”','A forma substantiva “porquê” não introduz a oração causal nesse período.'],
 ['“A reunião foi adiada por quê faltou energia.”','A forma tônica “por quê” não ocupa essa posição de conjunção causal.'],
 ['“Não sabemos o por que do adiamento.”','O substantivo determinado por “o” se escreve “porquê”.'],
 ['“A reunião foi adiada por que?”, com pergunta direta final sobre motivo.','No final tônico de pergunta direta, a forma é “por quê?”.']]);

P55('port:13',0,'Assinale a colocação adequada à norma formal.',[
 ['“Não se divulgaram os resultados.”','A palavra negativa sem pausa determina próclise; o sujeito paciente plural explica “divulgaram”.'],
 ['“Não divulgaram-se os resultados.”','A ênclise desconsidera a atração da palavra negativa.'],
 ['“Não divulgou-se os resultados.”','Além da posição inadequada do pronome, a passiva pede plural com “resultados”.'],
 ['“Se divulgaram os resultados”, como início de oração na norma formal tradicional.','O padrão formal estudado evita pronome átono no início de oração sem elemento anterior que o atraia.'],
 ['“Não divulgar-se-ão os resultados.”','A negação impõe próclise e afasta a mesóclise nessa construção.']]);
P55('port:13',0,'Em “O comprovante que me entregaram está legível”, a próclise é justificada por:',[
 ['Pronome relativo antes do verbo.','“Que” retoma “comprovante” e atua como elemento de atração de “me”.'],
 ['Obrigação de colocar todo pronome depois do verbo.','Isso descreveria ênclise e contrariaria a construção efetivamente usada.'],
 ['Presença de substantivo masculino singular em qualquer lugar da frase.','Gênero e número do substantivo não são esse fator de colocação pronominal.'],
 ['Verbo no futuro do presente que exige mesóclise.','“Entregaram” está no passado, e o relativo favorece a próclise.'],
 ['Uso de vocativo isolado por vírgulas.','Não há chamamento nem vocativo no trecho indicado.']]);
P55('port:13',0,'Qual frase apresenta colocação adequada com advérbio inicial sem pausa?',[
 ['“Aqui se organizam os arquivos.”','O advérbio sem pausa antes do verbo atua como elemento de atração do pronome.'],
 ['“Aqui organizam-se os arquivos”, no padrão de atração sem pausa estudado.','A ênclise desconsidera o fator de próclise indicado no comando.'],
 ['“Aqui se organiza os arquivos.”','A posição do pronome é adequada, mas a passiva deve concordar com o sujeito plural.'],
 ['“Aqui organizar-se-ão não os arquivos.”','A posição da negação e a construção não preservam a afirmação pretendida.'],
 ['“Aqui se organizam o arquivo.”','O sujeito paciente singular exige “organiza”, sem plural.']]);
P55('port:13',1,'Qual redação atende ao padrão formal tradicional de início de oração?',[
 ['“Encaminharam-me a resposta.”','Sem fator anterior de próclise, a ênclise evita iniciar a oração por pronome átono.'],
 ['“Me encaminharam a resposta.”','É uso corrente no português brasileiro, mas não corresponde ao padrão formal de início pedido.'],
 ['“Encaminharam me a resposta.”','Na ênclise formal, o pronome é ligado ao verbo por hífen.'],
 ['“Encaminharam à mim a resposta.”','Não ocorre crase antes do pronome pessoal tônico “mim”.'],
 ['“Encaminharam eu a resposta.”','“Eu” é forma de sujeito e não substitui o complemento pronominal pretendido.']]);
P55('port:13',1,'Retomando apenas “o formulário” em “Precisamos revisar o formulário”, a forma adequada é:',[
 ['“Precisamos revisá-lo.”','O “r” do infinitivo cai, “o” passa a “lo” e o acento mantém a sílaba tônica.'],
 ['“Precisamos revisar-lo.”','A formação exige supressão do “r” antes de “lo”.'],
 ['“Precisamos revisa-lo.”','A forma resultante precisa do acento: “revisá-lo”.'],
 ['“Precisamos revisar-lhe.”','“Lhe” não substitui o objeto direto “o formulário” nessa construção.'],
 ['“Precisamos revisá-la.”','O pronome feminino não retoma o substantivo masculino “formulário”.']]);
P55('port:13',1,'Qual retomada pronominal de “Enviaram o ofício” está adequada?',[
 ['“Enviaram-no.”','Após a terminação nasal, “o” assume a forma “no” na ênclise.'],
 ['“Enviaram-lo.”','A terminação nasal pede “no”, e não a variante usada após “r”, “s” ou “z”.'],
 ['“Enviaram-lhe”, substituindo apenas “o ofício”.','O ofício é objeto direto, retomado por “o/no”, não por “lhe” nesse uso.'],
 ['“Enviaram-na”, retomando “o ofício”.','A forma feminina não corresponde ao antecedente masculino indicado.'],
 ['“Enviaram no”, sem hífen e com intenção de ênclise.','A ligação entre verbo e pronome enclítico exige hífen.']]);
P55('port:13',2,'Sem fator de próclise, qual colocação é admitida no futuro formal?',[
 ['“Publicar-se-á o resultado.”','A mesóclise é admitida no futuro do presente quando não há elemento que imponha próclise.'],
 ['“Publicará-se o resultado.”','A ênclise à forma do futuro não atende à colocação formal estudada.'],
 ['“Se publicará o resultado”, como início de oração na norma formal tradicional.','O início por pronome átono não atende ao padrão formal solicitado.'],
 ['“Publicar-se-a o resultado.”','A forma futura precisa manter o acento e a grafia de “publicar-se-á”.'],
 ['“Publicar-á-se o resultado.”','A segmentação correta da mesóclise coloca o pronome entre a base e a desinência futura.']]);
P55('port:13',2,'Ao acrescentar negação a “Enviar-se-á a resposta hoje”, a redação adequada é:',[
 ['“Não se enviará a resposta hoje.”','A palavra negativa atrai o pronome e afasta a mesóclise.'],
 ['“Não enviar-se-á a resposta hoje.”','A negação sem pausa exige próclise, contrariando a mesóclise mantida.'],
 ['“Não enviará-se a resposta hoje.”','Além da atração negativa, a ênclise à forma futura não é a solução formal.'],
 ['“Não se enviaria a resposta hoje”, mantendo necessariamente o mesmo tempo.','A forma pode existir em outro contexto, mas muda futuro do presente para futuro do pretérito.'],
 ['“Não se enviou a resposta hoje”, mantendo o anúncio futuro.','A forma passada muda a referência temporal do original.']]);
P55('port:13',2,'Qual construção deve ser evitada por colocar pronome após o particípio?',[
 ['“A chefia havia comunicado-me a mudança.”','Na norma estudada, o pronome não se prende por ênclise ao particípio “comunicado”.'],
 ['“A chefia me havia comunicado a mudança.”','O pronome aparece antes do auxiliar, sem ênclise ao particípio.'],
 ['“A chefia havia-me comunicado a mudança.”','O pronome está ligado ao auxiliar “havia”, não ao particípio.'],
 ['“Não me haviam comunicado a mudança.”','A negação favorece a próclise, e o pronome não está após o particípio.'],
 ['“O aviso que me haviam encaminhado estava correto.”','O relativo favorece próclise ao auxiliar; não há ênclise ao particípio.']]);
P55('port:13',2,'Em uma redação formal, qual alternativa explica a diferença entre “encaminhar-se-ia” e “não se encaminharia”?',[
 ['A negação impõe próclise; sem esse fator, o futuro do pretérito admite mesóclise.','O tempo verbal permite a mesóclise, mas o elemento atrativo altera a colocação exigida.'],
 ['A negação transforma o futuro do pretérito em presente.','A mudança indicada é de posição pronominal, mantendo-se a mesma forma temporal.'],
 ['A mesóclise é obrigatória mesmo após qualquer palavra negativa.','A negação é justamente um fator que afasta a mesóclise nesse contexto.'],
 ['Os pronomes átonos podem ser colocados em qualquer posição sem restrição formal.','O registro solicitado exige observar fatores de atração e formas verbais.'],
 ['“Se” deixa de ser pronome sempre que aparece antes do verbo.','A posição, sozinha, não elimina a natureza pronominal do elemento.']]);
