/* Conteúdo do Missão GM — protótipo (dez/2026).
   Textos de lei conferidos no Planalto em 18/12/2026 (redação vigente, com as Leis 15.358/2026 e 15.397/2026). */
window.CONTEUDO = {
versao: "0.3 · 18/12/2026",
nome: "Calebe",
/* uma frase por dia, em rodízio; {nome} vira o nome dele */
frases: [
  "A farda não se ganha no dia da prova. Ela se conquista em cada dia de estudo, {nome}.",
  "São 90 vagas. Uma delas pode ter o seu nome. Vai buscar.",
  "Não precisa estudar 10 horas por dia. Precisa estudar TODO dia.",
  "Enquanto alguém desiste, você revisa. É assim que se passa na frente.",
  "Disciplina é fazer o que precisa ser feito, mesmo sem vontade. Isso já é treino de guarda.",
  "Quem lê a lei seca hoje não é pego de surpresa no dia da prova.",
  "O cansaço passa. A aprovação fica para a vida toda.",
  "A prova é um dia só. A preparação são todos os outros. Capricha neles, {nome}.",
  "Cada questão resolvida hoje é um ponto a mais no dia 28 de fevereiro.",
  "Seu pai acredita em você. Agora é a sua vez de provar isso para você mesmo.",
  "Errar no treino é bom: cada erro corrigido aqui é uma questão certa na prova.",
  "Proteger a cidade começa protegendo o seu sonho. Não deixe para amanhã.",
  "Quem quer arruma um jeito. Quem não quer arruma uma desculpa. Qual dos dois é você hoje?",
  "Português pesa 1 ponto, e 1 ponto separa quem passa de quem fica. Não vacila.",
  "Hoje cansa, amanhã aprova. Bora, {nome}!",
  "Constância vence talento quando o talento não tem constância.",
  "Não compare o seu começo com o fim de ninguém. Compare você de hoje com você de ontem.",
  "Um guarda se prepara antes da ocorrência. Um candidato se prepara antes da prova.",
  "Os outros candidatos também estão estudando agora. Mais 20 minutos, {nome}.",
  "Sonho sem estudo é só vontade. Com estudo, vira nomeação."
],

concurso: {
  id: "gmbc2026",
  nome: "Guarda Municipal de Balneário Camboriú",
  edital: "Edital n.º 001/2026 · FURB",
  vagas: "90 vagas + cadastro de reserva",
  salario: "R$ 3.768,23 (vencimento-base, 40 h) + adicional de atividade especial + periculosidade de 30%",
  prova: "2027-02-28T08:15:00-03:00",
  site: "https://concursos.furb.br/concurso/595-prefeitura-municipal-de-balneario-camboriu-concurso-publico",
  requisitos: ["Ensino médio completo","CNH no mínimo categoria AB","Idade de 18 a 35 anos incompletos (na data de encerramento das inscrições)","Altura mínima de 1,65 m","Idoneidade moral (investigação social e certidões)","Aprovação no Curso de Formação"],
  prova_obj: "50 questões · 5 alternativas · 4 horas · aprovado com nota ≥ 6,00",
  cronograma: [
    ["14/12/2026","Edital publicado"],["05/01 a 03/02/2027","Inscrições (taxa R$ 150,00)"],["05 a 09/01/2027","Pedido de isenção da taxa"],
    ["18/02/2027","Locais de prova"],["28/02/2027","PROVA OBJETIVA (portões fecham 8h00)"],["01/03/2027","Gabarito preliminar"],
    ["17/03/2027","Resultado da prova objetiva"],["04/04/2027","TESTE FÍSICO (TAF)"],["16 a 26/04/2027","Questionário de investigação social"],
    ["25/04/2027","Avaliação psicológica"],["16/05/2027","Avaliação de saúde"],["04/06/2027","Resultado final e homologação"]
  ],
  taf: [
    {teste:"Flexão de braços no solo", indice:"19 repetições em até 60 s", unidade:"rep", meta:19, maior:true},
    {teste:"Flexão abdominal", indice:"36 repetições em 60 s", unidade:"rep", meta:36, maior:true},
    {teste:"Shuttle run (agilidade)", indice:"até 12,5 s", unidade:"s", meta:12.5, maior:false},
    {teste:"Corrida de 12 minutos", indice:"2.400 m", unidade:"m", meta:2400, maior:true}
  ]
},

materias: [
  {id:"esp", nome:"Conhecimentos Específicos", questoes:25, valor:0.25, pontos:6.25, cor:"#14457a", icone:"🛡️",
   assuntos:["Atuação da Guarda Municipal","Direito Constitucional","Direito Penal","Direito Processual Penal","Direito Administrativo","Direitos humanos, uso da força e abordagem","Ética e relações humanas"]},
  {id:"leg", nome:"Legislação", questoes:10, valor:0.20, pontos:2.00, cor:"#1f7a4d", icone:"⚖️",
   assuntos:["Estatuto Geral das Guardas (Lei 13.022/2014)","Lei Orgânica de Balneário Camboriú","Lei 3.029/2009 e Estatuto da GM de BC (LC 104/2024)","ECA (Lei 8.069/1990)","Estatuto da Pessoa Idosa (Lei 10.741/2003)","Estatuto da Pessoa com Deficiência (Lei 13.146/2015)"]},
  {id:"por", nome:"Língua Portuguesa", questoes:10, valor:0.10, pontos:1.00, cor:"#a3471a", icone:"✏️",
   assuntos:["Interpretação de textos","Crase","Concordância","Regência","Pontuação","Uso dos porquês","Classes gramaticais","Análise sintática"]},
  {id:"ger", nome:"Conhecimentos Gerais", questoes:5, valor:0.15, pontos:0.75, cor:"#7a5c14", icone:"🌎",
   assuntos:["História e geografia do Brasil","Santa Catarina","Balneário Camboriú","Atualidades"]}
],

/* ======================= LIÇÕES ======================= */
licoes: [

/* ---------- 1. LEI 13.022/2014 ---------- */
{ id:"l13022", materia:"leg", assunto:"Estatuto Geral das Guardas (Lei 13.022/2014)", titulo:"Estatuto Geral das Guardas Municipais",
  base:"Lei 13.022/2014 · arts. 1º a 16 · fonte: planalto.gov.br", tempo:30,
  resumo:[
    "É a lei federal que dá as <b>regras gerais para todas as guardas municipais</b> do Brasil. Ela regulamenta o <b>§ 8º do art. 144 da Constituição</b>.",
    "A guarda é instituição de <b>caráter civil</b>, uniformizada e armada conforme a lei, com função de <b>proteção municipal preventiva</b> (art. 2º).",
    "São <b>5 princípios</b> (art. 3º), <b>1 competência geral</b> (art. 4º: proteger bens, serviços, logradouros e instalações do Município) e <b>18 competências específicas</b> (art. 5º).",
    "A guarda é criada <b>por lei municipal</b> e fica <b>subordinada ao Prefeito</b> (art. 6º). O efetivo tem teto por população (art. 7º).",
    "Controle: <b>corregedoria</b> (interno) e <b>ouvidoria</b> (externo). A guarda <b>não pode</b> seguir regulamento disciplinar <b>militar</b> (arts. 13 e 14)."
  ],
  lei:[
    {art:"Art. 2º", texto:"Incumbe às guardas municipais, instituições de caráter civil, uniformizadas e armadas conforme previsto em lei, a função de proteção municipal preventiva, ressalvadas as competências da União, dos Estados e do Distrito Federal.", destaque:["caráter civil","proteção municipal preventiva"]},
    {art:"Art. 3º", texto:"São princípios mínimos de atuação das guardas municipais: I - proteção dos direitos humanos fundamentais, do exercício da cidadania e das liberdades públicas; II - preservação da vida, redução do sofrimento e diminuição das perdas; III - patrulhamento preventivo; IV - compromisso com a evolução social da comunidade; e V - uso progressivo da força.", destaque:["direitos humanos fundamentais","preservação da vida","patrulhamento preventivo","evolução social","uso progressivo da força"]},
    {art:"Art. 4º", texto:"É competência geral das guardas municipais a proteção de bens, serviços, logradouros públicos municipais e instalações do Município. Parágrafo único. Os bens mencionados no caput abrangem os de uso comum, os de uso especial e os dominiais.", destaque:["bens","serviços","logradouros","instalações"]},
    {art:"Art. 5º (seleção)", texto:"São competências específicas das guardas municipais, respeitadas as competências dos órgãos federais e estaduais: I - zelar pelos bens, equipamentos e prédios públicos do Município; II - prevenir e inibir, pela presença e vigilância, bem como coibir, infrações penais ou administrativas e atos infracionais que atentem contra os bens, serviços e instalações municipais; (...) V - colaborar com a pacificação de conflitos que seus integrantes presenciarem, atentando para o respeito aos direitos fundamentais das pessoas; VI - exercer as competências de trânsito que lhes forem conferidas, nas vias e logradouros municipais, nos termos da Lei nº 9.503 (...); (...) XIII - garantir o atendimento de ocorrências emergenciais, ou prestá-lo direta e imediatamente quando deparar-se com elas; XIV - encaminhar ao delegado de polícia, diante de flagrante delito, o autor da infração, preservando o local do crime, quando possível e sempre que necessário; (...) XVII - auxiliar na segurança de grandes eventos e na proteção de autoridades e dignatários; e XVIII - atuar mediante ações preventivas na segurança escolar (...).", destaque:["zelar","prevenir","inibir","coibir","colaborar","exercer","garantir","encaminhar ao delegado de polícia","auxiliar","atuar"]},
    {art:"Art. 6º", texto:"O Município pode criar, por lei, sua guarda municipal. Parágrafo único. A guarda municipal é subordinada ao chefe do Poder Executivo municipal.", destaque:["por lei","chefe do Poder Executivo municipal"]},
    {art:"Art. 7º", texto:"As guardas municipais não poderão ter efetivo superior a: I - 0,4% da população, em Municípios com até 50.000 habitantes; II - 0,3% da população, em Municípios com mais de 50.000 e menos de 500.000 habitantes, desde que o efetivo não seja inferior ao disposto no inciso I; III - 0,2% da população, em Municípios com mais de 500.000 habitantes, desde que o efetivo não seja inferior ao disposto no inciso II.", destaque:["0,4%","0,3%","0,2%"]},
    {art:"Art. 10", texto:"São requisitos básicos para investidura em cargo público na guarda municipal: I - nacionalidade brasileira; II - gozo dos direitos políticos; III - quitação com as obrigações militares e eleitorais; IV - nível médio completo de escolaridade; V - idade mínima de 18 (dezoito) anos; VI - aptidão física, mental e psicológica; e VII - idoneidade moral comprovada por investigação social e certidões expedidas perante o Poder Judiciário estadual, federal e distrital. Parágrafo único. Outros requisitos poderão ser estabelecidos em lei municipal.", destaque:["nível médio","18 (dezoito) anos","lei municipal"]},
    {art:"Art. 13", texto:"O funcionamento das guardas municipais será acompanhado por órgãos próprios, permanentes, autônomos e com atribuições de fiscalização, investigação e auditoria, mediante: I - controle interno, exercido por corregedoria, naquelas com efetivo superior a 50 (cinquenta) servidores da guarda e em todas as que utilizam arma de fogo (...); e II - controle externo, exercido por ouvidoria, independente em relação à direção da respectiva guarda, qualquer que seja o número de servidores da guarda municipal (...). § 2º Os corregedores e ouvidores terão mandato cuja perda será decidida pela maioria absoluta da Câmara Municipal (...).", destaque:["corregedoria","superior a 50","arma de fogo","ouvidoria","qualquer que seja o número","maioria absoluta da Câmara Municipal"]},
    {art:"Art. 14", texto:"Para efeito do disposto no inciso I do caput do art. 13, a guarda municipal terá código de conduta próprio, conforme dispuser lei municipal. Parágrafo único. As guardas municipais não podem ficar sujeitas a regulamentos disciplinares de natureza militar.", destaque:["código de conduta próprio","natureza militar"]},
    {art:"Art. 16", texto:"Aos guardas municipais é autorizado o porte de arma de fogo, conforme previsto em lei. Parágrafo único. Suspende-se o direito ao porte de arma de fogo em razão de restrição médica, decisão judicial ou justificativa da adoção da medida pelo respectivo dirigente.", destaque:["restrição médica","decisão judicial","dirigente"]}
  ],
  macetes:[
    {t:"Os 5 princípios: \"DiVi PaCo USO\"", d:"<b>Di</b>reitos humanos · <b>Vi</b>da (preservação) · <b>Pa</b>trulhamento preventivo · <b>Co</b>munidade (evolução social) · <b>USO</b> progressivo da força."},
    {t:"Efetivo: \"quanto maior a cidade, menor o %\"", d:"até 50 mil → <b>0,4%</b> · 50 mil a 500 mil → <b>0,3%</b> · acima de 500 mil → <b>0,2%</b>. Balneário Camboriú (~140 mil) fica nos <b>0,3%</b>."},
    {t:"Controle: \"CORREGEDORIA conta, OUVIDORIA não\"", d:"Corregedoria só é obrigatória com <b>mais de 50</b> guardas <b>ou</b> se usa <b>arma de fogo</b>. Ouvidoria vale para <b>qualquer</b> número de guardas."},
    {t:"Guarda é CIVIL", d:"Caráter civil (art. 2º), nada de regulamento disciplinar militar (art. 14) e nada de nomes iguais aos postos militares (art. 19)."}
  ],
  fluxo:{titulo:"Flagrante presenciado pela guarda (art. 5º, XIV)", passos:["Guarda presencia o crime","Faz cessar a agressão / prende em flagrante (CPP, art. 301)","Preserva o local do crime, quando possível","Encaminha o autor ao DELEGADO de polícia","Se a PM ou a PC chega, presta apoio à continuidade (art. 5º, parágrafo único)"]},
  exemplo:"<b>Na patrulha:</b> você está na Praça Almirante Tamandaré e vê um homem quebrando um banco da praça. A praça é <b>bem de uso comum</b> do Município (art. 4º, parágrafo único), e a guarda deve <b>coibir</b> a infração (art. 5º, II). Há flagrante de <b>dano qualificado</b> contra patrimônio do Município (CP, art. 163, parágrafo único, III). Você prende, preserva o local e <b>encaminha ao delegado</b> (art. 5º, XIV).",
  juris:[
    {fonte:"STF · ADPF 995 (2023)", texto:"As guardas municipais <b>integram o Sistema Único de Segurança Pública</b> e são órgãos de segurança pública (art. 144, § 8º, da CF)."},
    {fonte:"STF · RE 608.588, Tema 656 (2025)", texto:"É constitucional a lei municipal que atribui às guardas <b>ações de segurança urbana, inclusive policiamento ostensivo e comunitário</b>, respeitadas as atribuições dos demais órgãos e <b>sem atividades de polícia judiciária</b> (investigação)."}
  ],
  video:"Lei 13.022/2014 Estatuto Geral das Guardas Municipais aula",
  cards:[
    ["Quantos princípios mínimos tem a Lei 13.022/2014?","5: direitos humanos, preservação da vida, patrulhamento PREVENTIVO, evolução social da comunidade e uso PROGRESSIVO da força."],
    ["Qual é a competência geral da guarda (art. 4º)?","Proteger bens, serviços, logradouros públicos municipais e instalações do Município."],
    ["A guarda é subordinada a quem?","Ao chefe do Poder Executivo municipal (Prefeito)."],
    ["Efetivo máximo em cidade de 140 mil habitantes?","0,3% da população."],
    ["Quando a corregedoria é obrigatória?","Guarda com mais de 50 servidores OU que usa arma de fogo."],
    ["Ouvidoria depende do número de guardas?","Não. É obrigatória qualquer que seja o número."],
    ["Quem decide a perda do mandato de corregedor e ouvidor?","A maioria absoluta da Câmara Municipal."],
    ["Diante de flagrante, a guarda encaminha o autor a quem?","Ao delegado de polícia, preservando o local do crime (art. 5º, XIV)."]
  ]
},

/* ---------- 2. BUSCA PESSOAL E FLAGRANTE ---------- */
{ id:"cpp_busca", materia:"esp", assunto:"Direito Processual Penal", titulo:"Busca pessoal e prisão em flagrante",
  base:"CPP · arts. 240, 244, 249, 301 a 304 e 306 · fonte: planalto.gov.br", tempo:35,
  resumo:[
    "O edital de BC cobra exatamente isto: <b>inquérito, prisão em flagrante e busca pessoal (requisitos e limites)</b>. É o dia a dia do guarda.",
    "<b>Busca pessoal sem mandado</b> só em 3 casos (art. 244): <b>1)</b> no caso de prisão; <b>2)</b> com <b>fundada suspeita</b> de arma proibida ou de objetos que sejam corpo de delito; <b>3)</b> durante busca domiciliar.",
    "Fundada suspeita precisa de <b>elemento concreto e objetivo</b>. Nervosismo, \"atitude suspeita\", local conhecido pelo tráfico ou fugir ao ver a viatura, <b>sozinhos</b>, não bastam (STJ).",
    "<b>Flagrante</b>: qualquer pessoa <b>pode</b> prender; a autoridade policial e seus agentes <b>devem</b> prender (art. 301). São 3 tipos: <b>próprio</b> (está cometendo ou acaba de cometer), <b>impróprio</b> (perseguido logo após) e <b>presumido</b> (encontrado logo depois com objetos).",
    "Depois da prisão: comunicação <b>imediata</b> ao juiz, ao MP e à família. O auto vai ao juiz <b>em até 24 h</b>, e a nota de culpa é entregue ao preso no mesmo prazo (art. 306)."
  ],
  lei:[
    {art:"Art. 240", texto:"A busca será domiciliar ou pessoal. (...) § 2º Proceder-se-á à busca pessoal quando houver fundada suspeita de que alguém oculte consigo arma proibida ou objetos mencionados nas letras b a f e letra h do parágrafo anterior.", destaque:["domiciliar ou pessoal","fundada suspeita","oculte consigo"]},
    {art:"Art. 244", texto:"A busca pessoal independerá de mandado, no caso de prisão ou quando houver fundada suspeita de que a pessoa esteja na posse de arma proibida ou de objetos ou papéis que constituam corpo de delito, ou quando a medida for determinada no curso de busca domiciliar.", destaque:["independerá de mandado","no caso de prisão","fundada suspeita","no curso de busca domiciliar"]},
    {art:"Art. 249", texto:"A busca em mulher será feita por outra mulher, se não importar retardamento ou prejuízo da diligência.", destaque:["por outra mulher","se não importar retardamento ou prejuízo"]},
    {art:"Art. 301", texto:"Qualquer do povo poderá e as autoridades policiais e seus agentes deverão prender quem quer que seja encontrado em flagrante delito.", destaque:["poderá","deverão"]},
    {art:"Art. 302", texto:"Considera-se em flagrante delito quem: I - está cometendo a infração penal; II - acaba de cometê-la; III - é perseguido, logo após, pela autoridade, pelo ofendido ou por qualquer pessoa, em situação que faça presumir ser autor da infração; IV - é encontrado, logo depois, com instrumentos, armas, objetos ou papéis que façam presumir ser ele autor da infração.", destaque:["está cometendo","acaba de cometê-la","é perseguido, logo após","é encontrado, logo depois"]},
    {art:"Art. 303", texto:"Nas infrações permanentes, entende-se o agente em flagrante delito enquanto não cessar a permanência.", destaque:["enquanto não cessar a permanência"]},
    {art:"Art. 304 (caput)", texto:"Apresentado o preso à autoridade competente, ouvirá esta o condutor e colherá, desde logo, sua assinatura, entregando a este cópia do termo e recibo de entrega do preso. Em seguida, procederá à oitiva das testemunhas que o acompanharem e ao interrogatório do acusado sobre a imputação que lhe é feita (...), lavrando, a autoridade, afinal, o auto.", destaque:["condutor","testemunhas","interrogatório"]},
    {art:"Art. 306", texto:"A prisão de qualquer pessoa e o local onde se encontre serão comunicados imediatamente ao juiz competente, ao Ministério Público e à família do preso ou à pessoa por ele indicada. § 1º Em até 24 (vinte e quatro) horas após a realização da prisão, será encaminhado ao juiz competente o auto de prisão em flagrante e, caso o autuado não informe o nome de seu advogado, cópia integral para a Defensoria Pública. § 2º No mesmo prazo, será entregue ao preso, mediante recibo, a nota de culpa, assinada pela autoridade, com o motivo da prisão, o nome do condutor e os das testemunhas.", destaque:["imediatamente","juiz competente","Ministério Público","família","24 (vinte e quatro) horas","Defensoria Pública","nota de culpa"]}
  ],
  macetes:[
    {t:"Flagrante: \"ESTÁ · ACABOU · CORRE · ACHOU\"", d:"<b>ESTÁ</b> cometendo e <b>ACABOU</b> de cometer = <b>próprio</b> (I e II) · <b>CORRE</b>, perseguido logo após = <b>impróprio</b> (III) · <b>ACHOU</b> logo depois com objetos = <b>presumido</b> (IV)."},
    {t:"Busca sem mandado: \"PRISÃO · SUSPEITA · CASA\"", d:"No caso de <b>prisão</b>, com <b>fundada suspeita</b> ou durante busca na <b>casa</b> (domiciliar)."},
    {t:"Prisão: \"POVO PODE, POLÍCIA DEVE\"", d:"Flagrante <b>facultativo</b> para qualquer do povo e <b>obrigatório</b> para a autoridade e seus agentes."},
    {t:"Comunicação: \"JuMP-Fa\" na hora, \"24\" no papel", d:"<b>Ju</b>iz, <b>M</b>inistério <b>P</b>úblico e <b>Fa</b>mília: <b>imediatamente</b>. Auto ao juiz e nota de culpa: <b>em até 24 h</b>."}
  ],
  fluxo:{titulo:"Posso fazer a busca pessoal?", passos:["Abordagem","Existe ELEMENTO OBJETIVO? (volume de arma na cintura, denúncia detalhada confirmada, objeto à vista)","SIM → busca pessoal válida, sem mandado (art. 244)","NÃO, só nervosismo ou \"atitude suspeita\" → a busca é ilegal e a prova pode ser anulada (STJ)","Mulher abordada → a busca é feita por outra mulher, salvo se atrasar ou prejudicar a diligência (art. 249)"]},
  exemplo:"<b>Na patrulha:</b> às 23h, um homem corre ao ver a viatura perto do Terminal Rodoviário. Só a fuga <b>não</b> justifica a busca. Mas, ao correr, ele deixa aparecer o cabo de um revólver na cintura: agora há <b>elemento objetivo</b> e a busca é válida (art. 244). Achada a arma, é <b>flagrante próprio</b> de porte ilegal. Você prende, encaminha ao delegado e passa a ser o <b>condutor</b> no auto (art. 304).",
  juris:[
    {fonte:"STJ · RHC 158.580/BA (2022)", texto:"A busca pessoal exige <b>fundada suspeita baseada em elementos concretos e objetivos</b>. Impressões subjetivas, como \"atitude suspeita\" ou nervosismo, não autorizam a revista, e a prova obtida assim é <b>ilícita</b>."},
    {fonte:"STF · Súmula 145", texto:"\"Não há crime, quando a preparação do flagrante pela polícia torna impossível a sua consumação.\" (flagrante <b>preparado</b> = crime impossível)."},
    {fonte:"STF · Súmula Vinculante 11", texto:"Algema só em caso de <b>resistência</b>, de <b>fundado receio de fuga</b> ou de <b>perigo</b> à integridade física, própria ou alheia, com <b>justificativa por escrito</b>."},
    {fonte:"Atenção: tema em evolução", texto:"Em 2022, o STJ limitou a busca pessoal feita por guardas a situações ligadas aos bens, serviços e instalações municipais. Depois do STF (Tema 656, 2025), que ampliou o papel das guardas na segurança urbana, esse entendimento está sendo revisto. <b>Acompanhar as próximas decisões.</b>"}
  ],
  video:"busca pessoal fundada suspeita prisão em flagrante guarda municipal aula",
  cards:[
    ["3 hipóteses de busca pessoal SEM mandado (art. 244)?","No caso de prisão; com fundada suspeita de arma proibida ou corpo de delito; durante busca domiciliar."],
    ["Flagrante \"perseguido, logo após\" é de que tipo?","Impróprio, ou quase-flagrante (art. 302, III)."],
    ["Flagrante \"encontrado, logo depois, com objetos\" é de que tipo?","Presumido, ou ficto (art. 302, IV)."],
    ["Qualquer do povo DEVE prender em flagrante?","Não, PODE (facultativo). A autoridade policial e seus agentes DEVEM (art. 301)."],
    ["Crime permanente: até quando há flagrante?","Enquanto não cessar a permanência (art. 303). Ex.: sequestro."],
    ["Prazo para o auto de prisão chegar ao juiz?","Em até 24 horas (art. 306, § 1º)."],
    ["Quem faz a busca em mulher?","Outra mulher, se não importar retardamento ou prejuízo da diligência (art. 249)."],
    ["\"Atitude suspeita\" sozinha autoriza busca pessoal?","Não. É preciso elemento concreto e objetivo (STJ, RHC 158.580)."]
  ]
},

/* ---------- 3. CRIMES CONTRA O PATRIMÔNIO ---------- */
{ id:"cp_patrimonio", materia:"esp", assunto:"Direito Penal", titulo:"Crimes contra o patrimônio: os verbos",
  base:"Código Penal · arts. 155, 157, 158, 163, 168, 171 e 180 · redação vigente (Lei 15.397/2026) · fonte: planalto.gov.br", tempo:40,
  resumo:[
    "Dica de ouro: <b>o segredo é gravar os verbos</b> (o núcleo do tipo). Quem sabe o verbo identifica o crime na hora.",
    "<b>SUBTRAIR</b> sem violência = <b>furto</b>. <b>SUBTRAIR</b> com violência ou grave ameaça = <b>roubo</b>.",
    "<b>CONSTRANGER</b> alguém a fazer algo para obter vantagem = <b>extorsão</b>. Aqui a vítima <b>colabora</b>, porque foi forçada.",
    "<b>DESTRUIR, INUTILIZAR, DETERIORAR</b> = <b>dano</b>. Contra patrimônio do Município é <b>dano qualificado</b>, o que interessa muito à guarda.",
    "<b>APROPRIAR-SE</b> de algo que já estava com você = <b>apropriação indébita</b>. <b>OBTER vantagem enganando</b> = <b>estelionato</b>. <b>ADQUIRIR, RECEBER, TRANSPORTAR, CONDUZIR, OCULTAR</b> produto de crime = <b>receptação</b>.",
    "⚠️ <b>Penas atualizadas em 2026</b> (Lei 15.397/2026): furto de 1 a 6 anos, roubo de 6 a 10, estelionato de 1 a 5 e receptação de 2 a 6. Questões e apostilas antigas trazem as penas velhas."
  ],
  lei:[
    {art:"Art. 155 · Furto", texto:"Subtrair, para si ou para outrem, coisa alheia móvel: Pena – reclusão, de 1 (um) a 6 (seis) anos, e multa. § 1º A pena aumenta-se de metade, se o crime é praticado durante o repouso noturno. (...) § 4º A pena é de reclusão, de 2 (dois) a 8 (oito) anos, e multa, se o crime é cometido: I - com destruição ou rompimento de obstáculo à subtração da coisa; II - com abuso de confiança, ou mediante fraude, escalada ou destreza; III - com emprego de chave falsa; IV - mediante concurso de duas ou mais pessoas. (...)", destaque:["Subtrair"], verbos:["Subtrair"]},
    {art:"Art. 157 · Roubo", texto:"Subtrair coisa móvel alheia, para si ou para outrem, mediante grave ameaça ou violência a pessoa, ou depois de havê-la, por qualquer meio, reduzido à impossibilidade de resistência: Pena – reclusão, de 6 (seis) a 10 (dez) anos, e multa. § 1º Na mesma pena incorre quem, logo depois de subtraída a coisa, emprega violência contra pessoa ou grave ameaça, a fim de assegurar a impunidade do crime ou a detenção da coisa para si ou para terceiro. (...) § 2º-A A pena aumenta-se de 2/3 (dois terços): I – se a violência ou ameaça é exercida com emprego de arma de fogo; (...)", destaque:["Subtrair","grave ameaça ou violência","logo depois de subtraída"], verbos:["Subtrair"]},
    {art:"Art. 158 · Extorsão", texto:"Constranger alguém, mediante violência ou grave ameaça, e com o intuito de obter para si ou para outrem indevida vantagem econômica, a fazer, tolerar que se faça ou deixar de fazer alguma coisa: Pena - reclusão, de quatro a dez anos, e multa.", destaque:["Constranger"], verbos:["Constranger"]},
    {art:"Art. 163 · Dano", texto:"Destruir, inutilizar ou deteriorar coisa alheia: Pena - detenção, de um a seis meses, ou multa. Parágrafo único - Se o crime é cometido: I - com violência à pessoa ou grave ameaça; II - com emprego de substância inflamável ou explosiva, se o fato não constitui crime mais grave; III - contra o patrimônio da União, de Estado, do Distrito Federal, de Município ou de autarquia, fundação pública, empresa pública, sociedade de economia mista ou empresa concessionária de serviços públicos; IV - por motivo egoístico ou com prejuízo considerável para a vítima: Pena - detenção, de seis meses a três anos, e multa, além da pena correspondente à violência.", destaque:["Município"], verbos:["Destruir","inutilizar","deteriorar"]},
    {art:"Art. 168 · Apropriação indébita", texto:"Apropriar-se de coisa alheia móvel, de que tem a posse ou a detenção: Pena - reclusão, de um a quatro anos, e multa.", destaque:["de que tem a posse ou a detenção"], verbos:["Apropriar-se"]},
    {art:"Art. 171 · Estelionato", texto:"Obter, para si ou para outrem, vantagem ilícita, em prejuízo alheio, induzindo ou mantendo alguém em erro, mediante artifício, ardil, ou qualquer outro meio fraudulento: Pena – reclusão, de 1 (um) a 5 (cinco) anos, e multa.", destaque:["induzindo ou mantendo alguém em erro","artifício, ardil"], verbos:["Obter"]},
    {art:"Art. 180 · Receptação", texto:"Adquirir, receber, transportar, conduzir ou ocultar, em proveito próprio ou alheio, coisa que sabe ser produto de crime, ou influir para que terceiro, de boa-fé, a adquira, receba ou oculte: Pena – reclusão, de 2 (dois) a 6 (seis) anos, e multa.", destaque:["sabe ser produto de crime"], verbos:["Adquirir","receber","transportar","conduzir","ocultar","influir"]}
  ],
  macetes:[
    {t:"Furto × Roubo: \"ROUBO tem ROUPA de VIOLÊNCIA\"", d:"Mesmo verbo, <b>subtrair</b>. Se apareceu <b>violência ou grave ameaça</b>, é roubo. Se a violência vem <b>depois</b>, para garantir a fuga ou a coisa, é <b>roubo impróprio</b> (§ 1º)."},
    {t:"Roubo × Extorsão: \"ROUBO o ladrão PEGA, EXTORSÃO a vítima ENTREGA\"", d:"No roubo, o agente <b>subtrai</b>. Na extorsão, a vítima é <b>obrigada a fazer</b> algo (sacar, transferir, entregar). Ex.: sequestro relâmpago."},
    {t:"Apropriação × Estelionato: \"JÁ ESTAVA COMIGO\"", d:"Se a coisa <b>já estava</b> legitimamente com o agente e ele resolve ficar com ela = <b>apropriação indébita</b>. Se ele <b>enganou</b> para conseguir = <b>estelionato</b>."},
    {t:"Receptação: \"A-RE-TRA-CON-O\"", d:"<b>A</b>dquirir · <b>RE</b>ceber · <b>TRA</b>nsportar · <b>CON</b>duzir · <b>O</b>cultar, mais \"influir\" para terceiro de boa-fé."},
    {t:"Dano: \"DID\"", d:"<b>D</b>estruir · <b>I</b>nutilizar · <b>D</b>eteriorar. Patrimônio do Município, como banco de praça ou escola, é <b>dano qualificado</b> (parágrafo único, III)."}
  ],
  fluxo:{titulo:"Qual é o crime? (pergunte o verbo)", passos:["O agente PEGOU a coisa da vítima? → SUBTRAIR","Houve violência ou grave ameaça? NÃO → FURTO (155) · SIM → ROUBO (157)","A vítima foi FORÇADA a fazer algo? → EXTORSÃO (158)","Destruiu ou estragou? → DANO (163)","Já tinha a posse e não devolveu? → APROPRIAÇÃO INDÉBITA (168)","Enganou para obter vantagem? → ESTELIONATO (171)","Comprou, guardou ou transportou coisa que sabia ser roubada? → RECEPTAÇÃO (180)"]},
  exemplo:"<b>Na patrulha (Av. Atlântica, verão):</b> 1) Um rapaz pega a carteira que um turista esqueceu no banco do calçadão e sai andando, sem ameaçar ninguém: <b>furto</b>. 2) O turista percebe e o segura, e o rapaz dá um soco nele para fugir com a carteira: <b>roubo impróprio</b> (157, § 1º). 3) Na mochila dele há 5 celulares de outras vítimas, e ele diz que comprou \"barato na praia\": pode ser <b>receptação</b> (180). 4) Ele chuta e quebra a lixeira da Prefeitura: <b>dano qualificado</b> (163, parágrafo único, III).",
  juris:[
    {fonte:"STJ · Súmula 582", texto:"O roubo se <b>consuma com a inversão da posse</b> do bem, ainda que por breve tempo e com perseguição imediata. <b>Não precisa</b> de posse mansa e pacífica."},
    {fonte:"STJ · Súmula 567", texto:"Sistema de vigilância ou segurança no estabelecimento, por si só, <b>não torna impossível</b> o crime de furto."},
    {fonte:"STF · HC 84.412 (insignificância)", texto:"Princípio da insignificância: <b>mínima ofensividade</b>, <b>nenhuma periculosidade social</b>, <b>reduzido grau de reprovabilidade</b> e <b>inexpressividade da lesão</b>. Em regra, não se aplica a crime com violência ou grave ameaça (roubo)."}
  ],
  video:"crimes contra o patrimônio furto roubo extorsão receptação aula concurso guarda municipal",
  cards:[
    ["Verbo do furto e do roubo?","SUBTRAIR. A diferença é a violência ou grave ameaça (roubo)."],
    ["Violência depois de subtrair, para fugir com a coisa?","Roubo impróprio (art. 157, § 1º)."],
    ["Verbo da extorsão?","CONSTRANGER alguém a fazer, tolerar ou deixar de fazer algo, para obter vantagem econômica."],
    ["3 verbos do dano?","Destruir, inutilizar ou deteriorar (DID)."],
    ["Dano a banco de praça municipal é?","Dano qualificado (art. 163, parágrafo único, III)."],
    ["5 verbos da receptação (caput)?","Adquirir, receber, transportar, conduzir, ocultar (+ influir)."],
    ["Pena do furto simples hoje (2026)?","Reclusão de 1 a 6 anos e multa (Lei 15.397/2026)."],
    ["Pena do roubo simples hoje (2026)?","Reclusão de 6 a 10 anos e multa (Lei 15.397/2026)."],
    ["Quando o roubo se consuma?","Com a inversão da posse, mesmo por breve tempo (Súmula 582 do STJ)."]
  ]
},

/* ---------- 4. CRASE ---------- */
{ id:"crase", materia:"por", assunto:"Crase", titulo:"Crase sem medo",
  base:"Gramática normativa · assunto listado no edital (\"Emprego do acento grave\")", tempo:20,
  resumo:[
    "Crase é a <b>fusão</b> da preposição <b>A</b> com o artigo feminino <b>A</b> (a + a = <b>à</b>).",
    "<b>Teste de ouro:</b> troque a palavra feminina por uma masculina. Se virar <b>AO</b>, tem crase. \"Fui <u>à</u> praia\" → \"Fui <u>ao</u> parque\" ✔.",
    "<b>Nunca há crase</b> antes de palavra masculina, de verbo, da maioria dos pronomes (você, ela, esta, ninguém), entre palavras repetidas (frente a frente) e em \"a pé\" ou \"a cavalo\".",
    "<b>Sempre há crase</b> na indicação de horas (<b>às 22h</b>), em locuções femininas (<b>à noite</b>, <b>às pressas</b>, <b>à medida que</b>) e em \"à moda de\" (bife <b>à</b> milanesa).",
    "<b>Crase facultativa</b>: antes de pronome possessivo feminino (a/à minha chefe), de nome próprio feminino (a/à Maria) e depois de \"até\" (até a/à praia)."
  ],
  lei:[],
  macetes:[
    {t:"\"Vou A, volto DA: crase HÁ. Vou A, volto DE: crase pra quê?\"", d:"Para nomes de lugar: \"Vou <b>à</b> Bahia\" (volto <b>da</b> Bahia) ✔. \"Vou <b>a</b> Joinville\" (volto <b>de</b> Joinville) ✘."},
    {t:"Troca pelo masculino", d:"Se \"à\" vira \"<b>ao</b>\", a crase está certa. Se vira \"<b>o</b>\" ou \"<b>a</b>\", está errada."},
    {t:"Horas: \"às\" sempre, \"a partir das\" também", d:"\"Das 8h <b>às</b> 18h\", \"<b>às</b> 22h\". Mas \"daqui <b>a</b> duas horas\" (tempo futuro, sem artigo) não tem crase."}
  ],
  fluxo:{titulo:"Tem crase?", passos:["A palavra seguinte é feminina? NÃO → sem crase","O termo anterior pede a preposição A? (ir a, referir-se a, entregar a) NÃO → sem crase","Trocando por masculino vira AO? SIM → À","É hora, locução feminina ou \"à moda de\"? → crase obrigatória","Possessivo feminino, nome de mulher ou depois de \"até\"? → facultativa"]},
  exemplo:"<b>No boletim de ocorrência:</b> \"A guarnição chegou <b>à</b> Rua 2000 <b>às</b> 23h10 e conduziu o autor <b>à</b> Delegacia. A vítima foi encaminhada <b>a</b> pé <b>a</b> uma unidade de saúde.\"",
  juris:[],
  video:"crase aula completa concurso macetes",
  cards:[
    ["\"Fui a pé\" ou \"Fui à pé\"?","A pé (pé é masculino, sem crase)."],
    ["\"Às 22h\": crase obrigatória?","Sim. Indicação de horas tem crase."],
    ["\"Refiro-me à você\"?","Errado: \"Refiro-me a você\" (pronome de tratamento não aceita artigo)."],
    ["\"Frente à frente\"?","Errado: \"frente a frente\" (palavras repetidas)."],
    ["\"Vou à Joinville\"?","Errado: \"Vou a Joinville\" (volto DE Joinville)."],
    ["Crase antes de \"minha\" é obrigatória?","Não, é facultativa: \"a/à minha chefe\"."]
  ]
}
],

/* ======================= QUESTÕES ======================= */
/* origem: "FEPESE · GM BC 2014" (prova real) ou "Inédita · estilo FURB" */
questoes: [
/* --- Inéditas estilo FURB: Lei 13.022 --- */
{id:"f01", origem:"Inédita · estilo FURB", materia:"leg", licao:"l13022", ref:"Lei 13.022/2014, art. 4º",
 enun:"De acordo com a Lei n.º 13.022/2014, é competência geral das guardas municipais:",
 alts:["a apuração de infrações penais, com a instauração de inquérito policial.","a proteção de bens, serviços, logradouros públicos municipais e instalações do Município.","o policiamento ostensivo nas rodovias estaduais que cortam o Município.","o exercício exclusivo das funções de polícia judiciária no âmbito municipal.","o cumprimento de mandados de prisão expedidos pela Justiça Estadual."],
 certa:1, coment:"É o texto literal do art. 4º. Apurar infrações e instaurar inquérito é função de polícia judiciária (Polícia Civil), que a guarda não exerce."},
{id:"f02", origem:"Inédita · estilo FURB", materia:"leg", licao:"l13022", ref:"Lei 13.022/2014, art. 3º",
 enun:"Analise as afirmativas abaixo sobre os princípios mínimos de atuação das guardas municipais previstos na Lei n.º 13.022/2014.\n1. Proteção dos direitos humanos fundamentais, do exercício da cidadania e das liberdades públicas.\n2. Patrulhamento ostensivo e repressivo.\n3. Uso progressivo da força.\n4. Preservação da vida, redução do sofrimento e diminuição das perdas.\n5. Hierarquia e disciplina de natureza militar.\nAssinale a alternativa que indica todas as afirmativas corretas.",
 alts:["São corretas apenas as afirmativas 1 e 3.","São corretas apenas as afirmativas 1, 3 e 4.","São corretas apenas as afirmativas 2, 4 e 5.","São corretas apenas as afirmativas 1, 2, 3 e 4.","São corretas as afirmativas 1, 2, 3, 4 e 5."],
 certa:1, coment:"O princípio é patrulhamento PREVENTIVO, não ostensivo e repressivo (2 está errada). A guarda tem caráter civil e não segue disciplina militar (art. 14, parágrafo único), então 5 também está errada."},
{id:"f03", origem:"Inédita · estilo FURB", materia:"leg", licao:"l13022", ref:"Lei 13.022/2014, art. 10",
 enun:"NÃO é requisito básico para investidura em cargo público na guarda municipal, conforme a Lei n.º 13.022/2014:",
 alts:["nacionalidade brasileira.","gozo dos direitos políticos.","nível superior completo de escolaridade.","idade mínima de 18 (dezoito) anos.","idoneidade moral comprovada por investigação social e certidões."],
 certa:2, coment:"A lei exige nível MÉDIO completo (art. 10, IV). Repare no \"NÃO\" do enunciado: a banca quer a alternativa errada."},
{id:"f04", origem:"Inédita · estilo FURB", materia:"leg", licao:"l13022", ref:"Lei 13.022/2014, arts. 5º e 6º",
 enun:"Identifique abaixo as afirmativas verdadeiras ( V ) e as falsas ( F ), de acordo com a Lei n.º 13.022/2014.\n( ) Compete à guarda municipal colaborar com a pacificação de conflitos que seus integrantes presenciarem.\n( ) Diante de flagrante delito, compete à guarda encaminhar o autor da infração ao delegado de polícia, preservando o local do crime, quando possível e sempre que necessário.\n( ) A guarda pode exercer as competências de trânsito que lhe forem conferidas, nas vias e logradouros municipais, nos termos do Código de Trânsito Brasileiro.\n( ) A guarda municipal é subordinada ao Secretário de Segurança Pública do Estado.\nAssinale a alternativa que indica a sequência correta, de cima para baixo.",
 alts:["V · V · V · F","V · V · F · F","V · F · V · F","F · V · V · V","F · F · V · V"],
 certa:0, coment:"As três primeiras estão nos incisos V, XIV e VI do art. 5º. A guarda é subordinada ao chefe do Poder Executivo MUNICIPAL, o Prefeito (art. 6º, parágrafo único)."},
{id:"f05", origem:"Inédita · estilo FURB", materia:"leg", licao:"l13022", ref:"Lei 13.022/2014, art. 7º",
 enun:"Um Município com aproximadamente 140.000 habitantes pretende ampliar sua guarda municipal. Segundo a Lei n.º 13.022/2014, o efetivo NÃO poderá ser superior a:",
 alts:["0,2% da população.","0,3% da população.","0,4% da população.","0,5% da população.","1% da população."],
 certa:1, coment:"Município com mais de 50 mil e menos de 500 mil habitantes: 0,3% (art. 7º, II). Macete: quanto maior a cidade, menor o percentual."},
{id:"f06", origem:"Inédita · estilo FURB", materia:"leg", licao:"l13022", ref:"Lei 13.022/2014, arts. 13 e 14",
 enun:"Sobre o controle das guardas municipais, assinale a alternativa correta.",
 alts:["A ouvidoria só é obrigatória nas guardas com efetivo superior a 50 servidores.","A corregedoria é obrigatória apenas nas guardas com mais de 100 servidores.","A perda do mandato de corregedores e ouvidores é decidida pelo Prefeito Municipal.","As guardas municipais não podem ficar sujeitas a regulamentos disciplinares de natureza militar.","O código de conduta da guarda municipal é definido por lei estadual."],
 certa:3, coment:"Literal do art. 14, parágrafo único. A ouvidoria vale para QUALQUER número de servidores. A corregedoria é obrigatória com mais de 50 servidores ou se a guarda usa arma de fogo. A perda do mandato é decidida pela maioria absoluta da Câmara. O código de conduta vem de lei MUNICIPAL.", alerta:"apenas · só"},

/* --- Inéditas estilo FURB: CPP --- */
{id:"f07", origem:"Inédita · estilo FURB", materia:"esp", licao:"cpp_busca", ref:"CPP, art. 244",
 enun:"De acordo com o Código de Processo Penal, a busca pessoal independerá de mandado:",
 alts:["sempre que o agente de segurança considerar a pessoa em atitude suspeita.","no caso de prisão, quando houver fundada suspeita de que a pessoa esteja na posse de arma proibida ou de objetos ou papéis que constituam corpo de delito, ou quando a medida for determinada no curso de busca domiciliar.","somente quando houver autorização verbal do delegado de polícia.","em qualquer hipótese, desde que realizada em via pública.","exclusivamente no período noturno, entre 18h e 6h."],
 certa:1, coment:"Texto do art. 244. Repare nas palavras de alerta das erradas: \"sempre\", \"somente\", \"em qualquer hipótese\", \"exclusivamente\". \"Atitude suspeita\" sozinha não basta (STJ, RHC 158.580).", alerta:"sempre · somente · em qualquer hipótese · exclusivamente"},
{id:"f08", origem:"Inédita · estilo FURB", materia:"esp", licao:"cpp_busca", ref:"CPP, art. 249",
 enun:"Durante abordagem, a guarnição composta apenas por guardas do sexo masculino precisa realizar busca pessoal em uma mulher. Segundo o Código de Processo Penal, a busca em mulher:",
 alts:["é proibida, devendo a abordada ser conduzida à delegacia.","será feita obrigatoriamente por outra mulher, sem nenhuma exceção.","será feita por outra mulher, se não importar retardamento ou prejuízo da diligência.","pode ser feita por qualquer agente, desde que haja testemunhas.","depende sempre de mandado judicial."],
 certa:2, coment:"Art. 249. A regra é a busca por outra mulher, mas a lei traz a exceção: \"se não importar retardamento ou prejuízo da diligência\". \"Obrigatoriamente, sem nenhuma exceção\" é a pegadinha.", alerta:"obrigatoriamente · sem nenhuma exceção · sempre"},
{id:"f09", origem:"Inédita · estilo FURB", materia:"esp", licao:"cpp_busca", ref:"CPP, art. 302, IV",
 enun:"Duas horas após um furto em uma loja da Avenida Brasil, guardas municipais encontram um homem, a poucas quadras dali, portando os objetos subtraídos e a ferramenta usada para arrombar a porta. Trata-se de flagrante:",
 alts:["próprio, pois o agente está cometendo a infração.","próprio, pois o agente acaba de cometer a infração.","impróprio, pois o agente é perseguido logo após o crime.","presumido, pois o agente é encontrado, logo depois, com instrumentos e objetos que façam presumir ser ele o autor.","preparado, que torna o crime impossível."],
 certa:3, coment:"Art. 302, IV: \"é encontrado, logo depois, com instrumentos, armas, objetos ou papéis\". Macete: ACHOU = presumido. Não houve perseguição (impróprio), e o crime já tinha acabado (próprio)."},
{id:"f10", origem:"Inédita · estilo FURB", materia:"esp", licao:"cpp_busca", ref:"CPP, art. 301",
 enun:"Analise as afirmativas abaixo, de acordo com o art. 301 do Código de Processo Penal.\n1. Qualquer do povo poderá prender quem quer que seja encontrado em flagrante delito.\n2. Qualquer do povo deverá prender quem quer que seja encontrado em flagrante delito.\n3. As autoridades policiais e seus agentes deverão prender quem quer que seja encontrado em flagrante delito.\nAssinale a alternativa que indica todas as afirmativas corretas.",
 alts:["É correta apenas a afirmativa 1.","É correta apenas a afirmativa 2.","São corretas apenas as afirmativas 1 e 3.","São corretas apenas as afirmativas 2 e 3.","São corretas as afirmativas 1, 2 e 3."],
 certa:2, coment:"\"Povo PODE, polícia DEVE\". Para o povo, o flagrante é facultativo; para a autoridade e seus agentes, é obrigatório."},
{id:"f11", origem:"Inédita · estilo FURB", materia:"esp", licao:"cpp_busca", ref:"CPP, art. 303",
 enun:"Nas infrações permanentes, como o sequestro, entende-se o agente em flagrante delito:",
 alts:["apenas nas primeiras 24 horas após o início da conduta.","enquanto não cessar a permanência.","somente se houver perseguição ininterrupta.","até a lavratura do boletim de ocorrência.","apenas se a vítima reconhecer o autor."],
 certa:1, coment:"Art. 303. No crime permanente, a consumação se prolonga no tempo, e o flagrante dura enquanto a permanência não cessar.", alerta:"apenas · somente"},
{id:"f12", origem:"Inédita · estilo FURB", materia:"esp", licao:"cpp_busca", ref:"CPP, art. 306",
 enun:"Efetuada a prisão em flagrante, segundo o Código de Processo Penal, o auto de prisão em flagrante será encaminhado ao juiz competente:",
 alts:["imediatamente, no mesmo minuto da prisão.","em até 24 horas após a realização da prisão.","em até 48 horas após a realização da prisão.","em até 72 horas após a realização da prisão.","no prazo de 10 dias, junto com o inquérito."],
 certa:1, coment:"Art. 306, § 1º: em até 24 horas. O que é IMEDIATO é a comunicação da prisão ao juiz, ao MP e à família (caput). A nota de culpa também sai em até 24 horas (§ 2º). Os 10 dias são o prazo do inquérito com indiciado preso (art. 10)."},

/* --- Inéditas estilo FURB: Código Penal --- */
{id:"f13", origem:"Inédita · estilo FURB", materia:"esp", licao:"cp_patrimonio", ref:"CP, art. 155",
 enun:"Em uma loja do centro, um homem esconde uma jaqueta sob a própria roupa e sai sem pagar, sem empregar violência ou grave ameaça contra ninguém. A conduta descrita caracteriza, em tese, o crime de:",
 alts:["furto.","roubo.","apropriação indébita.","estelionato.","receptação."],
 certa:0, coment:"Verbo SUBTRAIR, sem violência ou grave ameaça = furto (art. 155). Não é apropriação, porque ele não tinha a posse antes, nem estelionato, porque ninguém foi induzido em erro para entregar a coisa."},
{id:"f14", origem:"Inédita · estilo FURB", materia:"esp", licao:"cp_patrimonio", ref:"CP, art. 157, § 1º",
 enun:"Após subtrair um aparelho de som de um carro estacionado, sem que ninguém percebesse, o agente é surpreendido pelo dono do veículo e o empurra violentamente ao chão para conseguir fugir com o objeto. A conduta caracteriza, em tese:",
 alts:["furto simples, pois a subtração ocorreu sem violência.","furto qualificado pelo rompimento de obstáculo.","roubo impróprio, pois a violência foi empregada logo depois da subtração para assegurar a detenção da coisa.","extorsão, pois houve constrangimento da vítima.","dano, pois houve violência contra a pessoa."],
 certa:2, coment:"Art. 157, § 1º: \"logo depois de subtraída a coisa, emprega violência (...) a fim de assegurar (...) a detenção da coisa\". Isso é roubo impróprio."},
{id:"f15", origem:"Inédita · estilo FURB", materia:"esp", licao:"cp_patrimonio", ref:"CP, art. 180",
 enun:"Assinale a alternativa que NÃO apresenta um dos núcleos (verbos) do crime de receptação, previsto no caput do art. 180 do Código Penal.",
 alts:["Adquirir.","Transportar.","Ocultar.","Subtrair.","Conduzir."],
 certa:3, coment:"Os verbos da receptação são A-RE-TRA-CON-O: adquirir, receber, transportar, conduzir, ocultar (e influir). SUBTRAIR é o verbo do furto e do roubo."},
{id:"f16", origem:"Inédita · estilo FURB", materia:"esp", licao:"cp_patrimonio", ref:"CP, art. 168",
 enun:"João recebeu de um colega de trabalho um notebook emprestado por uma semana. Terminado o prazo, decidiu não o devolver e passou a usá-lo como se fosse seu. Em tese, João praticou:",
 alts:["furto.","roubo.","apropriação indébita.","estelionato.","receptação."],
 certa:2, coment:"Ele JÁ TINHA a posse legítima do bem (empréstimo) e passou a agir como dono: apropriar-se de coisa alheia móvel de que tem a posse (art. 168). Não houve fraude no início, o que seria estelionato."},
{id:"f17", origem:"Inédita · estilo FURB", materia:"esp", licao:"cp_patrimonio", ref:"STJ, Súmula 582",
 enun:"Segundo o entendimento sumulado do Superior Tribunal de Justiça, consuma-se o crime de roubo:",
 alts:["somente quando o agente obtém a posse mansa e pacífica do bem.","com a inversão da posse do bem, mediante violência ou grave ameaça, ainda que por breve tempo e em seguida a perseguição imediata, sendo prescindível a posse mansa e pacífica.","apenas quando o bem sai da esfera de vigilância da vítima por mais de uma hora.","somente com a efetiva venda do bem subtraído.","no momento em que o agente anuncia o assalto, ainda que nada subtraia."],
 certa:1, coment:"Súmula 582 do STJ: basta a inversão da posse, mesmo breve e com perseguição imediata. Não é preciso posse mansa e pacífica.", alerta:"somente · apenas"},

/* --- Inéditas estilo FURB: Crase --- */
{id:"f18", origem:"Inédita · estilo FURB", materia:"por", licao:"crase", ref:"Crase",
 enun:"Assinale a alternativa em que o acento indicativo de crase está empregado corretamente.",
 alts:["O guarda começou à redigir o boletim de ocorrência.","Entreguei o relatório à delegada de plantão.","A equipe ficou frente à frente com o suspeito.","Refiro-me à você, que estava de serviço ontem.","A guarnição voltou à pé para a base."],
 certa:1, coment:"\"Entregar algo A alguém\" + \"A delegada\" = À. Trocando por masculino: \"ao delegado\" ✔. Não há crase antes de verbo (redigir), em palavras repetidas (frente a frente), antes de \"você\" e em \"a pé\"."},
{id:"f19", origem:"Inédita · estilo FURB", materia:"por", licao:"crase", ref:"Crase",
 enun:"Assinale a alternativa em que o acento grave foi empregado INCORRETAMENTE.",
 alts:["A ocorrência foi registrada às 22h.","O suspeito foi conduzido à Delegacia de Polícia.","Serviram frango à passarinho no refeitório.","A ronda começa daqui à duas horas.","O guarda saiu às pressas para atender o chamado."],
 certa:3, coment:"\"Daqui A duas horas\" indica tempo futuro e não leva crase. Há crase nas horas (às 22h), em \"conduzir à Delegacia\" (ao Fórum), em \"à moda de\" (à passarinho) e na locução \"às pressas\".", alerta:"INCORRETAMENTE"},
{id:"f20", origem:"Inédita · estilo FURB", materia:"por", licao:"crase", ref:"Crase",
 enun:"Assinale a alternativa em que o uso do acento indicativo de crase é FACULTATIVO.",
 alts:["Chegamos às 7h para a troca de turno.","Entreguei o ofício a minha supervisora.","A viatura foi à oficina ontem.","Ele agiu à revelia do comando.","Assisti à palestra sobre direitos humanos."],
 certa:1, coment:"Antes de pronome possessivo feminino (minha, sua, nossa), a crase é facultativa: \"a minha\" ou \"à minha\". Nas outras, a crase é obrigatória.", alerta:"FACULTATIVO"},

/* --- Prova real: FEPESE · GM Balneário Camboriú 2014 (só as que continuam válidas pela lei atual e pelo edital 2026) --- */
{id:"r01", origem:"FEPESE · GM BC 2014 (prova real)", materia:"por", ref:"Pontuação",
 enun:"Analise o texto abaixo:\n\"Estava solitário mas não triste lembrei o velho ditado de meu pai a noite é uma criança.\"\nAssinale a alternativa que apresenta correta pontuação do texto.",
 alts:["Estava solitário mas não triste, lembrei o velho ditado, de meu pai; a noite é uma criança!","Estava solitário; mas não triste, lembrei o velho ditado de meu pai: \"A noite é uma criança\".","Estava solitário: mas não triste, lembrei o velho, ditado de meu pai. A noite é uma criança!","Estava solitário, mas não triste; lembrei, o velho ditado de meu pai... a noite é uma criança?","Estava solitário, mas não triste; lembrei o velho ditado de meu pai: \"a noite é uma criança\"."],
 certa:4, coment:"Vírgula antes de \"mas\" (oração adversativa), ponto e vírgula separando as ideias e dois-pontos introduzindo a citação."},
{id:"r02", origem:"FEPESE · GM BC 2014 (prova real)", materia:"por", ref:"Concordância nominal",
 enun:"Assinale a alternativa correta quanto à concordância nominal.",
 alts:["Ela mesmo fez a entrega da encomenda.","Estou meia preocupada, disse a jovem senhora ao seu colega de trabalho.","É proibida a entrada de mercadorias ilegais nesta cidade.","\"Muito obrigado\", respondeu-me aquela senhora.","Custou muito caro, naquele contexto, as despesas assumidas pelo casal."],
 certa:2, coment:"\"É proibida A entrada\": com artigo, o adjetivo concorda. Os erros: \"ela mesma\", \"meio preocupada\" (advérbio não varia), \"muito obrigada\" (mulher) e \"custaram muito caro as despesas\"."},
{id:"r03", origem:"FEPESE · GM BC 2014 (prova real)", materia:"por", ref:"Acentuação · oxítonas",
 enun:"Assinale a alternativa em que todas as palavras são oxítonas.",
 alts:["pé, lá, pasta","mesa, tábua, régua","livro, prova, caderno","parabéns, até, televisão","óculos, parâmetros, título"],
 certa:3, coment:"Oxítona tem a sílaba tônica na ÚLTIMA sílaba: para-BÉNS, a-TÉ, televi-SÃO."},
{id:"r04", origem:"FEPESE · GM BC 2014 (prova real)", materia:"por", ref:"Semântica · antônimos",
 enun:"Assinale a alternativa cuja frase apresenta antônimos.",
 alts:["Ele é simpático e muito atencioso.","Nem entrava, nem saía, estava indeciso.","Aquela jovem é alta, esbelta e simpática.","A prova do concurso foi difícil e reflexiva.","Ou vens alegre e satisfeito ou a festa não acontecerá."],
 certa:1, coment:"Entrar × sair têm sentidos opostos (antônimos)."},
{id:"r05", origem:"FEPESE · GM BC 2014 (prova real)", materia:"ger", ref:"História do Brasil",
 enun:"No século XIX o Brasil enfrentou uma grande guerra que se iniciou com a invasão do território brasileiro por tropas de um país vizinho com o qual, no presente, mantemos excelentes relações econômicas, políticas e culturais. Essa guerra também envolveu a Argentina e o Uruguai sendo, por esta razão, conhecida como a \"Guerra da Tríplice Aliança\".\nAssinale a alternativa que indica esse conflito.",
 alts:["Guerra do Chaco.","Guerra contra Aguirre.","Guerra contra o Paraguai.","Guerra contra Oribe e Rosas.","Revolução Farroupilha."],
 certa:2, coment:"A Guerra do Paraguai (1864–1870) opôs o Paraguai à Tríplice Aliança: Brasil, Argentina e Uruguai."},
{id:"r06", origem:"FEPESE · GM BC 2014 (prova real)", materia:"ger", ref:"Economia brasileira",
 enun:"Analise as afirmativas abaixo a respeito da economia brasileira em nossos dias.\n1. A agroindústria é um dos principais segmentos da economia brasileira, com importância tanto no abastecimento interno como no desempenho exportador do Brasil.\n2. Mais de 1/4 das exportações brasileiras são oriundas da agricultura, razão pela qual essa atividade tem grande importância em nossa economia.\n3. Um dos problemas da economia brasileira está na falta de infraestrutura. A dificuldade de transporte gera pesados aumentos nos custos das mercadorias, diminuindo a competitividade de nossos produtos no exterior.\nAssinale a alternativa que indica todas as afirmativas corretas.",
 alts:["É correta apenas a afirmativa 3.","São corretas apenas as afirmativas 1 e 2.","São corretas apenas as afirmativas 1 e 3.","São corretas apenas as afirmativas 2 e 3.","São corretas as afirmativas 1, 2 e 3."],
 certa:4, coment:"Todas descrevem corretamente o agronegócio exportador e o gargalo de infraestrutura e logística (o chamado \"custo Brasil\")."},
{id:"r07", origem:"FEPESE · GM BC 2014 (prova real)", materia:"ger", ref:"História de Balneário Camboriú",
 enun:"Na década de 1970 o arqueólogo Padre João Alfredo Rohr identificou na Praia de Laranjeiras um importante sítio arqueológico. Muitas das peças encontradas estão hoje expostas no Museu do Parque Ciro Gevaerd.\nAs referidas descobertas comprovam que Balneário Camboriú foi:",
 alts:["descoberta pelo navegador espanhol, a serviço de Portugal, Sebastião Caboto.","primitivamente povoada por indígenas da chamada cultura dos Sambaquis.","colonizada, desde o século XVI, por imigrantes alemães que fundaram, na Praia de Laranjeiras, uma aldeia denominada Neue Deutchland.","colonizada por imigrantes alemães que fundaram, na Praia de Laranjeiras, uma aldeia denominada Neue Vater.","diferentemente do que se pensava, surgiu no século XVI, quando navegadores portugueses naufragaram no local hoje conhecido como Praia das Laranjeiras."],
 certa:1, coment:"Os sítios arqueológicos do litoral catarinense comprovam a ocupação pelos povos dos sambaquis. O edital de 2026 cobra aspectos históricos de BC."},
{id:"r08", origem:"FEPESE · GM BC 2014 (prova real)", materia:"ger", ref:"Economia de Balneário Camboriú",
 enun:"Analise o texto abaixo:\n\"A grande mola propulsora da ________ de Balneário Camboriú é ________.\"\nAssinale a alternativa que completa corretamente as lacunas do texto.",
 alts:["economia · o turismo","atividade industrial · o turismo","cultura · a herança cultural vicentista","política · a aliança entre comerciantes e sindicatos","indústria · a construção civil nas cidades vizinhas"],
 certa:0, coment:"O turismo é o motor da economia de Balneário Camboriú (hoje somado à construção civil e aos serviços)."},
{id:"r09", origem:"FEPESE · GM BC 2014 (prova real)", materia:"leg", ref:"Estatuto da Pessoa Idosa, art. 96",
 enun:"De acordo com a Lei n.º 10.741, de 1º de outubro de 2003, qual a pena aplicável a quem discriminar uma pessoa idosa, impedindo ou dificultando seu acesso aos meios de transporte, por motivo de idade?",
 alts:["advertência formal e multa","detenção de 6 meses a 1 ano","detenção de 1 ano a 2 anos e multa","reclusão de 6 meses a 1 ano e multa","reclusão de 1 ano a 2 anos e multa"],
 certa:3, coment:"Art. 96 do Estatuto da Pessoa Idosa: reclusão de 6 meses a 1 ano e multa. A lei está no edital de 2026 (Legislação)."},
{id:"r10", origem:"FEPESE · GM BC 2014 (prova real)", materia:"leg", ref:"ECA, art. 108",
 enun:"De acordo com o Estatuto da Criança e do Adolescente, o prazo máximo de internação de um adolescente, antes da sentença, é de:",
 alts:["30 dias.","45 dias.","60 dias.","90 dias.","120 dias."],
 certa:1, coment:"Internação provisória: no máximo 45 dias (ECA, art. 108). O ECA está no edital de 2026."},
{id:"r11", origem:"FEPESE · GM BC 2014 (prova real)", materia:"esp", ref:"CF/88, art. 5º",
 enun:"De acordo com a Constituição da República Federativa do Brasil de 1988, é correto afirmar:",
 alts:["É vedada a manifestação do pensamento, sendo permitido o anonimato.","A lei excluirá da apreciação do Poder Judiciário lesão ou ameaça a direito.","A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador em nenhuma hipótese.","Conceder-se-á \"habeas-data\" sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção, por ilegalidade ou abuso de poder.","Conceder-se-á mandado de injunção sempre que a falta de norma regulamentadora torne inviável o exercício dos direitos e liberdades constitucionais e das prerrogativas inerentes à nacionalidade, à soberania e à cidadania."],
 certa:4, coment:"Art. 5º, LXXI. Os erros: a manifestação é livre e o anonimato é vedado; a lei NÃO excluirá lesão ou ameaça da apreciação do Judiciário; a casa admite exceções (flagrante, desastre, socorro, ordem judicial de dia); e a liberdade de locomoção é protegida pelo HABEAS CORPUS.", alerta:"em nenhuma hipótese"},
{id:"r12", origem:"FEPESE · GM BC 2014 (prova real)", materia:"esp", ref:"CF/88, art. 1º",
 enun:"A República Federativa do Brasil, formada pela união indissolúvel dos Estados e Municípios e do Distrito Federal, constitui-se em:",
 alts:["Estado Burocrático de Direito.","Estado Parlamentar de Direito.","Estado Democrático de Direito.","Estado Monocrático de Direito.","Estado Monárquico de Direito."],
 certa:2, coment:"Art. 1º da Constituição: Estado Democrático de Direito."},
{id:"r13", origem:"FEPESE · GM BC 2014 (prova real)", materia:"leg", ref:"Requisito de CNH (confirmado no edital 2026)",
 enun:"De acordo com o Estatuto da Guarda Municipal de Balneário Camboriú, para ingresso na Guarda Municipal, o candidato deverá ter carteira nacional de habilitação no mínimo na categoria:",
 alts:["A.","AB.","C.","D.","E."],
 certa:1, coment:"Categoria AB. O edital de 2026 mantém a exigência (item 2.2.1, \"e\")."}
],

palavrasAlerta:["sempre","nunca","obrigatoriamente","necessariamente","somente","apenas","exclusivamente","todos","nenhum","nenhuma","qualquer","em qualquer hipótese","em nenhuma hipótese","sem exceção","sem nenhuma exceção","incondicionalmente","irrestritamente","de forma automática","imediatamente","independentemente","em regra","preferencialmente","facultativamente","exceto","incorreta","incorretamente","não","falsa","errada","só"],
alertaDicas:{
  "sempre":"Muito absoluta. Pode existir exceção.","nunca":"Também absoluta. Procure uma situação excepcional.","obrigatoriamente":"Obrigação sem exceção? Confira a lei.","necessariamente":"Diz que algo ocorre em todos os casos. Cuidado com exceções.","somente":"Restringe tudo. Existe outra hipótese?","apenas":"Igual a \"somente\". Existe outra possibilidade?","exclusivamente":"Exclui tudo. Alerta forte.","todos":"Generaliza para 100%. Procure exceções.","nenhum":"Uma única exceção já derruba.","qualquer":"Pode ampliar demais uma regra que tem condições.","em qualquer hipótese":"Muito absoluta. Procure a exceção legal.","em nenhuma hipótese":"Procure a exceção legal.","sem exceção":"Extremamente absoluta.","imediatamente":"Existe prazo ou procedimento antes?","exceto":"A banca pode estar pedindo justamente a exceção.","incorreta":"A banca quer a ERRADA. Marque mentalmente.","não":"A banca quer o que NÃO é. Marque mentalmente."
}
};
