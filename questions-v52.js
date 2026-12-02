/* Original V52 questions. Stable IDs and canonical indices preserve existing history. */
(() => {
 function add(lesson,key,mode,stem,source,correct,wrong){
  const pairs=[correct,...wrong],shift=key.split('').reduce((n,c)=>n+c.charCodeAt(0),0)%5;
  const rotated=pairs.slice(shift).concat(pairs.slice(0,shift));
  QUIZ_BANK.push({id:'v52-'+key,cat:'penal',topic:LESSONS[lesson].title,lessonId:lesson,mode,q:stem,options:rotated.map(p=>p[0]),explanations:rotated.map(p=>p[1]),correct:rotated.indexOf(correct),source});
 }
 add('penal:14','domicilio','caso','O ocupante de um quarto de hotel permite a entrada de um conhecido. Depois, retira expressamente o consentimento, mas o visitante se recusa a sair, sem outra causa legal para permanecer. Qual análise corresponde ao art. 150 do CP?','CP, art. 150, caput e §§ 4º e 5º.',
  ['A permanência contra a vontade pode preencher o tipo, e o aposento ocupado é abrangido pelo conceito de casa.','O tipo alcança permanecer, e o § 4º protege aposento ocupado de habitação coletiva.'],[
  ['O consentimento inicial afasta a tipicidade da permanência posterior.','O consentimento inicial não autoriza permanecer após sua retirada.'],
  ['A proteção do quarto depende de o ocupante ser proprietário do hotel.','O conceito penal de casa não exige propriedade imobiliária.'],
  ['O ingresso precisa ter ocorrido com arrombamento para haver crime.','Arrombamento não é requisito do caput; a permanência típica também é prevista.'],
  ['A situação corresponde necessariamente à qualificadora do lugar ermo.','Estar em quarto de hotel não demonstra a circunstância de lugar ermo.']]);
 add('penal:30','apropriacao','caso','Uma pessoa recebe legitimamente equipamento para guarda. Dias depois, decide vendê-lo como próprio e fica com o preço. Não houve fraude na entrega inicial. Qual elemento orienta a distinção entre os delitos patrimoniais?','CP, arts. 155, 168 e 171.',
  ['A posse legítima anterior e a posterior inversão do título apontam para apropriação indébita.','O art. 168 parte da posse ou detenção anterior e exige apropriação dolosa.'],[
  ['A entrega inicial basta para caracterizar estelionato.','No estelionato, a obtenção patrimonial depende da fraude; o caso afasta fraude inicial.'],
  ['A venda posterior transforma a entrega anterior em subtração.','O comportamento posterior não altera automaticamente a forma legítima de obtenção da posse.'],
  ['O caso é necessariamente culposo porque a intenção surgiu depois.','A intenção posterior de incorporar coisa alheia pode configurar dolo de apropriação.'],
  ['A apropriação indébita exige que a coisa tenha sido recebida em razão de emprego.','Essa circunstância pode majorar a pena, mas não é requisito da forma básica.']]);
 add('penal:18','condescendencia','lei','Um superior, por indulgência, omite de autoridade competente a infração funcional do subordinado. Ele próprio não possui competência para responsabilizá-lo. Qual conclusão segue o art. 320 do CP?','CP, art. 320.',
  ['A omissão de comunicação por indulgência é uma das condutas previstas no tipo.','A segunda parte do art. 320 exige levar o fato à autoridade competente.'],[
  ['A ausência de competência exclui o dever descrito nesse artigo.','A falta de competência é justamente a situação em que surge o dever de comunicar.'],
  ['A infração do subordinado deve ser necessariamente um crime hediondo.','O artigo exige infração no exercício do cargo, sem essa restrição.'],
  ['A tipificação depende de recebimento de vantagem econômica pelo superior.','O motivo previsto é indulgência, e não obtenção de vantagem econômica.'],
  ['O crime exige que o superior aplique uma penalidade excessivamente leve.','O caso versa sobre omissão de responsabilizar ou comunicar, não esse requisito inventado.']]);
 add('penal:18','advocacia','caso','Um servidor usa sua condição funcional para patrocinar interesse privado legítimo perante outro setor da Administração. Não é advogado e não recebe pagamento. Qual análise é correta?','CP, art. 321.',
  ['Pode ocorrer a forma básica de advocacia administrativa, se demonstrados os elementos do tipo.','A forma básica não exige profissão de advogado, pagamento ou ilegitimidade do interesse.'],[
  ['O interesse legítimo afasta tanto a forma básica quanto a qualificada.','A ilegitimidade qualifica a figura; o patrocínio de interesse legítimo pode integrar a forma básica.'],
  ['A ausência de inscrição na OAB impede a configuração.','O sujeito ativo é funcionário que se vale da qualidade funcional; o nome do crime não exige inscrição na OAB.'],
  ['O pagamento é elementar da advocacia administrativa.','O art. 321 não exige remuneração pelo patrocínio.'],
  ['A forma qualificada decorre apenas de o pedido ser apresentado a outro setor.','A qualificação depende de interesse ilegítimo, não da divisão administrativa entre setores.']]);
 add('penal:18','violencia','lei','Sobre a violência arbitrária do art. 322 do CP e o enquadramento de um fato funcional violento, assinale a proposição correta.','CP, art. 322; Lei 13.869/2019, art. 44.',
  ['Devem ser examinados o vínculo funcional, os elementos dos tipos especiais e os limites legais da força.','A classificação depende dos elementos concretos e das relações entre os tipos, sem cumulação automática.'],[
  ['O art. 44 da Lei 13.869 revogou expressamente o art. 322.','O art. 44 menciona o art. 350 e o § 2º do art. 150, além da antiga Lei de Abuso.'],
  ['A descrição do art. 322 exclui referência à pena da violência praticada.','O dispositivo prevê pena própria, além da correspondente à violência.'],
  ['A lesão durante serviço comprova, por si só, arbitrariedade.','A análise deve considerar a legalidade do uso da força e eventual excesso.'],
  ['O exercício de função é irrelevante à descrição desse delito.','A prática no exercício da função ou a pretexto de exercê-la é parte da descrição típica.']]);
 add('penal:31','emergencia','caso','Em atendimento médico-hospitalar emergencial, o responsável exige preenchimento de formulário administrativo antes de permitir o socorro. Não pede dinheiro nem garantia financeira. Qual conclusão decorre do art. 135-A?','CP, art. 135-A.',
  ['A exigência de formulário prévio como condição também está descrita no artigo.','O tipo abrange formulários administrativos prévios e não apenas garantias financeiras.'],[
  ['O artigo depende de cheque-caução como meio exclusivo.','A lei enumera outras garantias e também formulário administrativo prévio.'],
  ['A falta de cobrança financeira exclui necessariamente a conduta descrita.','A exigência administrativa condicionante é uma das alternativas do tipo.'],
  ['O formulário só é relevante se o atendimento não for emergencial.','A emergência integra o âmbito de proteção do art. 135-A.'],
  ['A pena é automaticamente triplicada pelo simples condicionamento.','O aumento até o triplo pressupõe resultado morte imputável à negativa de atendimento.']]);
 add('penal:23','sinarm','lei','Uma apreensão regular de arma deve alimentar o sistema nacional competente. Qual função é expressamente atribuída ao SINARM?','Lei 10.826/2003, arts. 1º e 2º.',
  ['Cadastrar apreensões, inclusive as vinculadas a procedimentos policiais e judiciais.','A atribuição está prevista no art. 2º, VII.'],[
  ['Substituir a perícia e decidir a autoria do crime relacionado à arma.','Cadastro não substitui perícia nem decisão sobre autoria criminal.'],
  ['Conceder autorização transferível de compra para qualquer arma escolhida depois.','A autorização do art. 4º é intransferível e vinculada à arma indicada.'],
  ['Registrar exclusivamente armas apreendidas em processos já julgados.','O cadastro inclui apreensões vinculadas a procedimentos, sem exigir trânsito em julgado.'],
  ['Dispensar o cadastro de ocorrências quando a arma já possui registro.','O sistema também registra ocorrências capazes de alterar dados, como transferência e extravio.']]);
 add('penal:23','porte','caso','Um candidato afirma que o afastamento do critério populacional pelo STF permite porte funcional sem formação ou fiscalização. Qual resposta corresponde ao regime estudado?','Lei 10.826/2003, art. 6º, §§ 3º e 4º; STF, ADIs 5538 e 5948 e julgamento de novembro de 2026 sobre requisitos do porte.',
  ['A população não é barreira autônoma, mas permanecem os requisitos de formação e controle.','A decisão sobre população não afasta as exigências legais e regulamentares do porte funcional.'],[
  ['A dispensa existe apenas em municípios que sejam capitais.','Não há essa dispensa de requisitos em razão de ser capital.'],
  ['O certificado de registro pessoal substitui a formação funcional.','Registro e habilitação funcional têm fundamentos e requisitos diferentes.'],
  ['O critério populacional foi substituído por dispensa de controle para serviço noturno.','Não existe essa substituição no regime estudado.'],
  ['A fiscalização cabe apenas ao próprio interessado, após a concessão.','O regime prevê mecanismos institucionais de fiscalização e controle.']]);
 add('penal:1','embriaguez','lei','A embriaguez proveniente de caso fortuito reduziu, mas não eliminou, a capacidade de entendimento ou autodeterminação no momento do fato. Qual é o regime do art. 28, § 2º, do CP?','CP, art. 28, §§ 1º e 2º.',
  ['Possibilidade de redução da pena de um a dois terços.','O § 2º regula a capacidade não plena na embriaguez fortuita ou por força maior.'],[
  ['Isenção de pena pelos mesmos requisitos da incapacidade inteira.','A isenção do § 1º exige incapacidade inteira e embriaguez completa.'],
  ['Aumento de um a dois terços pela previsibilidade do risco.','O § 2º prevê redução, não esse aumento.'],
  ['Redução de um sexto a um terço, própria do erro de proibição evitável.','Essa faixa pertence a outro instituto; o art. 28, § 2º, prevê um a dois terços.'],
  ['Aplicação da regra da embriaguez voluntária, independentemente da origem.','A origem fortuita ou por força maior é juridicamente relevante.']]);
 add('penal:12','multa','caso','Reconhecido crime continuado, o julgador precisa fixar a multa conforme a orientação do STJ. Qual critério deve distinguir da soma literal do art. 72?','STJ, Jurisprudência em Teses, edição 20, tese 12; CP, arts. 71 e 72.',
  ['A multa segue o critério de exasperação na continuidade delitiva.','O STJ afasta a soma do art. 72 nessa hipótese e aplica os parâmetros da pena privativa de liberdade.'],[
  ['Cada multa deve ser somada, pois o STJ não distingue crime continuado.','A tese citada distingue expressamente o crime continuado.'],
  ['A continuidade elimina a pena de multa prevista no tipo.','A distinção altera o critério de cálculo, não elimina a sanção.'],
  ['O aumento da multa deve ser fixado sempre no triplo.','O triplo não é aumento fixo aplicável a toda continuidade.'],
  ['A multa é substituída obrigatoriamente por prestação de serviços.','A tese sobre exasperação não determina essa substituição.']]);
 add('penal:26','eca-geral','lei','Na aplicação do art. 226-A do ECA, qual circunstância distingue a majorante do uso legítimo de tecnologia de privacidade?','ECA, art. 226-A.',
  ['O emprego da técnica no crime do capítulo com objetivo de impedir ou dificultar identificação.','A finalidade descrita é necessária, e o parágrafo único ressalva usos lícitos.'],[
  ['A existência de qualquer ferramenta de privacidade no aparelho do agente.','A simples presença da ferramenta não demonstra uso típico e finalidade.'],
  ['O uso comercial lícito de anonimização é suficiente.','A norma ressalva finalidades lícitas de privacidade e segurança.'],
  ['A majorante exige que o crime tenha sido cometido por servidor público.','O art. 226-A não contém essa limitação subjetiva.'],
  ['O dispositivo reduz a pena em razão de maior dificuldade investigativa.','A previsão é de aumento, observados seus requisitos.']]);
 add('penal:26','eca-custodia','caso','A autoridade conhece a ilegalidade da apreensão de adolescente e, sem justa causa, deixa de ordenar a imediata liberação. Qual dispositivo descreve especificamente essa omissão?','ECA, art. 234.',
  ['Art. 234, relativo ao dever de imediata liberação na hipótese descrita.','A ciência da ilegalidade e a omissão injustificada são elementos específicos.'],[
  ['Art. 231, porque toda omissão na apreensão é falta de comunicação.','O art. 231 trata de comunicação imediata, dever distinto do de libertar.'],
  ['Art. 233, que mantém o tipo vigente de custódia irregular.','O art. 233 está revogado.'],
  ['Art. 245, aplicável a qualquer autoridade que descumpra prazo.','O art. 245 versa sobre comunicação de maus-tratos pelos sujeitos indicados.'],
  ['Art. 238, pois a liberação depende de entrega a terceiro.','O art. 238 trata de entrega mediante paga ou recompensa.']]);
 add('penal:26','eca-entrega','lei','Nos termos do art. 238 do ECA, a entrega de filho ou pupilo mediante paga ou recompensa alcança qual das situações?','ECA, art. 238, caput e parágrafo único.',
  ['Também quem oferece ou efetiva a paga ou recompensa.','O parágrafo único equipara a conduta de quem oferece ou efetiva o pagamento.'],[
  ['Apenas quem já concluiu a entrega, ficando a promessa fora do texto.','O caput também prevê prometer a entrega.'],
  ['A entrega voluntária regular para adoção é equiparada ao pagamento.','A entrega regular segue procedimento próprio e não equivale à negociação.'],
  ['O pagamento só é relevante quando realizado em moeda estrangeira.','O tipo não exige essa espécie de moeda.'],
  ['A forma básica depende de envio ao exterior.','Envio ao exterior possui descrição própria no art. 239.']]);
 add('penal:26','eca-digital','caso','Um registro de violência sexual é simulado mediante alteração tecnológica da imagem de menor. A defesa afirma que montagem está necessariamente fora do ECA. Qual análise é adequada à redação consultada?','ECA, arts. 241-C e 241-E.',
  ['A montagem pode ser abrangida, devendo ser examinados os elementos legais e o contexto.','Os artigos contemplam recursos tecnológicos e representações nas condições legais.'],[
  ['A montagem só é abrangida se impressa em papel.','A lei não restringe a figura ao suporte impresso.'],
  ['A inteligência artificial impede verificar conteúdo e contexto.','A tecnologia empregada não afasta a análise dos elementos legais.'],
  ['A produção simulada configura apenas infração de classificação indicativa.','Há previsão penal específica para simulação nas condições do art. 241-C.'],
  ['A ausência de venda elimina os tipos de produção ou simulação.','Venda é conduta própria; os demais tipos não dependem necessariamente dela.']]);
 add('penal:26','eca-desaparecimento','lei','Qual elemento é expressamente exigido pelo art. 244-C do ECA para a omissão de comunicação de desaparecimento?','ECA, art. 244-C.',
  ['Omissão dolosa pelo pai, mãe ou responsável legal.','Esses sujeitos e o dolo estão expressos no dispositivo.'],[
  ['Qualquer atraso culposo de qualquer pessoa que conheça a família.','A norma não tem essa extensão subjetiva e exige dolo.'],
  ['Resultado morte para que a omissão tenha relevância típica.','O art. 244-C não exige morte como elemento da forma descrita.'],
  ['Prévia condenação por abandono para surgir dever de comunicar.','O dever descrito não depende dessa condenação anterior.'],
  ['Vantagem econômica recebida em razão da omissão.','Vantagem econômica não é exigência desse tipo.']]);
 add('penal:26','eca-maustratos','caso','Uma professora conhece sinais que sustentam suspeita de maus-tratos contra aluno. Afirma que aguardará confirmação definitiva antes de comunicar. O art. 245 permite essa exigência?','ECA, art. 245.',
  ['Não. A norma abrange suspeita ou confirmação conhecida pelos sujeitos indicados.','A proteção não condiciona a comunicação à produção de prova definitiva pela professora.'],[
  ['Sim, porque suspeitas não são mencionadas no artigo.','O artigo menciona expressamente suspeita.'],
  ['Sim, desde que a família não apresente queixa criminal.','Queixa da família não é requisito para o dever descrito.'],
  ['Não, porque a omissão é sempre o crime de apreensão ilegal.','A norma descreve infração administrativa própria, distinta da apreensão ilegal.'],
  ['Sim, pois o dever é restrito a médicos de hospital.','Professores também estão entre os sujeitos indicados.']]);
 add('penal:26','eca-classificacao','lei','Ao aplicar o art. 254 do ECA, qual cuidado corresponde à nota de controle de constitucionalidade presente na fonte oficial?','ECA, art. 254; nota da Câmara sobre ADI 2404.',
  ['Distinguir o dever de aviso da parte relativa ao horário autorizado, declarada inconstitucional.','A sanção não pode apoiar-se na expressão afastada pelo STF.'],[
  ['Considerar todo o artigo revogado, inclusive o dever de aviso.','A nota não equivale à revogação integral do artigo.'],
  ['Aplicar a vinculação horária porque a expressão ainda aparece na compilação.','A presença gráfica do texto não restabelece a parte declarada inconstitucional.'],
  ['Transformar a infração administrativa em crime de desobediência em toda hipótese.','A nota não cria essa conversão automática.'],
  ['Desconsiderar a classificação em espetáculos presenciais por efeito necessário da decisão.','A decisão indicada sobre horário não afasta indistintamente outras regras de proteção.']]);
 add('penal:26','eca-cadastros','caso','Uma gestante informa à equipe de saúde que deseja entregar o filho para adoção. Qual encaminhamento corresponde ao art. 258-B do ECA?','ECA, art. 258-B.',
  ['Encaminhamento imediato à autoridade judiciária, pelos sujeitos indicados no dispositivo.','A norma protege o procedimento regular de entrega e adoção.'],[
  ['Escolha direta de família pela equipe, mediante ajuste particular.','O encaminhamento judicial não pode ser substituído por negociação informal.'],
  ['Comunicação apenas depois do nascimento e mediante condenação da mãe.','O dispositivo também alcança gestante e não exige condenação.'],
  ['Presunção de crime de entrega mediante recompensa pela manifestação de interesse.','Manifestar interesse em entrega regular não prova paga ou recompensa.'],
  ['Remessa exclusiva a cadastro privado, sem autoridade judiciária.','O art. 258-B exige encaminhamento à autoridade judiciária.']]);
 add('penal:29','abuso-esferas','lei','Os arts. 6º a 8º da Lei de Abuso de Autoridade estabelecem qual relação entre as esferas?','Lei 13.869/2019, arts. 6º a 8º.',
  ['Independência com limites quanto a existência, autoria e justificantes decididas criminalmente.','Os arts. 7º e 8º limitam a independência nos termos que descrevem.'],[
  ['Toda decisão administrativa impede instauração de ação penal.','A lei não estabelece essa subordinação geral.'],
  ['Sanções civis excluem automaticamente as sanções administrativas.','As sanções cabíveis podem coexistir, observados os respectivos fundamentos.'],
  ['O reconhecimento criminal de legítima defesa nunca repercute fora da esfera penal.','O art. 8º prevê a repercussão das justificantes enumeradas.'],
  ['A condenação penal converte qualquer dano em sanção disciplinar idêntica.','A responsabilização administrativa tem seus pressupostos e procedimento.']]);
 add('penal:29','abuso-noite','caso','Preso não capturado em flagrante consente em interrogatório policial durante o repouso noturno, mas não está devidamente assistido. O consentimento satisfaz a exceção do art. 18?','Lei 13.869/2019, art. 18.',
  ['Não. A exceção por consentimento exige que esteja devidamente assistido.','A assistência é requisito expresso dessa alternativa legal.'],[
  ['Sim, desde que o interrogador registre somente o consentimento.','O registro não substitui o requisito de assistência.'],
  ['Sim, pois a exceção vale para qualquer prisão que não seja flagrante.','A ausência de flagrante não cria dispensa de assistência.'],
  ['Não, porque a lei proíbe interrogatório noturno mesmo em flagrante.','O dispositivo contém exceção para captura em flagrante.'],
  ['Sim, se a autoridade alegar que o processo será concluído mais rápido.','Celeridade não substitui as exceções previstas.']]);
 add('penal:29','abuso-cela','lei','Qual hipótese também é abrangida pelo parágrafo único do art. 21 da Lei 13.869/2019?','Lei 13.869/2019, art. 21.',
  ['Manter criança ou adolescente na mesma cela com maior de idade ou em ambiente inadequado.','Essa proteção está expressa no parágrafo único, observado o ECA.'],[
  ['Apenas manter adultos de sexos diferentes no mesmo prédio.','O caput fala em mesma cela ou espaço de confinamento e o parágrafo protege menores.'],
  ['Realizar audiência com adolescente na presença de defensor adulto.','Presença de defensor em audiência não corresponde à conduta de confinamento descrita.'],
  ['Acomodar adolescentes em ambientes adequados separados de adultos.','A hipótese descrita não preenche a proibição indicada.'],
  ['Manter preso adulto em qualquer cela individual.','Cela individual de adulto não integra, por si, a conduta do art. 21.']]);
 add('penal:29','abuso-cenario','caso','Durante diligência, um agente altera artificiosamente a posição de um objeto para atribuir responsabilidade criminal a terceiro, com a finalidade específica comprovada. Qual artigo descreve esse núcleo?','Lei 13.869/2019, arts. 1º e 23.',
  ['Art. 23, sobre inovação artificiosa no estado de lugar, coisa ou pessoa.','O cenário e a finalidade correspondem à descrição desse dispositivo.'],[
  ['Art. 18, sobre interrogatório no repouso noturno.','O fato não descreve interrogatório noturno.'],
  ['Art. 21, sobre separação no confinamento.','O núcleo não é a manutenção de presos na mesma cela.'],
  ['Art. 36, sobre indisponibilidade financeira excessiva.','Não há bloqueio judicial de ativos no caso.'],
  ['Art. 11, que institui tipo vigente de alteração de provas.','O art. 11 está vetado; a alteração é examinada pelo art. 23.']]);
 add('penal:29','abuso-indicios','lei','Qual situação é expressamente ressalvada pelo parágrafo único do art. 27 da Lei 13.869/2019?','Lei 13.869/2019, art. 27.',
  ['Sindicância ou investigação preliminar sumária devidamente justificada.','A ressalva preserva a apuração preliminar justificada.'],[
  ['Toda investigação sem indícios, se o agente prometer encerrá-la rapidamente.','Promessa de rapidez não substitui fundamento e a ressalva legal.'],
  ['Persecução contra pessoa que o agente sabe inocente.','Essa situação é examinada no art. 30, não constitui a ressalva.'],
  ['Investigação prorrogada para prejudicar o investigado.','Procrastinação em prejuízo é tratada pelo art. 31.'],
  ['Divulgação de gravação sem relação com a prova.','A divulgação descrita é objeto do art. 28, não dessa ressalva.']]);
 add('penal:29','abuso-bloqueio','caso','Em processo judicial, há indisponibilidade de ativos exacerbadamente superior à dívida estimada. A parte demonstra o excesso, e o responsável deixa de corrigi-lo, presentes os demais requisitos subjetivos. Qual análise corresponde ao art. 36?','Lei 13.869/2019, arts. 1º e 36.',
  ['O conjunto descrito pode preencher o tipo, que exige excesso exacerbado e falta de correção após demonstração.','A análise reúne os requisitos objetivos indicados no artigo e mantém a exigência subjetiva.'],[
  ['A simples divergência pequena de cálculo já seria suficiente, sem os demais elementos.','O tipo exige extrapolação exacerbada e a omissão de corrigir após demonstração.'],
  ['A demonstração do excesso pela parte é irrelevante para o dispositivo.','A sequência após demonstração integra a descrição legal.'],
  ['O artigo se limita a bloqueios administrativos sem processo judicial.','O texto exige indisponibilidade em processo judicial.'],
  ['A finalidade específica é dispensada em crimes sobre ativos financeiros.','O art. 1º, § 1º, continua aplicável.']]);
 add('penal:14','domicilio-lei','lei','No conceito de casa do art. 150 do CP, qual ambiente está expressamente abrangido?','CP, art. 150, § 4º, III.',
  ['Compartimento não aberto ao público onde alguém exerce profissão ou atividade.','Essa é uma das hipóteses expressas do § 4º.'],[
  ['Qualquer área comercial aberta ao público, sem distinção de compartimentos.','O dispositivo destaca compartimento não aberto ao público.'],
  ['Apenas imóvel residencial registrado em nome do ofendido.','O conceito não se limita à propriedade residencial formal.'],
  ['Exclusivamente a sede de empresa pertencente a pessoa física.','A lei não contém essa exigência de titularidade.'],
  ['Somente edificação com numeração municipal e escritura pública.','Esses documentos não são elementos do conceito penal indicado.']]);
 add('penal:30','apropriacao-lei','lei','Qual circunstância constitui causa de aumento expressa no art. 168, § 1º, do CP?','CP, art. 168, § 1º, III.',
  ['Ter recebido a coisa em razão de ofício, emprego ou profissão.','O inciso III aumenta a pena de um terço nessa hipótese.'],[
  ['A coisa possuir valor sentimental, independentemente das demais circunstâncias.','Valor sentimental não é a majorante enumerada no § 1º.'],
  ['O agente receber coisa própria para reparo.','A forma básica exige coisa alheia móvel.'],
  ['A devolução atrasar por motivo comprovadamente involuntário.','O atraso involuntário não constitui essa causa de aumento nem demonstra apropriação dolosa.'],
  ['A entrega ter sido obtida por fraude antecedente como requisito da apropriação.','Fraude antecedente orienta outro enquadramento, não a majorante indicada.']]);
 add('penal:23','registro-caso','caso','O proprietário mostra certificado de registro de validade nacional e, apenas com ele, pretende circular armado fora dos locais autorizados à posse. Qual distinção é necessária?','Lei 10.826/2003, arts. 5º e 6º.',
  ['Validade nacional do registro não equivale a autorização de porte para circulação.','O art. 5º delimita os locais de manutenção, e porte tem fundamento próprio.'],[
  ['O registro só possui validade no município onde foi expedido.','O artigo atribui validade nacional ao certificado, sem convertê-lo em porte.'],
  ['O certificado autoriza circulação nacional se a arma estiver municiada.','Estar municiada não cria autorização de porte.'],
  ['A posse regular e o porte são o mesmo instituto com nomes alternativos.','Os institutos possuem funções e pressupostos distintos.'],
  ['O local de trabalho é permitido a qualquer empregado sem relação com sua responsabilidade pelo estabelecimento.','A hipótese do art. 5º exige que o proprietário seja titular ou responsável legal.']]);
 add('penal:26','eca-bebida','caso','Um estabelecimento vende bebida alcoólica a adolescente. O responsável sustenta que a multa administrativa do art. 258-C substitui a análise criminal. Qual resposta é adequada?','ECA, arts. 243 e 258-C.',
  ['A resposta administrativa não dispensa examinar os elementos do crime do art. 243.','As normas possuem natureza e pressupostos próprios; uma não substitui automaticamente a outra.'],[
  ['A venda de bebida só tem relevância se houver morte.','O art. 243 não exige morte na forma descrita.'],
  ['A entrega gratuita afasta as duas normas porque o art. 243 exige lucro.','O art. 243 abrange fornecimento gratuito, sem exigir lucro.'],
  ['O art. 258-C determina prisão como medida administrativa.','A medida indicada é interdição do estabelecimento até recolhimento da multa.'],
  ['O art. 243 foi revogado pela criação da multa.','A infração administrativa não revogou o tipo penal.']]);
 add('penal:26','eca-identidade','caso','Uma publicação mostra adolescente a quem se atribui ato infracional de modo a permitir sua identificação. A equipe afirma que ocultar apenas o nome torna a divulgação regular. Qual análise segue o art. 247?','ECA, art. 247, caput e § 1º.',
  ['A imagem identificável também exige exame da infração, mesmo sem divulgação do nome.','O § 1º alcança imagem, vídeo ou transmissão que permita identificação.'],[
  ['A proteção restringe-se ao nome escrito em documento oficial.','A norma tem alcance maior e contempla imagem identificável.'],
  ['A imputação de ato infracional elimina a proteção de identidade.','O dispositivo protege justamente a situação descrita.'],
  ['Uma publicação digital é excluída por não utilizar papel.','O meio digital não afasta por si o alcance do artigo.'],
  ['Qualquer sanção do § 2º pode ser aplicada sem considerar a nota de inconstitucionalidade.','A parte afastada pelo STF não pode fundamentar sanção.']]);
 add('penal:29','abuso-silencio','caso','Durante interrogatório, o preso declara que exercerá o direito ao silêncio. O agente prossegue com a inquirição, presentes a finalidade específica e os demais requisitos. Qual proteção é diretamente pertinente?','Lei 13.869/2019, art. 15, parágrafo único, I.',
  ['O art. 15 também alcança o prosseguimento diante da opção pelo silêncio.','O parágrafo único protege essa opção expressamente.'],[
  ['O silêncio só importa depois de condenação definitiva.','A garantia incide no interrogatório, sem essa condição.'],
  ['O parágrafo único trata apenas de indenização civil.','Ele descreve hipóteses equiparadas relacionadas ao interrogatório.'],
  ['A finalidade específica é substituída pela mera nulidade do ato.','A nulidade não dispensa o elemento subjetivo legal.'],
  ['O dispositivo exige que o interrogado seja testemunha sujeita a sigilo profissional.','O caput trata do sigilo, mas o parágrafo contém proteção própria ao interrogado.']]);
 add('penal:29','abuso-pedido','caso','O responsável retém injustificadamente o envio de pedido do preso ao juiz para apreciar a legalidade da custódia, com finalidade típica comprovada. Qual dispositivo é especificamente relacionado ao fato?','Lei 13.869/2019, art. 19.',
  ['Art. 19, que protege o envio do pleito ao controle judicial.','A conduta de impedir ou retardar injustificadamente o envio é expressa.'],[
  ['Art. 37, por qualquer pedido formulado por preso ser pedido de vista.','Pedido de vista em colegiado é situação distinta.'],
  ['Art. 24, por se tratar de admissão hospitalar após óbito.','Esse fato não está descrito no caso.'],
  ['Art. 11, que prevê a mesma omissão em tipo vigente.','O art. 11 está vetado.'],
  ['Art. 36, pois o objeto de todo pedido judicial é ativo financeiro.','O dispositivo financeiro possui requisitos que não correspondem ao caso.']]);
 add('penal:18','concurso-elementar','caso','Um particular, ciente da condição funcional do servidor, colabora dolosamente em peculato. Qual regra deve orientar a análise da condição pessoal?','CP, arts. 29, 30, 312 e 327.',
  ['A qualidade funcional, quando elementar conhecida, pode comunicar-se na imputação.','O art. 30 ressalva as elementares, sem dispensar os demais requisitos do concurso.'],[
  ['Toda condição pessoal se comunica por mera amizade com o autor.','A amizade não substitui a regra das elementares nem a colaboração dolosa.'],
  ['A ausência de vínculo empregatício impede qualquer participação no crime funcional.','A elementar pode comunicar-se ao particular que dela tem conhecimento.'],
  ['Conhecer a condição funcional torna dispensável contribuir para o fato.','O concurso exige contribuição e vínculo subjetivo, não apenas conhecimento.'],
  ['A comunicabilidade cria vínculo estatutário entre o particular e o Estado.','A comunicação é regra de imputação penal, sem transformar o particular em servidor.']]);
 // Improve flagged distractors in place: keep question IDs, correct indices and factual proposition.
 const replacements={
  q464:{options:['Nos atos criminais, ficando o acompanhamento cível restrito à reparação já deferida.','Nos atos cíveis, ficando a defesa criminal sujeita a autorização do juiz.','Na fase judicial criminal, excluídos os atos processuais cíveis.','Nos atos em que o autor do racismo seja funcionário público.','Em todos os atos processuais cíveis e criminais.'],explanations:['O art. 20-D inclui atos cíveis sem essa limitação à reparação deferida.','A norma também inclui atos criminais, sem a autorização adicional proposta.','A exclusão dos atos processuais cíveis contraria o dispositivo.','A condição funcional do autor não limita essa garantia.','Correta. O art. 20-D assegura acompanhamento nos atos processuais cíveis e criminais.']},
  q502:{options:['Autoridade judicial; também pelo delegado, se o município não for sede de comarca.','Delegado em qualquer município, com posterior comunicação ao juiz.','Policial na falta de delegado, aplicando a mesma exceção do art. 12-C.','Autoridade judicial ou delegado, apenas após contraditório prévio.','Delegado em sede de comarca, desde que comunique ao juiz em 24 horas.'],explanations:['Correta. Essa é a hipótese do art. 12-D estudada na aula.','A atribuição excepcional ao delegado exige município que não seja sede de comarca.','O art. 12-D não reproduz a hipótese do policial prevista no art. 12-C.','O dispositivo não contém a exigência adicional de contraditório prévio proposta.','Comunicação posterior não afasta a condição territorial expressa.']},
  q513:{options:['Arts. 28 e 33 a 37.','Arts. 33 a 39.','Arts. 33 a 38, excluído o art. 39.','Arts. 33 a 37.','Art. 33, caput e § 1º, excluídos os demais delitos.'],explanations:['O art. 28 não integra o recorte da majorante do art. 40.','Os arts. 38 e 39 não integram o recorte.','O art. 38 também está fora do recorte.','Correta. O art. 40 indica as penas dos arts. 33 a 37.','O alcance não se limita ao art. 33; também inclui os arts. 34 a 37.']}
 };
 for(const [id,patch] of Object.entries(replacements)){const q=QUIZ_BANK.find(q=>q.id===id);if(!q)throw Error('Questão de revisão ausente: '+id);Object.assign(q,patch);}
})();
