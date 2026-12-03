/* ROTA STUDY — mapa inicial preservado e complementado com conferência do edital oficial (01/12/2026). */
const SUBJECTS=[
 {id:'port',name:'Língua Portuguesa',short:'Português',icon:'Aa',q:10,pts:15,topics:['Interpretação e compreensão textual','Gêneros e tipologias textuais','Classes de palavras e morfologia','Sintaxe da oração e do período','Concordância verbal e nominal','Regência e crase','Pontuação e reescrita','Coesão, coerência e semântica']},
 {id:'rlm',name:'Raciocínio Lógico e Matemático',short:'Raciocínio lógico',icon:'∑',q:5,pts:5,topics:['Operações, frações e porcentagens','Razões, proporções e regra de três','Equações e problemas','Proposições e conectivos lógicos','Negação, equivalência e implicação','Tabelas-verdade e argumentos','Conjuntos e sequências','Combinatória e probabilidade']},
 {id:'tic',name:'Conhecimentos de Tecnologia da Informação e Comunicação',short:'Informática e TIC',icon:'⌘',q:5,pts:5,topics:['Sistemas operacionais e arquivos','Editores de texto e planilhas','Internet, navegadores e redes','Segurança da informação e golpes digitais','Proteção de dados e privacidade','Inteligência artificial e automação','Videomonitoramento e reconhecimento facial']},
 {id:'reg',name:'Conhecimentos Regionais de Parnaíba',short:'Regionais',icon:'PI',q:5,pts:5,topics:['História e formação de Parnaíba','Território, localização e limites','Rio Parnaíba e Delta do Parnaíba','População e indicadores oficiais do IBGE','Economia, turismo e patrimônio','Cultura, meio ambiente e áreas protegidas','Organização político-administrativa municipal']},
 {id:'mun',name:'Legislação Municipal',short:'Leis municipais',icon:'§',q:5,pts:5,topics:['Lei Orgânica do Município','Estrutura e organização administrativa local','Normas da Guarda Municipal de Parnaíba','Estatuto e regime dos servidores','Deveres, proibições e responsabilidades','Normas e alterações municipais pertinentes']},
 {id:'ctb',name:'Legislação de Trânsito',short:'Trânsito',icon:'↗',q:10,pts:25,topics:['Sistema Nacional de Trânsito e competências','Normas gerais de circulação e conduta','Sinalização e engenharia de tráfego','Habilitação, registro e licenciamento','Infrações e enquadramentos','Medidas administrativas e penalidades','Fiscalização, autuação e processo administrativo','Recursos, JARI e procedimentos','Crimes de trânsito e Lei Seca']},
 {id:'adm',name:'Direito Administrativo',short:'Administrativo',icon:'≡',q:5,pts:7.5,topics:['Princípios e organização administrativa','Administração direta e indireta','Atos e atributos administrativos','Anulação, revogação e convalidação','Poderes administrativos e poder de polícia','Serviços públicos, bens e responsabilidade civil','Lei 13.022/2014 e guardas municipais']},
 {id:'const',name:'Direito Constitucional',short:'Constitucional',icon:'⚖',q:5,pts:12.5,topics:['Princípios fundamentais','Direitos e garantias fundamentais','Nacionalidade e direitos políticos','Organização do Estado e municípios','Administração Pública e agentes públicos','Segurança Pública e art. 144','Remédios constitucionais e direitos coletivos']},
 {id:'penal',name:'Direito Penal',short:'Penal',icon:'◇',q:5,pts:12.5,topics:['Princípios e aplicação da lei penal','Fato típico, ilicitude e culpabilidade','Excludentes e concurso de pessoas','Crimes contra a pessoa e patrimônio','Crimes contra a Administração Pública','Lei de Drogas e Estatuto do Desarmamento','ECA e Lei Maria da Penha','Abuso de Autoridade e legislação especial']},
 {id:'dh',name:'Direitos Humanos',short:'Direitos humanos',icon:'◎',q:5,pts:7.5,topics:['Dignidade, universalidade e igualdade','Declaração Universal dos Direitos Humanos','Convenção Americana de Direitos Humanos','Direitos da pessoa abordada e presa','Prisão em flagrante e audiência de custódia','Busca pessoal, domiciliar e direitos fundamentais','Uso da força, algemas e proporcionalidade']}
];
// Referência: edital oficial nº 001/2026, Anexo II, páginas 27 a 29,
// publicado no portal do Instituto IGEDUC. Os títulos abaixo são uma decomposição
// pedagógica de trechos expressos do edital, não uma transcrição do anexo.
// Mantemos os índices dos 74 tópicos pré-existentes: o progresso do usuário NÃO
// é associado a outro assunto quando o mapa é ampliado.
const EDITAL_REFERENCE={
  name:'Edital nº 001/2026 — GCM Parnaíba (PI)',
  published:'2026-11-30',
  verified:'2026-12-02',
  annex:'Anexo II, páginas 29–32 — atualização de 02/12/2026',
  pdf:'https://anexos-r2.selecao.net.br/uploads/797/concursos/190/anexos/2f965454-7ae4-4db9-9a9d-c937e0281f1d.pdf',
  listing:'https://www.igeduc.org.br/informacoes/190',
  examQuestions:60,
  examPoints:100,
  passPoints:60
};
const BASE_TOPIC_COUNTS=Object.fromEntries(SUBJECTS.map(s=>[s.id,s.topics.length]));
const OFFICIAL_ADDONS={
  port:[
    'Ortografia oficial: emprego das letras, acentuação e hífen',
    'Gêneros de documentos do serviço público: relatórios, ofícios e ocorrências',
    'Referenciação, substituição, repetição e conectores textuais',
    'Tempos e modos verbais na interpretação e na reescrita',
    'Coordenação e subordinação de orações e de termos',
    'Colocação dos pronomes átonos',
    'Significação de palavras, substituições e equivalência semântica',
    'Reorganização de períodos e reescrita em diferentes níveis de formalidade'
  ],
  rlm:[
    'Números reais: potenciação, radiciação e expressões numéricas',
    'Múltiplos, divisores, máximo divisor comum e mínimo múltiplo comum',
    'Equações e inequações do 1º e do 2º graus',
    'Divisão em partes direta e inversamente proporcionais',
    'Médias aritméticas e regra de três composta',
    'Argumentação lógica, validade de argumentos e diagramas',
    'Arranjos, permutações, combinações e cálculo de probabilidades'
  ],
  tic:[
    'Hardware, software, sistemas operacionais e periféricos',
    'Edição de documentos, planilhas e apresentações em suítes livres e proprietárias',
    'Gerenciamento de pastas, programas e cópias de arquivos',
    'Redes LAN, MAN e WAN; comunicação de dados',
    'Transmissão por par trançado, cabo coaxial, fibra óptica e Wi-Fi',
    'Modem, switch, roteador e ponto de acesso',
    'Internet, intranet, busca, pesquisa e correio eletrônico',
    'Armazenamento em nuvem, sincronização, compartilhamento e backup',
    'Confidencialidade, integridade, disponibilidade e controle de acesso',
    'Engenharia social, phishing, falsidade digital e fraudes de pagamento',
    'Aprendizado de máquina, IA generativa, assistentes e elaboração de prompts',
    'Erros de identificação, viés algorítmico e limites do reconhecimento facial',
    'Videomonitoramento urbano, registros eletrônicos e proteção de imagens'
  ],
  reg:[
    'Origem, povoamento e evolução político-administrativa de Parnaíba',
    'Relevo, clima, vegetação, hidrografia e limites municipais',
    'Manifestações culturais, festas, personalidades e patrimônio local',
    'Organização política do Município e símbolos municipais',
    'Atividades econômicas: comércio, serviços, agropecuária e extrativismo',
    'Fontes exigidas pela IGEDUC: atos municipais, IBGE e patrimônio oficial'
  ],
  mun:[
    'Lei Orgânica: competências e organização dos Poderes municipais',
    'Lei Municipal nº 1.989/2003: criação, estrutura e atribuições da Guarda',
    'Lei nº 1.989/2003, arts. 28 a 31: jornada, regime e escalas',
    'Lei Complementar nº 023/2013: organização e cargos',
    'Lei Complementar nº 010/2017 e alterações nº 014/2017 e nº 020/2018',
    'Leis Complementares nº 053/2021 e nº 096/2025: requisitos de ingresso',
    'Lei nº 1.366/1992: deveres, proibições e responsabilidade do servidor',
    'Lei nº 1.366/1992: procedimento e regime disciplinar'
  ],
  ctb:[
    'CTB, arts. 1º a 4º: segurança, objetivos e responsabilidade',
    'SNT, arts. 5º a 25: estrutura, órgãos e competências',
    'Órgãos municipais, CTB arts. 21, 24 e 25: competências e convênios',
    'CETRAN art. 14 e JARI arts. 16 e 17: composição e competência',
    'Conduta e proteção de pedestres e ciclistas',
    'Educação para o trânsito, cidadania e fiscalização',
    'Sinalização: espécies, hierarquia e obediência',
    'Veículos: classificação, segurança, registro e identificação',
    'CTB, art. 280, § 4º: agente da autoridade e auto de infração',
    'Penalidades versus medidas: remoção, retenção e recolhimento',
    'Autuação, notificação e defesa da autuação',
    'Recursos administrativos de trânsito à JARI e ao CETRAN',
    'Crimes de trânsito, CTB arts. 291 a 312-B'
  ],
  adm:[
    'Agentes públicos: espécies e distinções',
    'Princípios administrativos: motivação, proporcionalidade e autotutela',
    'Poder de polícia: ciclo, limites, vinculação e discricionariedade',
    'Abuso de poder e desvio de finalidade',
    'Atributos dos atos: legitimidade, imperatividade e autoexecutoriedade',
    'Serviços públicos: concessão, permissão e autorização',
    'Bens de uso comum, especial e dominicais; afetação e desafetação',
    'Bens públicos: imprescritibilidade, impenhorabilidade e uso particular',
    'Responsabilidade civil do Estado, art. 37, § 6º: excludentes e regresso',
    'Lei nº 13.022/2014: controle, corregedoria, ouvidoria e vedações'
  ],
  const:[
    'Constituição, arts. 1º a 4º: princípios fundamentais',
    'Art. 5º: legalidade, intimidade, domicílio, sigilo e direitos do preso',
    'Art. 5º: devido processo, contraditório e ampla defesa',
    'Art. 6º: direitos sociais',
    'Arts. 12 a 16: nacionalidade e direitos políticos',
    'Habeas corpus, habeas data, mandados e ação popular',
    'Arts. 18, 19, 21 a 24 e 30: competências federativas',
    'Arts. 29 a 31: Município e organização político-administrativa',
    'Arts. 37 a 41: concurso, estabilidade, acumulação e servidores',
    'Art. 144, §§ 8º e 10: guardas municipais e segurança viária'
  ],
  penal:[
    'Código Penal: lei penal no tempo e no espaço',
    'Crime consumado e tentado; desistência e arrependimentos',
    'Crime impossível e causas de exclusão da ilicitude; excesso',
    'Imputabilidade, menoridade, emoção, paixão e embriaguez',
    'Concurso de pessoas e concurso de crimes',
    'Crimes contra a vida, lesão corporal, periclitação e rixa',
    'Liberdade individual: ameaça, cárcere, perseguição e violência psicológica',
    'Patrimônio: furto, roubo, extorsão, dano, estelionato e receptação',
    'Dignidade sexual: estupro, importunação, assédio e registro íntimo',
    'Fé pública e paz pública: falsidade de identidade e documentos',
    'Administração Pública: peculato, concussão, corrupção e prevaricação',
    'Administração Pública: resistência, desobediência e desacato',
    'Lei nº 7.716/1989 e Lei nº 14.532/2023: discriminação e injúria racial',
    'Lei nº 8.072/1990: crimes hediondos',
    'Lei nº 9.455/1997: tortura',
    'Lei nº 10.826/2003: porte por guardas e crimes dos arts. 12 a 21',
    'Lei nº 11.340/2006: violência doméstica e medidas protetivas',
    'Lei nº 11.343/2006: art. 28; crimes dos arts. 33 a 39 e majorantes do art. 40',
    'ECA: ato infracional arts. 103–109, medidas 112–125 e Título VII',
    'Estatuto da Pessoa Idosa, arts. 93 a 108: crimes',
    'Estatuto da Pessoa com Deficiência: crimes e infrações',
    'Lei nº 13.869/2019: dolo específico, condutas e efeitos da condenação',
    'Patrimônio: complemento de dano, estelionato e receptação',
    'Crimes contra a vida e a saúde: complemento'
  ],
  dh:[
    'Direitos humanos: universalidade, indivisibilidade, igualdade e não discriminação',
    'Declaração Universal de 1948: vida, liberdade e proteção contra tortura',
    'Convenção Americana: garantias e proteção judicial',
    'Comissão e Corte Interamericanas de Direitos Humanos',
    'Constituição, art. 5º, §§ 2º e 3º: incorporação de tratados',
    'CPP, arts. 301 a 310: flagrante e apresentação do preso',
    'CPP, art. 306: comunicação da prisão e nota de culpa',
    'Flagrante preparado e esperado; Súmula 145 do STF',
    'CPP, arts. 240 a 250: buscas; art. 244 e fundada suspeita',
    'Ingresso em domicílio: inviolabilidade e flagrante delito',
    'Prisão preventiva e temporária; controle judicial da prisão',
    'Audiência de custódia, relaxamento e liberdade provisória',
    'Direito ao silêncio, advogado, integridade e identificação do agente',
    'Regras de Mandela e Súmula Vinculante nº 11: tratamento e algemas',
    'Lei nº 9.099/1995, arts. 69 a 76: termo circunstanciado',
    'ECA, arts. 171 a 178: apreensão de adolescente e garantias'
  ]
};
for(const s of SUBJECTS){
  // Novos itens são APENAS acrescentados. Os IDs "port:0", etc. não mudam.
  s.topics.push(...(OFFICIAL_ADDONS[s.id]||[]));
}
// A divisão em tópicos é pedagógica: o edital define assuntos, não a quantidade
// de cartões do ROTA STUDY. A cada retificação, conferir o link oficial novamente.
const ALL_TOPICS=SUBJECTS.flatMap(s=>s.topics.map((title,i)=>({id:s.id+':'+i,subject:s.id,order:i,title,origin:i<BASE_TOPIC_COUNTS[s.id]?'initial':'annex-detail'})));

