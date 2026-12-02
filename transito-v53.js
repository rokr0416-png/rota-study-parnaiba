/* V53 — reforço didático de Trânsito. Anexar exemplos preserva os índices já salvos. */
const TRANSITO_V53_EXAMPLES={
  'ctb:9':[
    'Exemplo resolvido: uma caminhonete está parada em via aberta à circulação para descarregar mercadorias, enquanto um grupo conduz animais pela mesma via. Ambas as situações integram o conceito de trânsito do art. 1º, § 1º: ele alcança carga e descarga e animais, inclusive em grupos. A questão não pode restringir trânsito a veículos em movimento.',
    'Exemplo resolvido: um veículo ocupa sem credencial uma vaga reservada em estacionamento de centro comercial. O art. 2º, parágrafo único, inclui o estacionamento privado de uso coletivo entre as vias terrestres para efeitos do CTB. Para saber quem pode autuar, porém, é preciso consultar a regra de competência: o art. 24, § 3º, limita a atuação municipal nesse tipo de local às infrações de uso de vagas reservadas. A abrangência do Código e a competência do agente são perguntas diferentes.',
    'Exemplo resolvido: a falta de manutenção de uma sinalização sob responsabilidade de um órgão do SNT causa um dano comprovado. O art. 1º, § 3º, prevê responsabilidade objetiva do órgão dentro de sua competência: examinam-se dano, vínculo causal e circunstâncias do caso, sem exigir prova de culpa do agente. Se não houver relação entre a falha e o dano, a simples existência de uma placa defeituosa não basta para concluir pela indenização.',
    'Exemplo resolvido: moradores pedem por escrito uma faixa de pedestres em frente a uma escola. O órgão deve analisar o pedido e responder por escrito, explicando a decisão e, se pertinente, quando a providência ocorrerá (arts. 72 e 73). O pedido não obriga a instalar exatamente a faixa solicitada: a solução depende da avaliação técnica das condições da via.',
    'Exemplo resolvido: o CONTRAN fixa os temas das campanhas nacionais do ano, e uma cidade cria campanha adicional para um trecho com muitos sinistros durante as férias. As duas ações são compatíveis com o art. 75: há planejamento nacional e campanhas locais adaptadas à realidade da circunscrição. O caráter permanente impede concluir que educação para o trânsito só existe durante a Semana Nacional de Trânsito.'
  ],
  'ctb:0':[
    'Exemplo resolvido: uma questão pergunta quem estabelece a norma de fiscalização, quem mantém o registro nacional e quem julga o primeiro recurso de uma multa municipal. O CONTRAN exerce a função normativa; o órgão máximo executivo da União mantém os registros previstos no art. 19; a JARI vinculada ao órgão que aplicou a penalidade julga o recurso (arts. 12, 16 e 17). Identificar a tarefa antes de escolher o órgão evita trocar atribuições apenas porque todos integram o SNT.',
    'Exemplo resolvido: o CONTRAN edita norma regulamentar ordinária e a submete à consulta pública por pelo menos 30 dias. Em urgência e relevante interesse público, seu presidente pode editar deliberação ad referendum; se o Plenário não a aprovar em 120 dias, ela perde eficácia, preservados os efeitos produzidos, e não pode ser reeditada (art. 12, §§ 1º, 3º e 4º). A exceção urgente não vira autorização para renovar indefinidamente a mesma deliberação.',
    'Exemplo resolvido: um condutor recorre de penalidade imposta por órgão municipal. A JARI ligada ao órgão examina o primeiro recurso; se houver novo recurso cabível contra sua decisão, o CETRAN atua na instância prevista no art. 14, V, e no art. 289. A JARI não é o conselho estadual, e o CETRAN também tem outras atribuições, como dirimir conflito de circunscrição entre municípios do mesmo Estado.',
    'Exemplo resolvido: uma equipe orienta o fluxo junto a veículo imobilizado, sem lavrar auto. A orientação pode integrar a operação de trânsito definida no Anexo I; autuar exige exercício regular da fiscalização por agente competente. A Polícia Militar pode atuar como agente do órgão executivo ou rodoviário quando existir convênio, nos limites dele (art. 23, III). Nem toda atuação na via equivale a poder automático de autuação.',
    'Exemplo resolvido: veículo sem o registro exigido no art. 233 é encontrado em rua municipal, sem convênio de delegação aplicável. O art. 22, § 2º, reserva a fiscalização dessa infração ao órgão estadual ou distrital; o fato de a rua ser municipal não altera a lista privativa. Já estacionar irregularmente no art. 181 integra a lista municipal do art. 24, § 4º. O art. 24-A admite concorrência nas demais hipóteses e delegação formal das privativas.',
    'Exemplo resolvido: a prefeitura não possui órgão executivo de trânsito próprio, mas pretende organizar a atividade mediante convênio com integrante do SNT. O art. 25, § 2º, admite que a própria prefeitura celebre o convênio nessa situação, inclusive mediante consórcio com outro ente federativo. Isso não dispensa a integração exigida pelo art. 24, § 2º, nem transforma uma delegação informal a particular em convênio legal.',
    'Exemplo resolvido: antes de responder quem autua, identifique o dispositivo da infração, a lista de competência, a circunscrição e eventual convênio. Para o art. 218, a lista privativa municipal do art. 24, § 4º, é decisiva; para o art. 233, a lista estadual do art. 22, § 2º, é decisiva. Se a pergunta tratar de recurso após penalidade municipal, muda a atividade: o julgamento inicial cabe à JARI, não ao agente autuador.'
  ]
};
for(const [id,examples] of Object.entries(TRANSITO_V53_EXAMPLES)){
  if(!LESSONS[id]||LESSONS[id].chapters.length!==examples.length) throw Error(`Capítulos inesperados em ${id}`);
  examples.forEach((example,index)=>LESSONS[id].chapters[index].paras.push(example));
  LESSONS[id].updated='02/12/2026';
}
const TRANSITO_V53_EXPLANATIONS={
  q120:[
    'Incompleta: carga e descarga integram o conceito de trânsito (I), mas o art. 1º, § 2º, também garante a todos o direito ao trânsito seguro (II).',
    'Correta. O § 1º inclui carga e descarga (I), o § 2º assegura trânsito seguro (II), e o § 1º também inclui animais isolados ou em grupos, tornando III falsa.',
    'III é falsa porque o § 1º inclui animais em grupos; além disso, I é verdadeira, pois carga e descarga também são trânsito.',
    'I é verdadeira, mas III é falsa: a presença de animais conduzidos em grupo não retira a situação do conceito legal. II também é verdadeira.',
    'A inclusão de III torna a opção errada: o art. 1º, § 1º, expressamente abrange animais isolados ou em grupos, conduzidos ou não.'
  ],
  q121:[
    'A rodovia é uma via terrestre, mas o art. 2º não restringe a aplicação do CTB a rodovias federais nem exige pavimentação.',
    'Uma residência privada sem circulação coletiva não corresponde, por esse fato apenas, às vias ou áreas enumeradas no art. 2º.',
    'O art. 2º alcança ruas, avenidas, caminhos, estradas e outras vias, inclusive nas hipóteses do parágrafo único; não se limita a avenidas municipais.',
    'Correta. O parágrafo único inclui expressamente estacionamentos de estabelecimentos privados de uso coletivo entre as vias terrestres para efeitos do CTB.',
    'A localização rural, sozinha, não basta: é preciso identificar uma via terrestre abrangida pelo art. 2º ou hipótese do parágrafo único.'
  ],
  q122:[
    'Correta. O art. 1º, § 3º, prevê responsabilidade objetiva do integrante do SNT dentro de sua competência por dano causado por ação, omissão ou erro nos serviços ligados ao trânsito seguro.',
    'O regime expresso é objetivo; a análise envolve dano e nexo causal, sem depender de demonstrar dolo do dirigente.',
    'O § 3º fala em danos aos cidadãos ligados à execução e manutenção de programas, projetos e serviços; não exige infração penal.',
    'Omissão é uma das hipóteses mencionadas expressamente; ainda é necessário verificar dano e relação causal com a atuação do órgão competente.',
    'A norma alcança os órgãos e entidades componentes do SNT dentro de suas respectivas competências, não apenas o CONTRAN.'
  ],
  q123:[
    'O art. 74 trata educação como direito de todos e dever prioritário dos integrantes do SNT; por isso ela não é facultativa.',
    'O dever recai sobre os componentes do SNT em todas as esferas, não exclusivamente sobre os Municípios.',
    'Correta. O art. 74, § 1º, exige coordenação educacional em cada órgão ou entidade componente do SNT.',
    'Educação e fiscalização são atividades do SNT com finalidades próprias; o art. 74 não elimina a fiscalização.',
    'O § 2º atribui aos órgãos executivos de trânsito a promoção de Escolas Públicas de Trânsito na estrutura ou mediante convênio, sem exclusividade federal.'
  ],
  q124:[
    'O calendário e os temas das campanhas nacionais são fixados anualmente pelo CONTRAN, conforme o caput do art. 75, e não pelo CETRAN.',
    'O art. 75, § 2º, dá às campanhas caráter permanente; a Semana Nacional de Trânsito é período de atenção especial, não o único momento de educação.',
    'O § 1º manda os órgãos do SNT promoverem outras campanhas em sua circunscrição, de acordo com as peculiaridades locais.',
    'O § 2º prevê divulgação gratuita pelos serviços públicos de rádio e difusão de sons e imagens nele indicados.',
    'Correta. O CONTRAN define anualmente temas e cronogramas nacionais; os órgãos também fazem campanhas locais, e o § 2º estabelece caráter permanente.'
  ],
  q125:[
    'O pedido cria dever de análise e resposta, mas a escolha da sinalização depende da avaliação técnica; os arts. 72 e 73 não impõem instalação automática.',
    'O art. 72 confere a cidadãos e entidades civis o direito de solicitar sinalização, fiscalização e equipamentos por escrito.',
    'Correta. Pelo art. 73, o órgão analisa e responde por escrito, esclarecendo ou justificando se pode atender e, se pertinente, quando ocorrerá.',
    'A lei prevê solicitação diretamente aos órgãos do SNT; não exige ação judicial para o órgão examinar a demanda.',
    'O art. 73 exige resposta escrita, o que permite ao solicitante conhecer e verificar a justificativa apresentada.'
  ],
  q126:[
    'Correta. O art. 3º aplica o CTB a qualquer veículo e aos proprietários e condutores de veículos nacionais ou estrangeiros em território brasileiro.',
    'A origem estrangeira do veículo não produz a exclusão geral alegada; o art. 3º a menciona expressamente.',
    'Ser veículo particular não cria exceção geral ao art. 3º; essa distinção não resolve a abrangência do Código.',
    'O CTB não deixa de alcançar o veículo estrangeiro em via municipal: a abrangência da lei não depende dessa esfera territorial.',
    'A aplicação do CTB não começa apenas após sinistro com vítima; ela rege as situações de trânsito dentro de seu alcance legal.'
  ],
  q127:[
    'O art. 74, § 2º, determina aos órgãos executivos de trânsito promover Escolas Públicas de Trânsito, inclusive mediante convênio.',
    'Correta. A escola pode funcionar na estrutura do órgão ou por convênio, desde que observados os moldes e padrões do CONTRAN.',
    'A JARI julga recursos contra penalidades; o art. 74, § 2º, não lhe dá poder de autorizar a escola.',
    'O Ministério da Saúde participa de campanhas de primeiros socorros pelo art. 77; não é titular obrigatório de todas as escolas.',
    'Mesmo no funcionamento por convênio, permanecem exigíveis os moldes e padrões estabelecidos pelo CONTRAN.'
  ],
  q128:[
    'O art. 1º, § 5º, prioriza a defesa da vida, inclusive saúde e meio ambiente; fluidez não tem precedência absoluta.',
    'Arrecadação não é o critério do § 5º. O projeto deve considerar a prioridade legal de proteção da vida diante do risco aos pedestres.',
    'O § 2º atribui aos integrantes do SNT, no âmbito de suas competências, o dever de adotar medidas para o trânsito seguro.',
    'Correta. Retirar proteção indispensável dos pedestres para aumentar a fluidez contraria a prioridade da defesa da vida, que inclui saúde e meio ambiente.',
    'O trânsito seguro é direito de todos nas vias abrangidas pelo CTB; o art. 1º não restringe esse dever às rodovias.'
  ],
  q129:[
    'O art. 75, § 2º, caracteriza as campanhas como permanentes; a semana nacional recebe destaque, mas não limita o calendário.',
    'Os temas e cronogramas nacionais cabem ao CONTRAN pelo art. 75, caput; a JARI exerce julgamento de recursos.',
    'Educação para o trânsito é direito de todos (art. 74) e envolve campanhas contínuas, não só formação de condutores.',
    'O § 1º exige campanhas locais adaptadas às peculiaridades da circunscrição; não condiciona participação a infração prévia.',
    'Correta. O art. 75 combina planejamento nacional, ações locais e caráter permanente; a cidade pode agir fora da semana nacional.'
  ],
  q30:[
    'Correta. Estabelecer diretrizes para o regimento das JARI é atribuição normativa do CONTRAN (art. 12, VI); organizar e manter o RENACH cabe ao órgão máximo executivo da União (art. 19, VIII).',
    'A ordem foi invertida: manter o RENAVAM é atribuição executiva federal (art. 19, IX); estabelecer diretrizes das JARI cabe ao CONTRAN (art. 12, VI).',
    'Recursos de penalidades municipais seguem as instâncias do CTB, começando pela JARI; os integrantes do CETRAN são nomeados pelo governador (art. 15).',
    'A expedição de documentos pelo órgão estadual segue a delegação do art. 22, II; conflitos entre municípios são resolvidos pelo CETRAN (art. 14, IX).',
    'O CONTRAN não nomeia governadores nem detém exclusividade sobre escolas municipais; o art. 24, XXIII, prevê essa atuação local.'
  ],
  q31:[
    'I é verdadeira pelo art. 10, § 6º, mas II também: a consulta pública ordinária do art. 12, § 1º, tem prazo mínimo de 30 dias.',
    'II é verdadeira, porém III erra no final: a deliberação urgente não aprovada em 120 dias perde eficácia e sua reedição é vedada (art. 12, § 4º).',
    'Correta. I e II correspondem aos arts. 10, § 6º, e 12, § 1º; III é falsa porque o art. 12, § 4º, II, proíbe reeditar a deliberação.',
    'A reunião das três afirmações falha em III: a preservação dos efeitos produzidos não dá autorização para reeditar a deliberação urgente.',
    'III é falsa porque a reedição é vedada; além disso, I e II são verdadeiras nos dispositivos de quórum e consulta pública.'
  ],
  q32:[
    'O art. 24, § 4º, reserva ao Município, entre outras, a fiscalização dos arts. 181 e 218; a regra de concorrência não transforma essas hipóteses em exclusividade estadual.',
    'As listas privativas continuam expressas nos arts. 22, § 2º, e 24, § 4º, e são ressalvadas pelo art. 24-A.',
    'O art. 24, § 2º, ainda exige integração do Município ao SNT para exercer as competências municipais.',
    'O parágrafo único do art. 24-A permite delegar por convênio as competências privativas das duas listas.',
    'Correta. A fiscalização é concorrente fora das ressalvas; as competências privativas listadas podem ser delegadas por convênio (arts. 24-A e 25).'
  ],
  q33:[
    'O art. 181 é da lista municipal, mas os arts. 233 e 240 constam da lista estadual ou distrital do art. 22, § 2º.',
    'Correta. Estacionamento irregular (181), excesso de velocidade (218) e velocidade inferior à metade da máxima em certas condições (219) constam do art. 24, § 4º.',
    'O art. 165-D é privativo do órgão estadual ou distrital; os arts. 182 e 245 integram a lista municipal.',
    'Os arts. 241 e 242 são da lista estadual ou distrital; apenas o art. 279-A aparece na lista municipal.',
    'O art. 243 é estadual ou distrital; os arts. 95 e 183 são municipais. Uma opção mista não atende à exigência de exclusividade.'
  ],
  q34:[
    'I é verdadeira, pois a JARI funciona junto ao órgão executivo; III é falsa, pois o art. 15, § 3º, admite recondução.',
    'II é verdadeira: a JARI pode pedir informações complementares. III é falsa, pois a recondução de membro do CETRAN é permitida.',
    'I e II são verdadeiras pelos arts. 16 e 17, II; a sequência erra ao marcar ambas como falsas e III como verdadeira.',
    'Correta. A JARI funciona junto ao órgão executivo e pode pedir informações; o mandato do CETRAN é de dois anos com recondução admitida.',
    'A terceira proposição é falsa: o art. 15, § 3º, prevê mandato de dois anos, mas admite recondução.'
  ],
  q35:[
    'O art. 2º, parágrafo único, abrange estacionamentos privados de uso coletivo; o art. 24, § 3º, trata especificamente da atuação municipal nesse local.',
    'O § 3º do art. 24 limita, em edifícios privados de uso coletivo, o exercício do inciso VI às infrações relativas ao uso de vagas reservadas.',
    'Correta. A vaga reservada foi usada sem a credencial exigida, justamente a espécie de infração alcançada pela competência municipal no art. 24, § 3º.',
    'O art. 24 atribui a atuação descrita ao órgão executivo municipal integrado ao SNT, observados os requisitos; não a reserva à União.',
    'O CETRAN tem funções de conselho e de julgamento de recursos; não substitui o agente municipal competente para lavrar a autuação.'
  ],
  q36:[
    'A circunscrição municipal da rua não elimina a reserva material do art. 22, § 2º, referente à infração do art. 233.',
    'O art. 24-A cria regra concorrente, mas ressalva expressamente a lista estadual do art. 22, § 2º.',
    'Municípios integrados ao SNT podem fiscalizar e aplicar penalidades dentro de suas competências; o problema é a infração específica do art. 233 sem delegação.',
    'A JARI julga recursos contra penalidades e não cria competência de fiscalização por autorização prévia.',
    'Correta. O art. 233 está na lista privativa estadual ou distrital; sem convênio de delegação aplicável, o órgão municipal não pode autuá-lo só porque o fato ocorreu em sua rua.'
  ],
  q37:[
    'Correta. Após decisão da JARI em penalidade municipal, o novo recurso cabível é apreciado pelo CETRAN, conforme arts. 14, V, a, e 289, II.',
    'Não existe segunda instância federal universal: o órgão competente depende de quem impôs a penalidade, como disciplina o art. 289.',
    'O agente que lavrou o auto não se transforma em colegiado recursal superior à JARI; o CTB atribui o julgamento seguinte ao conselho competente.',
    'A PRF exerce atribuições próprias nas vias federais, mas não julga nessa função o recurso contra multa de órgão municipal.',
    'O recurso administrativo previsto no CTB segue os órgãos do SNT; a Câmara Municipal não é a instância revisora da penalidade.'
  ],
  q38:[
    'O art. 25, § 2º, permite precisamente o convênio direto pela prefeitura quando não houver órgão executivo de trânsito municipal próprio.',
    'Correta. A prefeitura pode celebrar convênio com integrante do SNT nessa hipótese, inclusive por consórcio, observadas as regras de integração e competência.',
    'Ser membro da JARI não é condição legal para a prefeitura celebrar o convênio previsto no art. 25, § 2º.',
    'A ausência de órgão próprio permite o convênio formal descrito na lei; não autoriza delegação informal e irrestrita a qualquer particular.',
    'O art. 25 contempla convênios envolvendo a prefeitura municipal nas condições do § 2º, sem exclusividade da União ou dos Estados.'
  ],
  q39:[
    'A JARI julga recursos contra penalidades do órgão junto ao qual funciona; conflito de circunscrição entre municípios é atribuição do CETRAN.',
    'A PRF tem competências nas rodovias e estradas federais, mas o art. 14, IX, atribui ao CETRAN o conflito municipal descrito.',
    'Manter o RENAVAM é atribuição executiva federal; essa função cadastral não decide conflito de circunscrição entre municípios.',
    'Correta. O art. 14, IX, dá ao CETRAN competência para dirimir conflitos de circunscrição e competência de trânsito no âmbito dos Municípios.',
    'Câmaras temáticas assessoram tecnicamente o CONTRAN; o art. 14, IX, não lhes atribui julgamento originário desse conflito.'
  ]
};
for(const [id,explanations] of Object.entries(TRANSITO_V53_EXPLANATIONS)){
  const question=QUIZ_BANK.find(item=>item.id===id);
  if(!question||question.options.length!==explanations.length||!['ctb:9','ctb:0'].includes(question.lessonId)) throw Error(`Questão inesperada em ${id}`);
  question.explanations=explanations;
}