const GUIDE={
 port:'Leia a frase completa, identifique a função de cada termo e justifique a regra. Evite estudar apenas definições isoladas.',
 rlm:'Escreva os dados, traduza-os para símbolos ou equações e confira o resultado. Explique por que cada operação foi escolhida.',
 tic:'Relacione o conceito a uma situação de uso. Identifique riscos, permissões, golpes e medidas práticas de proteção.',
 reg:'Use somente documentos oficiais: IBGE, prefeitura, legislação municipal e órgãos de patrimônio. Registre datas e a fonte.',
 mun:'Confirme o texto vigente no portal oficial do município. Marque competência, sujeito, prazo, requisito e exceção.',
 ctb:'Leia o dispositivo integral e separe competência, conduta, infração, penalidade e medida administrativa. Compare hipóteses próximas.',
 adm:'Distinga conceitos que parecem similares e identifique os efeitos jurídicos do ato, poder ou competência.',
 const:'Localize o dispositivo constitucional exato. Anote a regra, a exceção e eventuais restrições expressas.',
 penal:'Identifique sujeito ativo, conduta, elemento subjetivo, consumação e exceções; não confunda infração administrativa com crime.',
 dh:'Aplique dignidade, legalidade, necessidade e proporcionalidade à situação concreta, distinguindo regra e exceção.'
};
function qa(cat,topic,q,options,correct,explanations){return {id:'q'+QUIZ_BANK.length,cat,topic,q,options,correct,explanations};}
const QUIZ_BANK=[];
QUIZ_BANK.push(qa('port','Concordância verbal','Assinale a alternativa cuja concordância verbal está de acordo com a norma-padrão.',[
'Houveram muitas inscrições no processo seletivo.',
'Deve haver novas orientações aos candidatos.',
'Fazem dois anos que o servidor ingressou na carreira.',
'Existia várias dúvidas sobre a prova.',
'Haviam muitos agentes na reunião.'
],1,[
'“Haver”, com sentido de existir, é impessoal: houve muitas inscrições.',
'Correta. A impessoalidade de “haver” mantém o auxiliar no singular.',
'“Fazer” indicando tempo transcorrido é impessoal: faz dois anos.',
'“Existir” é pessoal e concorda com o sujeito: existiam várias dúvidas.',
'Com sentido de existir, o correto é havia muitos agentes.'
]));
QUIZ_BANK.push(qa('rlm','Porcentagem','Um candidato acertou 42 de 60 questões. Qual foi seu percentual de acertos?',[
'60%', '65%', '70%', '72%', '75%'
],2,[
'60% de 60 equivalem a 36 questões.',
'65% de 60 equivalem a 39 questões.',
'Correta. 42 ÷ 60 = 0,70 = 70%.',
'72% de 60 equivalem a 43,2 questões.',
'75% de 60 equivalem a 45 questões.'
]));
QUIZ_BANK.push(qa('tic','Segurança digital','Você recebe uma mensagem imitando um banco, com link e pedido urgente de senha. A atitude mais segura é:',[
'Inserir a senha rapidamente para evitar bloqueio.',
'Encaminhar o link a todos os colegas para verificar.',
'Enviar o código de verificação para o remetente.',
'Não acessar o link e verificar a solicitação pelos canais oficiais.',
'Informar o número do cartão, mas não a senha.'
],3,[
'Links suspeitos podem levar a páginas fraudulentas.',
'Repassar o link aumenta a exposição a golpes.',
'O código de verificação é confidencial.',
'Correta. Verificação independente reduz o risco de phishing.',
'Dados bancários também devem ser protegidos.'
]));
QUIZ_BANK.push(qa('reg','Geografia de Parnaíba','Sobre a geografia do litoral piauiense, assinale a alternativa correta.',[
'O Delta do Parnaíba fica no interior de Minas Gerais.',
'O rio Parnaíba nasce no Oceano Atlântico.',
'O Delta do Parnaíba é associado à foz do rio Parnaíba no Atlântico.',
'Parnaíba localiza-se no litoral de Santa Catarina.',
'O Delta do Parnaíba não possui áreas estuarinas.'
],2,[
'O delta se relaciona ao litoral de Piauí e Maranhão, não a Minas Gerais.',
'O rio deságua no oceano; não nasce nele.',
'Correta. O delta é formado na região da foz do rio Parnaíba.',
'Parnaíba é município do estado do Piauí.',
'Deltas litorâneos incluem canais e ambientes associados à foz.'
]));
QUIZ_BANK.push(qa('mun','Normas municipais','Na aplicação de uma lei municipal de organização administrativa, qual atitude está juridicamente adequada?',[
'Ignorar a Constituição Federal sempre que houver lei municipal.',
'Aplicar a lei local dentro da competência do Município e dos limites constitucionais.',
'Substituir automaticamente a lei municipal por uma portaria informal.',
'Dispensar publicação oficial de normas municipais.',
'Considerar toda norma municipal superior a uma lei federal válida.'
],1,[
'A autonomia municipal existe nos limites da Constituição.',
'Correta. Normas municipais devem observar competências e normas superiores aplicáveis.',
'Uma portaria não substitui livremente lei formal.',
'A publicidade é exigência essencial para normas públicas.',
'Competência local não equivale a supremacia sobre normas federais válidas.'
]));
QUIZ_BANK.push(qa('ctb','Lei Seca','Segundo o CTB, a recusa a procedimento de fiscalização previsto no art. 277 é, nos termos do art. 165-A:',[
'Infraçao administrativa específica, classificada como gravíssima.',
'Crime automático do art. 306, independentemente de outros elementos.',
'Conduta sem consequência administrativa.',
'Infração leve, punida exclusivamente com advertência.',
'Fato que extingue qualquer outra investigação.'
],0,[
'Correta. O art. 165-A trata de infração gravíssima pela recusa.',
'Recusa, por si só, não comprova o crime do art. 306.',
'A legislação prevê consequências administrativas específicas.',
'Não se trata de infração leve.',
'A recusa não impede automaticamente outras apurações legais.'
]));
QUIZ_BANK.push(qa('adm','Organização administrativa','Um município cria uma autarquia por lei específica e, depois, uma secretaria divide tarefas entre departamentos. Os fenômenos são, respectivamente:',[
'Concentração e privatização.',
'Desconcentração e delegação contratual.',
'Descentralização e desconcentração.',
'Poder disciplinar e desconcentração.',
'Descentralização e criação de duas pessoas jurídicas.'
],2,[
'Não há privatização no caso apresentado.',
'A criação de autarquia é descentralização, não desconcentração.',
'Correta. Autarquia é pessoa distinta; departamentos são órgãos internos.',
'Poder disciplinar não descreve criação de uma autarquia.',
'Departamentos não constituem pessoas jurídicas independentes.'
]));
QUIZ_BANK.push(qa('const','Princípios do art. 37','Qual alternativa reúne os cinco princípios expressos no art. 37, caput, da Constituição Federal?',[
'Legalidade, pessoalidade, moralidade, sigilo e eficiência.',
'Legalidade, impessoalidade, moralidade, publicidade e eficiência.',
'Hierarquia, disciplina, eficiência, soberania e publicidade.',
'Legalidade, supremacia, competência, hierarquia e autonomia.',
'Moralidade, proporcionalidade, sigilo, autoridade e autonomia.'
],1,[
'Impessoalidade, não pessoalidade, e publicidade, não sigilo, integram a lista.',
'Correta. O mnemônico é LIMPE.',
'Essa lista não corresponde ao caput do art. 37.',
'São conceitos jurídicos distintos da enumeração constitucional expressa.',
'Essa não é a enumeração prevista no texto constitucional.'
]));
QUIZ_BANK.push(qa('penal','Excludentes de ilicitude','Segundo o Código Penal, a legítima defesa exige:',[
'Reação a agressão injusta, atual ou iminente, com uso moderado dos meios necessários.',
'Reação a qualquer provocação verbal, mesmo sem agressão injusta.',
'Vingança contra agressão já encerrada, sem limite de meios.',
'Uso ilimitado de qualquer meio, ainda que desnecessário.',
'Autorização judicial prévia para toda reação a agressão atual.'
],0,[
'Correta. São requisitos centrais do art. 25 do Código Penal.',
'Provocação isolada não satisfaz necessariamente os requisitos legais.',
'Vingança após cessada a agressão não é legítima defesa.',
'A defesa deve observar necessidade e moderação.',
'Legítima defesa não depende de autorização judicial prévia.'
]));
QUIZ_BANK.push(qa('dh','Direitos fundamentais','A atuação de agente público diante de pessoa suspeita de infração deve observar:',[
'A exclusão automática de direitos fundamentais.',
'O uso de força como punição informal.',
'A discriminação por condição econômica.',
'A supremacia das preferências pessoais do agente.',
'A dignidade humana, a legalidade e a proporcionalidade.'
],4,[
'Suspeita não exclui direitos fundamentais.',
'A força não pode ser utilizada como punição extrajudicial.',
'Discriminação arbitrária viola princípios constitucionais.',
'Preferências pessoais não são fundamento legal de ação estatal.',
'Correta. O exercício do poder público tem limites constitucionais.'
]));
QUIZ_BANK.push(qa('port','Pronomes e sujeito','Em qual oração o pronome “se” forma voz passiva sintética?',[
'Precisa-se de servidores.',
'Vive-se bem nesta cidade.',
'Trata-se de uma dúvida comum.',
'Publicaram-se os resultados.',
'Necessita-se de apoio.'
],3,[
'O verbo “precisar de” exige preposição; “se” indetermina o sujeito.',
'“Se” indetermina o sujeito com o verbo “viver” nessa construção.',
'“Trata-se de” não forma voz passiva sintética.',
'Correta. “Os resultados foram publicados”; resultados é sujeito paciente.',
'“Necessitar de” é transitivo indireto; o sujeito é indeterminado.'
]));
QUIZ_BANK.push(qa('rlm','Lógica proposicional','Se P é verdadeira e Q é falsa, qual é o valor lógico da proposição “P e Q”?',[
'Verdadeira porque P é verdadeira.',
'Verdadeira porque basta uma condição verdadeira.',
'Falsa porque uma conjunção requer ambas as proposições verdadeiras.',
'Indeterminada, pois nenhuma conjunção possui valor lógico.',
'Sempre verdadeira, independentemente de P e Q.'
],2,[
'A conjunção exige também Q verdadeira.',
'Essa é a condição da disjunção inclusiva, não da conjunção.',
'Correta. “P e Q” é verdadeira somente quando ambas são verdadeiras.',
'Com valores conhecidos, a conjunção tem valor bem definido.',
'O valor depende das proposições componentes.'
]));
QUIZ_BANK.push(qa('tic','Cópias de segurança','Qual prática reduz de forma mais consistente o risco de perda definitiva de arquivos de estudo?',[
'Salvar tudo apenas na área de trabalho.',
'Usar cópias de segurança periódicas em meios independentes e testar a recuperação.',
'Desativar atualizações de segurança do sistema.',
'Compartilhar a senha do armazenamento com colegas.',
'Manter somente um arquivo em um único pendrive.'
],1,[
'Uma única cópia não protege contra falha do equipamento.',
'Correta. Redundância e teste de restauração melhoram a recuperação.',
'Isso aumenta o risco de vulnerabilidades.',
'Compartilhar senhas compromete a segurança.',
'Um único dispositivo pode falhar ou se perder.'
]));
QUIZ_BANK.push(qa('reg','Geografia regional','O rio Parnaíba tem grande importância para a região porque:',[
'É um rio localizado exclusivamente na Região Sul do Brasil.',
'É artificial e foi criado para formar praias oceânicas.',
'Não participa da organização geográfica do litoral piauiense.',
'Está relacionado à divisa entre Piauí e Maranhão e à formação do delta na foz.',
'Deságua diretamente no rio Amazonas.'
],3,[
'Sua bacia se localiza no Nordeste brasileiro.',
'O rio é natural e possui dinâmica hidrográfica própria.',
'É elemento central da geografia regional.',
'Correta. O rio participa da divisa estadual e da formação de seu delta.',
'Ele deságua no Oceano Atlântico.'
]));
QUIZ_BANK.push(qa('mun','Competência municipal','Segundo o art. 30, I, da Constituição, compete aos municípios:',[
'Legislar sobre assuntos de interesse local.',
'Declarar guerra contra outros países.',
'Emitir moeda nacional.',
'Criar estados estrangeiros.',
'Legislar de forma exclusiva sobre Direito Penal.'
],0,[
'Correta. Trata-se de competência municipal expressa.',
'Essa não é competência municipal.',
'A emissão monetária não compete ao Município.',
'O ordenamento nacional não atribui tal competência.',
'Direito Penal é matéria de competência legislativa privativa da União, ressalvadas regras constitucionais.'
]));
QUIZ_BANK.push(qa('ctb','Competências de trânsito','No Sistema Nacional de Trânsito, compete aos órgãos executivos municipais de trânsito, no âmbito de sua circunscrição, entre outras atribuições:',[
'Criar crimes de trânsito por decreto municipal.',
'Exercer competências de fiscalização e autuação previstas no CTB.',
'Ignorar normas e resoluções nacionais de trânsito.',
'Substituir todas as atribuições da Polícia Rodoviária Federal no país.',
'Dispensar processo administrativo de toda penalidade.'
],1,[
'Crimes dependem de lei penal, não de decreto municipal.',
'Correta. O CTB atribui competências de fiscalização e autuação aos órgãos municipais, nos limites legais.',
'Os órgãos integrantes do SNT observam a legislação e regulamentação pertinente.',
'As competências permanecem repartidas entre os órgãos.',
'Sanções administrativas devem respeitar o devido processo.'
]));
QUIZ_BANK.push(qa('adm','Atos administrativos','A Administração constata que determinado ato administrativo é ilegal. Em regra, deve:',[
'Revogá-lo exclusivamente por conveniência e oportunidade.',
'Mantê-lo porque todo ato estatal é irreversível.',
'Anulá-lo, observados os requisitos e limites jurídicos pertinentes.',
'Convalidá-lo obrigatoriamente mesmo diante de vício insanável.',
'Substituí-lo automaticamente por um ato do Poder Legislativo.'
],2,[
'Revogação se vincula ao mérito, não à correção de ilegalidade.',
'A ilegalidade pode levar à invalidação do ato.',
'Correta. Anulação é o controle de legalidade do ato.',
'Vício insanável não é objeto de convalidação válida.',
'Não há substituição automática pelo Legislativo.'
]));
QUIZ_BANK.push(qa('const','Direito de reunião','Uma reunião pacífica e sem armas, em local aberto ao público, conforme o art. 5º, XVI, da Constituição:',[
'Depende de autorização expressa da autoridade pública.',
'É sempre proibida sem alvará de funcionamento.',
'Pode frustrar outra reunião previamente convocada para o mesmo local.',
'Independe de autorização, exigindo aviso prévio à autoridade competente e respeito às condições constitucionais.',
'Depende de despacho judicial em todos os casos.'
],3,[
'A Constituição dispensa autorização prévia.',
'Essa não é a regra constitucional da reunião pacífica.',
'A Constituição impede que frustre outra reunião anteriormente convocada para o mesmo local.',
'Correta. O inciso XVI estabelece aviso prévio e outras condições.',
'Não exige despacho judicial em todos os casos.'
]));
QUIZ_BANK.push(qa('penal','Responsabilidade penal','Pela Constituição e pelo Código Penal, são penalmente inimputáveis:',[
'Todas as pessoas com menos de 21 anos.',
'Os menores de 18 anos, sujeitos à legislação especial.',
'Todos os maiores de 60 anos.',
'Os servidores públicos municipais.',
'Os brasileiros naturalizados.'
],1,[
'A idade penal de referência é 18, não 21 anos.',
'Correta. Menores de 18 anos são penalmente inimputáveis, sujeitos à legislação especial.',
'A idade de 60 anos não gera inimputabilidade automática.',
'A condição funcional não gera inimputabilidade.',
'Nacionalidade não implica inimputabilidade.'
]));
QUIZ_BANK.push(qa('dh','Prisão e direitos fundamentais','A presunção de não culpabilidade, prevista na Constituição, estabelece que:',[
'Ninguém será considerado culpado até o trânsito em julgado de sentença penal condenatória.',
'Toda pessoa presa já pode ser considerada definitivamente culpada.',
'Qualquer suspeita elimina o direito à defesa.',
'Condenação definitiva dispensa o devido processo legal.',
'O princípio se aplica exclusivamente a crimes de trânsito.'
],0,[
'Correta. É a redação do art. 5º, LVII, da Constituição.',
'Prisão e culpabilidade definitiva são conceitos distintos.',
'O direito de defesa não desaparece diante de suspeitas.',
'O devido processo é garantia constitucional.',
'A garantia possui aplicação mais ampla.'
]));
