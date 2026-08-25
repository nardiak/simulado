const fs = require('fs');
const path = require('path');

function saveSubject(filename, varName, questions) {
  const targetPath = path.join(__dirname, '..', 'src', 'data', filename);
  const content = `import { Question } from '../types';\n\nexport const ${varName}: Question[] = ${JSON.stringify(questions, null, 2)};\n`;
  fs.writeFileSync(targetPath, content, 'utf8');
  console.log(`Saved ${questions.length} questions to ${filename}`);
}

function buildGerais() {
  const topics = [
    'Meio Ambiente Global, Clima e Sustentabilidade',
    'Ética e Conduta no Serviço Público (Decreto 1.171/94)',
    'Improbidade Administrativa (Lei 8.429/92 e 14.230/21)',
    'Lei de Acesso à Informação (LAI - Lei 12.527/11)',
    'Cidadania e Direitos Fundamentais (CF/88)',
    'Administração Pública e Princípios Constitucionais (LIMPE)',
    'Cenário Socioeconômico e Políticas Públicas no Brasil',
    'Geografia, Biomas e Território Brasileiro',
    'Geopolítica Internacional e Relações Globais',
    'Saúde Pública, Saneamento e Doenças de Veiculação Hídrica'
  ];

  const questions = [
    // --- TÓPICO 1: Clima e Sustentabilidade (601-615) ---
    {
      id: 601, topic: topics[0],
      statement: 'A Matriz Elétrica Brasileira destaca-se globalmente por sua expressiva participação de fontes renováveis de energia (superior a 85%). Dentre essas fontes, a fonte que apresentou o MAIOR crescimento percentual em capacidade instalada na última década no Brasil é a:',
      options: [
        { id: 'A', text: 'Energia Solar Fotovoltaica e Energia Eólica.' },
        { id: 'B', text: 'Energia Termelétrica a Carvão Mineral.' },
        { id: 'C', text: 'Energia Nuclear pura.' },
        { id: 'D', text: 'Energia Geotérmica profunda.' },
        { id: 'E', text: 'Energia Maremotriz costeira.' }
      ],
      correctAnswer: 'A',
      explanation: 'A geração eólica (especialmente no Nordeste) e solar fotovoltaica (geração centralizada e distribuída nos telhados) foram as fontes de maior expansão na matriz elétrica nacional nos últimos anos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 602, topic: topics[0],
      statement: 'Os Objetivos de Desenvolvimento Sustentável (ODS), estabelecidos pela Organização das Nações Unidas (ONU) na Agenda 2030, compõem um plano global integrado por:',
      options: [
        { id: 'A', text: '17 Objetivos e 169 Metas globais.' },
        { id: 'B', text: '8 Metas do Milênio sem desdobramentos.' },
        { id: 'C', text: '5 Tratados comerciais obrigatórios.' },
        { id: 'D', text: '100 Diretrizes exclusivas para países ricos.' },
        { id: 'E', text: '10 Mandamentos ecológicos voluntários.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Agenda 2030 da ONU é composta por 17 ODS e 169 metas universais cobrindo erradicação da pobreza, água potável, saneamento, energia limpa, clima e paz.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 603, topic: topics[0],
      statement: 'O ODS 6 da Agenda 2030 da ONU estabelece expressamente a meta global de:',
      options: [
        { id: 'A', text: '"Assegurar a disponibilidade e gestão sustentável da água e saneamento para todas e todos".' },
        { id: 'B', text: 'Erradicar a pobreza extrema em todas as suas formas.' },
        { id: 'C', text: 'Garantir energia renovável acessível e confiável.' },
        { id: 'D', text: 'Tomar medidas urgentes para combater a mudança climática.' },
        { id: 'E', text: 'Conservar os oceanos e recursos marinhos.' }
      ],
      correctAnswer: 'A',
      explanation: 'ODS 6: Água Potável e Saneamento. (ODS 1: Erradicação da Pobreza; ODS 7: Energia Limpa; ODS 13: Ação Contra a Mudança Global do Clima; ODS 14: Vida na Água).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 604, topic: topics[0],
      statement: 'O conceito de ECONOMIA CIRCULAR contrapõe-se ao modelo linear tradicional de extração-produção-descarte ao propor:',
      options: [
        { id: 'A', text: 'A manutenção de produtos, materiais e recursos em seu mais alto valor de utilidade pelo maior tempo possível no ciclo econômico, eliminando o desperdício e regenerando sistemas naturais.' },
        { id: 'B', text: 'O descarte rápido de mercadorias para estimular o consumo incessante.' },
        { id: 'C', text: 'O uso exclusivo de dinheiro em espécie nas transações bancárias.' },
        { id: 'D', text: 'A proibição do uso de tecnologia digital em empresas.' },
        { id: 'E', text: 'A importação de resíduos de outros continentes.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Economia Circular baseia-se em ecodesign, reuso, reparo, remanufatura e reciclagem contínua (fechamento de ciclos de materiais).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 605, topic: topics[0],
      statement: 'O "Mercado de Créditos de Carbono" é um mecanismo financeiro e regulatório no qual 1 (um) crédito de carbono equivale a:',
      options: [
        { id: 'A', text: '1 tonelada de Dióxido de Carbono equivalente (t CO2e) que deixou de ser emitida na atmosfera ou que foi capturada/sequestrada por projetos ambientais.' },
        { id: 'B', text: '1 quilo de carvão mineral queimado em usina.' },
        { id: 'C', text: '1 litro de gasolina comercializada.' },
        { id: 'D', text: '1 hectare de floresta plantada.' },
        { id: 'E', text: '1 megawatt-hora de energia hidrelétrica.' }
      ],
      correctAnswer: 'A',
      explanation: '1 Crédito de Carbono padronizado internacionalmente = 1 tonelada de CO2e evitada ou sequestrada.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 606, topic: topics[0],
      statement: 'A sigla ESG (Environmental, Social and Governance / Ambiental, Social e Governança), amplamente adotada no mercado corporativo e no setor público, representa:',
      options: [
        { id: 'A', text: 'Critérios e métricas de sustentabilidade ambiental, responsabilidade social com a comunidade e transparência/ética na governança institucional.' },
        { id: 'B', text: 'Um novo imposto cobrado sobre exportações de grãos.' },
        { id: 'C', text: 'Um tipo de satélite meteorológico militar.' },
        { id: 'D', text: 'Uma tecnologia de geração de hidrogênio cinza.' },
        { id: 'E', text: 'Um plano municipal de pavimentação asfáltica.' }
      ],
      correctAnswer: 'A',
      explanation: 'ESG avalia práticas sustentáveis nas dimensões Ambiental (E), Social (S) e Governança Corporativa (G).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 607, topic: topics[0],
      statement: 'O "Hidrogênio Verde" (H2V) diferencia-se de outras rotas de produção de hidrogênio (cinza e azul) porque é obtido a partir de:',
      options: [
        { id: 'A', text: 'Eletrólise da água utilizando eletricidade gerada 100% por fontes renováveis de energia (como eólica e solar fotovoltaica), com emissão zero de carbono no processo produtivo.' },
        { id: 'B', text: 'Reforma a vapor de gás natural sem captura de carbono.' },
        { id: 'C', text: 'Gaseificação de carvão mineral de alta cinza.' },
        { id: 'D', text: 'Destilação fracionada de petróleo cru.' },
        { id: 'E', text: 'Fermentação de folhas de eucalipto.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Hidrogênio Verde usa eletrólise da água impulsionada por energias limpas (solar/eólica), sendo pilar central da descarbonização industrial.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 608, topic: topics[0],
      statement: 'A Conferência das Nações Unidas sobre o Meio Ambiente Humano (Estocolmo, 1972) é considerada um marco histórico mundial porque:',
      options: [
        { id: 'A', text: 'Foi a primeira grande conferência internacional da ONU a colocar a preservação ambiental no centro da agenda política global, resultando na criação do PNUMA (Programa das Nações Unidas para o Meio Ambiente).' },
        { id: 'B', text: 'Extinguiu todas as usinas hidrelétricas da Europa.' },
        { id: 'C', text: 'Proibiu a queima de petróleo nos países ricos.' },
        { id: 'D', text: 'Criou o primeiro satélite meteorológico.' },
        { id: 'E', text: 'Aprovou a Declaração Universal dos Direitos Humanos.' }
      ],
      correctAnswer: 'A',
      explanation: 'Estocolmo/72 consagrou o direito ao meio ambiente sadio e deu origem ao PNUMA/UNEP.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 609, topic: topics[0],
      statement: 'A Conferência Rio-92 (Eco-92), realizada no Rio de Janeiro, consagrou em nível global importantes documentos e tratados ambientais, DENTRE OS QUAIS:',
      options: [
        { id: 'A', text: 'A Agenda 21, a Declaração do Rio sobre Meio Ambiente e Desenvolvimento, a Convenção sobre Diversidade Biológica e a Convenção do Clima (UNFCCC).' },
        { id: 'B', text: 'O Tratado de Versalhes e o Pacto de Varsóvia.' },
        { id: 'C', text: 'O Código Florestal Brasileiro de 1934.' },
        { id: 'D', text: 'A criação da Organização Mundial do Comércio.' },
        { id: 'E', text: 'A proibição imediata do uso de motores a combustão interna.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Rio-92 consolidou o conceito de Desenvolvimento Sustentável (Relatório Brundtland) e gerou a Agenda 21 e as Convenções de Clima e Biodiversidade.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 610, topic: topics[0],
      statement: 'O "Painel Intergovernamental sobre Mudanças Climáticas" (IPCC) é um órgão científico internacional vinculado à ONU cuja função é:',
      options: [
        { id: 'A', text: 'Sintetizar, avaliar e publicar periodicamente relatórios de avaliação científica rigorosos sobre o estado do conhecimento científico a respeito do aquecimento global, seus impactos e opções de adaptação e mitigação.' },
        { id: 'B', text: 'Multar financeiramente os países que desmatam florestas.' },
        { id: 'C', text: 'Comercializar petróleo no mercado de futuros.' },
        { id: 'D', text: 'Construir parques eólicos em alto-mar.' },
        { id: 'E', text: 'Prender madeireiros ilegais na Amazônia.' }
      ],
      correctAnswer: 'A',
      explanation: 'O IPCC não realiza pesquisas próprias, mas compila e sintetiza a melhor ciência climática revisada por pares para subsidiar tomadores de decisão.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 611, topic: topics[0],
      statement: 'A "Transição Energética Justa" preconiza que a substituição progressiva de fontes fósseis de energia por renováveis deve ser acompanhada por:',
      options: [
        { id: 'A', text: 'Inclusão social, geração de empregos verdes dignos, proteção aos trabalhadores e comunidades vulneráveis afetadas pelo fechamento de indústrias poluentes e combate à pobreza energética.' },
        { id: 'B', text: 'Aumento expressivo nas tarifas de energia elétrica cobradas da população de baixa renda.' },
        { id: 'C', text: 'Demissão sumária de todos os trabalhadores do setor elétrico.' },
        { id: 'D', text: 'Desativação forçada de todas as linhas de transmissão rurais.' },
        { id: 'E', text: 'Privatização de todas as nascentes de água doce.' }
      ],
      correctAnswer: 'A',
      explanation: 'A transição justa visa descarbonizar a economia garantindo equidade social, requalificação profissional e proteção dos mais vulneráveis.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 612, topic: topics[0],
      statement: 'O fenômeno do "Greenwashing" (maquiagem verde) caracteriza-se pela:',
      options: [
        { id: 'A', text: 'Prática enganosa de empresas ou instituições que divulgam propaganda de sustentabilidade e responsabilidade ecológica falsa ou exagerada para mascarar impactos ambientais negativos reais de suas atividades.' },
        { id: 'B', text: 'Pintura ecológica de edifícios com tinta biodegradável.' },
        { id: 'C', text: 'Lavagem de automóveis utilizando água de chuva tratada.' },
        { id: 'D', text: 'Limpeza mecânica do lodo de decantadores de ETAs.' },
        { id: 'E', text: 'Purificação biológica do ar por biofiltros.' }
      ],
      correctAnswer: 'A',
      explanation: 'Greenwashing é o marketing ecológico ilusório ou fraudulento que tenta conferir falsa reputação sustentável a marcas ou produtos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 613, topic: topics[0],
      statement: 'No Brasil, o Programa Nacional de Biocombustíveis (RenovaBio - Lei nº 13.576/2017) tem como instrumento central de descarbonização a emissão e comercialização dos:',
      options: [
        { id: 'A', text: 'Créditos de Descarbonização (CBIOs), onde cada 1 CBIO equivale a 1 tonelada de CO2e não emitida.' },
        { id: 'B', text: 'Títulos da dívida agrária.' },
        { id: 'C', text: 'Letras de crédito imobiliário verde.' },
        { id: 'D', text: 'Moedas virtuais descentralizadas.' },
        { id: 'E', text: 'Multas compensatórias de trânsito.' }
      ],
      correctAnswer: 'A',
      explanation: 'O RenovaBio criou os CBIOs para certificar a pegada de carbono dos biocombustíveis e premiar usinas eficientes.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 614, topic: topics[0],
      statement: 'A queima de combustíveis fósseis em motores a combustão é a principal fonte antrópica responsável pela intensificação do:',
      options: [
        { id: 'A', text: 'Efeito Estufa e aquecimento global antropogênico.' },
        { id: 'B', text: 'Magnetismo terrestre equatorial.' },
        { id: 'C', text: 'Resfriamento criogênico dos mares.' },
        { id: 'D', text: 'Tsunami de origem tectônica.' },
        { id: 'E', text: 'Efeito maré gravitacional da Lua.' }
      ],
      correctAnswer: 'A',
      explanation: 'O acúmulo de GEEs (CO2, CH4, N2O) aprisiona radiação infravermelha na baixa atmosfera, intensificando o efeito estufa.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 615, topic: topics[0],
      statement: 'O "Dia da Sobrecarga da Terra" (Earth Overshoot Day) marca a data no calendário em que a humanidade:',
      options: [
        { id: 'A', text: 'Consumiu todos os recursos ecológicos e serviços biológicos que o planeta tem capacidade de regenerar e absorver naquele ano específico.' },
        { id: 'B', text: 'Registrou o recorde histórico de produção de petróleo.' },
        { id: 'C', text: 'Zerou o consumo de carvão em escala global.' },
        { id: 'D', text: 'Concluiu a plantação de 1 trilhão de árvores.' },
        { id: 'E', text: 'Atingiu a temperatura média de 50 ºC em todos os continentes.' }
      ],
      correctAnswer: 'A',
      explanation: 'Indica a data em que a demanda humana anual por recursos biológicos supera a biocapacidade da Terra para o respectivo ano.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 2: Ética no Serviço Público - Decreto 1.171/94 (616-630)
  const q_etica = [
    {
      id: 616, topic: topics[1],
      statement: 'De acordo com o Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal (Decreto Federal nº 1.171/1994, Seção I, Inciso I), a moralidade da Administração Pública:',
      options: [
        { id: 'A', text: 'Não se limita à distinção entre o bem e o mal, devendo ser acrescida da ideia de que o fim é sempre o bem comum, e que a legalidade e a justiça devem presidir a conduta do servidor.' },
        { id: 'B', text: 'Consiste exclusivamente na obediência cega a ordens superiores, mesmo que ilegais.' },
        { id: 'C', text: 'Aplica-se apenas aos ocupantes de cargos em comissão de livre nomeação.' },
        { id: 'D', text: 'Deve prevalecer apenas durante o horário de expediente no prédio público.' },
        { id: 'E', text: 'Restringe-se ao cumprimento formal de prazos processuais.' }
      ],
      correctAnswer: 'A',
      explanation: 'Regra deontológica I do Decreto 1.171/94: o elemento ético da conduta pública exige perseguir sempre o bem comum, associando a legalidade à moralidade e à finalidade pública.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 617, topic: topics[1],
      statement: 'Nos termos do Decreto nº 1.171/1994, a pena administrativa aplicável pela Comissão de Ética ao servidor público que infringir as normas éticas é:',
      options: [
        { id: 'A', text: 'Censura ética fundamentada.' },
        { id: 'B', text: 'Demissão a bem do serviço público sumária.' },
        { id: 'C', text: 'Prisão administrativa de até 30 dias.' },
        { id: 'D', text: 'Multa de 10 salários mínimos recolhida ao tesouro.' },
        { id: 'E', text: 'Perda dos direitos políticos.' }
      ],
      correctAnswer: 'A',
      explanation: 'Capítulo II, Art. 18 do Decreto 1.171/94: a única penalidade administrativa que a Comissão de Ética pode aplicar é a de CENSURA, com parecer fundamentado assinado.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 618, topic: topics[1],
      statement: 'Conforme o Código de Ética (Decreto nº 1.171/1994), o trabalho desenvolvido pelo servidor público perante a comunidade deve ser entendido como acréscimo ao seu próprio bem-estar, já que:',
      options: [
        { id: 'A', text: 'Como cidadão, integrante da sociedade, o êxito desse trabalho traduz-se em benefício para ele próprio e seus concidadãos.' },
        { id: 'B', text: 'Garante o pagamento de gratificações semestrais adicionais sem previsão legal.' },
        { id: 'C', text: 'Permite a concessão de privilégios a seus familiares em licitações.' },
        { id: 'D', text: 'Assegura a aposentadoria com salário em dobro.' },
        { id: 'E', text: 'Isenta o servidor do pagamento de impostos municipais.' }
      ],
      correctAnswer: 'A',
      explanation: 'Inciso V das Regras Deontológicas do Decreto 1.171/94.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 619, topic: topics[1],
      statement: 'O Decreto nº 1.171/1994 estabelece que a função pública deve ser tida como exercício profissional e, portanto, integra-se na vida particular de cada servidor. Em consequência:',
      options: [
        { id: 'A', text: 'Os fatos e atos verificados na conduta do dia a dia em sua vida privada poderão acrescer ou diminuir o seu bom conceito na vida funcional.' },
        { id: 'B', text: 'O servidor não pode ter vida privada nem exercer hobbies.' },
        { id: 'C', text: 'A chefia imediata pode monitorar o telefone pessoal do servidor 24 horas por dia.' },
        { id: 'D', text: 'Os erros cometidos fora da repartição ensejam demissão automática sem contraditório.' },
        { id: 'E', text: 'O servidor deve trajar uniforme de trabalho em sua residência.' }
      ],
      correctAnswer: 'A',
      explanation: 'Inciso VI do Decreto 1.171/94: os atos da vida privada refletem diretamente no conceito moral e funcional do servidor público.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 620, topic: topics[1],
      statement: 'De acordo com as Regras Deontológicas do Decreto nº 1.171/1994, a publicidade de qualquer ato administrativo constitui requisito de eficácia e moralidade, ensejando sua omissão comprometimento ético contra o bem comum, IMPUTÁVEL A QUEM A NEGAR, SALVO nos casos de:',
      options: [
        { id: 'A', text: 'Segurança nacional, investigações policiais ou interesse superior do Estado e da Administração, a serem preservados em processo previamente declarado sigiloso nos termos da lei.' },
        { id: 'B', text: 'Qualquer ato que envolva compra de materiais de escritório.' },
        { id: 'C', text: 'Relatórios de fiscalização que possam constranger empresas infratoras.' },
        { id: 'D', text: 'Contratos públicos acima de R$ 10 milhões.' },
        { id: 'E', text: 'Decisões da diretoria que contrariem o sindicato.' }
      ],
      correctAnswer: 'A',
      explanation: 'Inciso VII do Decreto 1.171/94: a publicidade é a regra geral da administração pública, e o sigilo é exceção taxativa prevista em lei.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 621, topic: topics[1],
      statement: 'Nos termos do Decreto nº 1.171/1994, deixar o servidor público qualquer pessoa à espera de solução que compete ao setor em que exerça suas funções, permitindo a formação de longas filas ou qualquer outra espécie de atraso na prestação do serviço público, caracteriza:',
      options: [
        { id: 'A', text: 'Não apenas atitude contra a ética ou ato de desumanidade, mas principalmente grave dano moral aos usuários dos serviços públicos.' },
        { id: 'B', text: 'Procedimento padrão recomendado pela política de contingenciamento de pessoal.' },
        { id: 'C', text: 'Infração leve sem qualquer consequência ética.' },
        { id: 'D', text: 'Estratégia legítima para reduzir a demanda por serviços públicos.' },
        { id: 'E', text: 'Prerrogativa discricionária exclusiva da autoridade de plantão.' }
      ],
      correctAnswer: 'A',
      explanation: 'Inciso XII do Decreto 1.171/94: atrasos injustificados e filas geram grave dano moral ao cidadão e afrontam a dignidade humana.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 622, topic: topics[1],
      statement: 'Assinale a alternativa que expressa um DEVER FUNDAMENTAL do servidor público previsto no Capítulo I, Seção II, do Decreto nº 1.171/1994:',
      options: [
        { id: 'A', text: 'Ser probo, reto, leal e justo, demonstrando toda a integridade do seu caráter, e desempenhar a tempo as atribuições do cargo de que seja titular.' },
        { id: 'B', text: 'Aceitar presentes e vantagens financeiras de empresas fiscalizadas em datas festivas.' },
        { id: 'C', text: 'Alterar laudos ambientais para favorecer interesses de políticos locais.' },
        { id: 'D', text: 'Ausentar-se do serviço sem autorização prévia sempre que achar conveniente.' },
        { id: 'E', text: 'Usar o veículo oficial da fiscalização para viagens de lazer com a família.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. XIV, "a", do Decreto 1.171/94 lista os deveres fundamentais de retidão, probidade, justiça e tempestividade funcional.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 623, topic: topics[1],
      statement: 'Constitui VEDAÇÃO EXPRESSA ao servidor público civil, nos termos do Decreto nº 1.171/1994:',
      options: [
        { id: 'A', text: 'O uso do cargo ou função, facilidades, amizades, tempo, posição e influências para obter qualquer favorecimento para si ou para outrem.' },
        { id: 'B', text: 'Tratar os cidadãos com cortesia e urbanidade.' },
        { id: 'C', text: 'Cumprir as ordens superiores legais com presteza.' },
        { id: 'D', text: 'Manter a limpeza e conservação do patrimônio público.' },
        { id: 'E', text: 'Participar de movimentos cívicos de preservação das águas fora do horário de trabalho.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. XV, "a", do Decreto 1.171/94 veda o uso da função pública para obtenção de proveito pessoal ou tráfico de influência.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 624, topic: topics[1],
      statement: 'Segundo o Decreto nº 1.171/1994, o servidor público que se cala diante de uma ilegalidade ou omissão cometida por colega de trabalho ou superior hierárquico:',
      options: [
        { id: 'A', text: 'Comete desvio ético, pois tem o dever de comunicar imediatamente a falta à autoridade competente para as devidas apurações.' },
        { id: 'B', text: 'Age com prudência e discrição exemplar merecedora de elogio em folha.' },
        { id: 'C', text: 'Fica isento de qualquer responsabilidade administrativa.' },
        { id: 'D', text: 'Exerce o direito fundamental ao silêncio em qualquer hipótese.' },
        { id: 'E', text: 'Garante o sigilo corporativo indispensável.' }
      ],
      correctAnswer: 'A',
      explanation: 'É dever fundamental do servidor comunicar aos seus superiores todo e qualquer ato ou fato contrário ao interesse público.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 625, topic: topics[1],
      statement: 'Conforme o Decreto nº 1.171/1994, o servidor público NÃO poderá jamais desprezar o elemento ético de sua conduta. Assim, terá de decidir não apenas entre o legal e o ilegal, o conveniente e o inconveniente, o oportuno e o inoportuno, mas principalmente entre o:',
      options: [
        { id: 'A', text: 'Honesto e o desonesto.' },
        { id: 'B', text: 'Fácil e o difícil.' },
        { id: 'C', text: 'Rápido e o demorado.' },
        { id: 'D', text: 'Barato e o caro.' },
        { id: 'E', text: 'Novo e o antigo.' }
      ],
      correctAnswer: 'A',
      explanation: 'Regra Deontológica II do Decreto 1.171/94: o servidor deve pautar sua conduta na escolha fundamental entre o honesto e o desonesto.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 626, topic: topics[1],
      statement: 'O Decreto nº 1.171/1994 veda ao servidor público "apresentar-se embriagado no serviço ou habitualmente fora dele". A justificativa ética para a vedação da embriaguez habitual mesmo fora do serviço reside no fato de que:',
      options: [
        { id: 'A', text: 'A conduta privada desregrada afeta negativamente a imagem, o respeito e a credibilidade social da instituição e do cargo público perante a comunidade.' },
        { id: 'B', text: 'O servidor não tem direito ao descanso semanal remunerado.' },
        { id: 'C', text: 'O consumo de álcool é proibido por lei federal em território nacional.' },
        { id: 'D', text: 'O Estado é o proprietário do corpo do servidor público.' },
        { id: 'E', text: 'As bebidas alcoólicas prejudicam o funcionamento dos computadores da repartição.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. XV, "n", do Decreto 1.171/94: a dignidade do cargo público projeta-se na sociedade, sendo a embriaguez habitual desvio ético grave.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 627, topic: topics[1],
      statement: 'Nos termos do Decreto nº 1.171/1994, qualquer cidadão, associação de classe ou entidade da sociedade civil organizada é parte legítima para:',
      options: [
        { id: 'A', text: 'Provocar a atuação da Comissão de Ética, visando à apuração de infração ética imputada a agente público.' },
        { id: 'B', text: 'Determinar a exoneração sumária de qualquer secretário municipal.' },
        { id: 'C', text: 'Aplicar multas de trânsito em nome do Estado.' },
        { id: 'D', text: 'Assumir interinamente a presidência do IBAMA.' },
        { id: 'E', text: 'Cobrar impostos municipais porta a porta.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 22 do Decreto 1.171/94: qualquer cidadão é legitimado para provocar a instauração de processo ético perante a Comissão de Ética.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 628, topic: topics[1],
      statement: 'Constitui dever fundamental do servidor público perante os bens e patrimônio público (Decreto nº 1.171/1994):',
      options: [
        { id: 'A', text: 'Zelar pela sua guarda, conservação e economia, evitando qualquer forma de desperdício de materiais e recursos públicos.' },
        { id: 'B', text: 'Utilizar os equipamentos de laboratório para prestar consultorias privadas aos finais de semana.' },
        { id: 'C', text: 'Doar materiais do almoxarifado a conhecidos sem termo de baixa.' },
        { id: 'D', text: 'Descartar computadores em funcionamento a cada 6 meses.' },
        { id: 'E', text: 'Armazenar bens pessoais nos depósitos da prefeitura.' }
      ],
      correctAnswer: 'A',
      explanation: 'Zelo pelo patrimônio público e combate ao desperdício são princípios basilares da ética administrativa.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 629, topic: topics[1],
      statement: 'Conforme o Código de Ética (Decreto nº 1.171/1994), é expressamente VEDADO ao servidor público:',
      options: [
        { id: 'A', text: 'Prejudicar deliberadamente a reputação de outros servidores ou de cidadãos que dele dependam.' },
        { id: 'B', text: 'Recusar-se a cumprir ordens manifestamente ilegais.' },
        { id: 'C', text: 'Denunciar casos de corrupção ao Ministério Público.' },
        { id: 'D', text: 'Participar de cursos de capacitação técnica em horário autorizado.' },
        { id: 'E', text: 'Ser pontual e assíduo no cumprimento da jornada.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. XV, "m", do Decreto 1.171/94 veda prejudicar deliberadamente a reputação de colegas ou cidadãos por calúnias ou perseguições.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 630, topic: topics[1],
      statement: 'Para os fins do Código de Ética (Decreto nº 1.171/1994), considera-se SERVIDOR PÚBLICO:',
      options: [
        { id: 'A', text: 'Todo aquele que, por força de lei, contrato ou de qualquer ato jurídico, preste serviços de natureza permanente, temporária ou excepcional, ainda que sem retribuição financeira, desde que ligado direta ou indiretamente a qualquer órgão do poder estatal.' },
        { id: 'B', text: 'Exclusivamente o funcionário concursado sob regime estatutário com estabilidade decenal.' },
        { id: 'C', text: 'Apenas os ocupantes de cargos de ministro de Estado e secretários.' },
        { id: 'D', text: 'Somente quem recebe remuneração superior a 10 salários mínimos.' },
        { id: 'E', text: 'Apenas os servidores da carreira de auditoria fiscal tributária.' }
      ],
      correctAnswer: 'A',
      explanation: 'Capítulo I, Seção III, Art. XXIV do Decreto 1.171/94 adota o conceito amplo de agente público para fins éticos (inclusive estagiários, voluntários e temporários).',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 3: Improbidade Administrativa (631-645)
  const q_improbidade = [
    {
      id: 631, topic: topics[2],
      statement: 'Com as alterações substanciais introduzidas pela Lei Federal nº 14.230/2021 na Lei de Improbidade Administrativa (Lei Federal nº 8.429/1992), a caracterização dos atos de improbidade administrativa passou a exigir OBRIGATORIAMENTE:',
      options: [
        { id: 'A', text: 'A presença comprovada de DOLO ESPECÍFICO (vontade livre e consciente de alcançar o resultado ilícito), tendo sido revogada a modalidade culposa em todos os tipos de improbidade.' },
        { id: 'B', text: 'Apenas a comprovação de culpa simples por negligência ou imperícia.' },
        { id: 'C', text: 'A confissão espontânea do agente perante o prefeito.' },
        { id: 'D', text: 'O valor do prejuízo ser superior a R$ 1 milhão.' },
        { id: 'E', text: 'A concordância unânime da câmara municipal.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Lei 14.230/2021 extinguiu os atos de improbidade culposos: hoje exige-se expressamente o dolo (a vontade livre e consciente de alcançar o resultado ilícito). Mero erro formal ou imperícia não configura improbidade.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 632, topic: topics[2],
      statement: 'Os atos de improbidade administrativa que importam ENRIQUECIMENTO ILÍCITO (Art. 9º da Lei nº 8.429/1992) sujeitam o responsável, dentre outras cominações, às seguintes sanções:',
      options: [
        { id: 'A', text: 'Perda dos bens ou valores acrescidos ilicitamente ao patrimônio, perda da função pública, suspensão dos direitos políticos até 14 anos, pagamento de multa civil equivalente ao valor do acréscimo patrimonial e proibição de contratar com o poder público até 14 anos.' },
        { id: 'B', text: 'Pena de prisão perpétua sem direito a fiança.' },
        { id: 'C', text: 'Apenas advertência verbal reservada.' },
        { id: 'D', text: 'Suspensão dos direitos políticos por 2 anos exclusivamente.' },
        { id: 'E', text: 'Perda exclusiva da cidadania brasileira.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 12, I, da Lei 8.429/92 (com redação da Lei 14.230/21): enriquecimento ilícito prevê suspensão de direitos políticos até 14 anos, perda da função e proibição de contratar até 14 anos.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 633, topic: topics[2],
      statement: 'Constitui ato de improbidade administrativa que causa PREJUÍZO AO ERÁRIO (Art. 10 da Lei nº 8.429/1992):',
      options: [
        { id: 'A', text: 'Frustrar a licitude de processo licitatório ou de processo seletivo para celebração de parcerias com entidades sem fins lucrativos, acarretando perda patrimonial efetiva ao poder público.' },
        { id: 'B', text: 'Comprar materiais de expediente mais baratos que o valor estimado.' },
        { id: 'C', text: 'Cumprir as metas orçamentárias antes do término do ano fiscal.' },
        { id: 'D', text: 'Cobrar multas ambientais devidas pelos poluidores com juros de mora.' },
        { id: 'E', text: 'Exigir apresentação de documentos em concursos públicos.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 10, VIII, da Lei 8.429/92: fraudar licitações causando dano financeiro efetivo é ato de improbidade que causa lesão ao erário.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 634, topic: topics[2],
      statement: 'De acordo com a Lei nº 8.429/1992 atualizada pela Lei nº 14.230/2021, a LEGITIMIDADE ATIVA para propor a Ação Civil de Improbidade Administrativa é:',
      options: [
        { id: 'A', text: 'Do MINISTÉRIO PÚBLICO e da PESSOA JURÍDICA INTERESSADA (ente público lesado), conforme julgamento do STF nas ADIs 7042 e 7043.' },
        { id: 'B', text: 'Exclusiva de partidos políticos com representação no Congresso Nacional.' },
        { id: 'C', text: 'Exclusiva do Tribunal de Contas da União.' },
        { id: 'D', text: 'De qualquer cidadão eleitor em ação popular.' },
        { id: 'E', text: 'Do sindicato dos servidores públicos exclusivamente.' }
      ],
      correctAnswer: 'A',
      explanation: 'O STF declarou inconstitucional a exclusividade do MP, restabelecendo a legitimidade concorrente da pessoa jurídica interessada (União, Estado, Município) e do Ministério Público.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 635, topic: topics[2],
      statement: 'O prazo prescricional para a propositura da Ação de Improbidade Administrativa, conforme o Art. 23 da Lei nº 8.429/1992 (redação da Lei nº 14.230/2021), é de:',
      options: [
        { id: 'A', text: '8 (oito) anos, contados a partir da data da ocorrência do fato ou, no caso de infrações permanentes, do dia em que cessou a permanência.' },
        { id: 'B', text: '5 anos após o término do mandato.' },
        { id: 'C', text: '2 anos a contar da denúncia anônima.' },
        { id: 'D', text: '20 anos sem interrupção.' },
        { id: 'E', text: 'Prazo imprescritível em qualquer hipótese.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 23 da Lei 8.429/92: a ação para a aplicação das sanções de improbidade prescreve em 8 anos contados da ocorrência do fato.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 636, topic: topics[2],
      statement: 'Assinale a alternativa que NÃO configura ato de improbidade administrativa, nos termos da Lei nº 8.429/1992 atualizada:',
      options: [
        { id: 'A', text: 'Mera divergência interpretativa da lei, baseada em jurisprudência, doutrina ou orientação de órgãos consultivos, ainda que não venha a ser posteriormente acolhida pelos tribunais.' },
        { id: 'B', text: 'Receber propina de empreiteira para liberar licença ambiental irregular.' },
        { id: 'C', text: 'Desviar verbas públicas do fundo municipal de saneamento para contas privadas.' },
        { id: 'D', text: 'Fraudar concurso público inserindo gabaritos falsos para parentes.' },
        { id: 'E', text: 'Utilizar máquinas públicas da prefeitura em obra particular de sua fazenda.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 1º, § 8º, da Lei 8.429/92: não configura improbidade a divergência de interpretação da lei baseada em jurisprudência ou doutrina razoável.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 637, topic: topics[2],
      statement: 'O servidor público que revela fato ou circunstância de que tem ciência em razão das atribuições e que deva permanecer em segredo, propiciando beneficiamento por informação privilegiada, pratica ato de improbidade que:',
      options: [
        { id: 'A', text: 'Atenta contra os princípios da Administração Pública (Art. 11, III).' },
        { id: 'B', text: 'Causa exclusivamente enriquecimento ilícito sem violação de princípios.' },
        { id: 'C', text: 'É considerado conduta irrelevante pela legislação.' },
        { id: 'D', text: 'Extingue automaticamente o processo administrativo.' },
        { id: 'E', text: 'Prescreve em 24 horas.' }
      ],
      correctAnswer: 'A',
      explanation: 'Quebra de sigilo funcional para obtenção de favorecimento é violação frontal aos princípios da legalidade, moralidade e lealdade institucional (Art. 11, III).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 638, topic: topics[2],
      statement: 'A perda da função pública cominada em sentença condenatória por ato de improbidade administrativa atinge:',
      options: [
        { id: 'A', text: 'Apenas o vínculo de mesma qualidade e natureza que o agente público detinha com o poder público na época do cometimento da infração, podendo o magistrado, em caráter excepcional, estendê-la a outros vínculos com base na gravidade do fato.' },
        { id: 'B', text: 'Automaticamente todos os empregos presentes e futuros no setor privado.' },
        { id: 'C', text: 'Apenas os servidores aposentados.' },
        { id: 'D', text: 'Exclusivamente cargos comissionados sem concurso.' },
        { id: 'E', text: 'Todos os familiares de primeiro grau do condenado.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 12, § 1º, da Lei 8.429/92 (redação da Lei 14.230/21): a perda da função pública atinge prioritariamente o vínculo originário mantido à época do fato.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 639, topic: topics[2],
      statement: 'O terceiro particular (pessoa física ou jurídica) que induz ou concorre dolosamente para a prática do ato de improbidade administrativa:',
      options: [
        { id: 'A', text: 'Fica sujeito às sanções da Lei nº 8.429/1992, no que couber, devendo responder solidariamente pelos danos causados e perder os bens acrescidos ilicitamente.' },
        { id: 'B', text: 'Não pode ser processado por ser particular sem cargo público.' },
        { id: 'C', text: 'Responde apenas por crime comum no código penal sem obrigação de ressarcir o erário.' },
        { id: 'D', text: 'Tem direito a imunidade tributária.' },
        { id: 'E', text: 'Deve ser absolvido se pagar taxa simbólica de 1 salário mínimo.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 3º da Lei 8.429/92: o particular que induz, concorre ou se beneficia dolosamente do ato de improbidade submete-se às cominações da lei.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 640, topic: topics[2],
      statement: 'O acordo consensual que pode ser celebrado entre o Ministério Público e o investigado na esfera da improbidade administrativa para ressarcimento do dano e cumprimento de sanções denomina-se:',
      options: [
        { id: 'A', text: 'Acordo de Não Persecução Civil (ANPC).' },
        { id: 'B', text: 'Transação Tributária Sumária.' },
        { id: 'C', text: 'Perdão Tácito Executivo.' },
        { id: 'D', text: 'Termo de Renúncia Recíproca.' },
        { id: 'E', text: 'Contrato de Comodato Administrativo.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 17-B da Lei 8.429/92 autoriza a celebração do Acordo de Não Persecução Civil (ANPC) para resolução consensual do conflito com ressarcimento integral ao erário.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 641, topic: topics[2],
      statement: 'A indisponibilidade de bens do réu em ação de improbidade administrativa para garantir o integral ressarcimento do erário:',
      options: [
        { id: 'A', text: 'Depende da demonstração inequívoca de perigo de dano irreparável ou de risco ao resultado útil do processo (fumus boni iuris e periculum in mora comprovados concretamente).' },
        { id: 'B', text: 'É presumida automaticamente em qualquer valor sem necessidade de prova.' },
        { id: 'C', text: 'Não pode ser decretada pelo juiz em nenhuma hipótese.' },
        { id: 'D', text: 'Aplica-se unicamente a contas bancárias no exterior.' },
        { id: 'E', text: 'Exige caução prévia em dinheiro paga pelo Ministério Público.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 16 da Lei 8.429/92 (redação Lei 14.230/21): a indisponibilidade exige comprovação de risco concreto de dilapidação patrimonial (periculum in mora concreto).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 642, topic: topics[2],
      statement: 'A nomeação de cônjuge, companheiro ou parente em linha reta ou colateral até o terceiro grau para cargo em comissão ou função de confiança na administração pública (NEPOTISMO), nos termos da Súmula Vinculante nº 13/STF e da Lei nº 8.429/1992 (Art. 11, XI), constitui ato de improbidade administrativa por violar os princípios de:',
      options: [
        { id: 'A', text: 'Impessoalidade, Moralidade e Isonomia.' },
        { id: 'B', text: 'Soberania Nacional e Livre Iniciativa.' },
        { id: 'C', text: 'Autonomia Federativa e Legalidade Estrita exclusivamente.' },
        { id: 'D', text: 'Segurança Jurídica dos Contratos Privados.' },
        { id: 'E', text: 'Celeridade Processual.' }
      ],
      correctAnswer: 'A',
      explanation: 'O nepotismo viola a impessoalidade e a moralidade administrativa, constituindo ato de improbidade que atenta contra os princípios da administração.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 643, topic: topics[2],
      statement: 'A responsabilidade por ato de improbidade administrativa é INDEPENDENTE das esferas civil, penal e disciplinar. No entanto, a absolvição criminal que declarar categoricamente a:',
      options: [
        { id: 'A', text: 'Inexistência material do fato ou a negativa de autoria produz efeitos que impedem a condenação na esfera da improbidade administrativa.' },
        { id: 'B', text: 'Falta de provas suficientes impede o processo civil.' },
        { id: 'C', text: 'Prescrição penal acarreta indenização automática.' },
        { id: 'D', text: 'Anistia política extingue a dívida tributária.' },
        { id: 'E', text: 'Não há qualquer comunicação entre a esfera penal e a improbidade.' }
      ],
      correctAnswer: 'A',
      explanation: 'Se a sentença penal transitar em julgado afirmando que o fato não existiu ou que o réu não foi o autor, a ação de improbidade não pode prosperar (Art. 21, § 4º).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 644, topic: topics[2],
      statement: 'O sucessor ou herdeiro daquele que causar dano ao erário ou que se enriquecer ilicitamente:',
      options: [
        { id: 'A', text: 'Está sujeito à obrigação de reparar o dano até o limite do valor da herança transferida (patrimônio herdado).' },
        { id: 'B', text: 'Deve cumprir a pena de suspensão de direitos políticos do falecido.' },
        { id: 'C', text: 'Fica isento de qualquer obrigação financeira de ressarcimento.' },
        { id: 'D', text: 'Deve pagar a dívida com seus próprios bens particulares mesmo que a herança seja zero.' },
        { id: 'E', text: 'Pode ser preso no lugar do falecido.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 8º da Lei 8.429/92: o sucessor responde pela reparação do dano e perda do acréscimo patrimonial até o limite do valor da herança.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 645, topic: topics[2],
      statement: 'A sanção de proibição de contratar com o Poder Público imposta por ato de improbidade administrativa, de acordo com a Lei nº 14.230/2021:',
      options: [
        { id: 'A', text: 'Aplica-se apenas ao ente público lesado, salvo se o juiz justificar expressamente a extensão para toda a federação com base na gravidade do ato.' },
        { id: 'B', text: 'Impede a pessoa jurídica de pagar salários a seus empregados.' },
        { id: 'C', text: 'Gera o fechamento físico e demolição da sede da empresa.' },
        { id: 'D', text: 'Tem duração perpétua e irrevogável.' },
        { id: 'E', text: 'Substitui a obrigação de pagar impostos.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 12, § 4º, da Lei 8.429/92: a proibição de contratar restringe-se ao ente lesado, salvo decisão judicial fundamentada que amplie o alcance.',
      difficulty: 'Médio', year: 2024
    }
  ];

  // Topic 4: Lei de Acesso à Informação - LAI (646-660)
  const q_lai = [
    {
      id: 646, topic: topics[3],
      statement: 'A Lei Federal nº 12.527/2011 (Lei de Acesso à Informação - LAI) regulamenta o direito constitucional de acesso às informações públicas. A diretriz fundamental da LAI estabelece que:',
      options: [
        { id: 'A', text: 'A publicidade é o preceito geral (regra) e o sigilo é a exceção estrita.' },
        { id: 'B', text: 'O sigilo é a regra geral e o acesso só é permitido a advogados constituídos.' },
        { id: 'C', text: 'As informações de interesse público devem ser cobradas por página impressa.' },
        { id: 'D', text: 'O cidadão deve justificar o motivo de sua solicitação para ter o pedido aceito.' },
        { id: 'E', text: 'Apenas os órgãos do Poder Judiciário estão sujeitos à LAI.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 3º, I, da Lei 12.527/11: publicidade como preceito geral e do sigilo como exceção.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 647, topic: topics[3],
      statement: 'A "Transparência Ativa" prevista no Art. 8º da LAI consiste no dever dos órgãos públicos de:',
      options: [
        { id: 'A', text: 'Divulgar, em seus sítios oficiais na internet, independentemente de requerimento de qualquer cidadão, informações de interesse coletivo ou geral (como receitas, despesas, licitações e contratos).' },
        { id: 'B', text: 'Responder a pedidos de informação enviados por correio em até 30 dias.' },
        { id: 'C', text: 'Criar páginas de redes sociais humorísticas para atrair seguidores.' },
        { id: 'D', text: 'Publicar editais apenas no Diário Oficial impresso.' },
        { id: 'E', text: 'Atender pedidos de informação apenas presencialmente.' }
      ],
      correctAnswer: 'A',
      explanation: 'Transparência Ativa é a publicação espontânea e obrigatória de dados públicos nos portais de transparência. Transparência Passiva é a resposta a pedidos individuais dos cidadãos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 648, topic: topics[3],
      statement: 'Conforme a Lei nº 12.527/2011, quando a informação pública solicitada pelo cidadão não puder ser fornecida de imediato, o órgão público terá o prazo máximo de resposta de até:',
      options: [
        { id: 'A', text: '20 (vinte) dias, prorrogável por mais 10 (dez) dias mediante justificativa expressa.' },
        { id: 'B', text: '5 dias sem prorrogação.' },
        { id: 'C', text: '60 dias úteis.' },
        { id: 'D', text: '15 dias corridos sem justificativa.' },
        { id: 'E', text: '90 dias em qualquer hipótese.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 11 da LAI: prazo de 20 dias, prorrogável por até 10 dias mediante justificativa formal.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 649, topic: topics[3],
      statement: 'De acordo com a LAI (Art. 10, § 3º), nos pedidos de acesso a informações públicas encaminhados aos órgãos do Estado, é EXPRESSAMENTE VEDADO:',
      options: [
        { id: 'A', text: 'Exigir que o solicitante apresente os motivos determinantes da sua solicitação de informação de interesse público.' },
        { id: 'B', text: 'Exigir a identificação do requerente.' },
        { id: 'C', text: 'Especificar o conteúdo do documento desejado.' },
        { id: 'D', text: 'Fornecer a resposta por e-mail.' },
        { id: 'E', text: 'Receber pedidos pela internet.' }
      ],
      correctAnswer: 'A',
      explanation: 'O cidadão NÃO precisa justificar o porquê quer a informação pública. É proibida a exigência de motivação.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 650, topic: topics[3],
      statement: 'A LAI (Lei nº 12.527/2011) classifica a informação pública sigilosa em três graus decrescentes de sigilo, com os seguintes prazos MÁXIMOS de restrição:',
      options: [
        { id: 'A', text: 'Ultrassecreta (25 anos), Secreta (15 anos) e Reservada (5 anos).' },
        { id: 'B', text: 'Ultrassecreta (50 anos), Secreta (20 anos) e Reservada (10 anos).' },
        { id: 'C', text: 'Nível 1 (30 anos), Nível 2 (10 anos) e Nível 3 (1 ano).' },
        { id: 'D', text: 'Confidencial (10 anos), Restrita (5 anos) e Pública (1 ano).' },
        { id: 'E', text: 'Sigilo vitalício em todos os graus.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 24 da LAI: Ultrassecreta = 25 anos; Secreta = 15 anos; Reservada = 5 anos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 651, topic: topics[3],
      statement: 'Segundo o Art. 31 da LAI, as informações pessoais relativas à intimidade, vida privada, honra e imagem das pessoas terão seu acesso restrito a agentes autorizados e à própria pessoa, a partir da data de sua produção, pelo prazo máximo de:',
      options: [
        { id: 'A', text: '100 (cem) anos.' },
        { id: 'B', text: '50 anos.' },
        { id: 'C', text: '25 anos.' },
        { id: 'D', text: '10 anos.' },
        { id: 'E', text: '5 anos.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 31, § 1º, I, da LAI: informações pessoais de intimidade e vida privada são protegidas pelo prazo máximo de 100 anos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 652, topic: topics[3],
      statement: 'O Serviço de Informação ao Cidadão (SIC), cuja criação é obrigatória em todos os órgãos e entidades públicas por força da LAI, tem como atribuição:',
      options: [
        { id: 'A', text: 'Atender e orientar o público quanto ao acesso a informações, protocolar documentos e requerimentos de acesso e tramitar os pedidos nas unidades competentes.' },
        { id: 'B', text: 'Cobrar ingressos em parques municipais.' },
        { id: 'C', text: 'Julgar recursos de multas de trânsito.' },
        { id: 'D', text: 'Distribuir cestas básicas em períodos eleitorais.' },
        { id: 'E', text: 'Executar obras de asfalto.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 9º, I, da LAI: o SIC é a unidade física e eletrônica responsável pelo atendimento e processamento de pedidos de informação.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 653, topic: topics[3],
      statement: 'De acordo com a Lei nº 12.527/2011, NÃO poderá ser negado acesso à informação necessária à tutela judicial ou administrativa de:',
      options: [
        { id: 'A', text: 'Direitos fundamentais, nem a informações que versem sobre condutas que impliquem violação dos direitos humanos praticadas por agentes públicos.' },
        { id: 'B', text: 'Segredos industriais patenteados.' },
        { id: 'C', text: 'Projetos militares balísticos.' },
        { id: 'D', text: 'Senhas bancárias do tesouro nacional.' },
        { id: 'E', text: 'Estratégias de espionagem antiterrorista.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 21, parágrafo único, da LAI: violações a direitos humanos e crimes de Estado jamais podem ser objeto de sigilo.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 654, topic: topics[3],
      statement: 'O serviço de busca e fornecimento da informação pública pela LAI é GRATUITO, salvo nas hipóteses de:',
      options: [
        { id: 'A', text: 'Ressarcimento efetivo dos custos dos serviços e dos materiais utilizados na reprodução de cópias físicas solicitadas pelo requerente.' },
        { id: 'B', text: 'Cobrança de taxa de pesquisa de R$ 100,00 por hora gasta.' },
        { id: 'C', text: 'Pagamento de honorários periciais ao analista que atendeu ao pedido.' },
        { id: 'D', text: 'Cobrança de imposto sobre serviços (ISS).' },
        { id: 'E', text: 'Envio obrigatório por carta registrada com taxa de franquia.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 12 da LAI: o acesso é gratuito; apenas o custo de reprodução física de cópias (papel, mídias) pode ser cobrado, havendo isenção para hipossuficientes.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 655, topic: topics[3],
      statement: 'Em caso de indeferimento total ou parcial de pedido de acesso a informações por órgão público federal, o requerente poderá interpor RECURSO administrativo à autoridade hierarquicamente superior no prazo de:',
      options: [
        { id: 'A', text: '10 (dez) dias a contar da sua ciência.' },
        { id: 'B', text: '5 dias.' },
        { id: 'C', text: '30 dias.' },
        { id: 'D', text: '15 dias úteis.' },
        { id: 'E', text: '24 horas.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 15 da LAI: cabe recurso contra a negativa de acesso no prazo de 10 dias.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 656, topic: topics[3],
      statement: 'A LAI aplica-se a todos os entes federativos (União, Estados, DF e Municípios) e a todos os Poderes (Executivo, Legislativo, Judiciário e Ministério Público), e atinge TAMBÉM:',
      options: [
        { id: 'A', text: 'As entidades privadas sem fins lucrativos que recebam recursos públicos para a realização de ações de interesse público (mediante convênios, termos de parceria ou contratos de gestão), na parcela dos recursos públicos recebidos.' },
        { id: 'B', text: 'Todas as padarias e mercearias comerciais do país.' },
        { id: 'C', text: 'Apenas empresas privadas listadas na Bolsa de Nova York.' },
        { id: 'D', text: 'Clubes de futebol amador sem patrocínio estatal.' },
        { id: 'E', text: 'Igrejas e templos que não recebem verbas estatais.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 2º da LAI: entidades privadas conveniadas que recebam verbas públicas estão obrigadas à prestação de contas e transparência dos recursos repassados.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 657, topic: topics[3],
      statement: 'A disponibilização de "Dados Abertos" governamentais pelo Poder Público exige que os arquivos de dados estejam em formato:',
      options: [
        { id: 'A', text: 'Estruturado, aberto, legível por máquina e não proprietário (como CSV, JSON, XML), permitindo o processamento automatizado, cruzamento e reuso livre pela sociedade.' },
        { id: 'B', text: 'Imagem escaneada em baixa resolução (JPEG) não pesquisável.' },
        { id: 'C', text: 'Formato fechado criptografado acessível apenas por software pago.' },
        { id: 'D', text: 'Papel impresso manuscrito.' },
        { id: 'E', text: 'Áudio gravado em fita cassete.' }
      ],
      correctAnswer: 'A',
      explanation: 'Padrão de Dados Abertos: livre de licenças restritivas, estruturado em texto e processável por algoritmos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 658, topic: topics[3],
      statement: 'Constitui conduta ilícita que enseja responsabilidade disciplinar do agente público pela LAI (Art. 32):',
      options: [
        { id: 'A', text: 'Recusar-se a fornecer informação requerida nos termos da lei, retardar deliberadamente o seu fornecimento ou fornecê-la intencionalmente de forma incorreta, incompleta ou imprecisa.' },
        { id: 'B', text: 'Responder ao pedido de informação antes do término do prazo de 20 dias.' },
        { id: 'C', text: 'Publicar no site oficial a tabela de salários dos servidores.' },
        { id: 'D', text: 'Orientar o cidadão sobre como preencher o formulário do SIC.' },
        { id: 'E', text: 'Manter atualizado o portal de transparência municipal.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 32 da LAI tipifica como infração administrativa a recusa injustificada, omissão ou falseamento de dados públicos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 659, topic: topics[3],
      statement: 'Segundo a LAI, a competência para classificar uma informação no mais alto grau de sigilo (ULTRASSECRETA - 25 anos) na esfera federal é restrita a:',
      options: [
        { id: 'A', text: 'Presidente da República, Vice-Presidente, Ministros de Estado e comandantes das Forças Armadas.' },
        { id: 'B', text: 'Qualquer analista ambiental concursado de nível superior.' },
        { id: 'C', text: 'Fiscais municipais em postos de fronteira.' },
        { id: 'D', text: 'Diretores de escolas estaduais.' },
        { id: 'E', text: 'Atendentes do balcão do protocolo geral.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 27 da LAI: a classificação de sigilo ultrassecreto é privativa das mais altas autoridades da República.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 660, topic: topics[3],
      statement: 'O direito de acesso à informação pública compreende, entre outros aspectos:',
      options: [
        { id: 'A', text: 'O direito de obter informação contida em registros ou documentos produzidos ou acumulados por órgãos públicos, informação sobre a administração do patrimônio público, utilização de recursos e resultado de inspeções e auditorias.' },
        { id: 'B', text: 'O direito de acessar conversas íntimas de telefone celular de servidores.' },
        { id: 'C', text: 'O direito de alterar os dados no banco de dados governamental.' },
        { id: 'D', text: 'O direito de exigir que o órgão elabore pesquisas inéditas que não possui.' },
        { id: 'E', text: 'A posse definitiva dos originais do arquivo público nacional.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 7º da LAI detalha o alcance das informações de interesse público sobre atos de gestão, receitas, patrimônio e auditorias.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 5: Cidadania e Direitos Fundamentais - CF/88 (661-675) & Topic 6: Administração Pública LIMPE (676-690)
  const q_constituicao_limpe = [
    {
      id: 661, topic: topics[4],
      statement: 'O Artigo 225 da Constituição Federal de 1988 estabelece o pilar do Direito Ambiental brasileiro ao consagrar que:',
      options: [
        { id: 'A', text: '"Todos têm direito ao meio ambiente ecologicamente equilibrado, bem de uso comum do povo e essencial à sadia qualidade de vida, impondo-se ao Poder Público e à coletividade o dever de defendê-lo e preservá-lo para as presentes e futuras gerações".' },
        { id: 'B', text: '"O meio ambiente é patrimônio exclusivo do governo federal, podendo ser explorado comercialmente sem autorização prévia".' },
        { id: 'C', text: '"Apenas as empresas estatais têm obrigação de preservar a natureza".' },
        { id: 'D', text: '"A obrigação de recuperar áreas degradadas extingue-se com a venda do imóvel".' },
        { id: 'E', text: '"O direito ao desenvolvimento econômico prevalece sobre qualquer consideração de ordem ecológica".' }
      ],
      correctAnswer: 'A',
      explanation: 'O caput do Art. 225 da CF/88 consagra o direito fundamental ao meio ambiente equilibrado e o princípio da solidariedade intergeracional.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 662, topic: topics[4],
      statement: 'Nos termos do Artigo 5º, inciso LXXIII, da Constituição Federal de 1988, qualquer CIDADÃO é parte legítima para propor:',
      options: [
        { id: 'A', text: 'AÇÃO POPULAR que vise a anular ato lesivo ao patrimônio público ou de entidade de que o Estado participe, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural.' },
        { id: 'B', text: 'Ação Direta de Inconstitucionalidade originária perante o STF.' },
        { id: 'C', text: 'Mandado de Injunção coletivo sem advogado.' },
        { id: 'D', text: 'Ação Civil Pública privativa de entes coletivos.' },
        { id: 'E', text: 'Decreto legislativo federal.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Ação Popular é garantia fundamental do cidadão (eleitor) para anular atos lesivos ao patrimônio público, moralidade e meio ambiente.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 663, topic: topics[4],
      statement: 'O remédio constitucional adequado para conceder-se sempre que a falta de norma regulamentadora torne inviável o exercício dos direitos e liberdades constitucionais e das prerrogativas inerentes à nacionalidade, à soberania e à cidadania é o:',
      options: [
        { id: 'A', text: 'Mandado de Injunção (Art. 5º, LXXI, CF/88).' },
        { id: 'B', text: 'Habeas Corpus.' },
        { id: 'C', text: 'Habeas Data.' },
        { id: 'D', text: 'Mandado de Segurança individual.' },
        { id: 'E', text: 'Arguição de Descumprimento de Preceito Fundamental.' }
      ],
      correctAnswer: 'A',
      explanation: 'Mandado de Injunção combate a omissão legislativa (falta de regulamentação de norma constitucional de eficácia limitada).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 664, topic: topics[4],
      statement: 'O HABEAS DATA (Art. 5º, LXXII, CF/88) destina-se expressamente a:',
      options: [
        { id: 'A', text: 'Assegurar o conhecimento de informações relativas à pessoa do impetrante constantes de registros ou bancos de dados governamentais ou de caráter público, bem como para a retificação de dados.' },
        { id: 'B', text: 'Proteger a liberdade física de locomoção contra prisão ilegal.' },
        { id: 'C', text: 'Anular multas ambientais aplicadas pelo IBAMA.' },
        { id: 'D', text: 'Pedir informações sobre parentes falecidos.' },
        { id: 'E', text: 'Liberar mercadorias retidas na alfândega.' }
      ],
      correctAnswer: 'A',
      explanation: 'Habeas Data protege o direito de acesso e retificação de dados personalíssimos do impetrante em bancos públicos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 665, topic: topics[4],
      statement: 'A Ação Civil Pública (Lei nº 7.347/1985), instrumento processual basilar de defesa dos direitos difusos e coletivos ambientais, pode ser proposta pelos seguintes legitimados ativos, EXCETO:',
      options: [
        { id: 'A', text: 'Pelo cidadão individualmente desprovido de condição de pessoa jurídica ou associação.' },
        { id: 'B', text: 'Pelo Ministério Público da União e dos Estados.' },
        { id: 'C', text: 'Pela Defensoria Pública.' },
        { id: 'D', text: 'Pela União, Estados, Distrito Federal e Municípios.' },
        { id: 'E', text: 'Por associação civil legalmente constituída há pelo menos 1 ano que inclua a proteção ao meio ambiente em seus fins institucionais.' }
      ],
      correctAnswer: 'A',
      explanation: 'O cidadão pessoa física propõe Ação Popular; a Ação Civil Pública exige legitimação coletiva (MP, Defensoria, Entes Públicos ou Associações pré-constituídas).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 666, topic: topics[5],
      statement: 'O Artigo 37, caput, da Constituição Federal de 1988 consagra os cinco princípios constitucionais expressos da Administração Pública direta e indireta, sintetizados pelo acrônimo LIMPE:',
      options: [
        { id: 'A', text: 'Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência.' },
        { id: 'B', text: 'Liberdade, Igualdade, Modernidade, Probidade e Economia.' },
        { id: 'C', text: 'Licitude, Imparcialidade, Manutenção, Patrimônio e Equidade.' },
        { id: 'D', text: 'Legalidade, Interesse Público, Motivação, Pontualidade e Eficácia.' },
        { id: 'E', text: 'Lealdade, Indisponibilidade, Moralismo, Produtividade e Estabilidade.' }
      ],
      correctAnswer: 'A',
      explanation: 'Princípios expressos do Art. 37 da CF/88: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência (Eficiência inserida pela EC 19/98).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 667, topic: topics[5],
      statement: 'O princípio da IMPESSOALIDADE na Administração Pública (Art. 37, § 1º, CF/88) estabelece, entre outras regras, que:',
      options: [
        { id: 'A', text: 'A publicidade dos atos, programas, obras, serviços e campanhas dos órgãos públicos deverá ter caráter educativo, informativo ou de orientação social, dela não podendo constar nomes, símbolos ou imagens que caracterizem promoção pessoal de autoridades ou servidores públicos.' },
        { id: 'B', text: 'O gestor público pode privilegiar amigos pessoais em contratos públicos.' },
        { id: 'C', text: 'O atendimento na repartição pública deve ser feito sem olhar no rosto do cidadão.' },
        { id: 'D', text: 'Os servidores públicos não podem ter carteira de identidade oficial.' },
        { id: 'E', text: 'O prefeito pode estampar sua foto em todas as placas de obras da cidade.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 37, § 1º, da CF/88: a publicidade governamental não pode servir à autopromoção de governantes, respeitando a impessoalidade e a isonomia.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 668, topic: topics[5],
      statement: 'A investidura em cargo ou emprego público, de acordo com o Art. 37, II, da CF/88, depende de:',
      options: [
        { id: 'A', text: 'Aprovação prévia em concurso público de provas ou de provas e títulos, de acordo com a natureza e a complexidade do cargo ou emprego, na forma prevista em lei, ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração.' },
        { id: 'B', text: 'Indicação política unânime dos deputados estaduais.' },
        { id: 'C', text: 'Sorteio público em praça municipal.' },
        { id: 'D', text: 'Entrevista psicológica informal sem prova de conhecimentos.' },
        { id: 'E', text: 'Pagamento de caução financeira em títulos públicos.' }
      ],
      correctAnswer: 'A',
      explanation: 'A regra constitucional é a do Concurso Público para cargos efetivos e empregos públicos, ressalvados apenas os cargos em comissão.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 669, topic: topics[5],
      statement: 'Segundo o Art. 41 da CF/88 (redação da EC 19/98), são ESTÁVEIS após:',
      options: [
        { id: 'A', text: '3 (três) anos de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público, mediante avaliação especial de desempenho.' },
        { id: 'B', text: '2 anos sem necessidade de avaliação.' },
        { id: 'C', text: '5 anos corridos com curso superior.' },
        { id: 'D', text: '1 ano de experiência probatória.' },
        { id: 'E', text: '10 anos de trabalho ininterrupto.' }
      ],
      correctAnswer: 'A',
      explanation: 'Estabilidade no serviço público efetivo exige 3 anos de efetivo exercício no estágio probatório e aprovação em avaliação especial de desempenho.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 670, topic: topics[5],
      statement: 'O princípio da EFICIÊNCIA na Administração Pública impõe ao gestor e aos servidores o dever de:',
      options: [
        { id: 'A', text: 'Buscar a melhor utilização possível dos recursos públicos com qualidade, presteza, economicidade, celeridade e produtividade no alcance dos resultados em benefício da coletividade.' },
        { id: 'B', text: 'Gastar todo o orçamento anual nos três primeiros meses do ano.' },
        { id: 'C', text: 'Trabalhar 24 horas por dia sem descanso regulamentar.' },
        { id: 'D', text: 'Ignorar as normas ambientais para aprovar obras rapidamente.' },
        { id: 'E', text: 'Substituir a lei pelo arbítrio da autoridade de plantão.' }
      ],
      correctAnswer: 'A',
      explanation: 'Eficiência busca o melhor custo-benefício na prestação dos serviços públicos com qualidade e rapidez.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 671, topic: topics[5],
      statement: 'A responsabilidade civil do Estado pelos danos que seus agentes, nessa qualidade, causarem a terceiros no exercício de suas funções, nos termos do Art. 37, § 6º, da CF/88:',
      options: [
        { id: 'A', text: 'É OBJETIVA (dispensa a prova de dolo ou culpa do agente estatal), assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.' },
        { id: 'B', text: 'É estritamente subjetiva, exigindo dolo comprovado do prefeito.' },
        { id: 'C', text: 'Inexiste em caso de danos causados ao meio ambiente.' },
        { id: 'D', text: 'Aplica-se apenas quando o dano for superior a 1 milhão de reais.' },
        { id: 'E', text: 'Exclui qualquer possibilidade de ação de regresso contra o servidor.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 37, § 6º, CF/88: Responsabilidade civil extracontratual do Estado é objetiva (teoria do risco administrativo). Contra o servidor, cabe ação regressiva subjetiva (com dolo ou culpa).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 672, topic: topics[5],
      statement: 'Em relação à acumulação remunerada de cargos públicos, a regra geral da CF/88 (Art. 37, XVI) é a PROIBIÇÃO, admitindo-se como exceção, havendo compatibilidade de horários, apenas:',
      options: [
        { id: 'A', text: 'A de dois cargos de professor; a de um cargo de professor com outro técnico ou científico; a de dois cargos ou empregos privativos de profissionais de saúde com profissões regulamentadas.' },
        { id: 'B', text: 'A de dois cargos de analista administrativo com um de motorista.' },
        { id: 'C', text: 'A de três cargos públicos quaisquer.' },
        { id: 'D', text: 'A de qualquer cargo comissionado com um cargo efetivo.' },
        { id: 'E', text: 'A de dois cargos de fiscal ambiental e um de biólogo de empresa fiscalizada.' }
      ],
      correctAnswer: 'A',
      explanation: 'As exceções constitucionais taxativas para acumulação remunerada: 2 de professor; 1 de professor + 1 técnico/científico; 2 de profissionais da saúde.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 673, topic: topics[5],
      statement: 'O princípio da LEGALIDADE na Administração Pública estabelece que o administrador público:',
      options: [
        { id: 'A', text: 'Só pode fazer o que a lei expressamente autoriza ou determina (estrita legalidade), enquanto o particular pode fazer tudo o que a lei não proíbe.' },
        { id: 'B', text: 'Pode agir livremente conforme seu bom senso pessoal sem base legal.' },
        { id: 'C', text: 'Pode revogar leis federais por meio de portarias municipais.' },
        { id: 'D', text: 'Deve obedecer apenas ordens orais de autoridades eleitas.' },
        { id: 'E', text: 'Tem imunidade total contra processos judiciais.' }
      ],
      correctAnswer: 'A',
      explanation: 'Princípio da legalidade estrita: no setor público a atividade administrativa é vinculada à lei (submissão aos mandamentos legais).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 674, topic: topics[5],
      statement: 'O "Direito de Petição" aos Poderes Públicos em defesa de direitos ou contra ilegalidade ou abuso de poder (Art. 5º, XXXIV, "a", CF/88):',
      options: [
        { id: 'A', text: 'É assegurado a todos, independentemente do pagamento de taxas.' },
        { id: 'B', text: 'Exige o pagamento prévio de custas cartorárias.' },
        { id: 'C', text: 'Pode ser exercido apenas por advogados com registro na OAB.' },
        { id: 'D', text: 'Aplica-se apenas perante o Congresso Nacional.' },
        { id: 'E', text: 'Depende de autorização do prefeito.' }
      ],
      correctAnswer: 'A',
      explanation: 'O direito de petição e a obtenção de certidões são garantias constitucionais gratuitas (independentes de taxa).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 675, topic: topics[5],
      statement: 'O concurso público no Brasil terá validade de até:',
      options: [
        { id: 'A', text: '2 (dois) anos, prorrogável uma vez, por igual período (Art. 37, III, CF/88).' },
        { id: 'B', text: '5 anos sem prorrogação.' },
        { id: 'C', text: '1 ano improrrogável.' },
        { id: 'D', text: '4 anos prorrogável por 4 anos.' },
        { id: 'E', text: 'Prazo indeterminado.' }
      ],
      correctAnswer: 'A',
      explanation: 'Validade do concurso: até 2 anos, prorrogável uma única vez por igual período.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 7: Cenário Socioeconômico e Geografia do Brasil (691-720) & Topic 8: Geopolítica e Saúde (721-750)
  const q_geografia_saude = [
    {
      id: 676, topic: topics[6],
      statement: 'O índice oficial utilizado pelo Banco Central do Brasil para o sistema de metas de inflação e reajustes gerais de preços ao consumidor amplo é o:',
      options: [
        { id: 'A', text: 'IPCA (Índice Nacional de Preços ao Consumidor Amplo, calculado pelo IBGE).' },
        { id: 'B', text: 'IGP-M (calculado pela FGV).' },
        { id: 'C', text: 'Taxa Selic Over.' },
        { id: 'D', text: 'INCC de obras.' },
        { id: 'E', text: 'Índice Dow Jones.' }
      ],
      correctAnswer: 'A',
      explanation: 'O IPCA (IBGE) é o indexador oficial da inflação no Brasil que baliza as decisões do COPOM sobre a taxa Selic.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 677, topic: topics[6],
      statement: 'O Produto Interno Bruto (PIB) mede:',
      options: [
        { id: 'A', text: 'A soma de todos os bens e serviços finais produzidos em um país, estado ou município durante um determinado período de tempo (geralmente um ano).' },
        { id: 'B', text: 'Apenas os impostos arrecadados pelo governo federal.' },
        { id: 'C', text: 'O valor das exportações de commodities agrícolas exclusivamente.' },
        { id: 'D', text: 'A dívida externa acumulada do país.' },
        { id: 'E', text: 'A quantidade de cédulas de dinheiro impressas pela Casa da Moeda.' }
      ],
      correctAnswer: 'A',
      explanation: 'O PIB quantifica a atividade econômica agregada de bens e serviços finais de uma economia.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 678, topic: topics[6],
      statement: 'O Índice de Desenvolvimento Humano (IDH), criado pelo Programa das Nações Unidas para o Desenvolvimento (PNUD), avalia o progresso social de uma população a partir de três dimensões básicas:',
      options: [
        { id: 'A', text: 'Saúde/Longevidade (esperança de vida ao nascer), Educação (anos médios e esperados de estudo) e Renda (PIB/Renda Nacional Bruta per capita).' },
        { id: 'B', text: 'Número de celulares, velocidade da internet e quantidade de shopping centers.' },
        { id: 'C', text: 'Taxa de juros, superávit primário e câmbio.' },
        { id: 'D', text: 'Quantidade de automóveis, consumo de carne e área desmatada.' },
        { id: 'E', text: 'Gasto militar, número de soldados e armas.' }
      ],
      correctAnswer: 'A',
      explanation: 'O IDH combina longevidade (saúde), escolaridade (educação) e padrão de vida (renda per capita) em uma escala de 0 a 1.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 679, topic: topics[7],
      statement: 'O bioma CERRADO, conhecido como a "caixa d\'água do Brasil", destaca-se geograficamente por:',
      options: [
        { id: 'A', text: 'Abrigar nascentes das três maiores bacias hidrográficas da América do Sul (Amazônica/Tocantins-Araguaia, São Francisco e Prata/Paraná), apresentando vegetação com árvores de troncos retorcidos, casca grossa e raízes profundas adaptadas ao fogo e à sazonalidade hídrica.' },
        { id: 'B', text: 'Apresentar floresta equatorial densa sempre úmida sem estação seca.' },
        { id: 'C', text: 'Ser o único bioma costeiro marinho do país.' },
        { id: 'D', text: 'Apresentar solo congelado tipo permafrost.' },
        { id: 'E', text: 'Possuir cactos do tipo mandacaru exclusivamente.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Cerrado é a savana mais biodiversa do mundo e recarrega os principais aquíferos (Urucuia e Guarani) e bacias do país.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 680, topic: topics[7],
      statement: 'O bioma PANTANAL caracteriza-se fundamentalmente por ser:',
      options: [
        { id: 'A', text: 'A maior planície de inundação contínua do planeta, com pulsos anuais de cheias e vazantes que moldam a dinâmica ecológica e a rica biodiversidade aquática e terrestre.' },
        { id: 'B', text: 'Uma cadeia de montanhas áridas no semiárido nordestino.' },
        { id: 'C', text: 'Uma floresta boreal de coníferas no sul do Brasil.' },
        { id: 'D', text: 'Uma região desértica de dunas móveis sem rios perenes.' },
        { id: 'E', text: 'Um arquipélago oceânico de origem vulcânica.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Pantanal é uma planície sedimentar no Mato Grosso e Mato Grosso do Sul regida pelo ciclo hidrológico de inundações periódicas do Rio Paraguai.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 681, topic: topics[7],
      statement: 'O bioma CAATINGA, exclusivo do território brasileiro (endêmico), apresenta vegetação adaptada à escassez hídrica prolongada (xerofitismo), caracterizada por:',
      options: [
        { id: 'A', text: 'Perda sazonal de folhas (caducifólia) na estação seca, presença de espinhos e caules suculentos que armazenam água (como cactáceas ceraúba, mandacaru e xique-xique).' },
        { id: 'B', text: 'Folhas largas e perenes que nunca caem.' },
        { id: 'C', text: 'Grandes florestas de pinheiros araucária.' },
        { id: 'D', text: 'Musgos e líquens polares.' },
        { id: 'E', text: 'Manguezais inundados por água salobra.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Caatinga ocupa o semiárido brasileiro com alta taxa de endemismo biológico e plantas xerófilas adaptadas à seca.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 682, topic: topics[7],
      statement: 'O aquífero transfronteiriço de grande importância estratégica que se estende pelo subsolo do Brasil, Argentina, Paraguai e Uruguai, constituído por rochas sedimentares areníticas sob derrames de basalto, é o:',
      options: [
        { id: 'A', text: 'Aquífero Guarani.' },
        { id: 'B', text: 'Aquífero Grande Amazônia (SAGA).' },
        { id: 'C', text: 'Aquífero Cabeças.' },
        { id: 'D', text: 'Aquífero Karst de Irecê.' },
        { id: 'E', text: 'Aquífero Barreiras.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Aquífero Guarani é um dos maiores reservatórios de água subterrânea do mundo, abrangendo os quatro países do Mercosul.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 683, topic: topics[8],
      statement: 'O grupo geopolítico e econômico BRICS, fundado originalmente por Brasil, Rússia, Índia, China e posteriormente África do Sul, tem como objetivo central:',
      options: [
        { id: 'A', text: 'Promover a cooperação econômica, financeira e política entre as principais economias emergentes do Sul Global, buscando maior representatividade em instituições multilaterais.' },
        { id: 'B', text: 'Criar um tratado militar de defesa mútua contra invasões espaciais.' },
        { id: 'C', text: 'Estabelecer uma moeda única obrigatória em todos os continentes.' },
        { id: 'D', text: 'Substituir a Organização das Nações Unidas.' },
        { id: 'E', text: 'Proibir o comércio marítimo internacional.' }
      ],
      correctAnswer: 'A',
      explanation: 'O BRICS articula países emergentes em prol da multipolaridade, cooperação Sul-Sul e criação de mecanismos como o NBD (Novo Banco de Desenvolvimento).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 684, topic: topics[8],
      statement: 'O Mercosul (Mercado Comum do Sul), criado pelo Tratado de Assunção (1991), é um bloco regional de integração econômica constituído como:',
      options: [
        { id: 'A', text: 'União Aduaneira incompleta (com Tarifa Externa Comum - TEC e livre circulação intrazona de bens e serviços).' },
        { id: 'B', text: 'União Econômica e Monetária completa com moeda única circulante.' },
        { id: 'C', text: 'Zona de Preferência Tarifária simplificada sem tarifas comuns.' },
        { id: 'D', text: 'Tratado puramente militar.' },
        { id: 'E', text: 'Federação política de estados sul-americanos.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Mercosul atua como união aduaneira imperfeita, mantendo a Tarifa Externa Comum (TEC) para comércio com países de fora do bloco.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 685, topic: topics[9],
      statement: 'A LEPTOSPIROSE é uma doença infecciosa grave associada a enchentes, alagamentos e saneamento inadequado, transmitida ao ser humano pelo contato com:',
      options: [
        { id: 'A', text: 'Água ou lama contaminada pela urina de animais infectados, principalmente ratos e roedores urbanos, através de microlesões na pele ou mucosas.' },
        { id: 'B', text: 'Picada do mosquito fêmea Aedes aegypti.' },
        { id: 'C', text: 'Inalação de pólen de flores tropicais.' },
        { id: 'D', text: 'Consumo de carne bovina mal cozida.' },
        { id: 'E', text: 'Picada de carrapato estrela.' }
      ],
      correctAnswer: 'A',
      explanation: 'A bactéria Leptospira interrogans é eliminada na urina de ratos de esgoto e penetra pela pele imersa em águas de cheias.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 686, topic: topics[9],
      statement: 'O mosquito vetor urbano transmissor das arboviroses DENGUE, ZIKA, CHIKUNGUNYA e Febre Amarela Urbana é o:',
      options: [
        { id: 'A', text: 'Aedes aegypti.' },
        { id: 'B', text: 'Anopheles darlingi (vetor da malária).' },
        { id: 'C', text: 'Culex quinquefasciatus (pernilongo comum/filariose).' },
        { id: 'D', text: 'Lutzomyia longipalpis (mosquito-palha/leishmaniose).' },
        { id: 'E', text: 'Triatoma infestans (barbeiro/Doença de Chagas).' }
      ],
      correctAnswer: 'A',
      explanation: 'O Aedes aegypti prolifera em recipientes com água limpa estagnada, sendo o principal vetor de arboviroses urbanas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 687, topic: topics[9],
      statement: 'A ESQUISTOSSOMOSE (popularmente conhecida como "barriga d\'água" ou "xistose") é uma parasitose de veiculação hídrica cujo ciclo biológico depende de um hospedeiro intermediário aquático que é o:',
      options: [
        { id: 'A', text: 'Caramujo de água doce do gênero Biomphalaria.' },
        { id: 'B', text: 'Peixe cascudo.' },
        { id: 'C', text: 'Mosquito borrachudo.' },
        { id: 'D', text: 'Camarão de rio.' },
        { id: 'E', text: 'Sapo cururu.' }
      ],
      correctAnswer: 'A',
      explanation: 'Os ovos do Schistosoma mansoni eclodem em miracídios que penetram no caramujo Biomphalaria, liberando cercárias infectantes na água.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 688, topic: topics[9],
      statement: 'O CÓLERA é uma infecção intestinal aguda grave causada pela bactéria Vibrio cholerae, transmitida principalmente por:',
      options: [
        { id: 'A', text: 'Ingestão de água ou alimentos contaminados com fezes de pessoas infectadas, associando-se a quadros de diarreia aquosa profusa e rápida desidratação.' },
        { id: 'B', text: 'Gotículas de saliva expelidas pela tosse em locais fechados.' },
        { id: 'C', text: 'Mordedura de morcegos hematófagos.' },
        { id: 'D', text: 'Contato com sangue por agulhas infectadas.' },
        { id: 'E', text: 'Consumo de água fervida e filtrada.' }
      ],
      correctAnswer: 'A',
      explanation: 'O cólera é paradigma clássico de doença hídrica fecal-oral em locais sem água tratada e sem esgotamento sanitário.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 689, topic: topics[9],
      statement: 'O Sistema Único de Saúde (SUS), criado pela Constituição de 1988 e regulamentado pela Lei Orgânica da Saúde (Lei Federal nº 8.080/1990), tem como princípios doutrinários:',
      options: [
        { id: 'A', text: 'Universalidade de acesso, Integralidade da assistência e Equidade.' },
        { id: 'B', text: 'Lucratividade privada, Segregação e Atendimento pago.' },
        { id: 'C', text: 'Centralização no Ministério da Fazenda.' },
        { id: 'D', text: 'Atendimento exclusivo para trabalhadores com carteira assinada.' },
        { id: 'E', text: 'Isenção de vacinação pública.' }
      ],
      correctAnswer: 'A',
      explanation: 'Princípios do SUS: Universalidade (saúde como direito de todos), Integralidade (ações preventivas e curativas) e Equidade (tratar desigualmente os desiguais).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 690, topic: topics[9],
      statement: 'A VIGILÂNCIA EM SAÚDE AMBIENTAL (Vigiagua, Vigipeq, Vigidesastres) é uma área estratégica do SUS responsável por:',
      options: [
        { id: 'A', text: 'Monitorar continuamente os fatores de risco ambientais (qualidade da água para consumo, solo contaminado, contaminantes químicos e desastres naturais) que interferem na saúde humana.' },
        { id: 'B', text: 'Realizar cirurgias cardíacas de alta complexidade.' },
        { id: 'C', text: 'Fabricar medicamentos alopáticos.' },
        { id: 'D', text: 'Multar motoristas em rodovias federais.' },
        { id: 'E', text: 'Fiscalizar a balança de supermercados.' }
      ],
      correctAnswer: 'A',
      explanation: 'A vigilância ambiental em saúde atua na prevenção de doenças associadas a contaminantes ambientais, vigilância da água potável e desastres.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 691, topic: topics[6],
      statement: 'A taxa SELIC (Sistema Especial de Liquidação e de Custódia) é a taxa básica de juros da economia brasileira definida periodicamente pelo:',
      options: [
        { id: 'A', text: 'COPOM (Comitê de Política Monetária do Banco Central do Brasil).' },
        { id: 'B', text: 'Congresso Nacional.' },
        { id: 'C', text: 'Superior Tribunal de Justiça.' },
        { id: 'D', text: 'Conselho Nacional de Justiça.' },
        { id: 'E', text: 'Ministério do Meio Ambiente.' }
      ],
      correctAnswer: 'A',
      explanation: 'O COPOM reúne-se a cada 45 dias para fixar a meta da Taxa Selic, principal instrumento de controle inflacionário.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 692, topic: topics[6],
      statement: 'A Dívida Pública Mobiliária Federal é financiada no mercado financeiro principalmente por meio da emissão e venda de:',
      options: [
        { id: 'A', text: 'Títulos Públicos do Tesouro Nacional (como Tesouro Selic, Tesouro IPCA+ e Tesouro Prefixado).' },
        { id: 'B', text: 'Ações de empresas privadas falidas.' },
        { id: 'C', text: 'Moedas de ouro físicas.' },
        { id: 'D', text: 'Imóveis desapropriados.' },
        { id: 'E', text: 'Cotas de clubes de futebol.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Tesouro Nacional emite títulos públicos para captar recursos e financiar o orçamento da União.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 693, topic: topics[7],
      statement: 'A Bacia Hidrográfica do Rio São Francisco ("Velho Chico") destaca-se por:',
      options: [
        { id: 'A', text: 'Nascer na Serra da Canastra (MG), atravessar o semiárido nordestino como rio perene e desaguar no Oceano Atlântico entre Alagoas e Sergipe, sendo vital para geração de energia hidrelétrica e irrigação no sertão.' },
        { id: 'B', text: 'Ser o menor rio do Brasil, secando completamente no inverno.' },
        { id: 'C', text: 'Desaguar na Bacia do Rio da Prata em Buenos Aires.' },
        { id: 'D', text: 'Conter água estritamente salobra e imprópria para qualquer uso.' },
        { id: 'E', text: 'Correr exclusivamente dentro do estado do Amazonas.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Rio São Francisco é o "rio da integração nacional", fundamental para a segurança hídrica e alimentar do Nordeste.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 694, topic: topics[7],
      statement: 'O "Quadrilátero Ferrífero", localizado no estado de Minas Gerais, é uma das províncias geológicas e minerais mais ricas do mundo em reservas de:',
      options: [
        { id: 'A', text: 'Minério de Ferro, Manganês e Ouro.' },
        { id: 'B', text: 'Petróleo em águas ultraprofundas.' },
        { id: 'C', text: 'Carvão betuminoso mineral.' },
        { id: 'D', text: 'Gás de xisto fóssil.' },
        { id: 'E', text: 'Sal-gema marinho.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Quadrilátero Ferrífero em MG é o principal polo histórico de extração de minério de ferro e manganês do país.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 695, topic: topics[7],
      statement: 'A "Amazônia Azul" é um conceito estratégico brasileiro que se refere à:',
      options: [
        { id: 'A', text: 'Zona Econômica Exclusiva (ZEE) e plataforma continental marítima do Brasil, com cerca de 5,7 milhões de km² de águas ricas em biodiversidade, petróleo (pré-sal) e recursos minerais sob jurisdição soberana nacional.' },
        { id: 'B', text: 'Bacia de rios navegáveis de águas azuis no Acre.' },
        { id: 'C', text: 'Região de plantio de açaí azul no Pará.' },
        { id: 'D', text: 'Reserva florestal indígena no Amapá.' },
        { id: 'E', text: 'Pintura ecológica de navios mercantes.' }
      ],
      correctAnswer: 'A',
      explanation: 'Amazônia Azul é o território marítimo sob soberania do Brasil, com imensas riquezas minerais, biológicas e energéticas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 696, topic: topics[8],
      statement: 'A Organização Mundial da Saúde (OMS), agência especializada da ONU com sede em Genebra, tem como papel primordial:',
      options: [
        { id: 'A', text: 'Liderar a governança sanitária global, estabelecer diretrizes e padrões de saúde pública, monitorar epidemias mundiais e apoiar os países na promoção do bem-estar e controle de doenças.' },
        { id: 'B', text: 'Fabricar vacinas comerciais com fins de lucro privado.' },
        { id: 'C', text: 'Administrar hospitais municipais diretamente.' },
        { id: 'D', text: 'Cobrar mensalidade dos usuários de planos de saúde.' },
        { id: 'E', text: 'Proibir a formação de médicos em universidades públicas.' }
      ],
      correctAnswer: 'A',
      explanation: 'A OMS é a autoridade máxima de coordenação em saúde pública internacional no sistema das Nações Unidas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 697, topic: topics[8],
      statement: 'A Organização para a Cooperação e Desenvolvimento Econômico (OCDE), sediada em Paris, reúne principalmente:',
      options: [
        { id: 'A', text: 'Economias desenvolvidas e em desenvolvimento comprometidas com a democracia, economia de mercado e boas práticas de governança pública e sustentabilidade.' },
        { id: 'B', text: 'Apenas países exportadores de petróleo bruto (OPEP).' },
        { id: 'C', text: 'Apenas nações insulares ameaçadas pela subida dos mares.' },
        { id: 'D', text: 'Tribunais penais militares internacionais.' },
        { id: 'E', text: 'Clubes de bancos de investimento exclusivamente.' }
      ],
      correctAnswer: 'A',
      explanation: 'A OCDE (conhecida como "clube dos países desenvolvidos") fixa padrões e diretrizes de políticas públicas e integridade fiscal.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 698, topic: topics[9],
      statement: 'A HEPATITE A é uma doença infecciosa do fígado transmitida principalmente pela via fecal-oral através de:',
      options: [
        { id: 'A', text: 'Água e alimentos contaminados com dejetos humanos não tratados, associando-se diretamente à falta de saneamento básico e higiene.' },
        { id: 'B', text: 'Picada de pulga de cachorro.' },
        { id: 'C', text: 'Exposição solar excessiva sem protetor.' },
        { id: 'D', text: 'Inalação de gás ozônio atmosférico.' },
        { id: 'E', text: 'Consumo de água destilada pura.' }
      ],
      correctAnswer: 'A',
      explanation: 'Hepatite A é enfermidade entérica viral de veiculação hídrica e alimentar prevenível por saneamento básico e vacinação.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 699, topic: topics[9],
      statement: 'A GIARDÍASE e a AMEBÍASE são infecções intestinais causadas por protozoários patogênicos (Giardia lamblia e Entamoeba histolytica) cujas formas de resistência que resistem ao cloro comum e são transmitidas pela água não filtrada são os:',
      options: [
        { id: 'A', text: 'Cistos de protozoários.' },
        { id: 'B', text: 'Vírus de capsídeo nu.' },
        { id: 'C', text: 'Endósporos bacterianos termofílicos.' },
        { id: 'D', text: 'Príons infecciosos.' },
        { id: 'E', text: 'Polens vegetais.' }
      ],
      correctAnswer: 'A',
      explanation: 'Os cistos de Giardia e Ameba possuem carapaça rígida resistente a desinfetantes químicos, exigindo filtração física eficiente nas ETAs.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 700, topic: topics[9],
      statement: 'A relação direta entre INVESTIMENTOS EM SANEAMENTO BÁSICO (água tratada e coleta de esgoto) e a SAÚDE PÚBLICA, referendada pela Organização Mundial da Saúde (OMS), demonstra que:',
      options: [
        { id: 'A', text: 'Cada R$ 1,00 investido em saneamento básico economiza cerca de R$ 4,00 a R$ 5,00 em gastos com internações e tratamentos no sistema de saúde pública (medicina preventiva).' },
        { id: 'B', text: 'O saneamento básico não tem impacto na redução da mortalidade infantil.' },
        { id: 'C', text: 'O tratamento de esgoto aumenta as doenças respiratórias.' },
        { id: 'D', text: 'A água potável causa dependência química na população.' },
        { id: 'E', text: 'Os custos de saneamento superam qualquer ganho de saúde.' }
      ],
      correctAnswer: 'A',
      explanation: 'Estudos clássicos da OMS e do Instituto Trata Brasil comprovam que o investimento preventivo em saneamento reduz internações hospitalares e gera economia quadruplicada na saúde.',
      difficulty: 'Fácil', year: 2024
    },
    // --- Tópico Adicional Conhecimentos Gerais (701-750) ---
    {
      id: 701, topic: topics[0],
      statement: 'A "Pegada Ecológica" (Ecological Footprint) é uma metodologia de contabilidade ambiental que calcula:',
      options: [
        { id: 'A', text: 'A quantidade de área de terra e água biologicamente produtivas necessária para sustentar os padrões de consumo e absorver os resíduos gerados por uma pessoa, cidade ou país.' },
        { id: 'B', text: 'Apenas a distância em quilômetros que uma pessoa caminha a pé por dia.' },
        { id: 'C', text: 'A espessura da camada de lodo no fundo de um lago.' },
        { id: 'D', text: 'O peso do lixo plástico nos oceanos.' },
        { id: 'E', text: 'A quantidade de sapatos comprados por habitante.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Pegada Ecológica mede o impacto do estilo de vida humano sobre a capacidade de suporte dos ecossistemas planetários.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 702, topic: topics[0],
      statement: 'O processo de "Desertificação", definido pela Convenção das Nações Unidas de Combate à Desertificação (UNCCD), atinge especialmente as terras secas, semiáridas e subúmidas secas, sendo causado por:',
      options: [
        { id: 'A', text: 'Variações climáticas e atividades humanas inadequadas como desmatamento, queimadas, sobrepastoreio e manejo incorreto do solo.' },
        { id: 'B', text: 'Excesso de chuva e inundações fluviais ininterruptas.' },
        { id: 'C', text: 'Construção de usinas eólicas.' },
        { id: 'D', text: 'Cultivo de hortaliças em estufas hidropônicas.' },
        { id: 'E', text: 'Navegação por canais de eclusas.' }
      ],
      correctAnswer: 'A',
      explanation: 'A desertificação é a degradação da terra em regiões áridas e semiáridas decorrente de pressões antrópicas e secas extremas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 703, topic: topics[1],
      statement: 'A Comissão de Ética Pública (CEP), criada no âmbito do Poder Executivo Federal pelo Decreto de 26 de maio de 1999, tem como incumbência principal:',
      options: [
        { id: 'A', text: 'Administrar a aplicação do Código de Conduta da Alta Administração Federal, orientar e aconselhar sobre a conduta ética das mais altas autoridades e julgar violações de ministros e dirigentes.' },
        { id: 'B', text: 'Substituir o Supremo Tribunal Federal nos julgamentos criminais.' },
        { id: 'C', text: 'Fiscalizar obras de engenharia civil nos municípios.' },
        { id: 'D', text: 'Organizar concursos públicos estaduais.' },
        { id: 'E', text: 'Cobrar dívidas ativas de empresas privadas.' }
      ],
      correctAnswer: 'A',
      explanation: 'A CEP supervisiona o cumprimento do Código de Conduta da Alta Administração Federal pelas autoridades de primeiro escalão.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 704, topic: topics[2],
      statement: 'Nos termos da Lei nº 8.429/1992, o nepotismo cruzado (designação recíproca de parentes entre autoridades de diferentes órgãos para cargos em comissão) é:',
      options: [
        { id: 'A', text: 'Expressamente proibido, configurando ato de improbidade administrativa atentatório aos princípios da administração pública.' },
        { id: 'B', text: 'Permitido desde que os parentes tenham formação universitária.' },
        { id: 'C', text: 'Admitido em cidades com menos de 10.000 habitantes.' },
        { id: 'D', text: 'Uma prática incentivada para fortalecer a cooperação interinstitucional.' },
        { id: 'E', text: 'Sujeito apenas a advertência verbal sem processo.' }
      ],
      correctAnswer: 'A',
      explanation: 'O nepotismo cruzado burla a moralidade e é vedado pela Súmula Vinculante 13 e pela Lei 8.429/92 (Art. 11, XI).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 705, topic: topics[3],
      statement: 'A "Transparência Passiva" na LAI (Lei nº 12.527/2011) caracteriza-se por:',
      options: [
        { id: 'A', text: 'Disponibilizar a informação pública em resposta a uma solicitação ou requerimento específico apresentado por qualquer pessoa física ou jurídica.' },
        { id: 'B', text: 'Manter portais de transparência atualizados na internet espontaneamente.' },
        { id: 'C', text: 'Esconder dados governamentais em cofres subterrâneos.' },
        { id: 'D', text: 'Cobrar ingressos em museus públicos.' },
        { id: 'E', text: 'Negar todos os pedidos sem justificativa formal.' }
      ],
      correctAnswer: 'A',
      explanation: 'Transparência Passiva responde às demandas e pedidos individuais que chegam aos Serviços de Informação ao Cidadão (SIC).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 706, topic: topics[4],
      statement: 'O Mandado de Segurança Coletivo (Art. 5º, LXX, CF/88) pode ser impetrado por partido político com representação no Congresso Nacional e por:',
      options: [
        { id: 'A', text: 'Organização sindical, entidade de classe ou associação legalmente constituída e em funcionamento há pelo menos um ano, em defesa dos interesses de seus membros ou associados.' },
        { id: 'B', text: 'Qualquer cidadão eleitor individualmente.' },
        { id: 'C', text: 'Apenas por empresas estrangeiras multinacionais.' },
        { id: 'D', text: 'Exclusivamente pelo Presidente da República.' },
        { id: 'E', text: 'Tribunais de Contas municipais.' }
      ],
      correctAnswer: 'A',
      explanation: 'Legitimados do MS Coletivo: partidos com representação parlamentar, sindicatos, entidades de classe e associações em funcionamento há mais de 1 ano.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 707, topic: topics[5],
      statement: 'A vedação constitucional à vinculação ou equiparação de quaisquer espécies remuneratórias para o efeito de remuneração de pessoal do serviço público (Art. 37, XIII, CF/88) visa:',
      options: [
        { id: 'A', text: 'Impedir o efeito cascata e o aumento automático de despesas públicas em categorias distintas sem prévia lei específica.' },
        { id: 'B', text: 'Congelar os salários de todos os servidores por 50 anos.' },
        { id: 'C', text: 'Eliminar o pagamento de décimo terceiro salário.' },
        { id: 'D', text: 'Proibir o reajuste inflacionário anual.' },
        { id: 'E', text: 'Obrigar todos os servidores a receberem exatamente o salário mínimo.' }
      ],
      correctAnswer: 'A',
      explanation: 'Impede o atrelamento automático de remunerações (ex: atrelar salário de analistas municipais a juízes federais).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 708, topic: topics[6],
      statement: 'O "Cadastro Único para Programas Sociais" (CadÚnico) do Governo Federal brasileiro é um instrumento que:',
      options: [
        { id: 'A', text: 'Identifica e caracteriza as famílias de baixa renda no Brasil para permitir sua inclusão em políticas públicas e programas de transferência de renda como o Bolsa Família e tarifa social de água e energia.' },
        { id: 'B', text: 'Registra os imóveis rurais com passivos florestais.' },
        { id: 'C', text: 'Controla a emissão de notas fiscais eletrônicas industriais.' },
        { id: 'D', text: 'Armazena cadastros de condenados por crimes ambientais.' },
        { id: 'E', text: 'Cadastra veículos apreendidos pelo Detran.' }
      ],
      correctAnswer: 'A',
      explanation: 'O CadÚnico mapeia as vulnerabilidades socioeconômicas para direcionar programas de assistência e tarifas sociais.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 709, topic: topics[7],
      statement: 'A "Mata das Araucárias" (Floresta Ombrófila Mista), ecossistema associado ao bioma Mata Atlântica que ocorre predominantemente nos planaltos do Sul do Brasil, tem como espécie arbórea símbolo o:',
      options: [
        { id: 'A', text: 'Pinheiro-do-paraná (Araucaria angustifolia).' },
        { id: 'B', text: 'Pau-brasil (Paubrasilia echinata).' },
        { id: 'C', text: 'Carnaúba (Copernicia prunifera).' },
        { id: 'D', text: 'Castanheira-do-pará (Bertholletia excelsa).' },
        { id: 'E', text: 'Buriti (Mauritia flexuosa).' }
      ],
      correctAnswer: 'A',
      explanation: 'A Araucaria angustifolia caracteriza a Floresta Ombrófila Mista no planalto meridional brasileiro.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 710, topic: topics[7],
      statement: 'Os "Manguezais" são ecossistemas costeiros de transição entre o ambiente terrestre e marinho de fundamental importância ecológica porque:',
      options: [
        { id: 'A', text: 'Funcionam como berçários naturais para reprodução de peixes, crustáceos e moluscos, filtram sedimentos e protegem a costa contra a erosão marinha e ressacas.' },
        { id: 'B', text: 'Fornecem madeira pesada para construção naval sem restrição.' },
        { id: 'C', text: 'São áreas estéreis sem vida vegetal nativa.' },
        { id: 'D', text: 'Podem ser aterrados para expansão imobiliária sem licenciamento.' },
        { id: 'E', text: 'São formados exclusivamente por dunas de areia seca.' }
      ],
      correctAnswer: 'A',
      explanation: 'Manguezais são APPs que fornecem serviços ecossistêmicos vitais de reprodução marinha e proteção costeira.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 711, topic: topics[8],
      statement: 'O "Conselho de Segurança das Nações Unidas" (CSNU) é composto por 15 membros, sendo 5 membros permanentes com poder de veto. Os 5 MEMBROS PERMANENTES são:',
      options: [
        { id: 'A', text: 'Estados Unidos, Rússia, China, Reino Unido e França.' },
        { id: 'B', text: 'Brasil, Alemanha, Japão, Índia e África do Sul.' },
        { id: 'C', text: 'Estados Unidos, Canadá, México, Austrália e Coreia do Sul.' },
        { id: 'D', text: 'Rússia, Ucrânia, Polônia, Turquia e Irã.' },
        { id: 'E', text: 'Alemanha, Itália, Japão, Espanha e Portugal.' }
      ],
      correctAnswer: 'A',
      explanation: 'Os 5 membros permanentes (P5) com poder de veto no CSNU são os vencedores da 2ª Guerra Mundial: EUA, Rússia, China, Reino Unido e França.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 712, topic: topics[8],
      statement: 'A Organização dos Países Exportadores de Petróleo (OPEP) atua no cenário geopolítico global como um cartel que busca:',
      options: [
        { id: 'A', text: 'Coordenar as políticas de produção de petróleo dos países membros para influenciar e estabilizar os preços do barril no mercado internacional.' },
        { id: 'B', text: 'Promover a transição imediata para energia solar fotovoltaica.' },
        { id: 'C', text: 'Proibir o consumo de combustíveis em países em desenvolvimento.' },
        { id: 'D', text: 'Distribuir combustível gratuitamente para a população pobre.' },
        { id: 'E', text: 'Substituir os navios petroleiros por trens elétricos.' }
      ],
      correctAnswer: 'A',
      explanation: 'A OPEP controla cotas de produção de petróleo para regular preços e equilibrar a oferta global.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 713, topic: topics[9],
      statement: 'A "Febre Tifoide" é uma doença bacteriana aguda severa causada pela Salmonella typhi, transmitida ao homem principalmente por:',
      options: [
        { id: 'A', text: 'Consumo de água ou alimentos contaminados com fezes ou urina de doentes ou portadores assintomáticos.' },
        { id: 'B', text: 'Inalação de poeira de asbesto/amianto.' },
        { id: 'C', text: 'Picada de abelhas africanizadas.' },
        { id: 'D', text: 'Contato com água tratada com hipoclorito.' },
        { id: 'E', text: 'Transmissão genética hereditária.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Febre Tifoide é outra doença entérica clássica ligada à precariedade de saneamento básico e higiene alimentar.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 714, topic: topics[9],
      statement: 'A técnica sanitária de "Fluoretação da Água de Abastecimento Público", obrigatória no Brasil pela Lei Federal nº 6.050/1974 em sistemas públicos de tratamento, tem como objetivo sanitário de saúde coletiva:',
      options: [
        { id: 'A', text: 'Reduzir de forma abrangente, segura e econômica a prevalência e a incidência de cárie dentária na população, especialmente infantil.' },
        { id: 'B', text: 'Clarear a cor da água para consumo estético.' },
        { id: 'C', text: 'Eliminar bactérias coliformes da rede adutora.' },
        { id: 'D', text: 'Aumentar a condutividade elétrica da água potável.' },
        { id: 'E', text: 'Acelerar a digestão estomacal.' }
      ],
      correctAnswer: 'A',
      explanation: 'A fluoretação da água potável é uma das 10 maiores medidas de saúde pública preventiva do século XX segundo a OMS e o CDC.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 715, topic: topics[9],
      statement: 'O "Tratamento por Cloração" em sistemas de abastecimento público tem como finalidade primordial inativar microrganismos patogênicos presentes na água tratada, eliminando riscos de transmissão de:',
      options: [
        { id: 'A', text: 'Doenças de veiculação hídrica causadas por bactérias, vírus entéricos e alguns protozoários sensíveis.' },
        { id: 'B', text: 'Doenças cardíacas coronárias congênitas.' },
        { id: 'C', text: 'Fraturas ósseas por osteoporose.' },
        { id: 'D', text: 'Distúrbios ópticos de miopia e astigmatismo.' },
        { id: 'E', text: 'Alergias sazonais a pólen de gramíneas.' }
      ],
      correctAnswer: 'A',
      explanation: 'A cloração e desinfecção garantem a inativação microbiológica prevenindo epidemias de cólera, febre tifoide e diarreias infecciosas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 716, topic: topics[0],
      statement: 'O conceito de "Pegada Hídrica" (Water Footprint) mede:',
      options: [
        { id: 'A', text: 'O volume total de água doce utilizado direta e indiretamente para produzir os bens e serviços consumidos por um indivíduo, empresa ou nação (água verde, azul e cinza).' },
        { id: 'B', text: 'A profundidade do rastro deixado por um sapato molhado na areia.' },
        { id: 'C', text: 'A vazão do vertedouro de uma barragem hidrelétrica.' },
        { id: 'D', text: 'O volume de chuva que evapora nos oceanos polares.' },
        { id: 'E', text: 'A quantidade de cloro colocada na piscina.' }
      ],
      correctAnswer: 'A',
      explanation: 'Pegada hídrica contabiliza o consumo de água azul (superficial/subterrânea), verde (chuva no solo/culturas) e cinza (água necessária para diluir poluentes).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 717, topic: topics[0],
      statement: 'A "Savanização da Amazônia" é uma hipótese e risco ecológico amplamente estudado por cientistas (como Carlos Nobre) que descreve:',
      options: [
        { id: 'A', text: 'O ponto de não retorno (tipping point) no qual o desmatamento acumulado e o aquecimento global alteram o ciclo de chuvas, transformando a floresta tropical úmida em uma vegetação aberta e degradada semelhante a uma savana empobrecida.' },
        { id: 'B', text: 'A plantação planejada de árvores de savana pelo governo.' },
        { id: 'C', text: 'A inundação definitiva da floresta pelo aumento do nível do mar.' },
        { id: 'D', text: 'A transformação da Amazônia em geleira polar.' },
        { id: 'E', text: 'A migração de leões africanos para o Brasil.' }
      ],
      correctAnswer: 'A',
      explanation: 'A floresta gera metade de suas próprias chuvas ("rios voadores"); a perda de mais de 20-25% da cobertura arbórea pode deflagrar o colapso do ecossistema florestal.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 718, topic: topics[1],
      statement: 'O Decreto nº 1.171/1994 estabelece que a Comissão de Ética não pode eximir-se de proferir decisão sobre qualquer questão de sua competência alegando omissão do Código. Nesse caso, a comissão deverá recorrer:',
      options: [
        { id: 'A', text: 'À analogia, aos costumes e aos princípios éticos e morais genericamente aceitos na sociedade.' },
        { id: 'B', text: 'Ao sorteio de moedas para definir o veredito.' },
        { id: 'C', text: 'Ao arquivamento sumário sem resposta ao requerente.' },
        { id: 'D', text: 'Ao envio do processo a tribunais estrangeiros.' },
        { id: 'E', text: 'À consulta exclusiva de astrologia funcional.' }
      ],
      correctAnswer: 'A',
      explanation: 'Capítulo II do Decreto 1.171/94: analogia, costumes e princípios éticos universais orientam a integração das lacunas pela Comissão de Ética.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 719, topic: topics[2],
      statement: 'Segundo a Lei de Improbidade Administrativa (Lei nº 8.429/1992), a nomeação de servidor para cargo público em desacordo com as regras de concurso ou qualificação legal mínima configura:',
      options: [
        { id: 'A', text: 'Ato de improbidade administrativa atentatório aos princípios da administração pública (Art. 11).' },
        { id: 'B', text: 'Mera irregularidade sem relevância jurídica.' },
        { id: 'C', text: 'Direito subjetivo incondicionado do prefeito.' },
        { id: 'D', text: 'Crime de trânsito inafiançável.' },
        { id: 'E', text: 'Infração tributária federal.' }
      ],
      correctAnswer: 'A',
      explanation: 'Nomeações ilegais e fraudes a concursos violam os princípios da legalidade, moralidade e impessoalidade (Art. 11).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 720, topic: topics[3],
      statement: 'De acordo com a LAI, o prazo de sigilo de uma informação pública classificada como RESERVADA (5 anos) ou SECRETA (15 anos) PODE ser desclassificado ou reavaliado a qualquer momento:',
      options: [
        { id: 'A', text: 'Pela autoridade classificadora ou autoridade hierarquicamente superior, mediante provocação de ofício ou a pedido de cidadão, quando cessarem as razões que justificavam o sigilo.' },
        { id: 'B', text: 'Apenas após a morte de todos os servidores envolvidos.' },
        { id: 'C', text: 'Sendo proibida qualquer reavaliação antes de decorrido o prazo total.' },
        { id: 'D', text: 'Apenas mediante pagamento de taxa judicial.' },
        { id: 'E', text: 'Por votação em rede social aberta.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 29 da LAI: a reavaliação e desclassificação de documentos sigilosos deve ocorrer sempre que cessar o risco à segurança do Estado e da sociedade.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 721, topic: topics[4],
      statement: 'O "Princípio da Separação dos Poderes", consagrado no Artigo 2º da Constituição Federal de 1988, estabelece que são Poderes da União, independentes e harmônicos entre si:',
      options: [
        { id: 'A', text: 'O Legislativo, o Executivo e o Judiciário.' },
        { id: 'B', text: 'O Ministério Público, a Defensoria e a OAB.' },
        { id: 'C', text: 'A Presidência, as Forças Armadas e a Polícia Federal.' },
        { id: 'D', text: 'A União, os Estados e os Municípios.' },
        { id: 'E', text: 'A Imprensa, a Igreja e o Mercado.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 2º da CF/88: os três poderes da República são o Legislativo, o Executivo e o Judiciário (sistema de freios e contrapesos / checks and balances).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 722, topic: topics[5],
      statement: 'A criação de AUTARQUIAS públicas (como o IBAMA e a ANA) para o exercício de atividades típicas de Estado exige, nos termos do Art. 37, XIX, da CF/88:',
      options: [
        { id: 'A', text: 'Edição de LEI ESPECÍFICA para a sua criação.' },
        { id: 'B', text: 'Apenas um decreto assinado pelo presidente sem votação no parlamento.' },
        { id: 'C', text: 'Contrato privado registrado em cartório.' },
        { id: 'D', text: 'Portaria ministerial de baixo escalão.' },
        { id: 'E', text: 'Decisão judicial liminar.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 37, XIX, CF/88: autarquias são criadas diretamente por lei específica; empresas públicas e sociedades de economia mista têm criação autorizada por lei.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 723, topic: topics[6],
      statement: 'A "Linha da Pobreza" e a "Linha da Extrema Pobreza" adotadas pelo Banco Mundial e pelo IBGE utilizam como critério internacional de renda per capita diária limites baseados na:',
      options: [
        { id: 'A', text: 'Paridade do Poder de Compra (PPC) em dólares internacionais (como US$ 2,15/dia para extrema pobreza e US$ 6,85/dia para países de renda média-alta).' },
        { id: 'B', text: 'Quantidade de quilos de feijão consumidos por mês.' },
        { id: 'C', text: 'Cotação diária do euro na bolsa de valores.' },
        { id: 'D', text: 'Área do quintal residencial em metros quadrados.' },
        { id: 'E', text: 'Velocidade da conexão de fibra óptica.' }
      ],
      correctAnswer: 'A',
      explanation: 'As linhas de pobreza globais do Banco Mundial usam PPC (Purchasing Power Parity) para equalizar o custo de vida entre países.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 724, topic: topics[7],
      statement: 'O fenômeno climático cíclico "El Niño" (ENSO) caracteriza-se pelo:',
      options: [
        { id: 'A', text: 'Aquecimento anômalo das águas superficiais do Oceano Pacífico Equatorial, alterando os padrões de circulação atmosférica global e provocando secas no Norte/Nordeste brasileiro e chuvas volumosas no Sul do país.' },
        { id: 'B', text: 'Resfriamento extremo de todos os mares da Antártica.' },
        { id: 'C', text: 'Desaparecimento das marés lunares.' },
        { id: 'D', text: 'Congelamento permanente da foz do Rio Amazonas.' },
        { id: 'E', text: 'Aumento da salinidade das águas dos rios de montanha.' }
      ],
      correctAnswer: 'A',
      explanation: 'O El Niño aquece o Pacífico tropical, inibindo chuvas na Amazônia/Nordeste e intensificando precipitações no Sul do Brasil (La Niña gera o padrão inverso).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 725, topic: topics[7],
      statement: 'A "Mata dos Cocais" é uma zona de transição biogeográfica localizada entre a Floresta Amazônica, o Cerrado e a Caatinga (nos estados do Maranhão e Piauí), marcada pela abundância das palmeiras:',
      options: [
        { id: 'A', text: 'Babaçu e Carnaúba.' },
        { id: 'B', text: 'Araucária e Pinheiro-bravo.' },
        { id: 'C', text: 'Eucalipto e Pinus.' },
        { id: 'D', text: 'Coqueiro da Bahia exclusively.' },
        { id: 'E', text: 'Tamareira do deserto.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Mata dos Cocais é dominada por babaçuais e carnaubais, com grande relevância para a economia extrativista das quebradeiras de coco.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 726, topic: topics[8],
      statement: 'A Organização Mundial do Comércio (OMC), com sede em Genebra, tem como objetivo institucional:',
      options: [
        { id: 'A', text: 'Supervisionar e liberalizar o comércio internacional, administrar acordos comerciais multilaterais e arbitrar disputas comerciais entre os países membros.' },
        { id: 'B', text: 'Fixar preços de produtos nos supermercados locais.' },
        { id: 'C', text: 'Impor sanções militares sem autorização da ONU.' },
        { id: 'D', text: 'Fabricar contêineres marítimos de carga.' },
        { id: 'E', text: 'Proibir o uso de navios a diesel.' }
      ],
      correctAnswer: 'A',
      explanation: 'A OMC zela pelo sistema multilateral de comércio baseado em regras, não discriminação e solução pacífica de litígios comerciais.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 727, topic: topics[9],
      statement: 'A "Febre Maculosa Brasileira" é uma zoonose infecciosa bacteriana de alta letalidade transmitida aos seres humanos pela picada de:',
      options: [
        { id: 'A', text: 'Carrapato-estrela (Amblyomma sculptum) infectado pela bactéria Rickettsia rickettsii, frequentemente associado a capivaras e cavalos em áreas de mata ciliar e margens de represas.' },
        { id: 'B', text: 'Mosquito pernilongo comum.' },
        { id: 'C', text: 'Pulga de galinha.' },
        { id: 'D', text: 'Víbora cascavel.' },
        { id: 'E', text: 'Abelha europa.' }
      ],
      correctAnswer: 'A',
      explanation: 'A febre maculosa é transmitida pelo carrapato-estrela hematófago, comum em beiras de rios onde vivem capivaras e equinos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 728, topic: topics[9],
      statement: 'A Portaria GM/MS nº 888/2021 estabelece que a presença de bactérias do grupo COLIFORMES TOTAIS e ESCHERICHIA COLI em amostras de 100 mL de água potável na saída do tratamento deve ser:',
      options: [
        { id: 'A', text: 'Ausente (Ausência em 100 mL de água).' },
        { id: 'B', text: 'Até 100 colônias por mL.' },
        { id: 'C', text: 'Permitida até 500 uT.' },
        { id: 'D', text: 'Livre de limites se a água for transparente.' },
        { id: 'E', text: 'Restrita apenas aos meses de verão.' }
      ],
      correctAnswer: 'A',
      explanation: 'Padrão microbiológico de potabilidade: Escherichia coli deve ser rigorosamente AUSENTE em 100 mL de água tratada.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 729, topic: topics[0],
      statement: 'A Convenção de Ramsar (1971) é um tratado intergovernamental global voltado à conservação e uso racional de:',
      options: [
        { id: 'A', text: 'Zonas Úmidas (Wetlands), como pântanos, lagoas, manguezais, várzeas e estuários de importância internacional para a biodiversidade e aves aquáticas.' },
        { id: 'B', text: 'Geleiras polares exclusivamente.' },
        { id: 'C', text: 'Montanhas com altitude superior a 4.000 metros.' },
        { id: 'D', text: 'Cavernas calcárias secas.' },
        { id: 'E', text: 'Trilhas no deserto.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Convenção de Ramsar protege zonas úmidas de importância ecológica global (como o Pantanal e o Parque Nacional de Anavilhanas no Brasil).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 730, topic: topics[1],
      statement: 'Nos termos do Decreto nº 1.171/1994, toda posse em cargo público federal, investidura em função de confiança ou comissionada deverá ser acompanhada da:',
      options: [
        { id: 'A', text: 'Prestação de compromisso solene de acatamento e observância das normas do Código de Ética Profissional.' },
        { id: 'B', text: 'Assinatura de termo de renúncia aos direitos trabalhistas.' },
        { id: 'C', text: 'Doação de bens particulares ao município.' },
        { id: 'D', text: 'Filiação compulsória a partido político.' },
        { id: 'E', text: 'Apresentação de carteira de motorista profissional.' }
      ],
      correctAnswer: 'A',
      explanation: 'Capítulo II, Art. 21 do Decreto 1.171/94: o compromisso de acatar o Código de Ética é formalidade essencial no ato de posse.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 731, topic: topics[2],
      statement: 'Na ação de improbidade administrativa, a aplicação das sanções independe:',
      options: [
        { id: 'A', text: 'Do efetivo alcance de enriquecimento ilícito do agente nos casos de lesão comprovada ao erário ou de violação dos princípios administrativos.' },
        { id: 'B', text: 'Da existência de processo judicial prévio.' },
        { id: 'C', text: 'Do direito à ampla defesa.' },
        { id: 'D', text: 'De julgamento por tribunal imparcial.' },
        { id: 'E', text: 'De fundamentação da sentença pelo juiz.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 21, I, da Lei 8.429/92: o agente pode ser sancionado por lesão ao erário ou violação aos princípios mesmo que não tenha embolsado pessoalmente o dinheiro.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 732, topic: topics[3],
      statement: 'A publicação de informações em formato de "Dados Abertos" no âmbito governamental visa:',
      options: [
        { id: 'A', text: 'Permitir o controle social, a criação de novos aplicativos cívicos e a análise por jornalistas, pesquisadores e cidadãos de forma automatizada.' },
        { id: 'B', text: 'Impedir que cidadãos leiam os relatórios.' },
        { id: 'C', text: 'Substituir os portais de notícias comerciais.' },
        { id: 'D', text: 'Cobrar royalties pelo acesso a cada download.' },
        { id: 'E', text: 'Excluir dados públicos da internet.' }
      ],
      correctAnswer: 'A',
      explanation: 'Dados Abertos fortalecem a democracia, transparência governamental e inovação cidadã.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 733, topic: topics[4],
      statement: 'O "Princípio da Presunção de Inocência" (Art. 5º, LVII, CF/88) estabelece que:',
      options: [
        { id: 'A', text: '"Ninguém será considerado culpado até o trânsito em julgado de sentença penal condenatória".' },
        { id: 'B', text: '"O réu deve provar sua inocência sempre que acusado".' },
        { id: 'C', text: '"A prisão provisória é obrigatória para todos os investigados".' },
        { id: 'D', text: '"A confissão sob coação é prova válida em juízo".' },
        { id: 'E', text: '"A imprensa pode condenar o cidadão sem julgamento".' }
      ],
      correctAnswer: 'A',
      explanation: 'Garantia fundamental que protege o cidadão contra a imposição prematura de culpa penal antes do fim do processo judicial.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 734, topic: topics[5],
      statement: 'O teto constitucional remuneratório do serviço público brasileiro (Art. 37, XI, CF/88) tem como parâmetro máximo de valor o subsídio mensal dos:',
      options: [
        { id: 'A', text: 'Ministros do Supremo Tribunal Federal (STF).' },
        { id: 'B', text: 'Presidente da Câmara dos Deputados.' },
        { id: 'C', text: 'Governadores de Estado.' },
        { id: 'D', text: 'Senadores da República.' },
        { id: 'E', text: 'Generais de Exército.' }
      ],
      correctAnswer: 'A',
      explanation: 'O subsídio dos Ministros do STF constitui o teto geral de remuneração de todo o funcionalismo público nacional.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 735, topic: topics[6],
      statement: 'A "Taxa de Desocupação" (Desemprego) divulgada trimestralmente pela PNAD Contínua do IBGE considera como DESOCUPADAS as pessoas que:',
      options: [
        { id: 'A', text: 'Não estavam trabalhando na semana de referência, estavam disponíveis para assumir um trabalho e tomaram alguma providência efetiva para conseguir trabalho no período.' },
        { id: 'B', text: 'Estão aposentadas e não querem mais trabalhar.' },
        { id: 'C', text: 'Têm menos de 10 anos de idade.' },
        { id: 'D', text: 'Trabalham por conta própria informalmente.' },
        { id: 'E', text: 'Estudam em tempo integral sem procurar emprego.' }
      ],
      correctAnswer: 'A',
      explanation: 'A taxa mede a população em idade ativa na força de trabalho que está sem ocupação e em busca ativa de emprego.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 736, topic: topics[7],
      statement: 'O Parque Nacional do Iguaçu (Paraná), reconhecido pela UNESCO como Patrimônio Natural da Humanidade, protege remanescentes do bioma Mata Atlântica e as célebres Cataratas do Iguaçu na fronteira do Brasil com a:',
      options: [
        { id: 'A', text: 'Argentina.' },
        { id: 'B', text: 'Bolívia.' },
        { id: 'C', text: 'Colômbia.' },
        { id: 'D', text: 'Venezuela.' },
        { id: 'E', text: 'Uruguai.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Parque Nacional do Iguaçu faz divisa com o Parque Nacional Iguazú na Argentina.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 737, topic: topics[8],
      statement: 'A "Corte Internacional de Justiça" (CIJ), principal órgão judiciário das Nações Unidas com sede em Haia (Holanda), tem como competência:',
      options: [
        { id: 'A', text: 'Julgar litígios jurídicos entre Estados soberanos e emitir pareceres consultivos sobre questões de direito internacional.' },
        { id: 'B', text: 'Julgar crimes de furto comum em cidades europeias.' },
        { id: 'C', text: 'Fiscalizar a receita federal de países membros.' },
        { id: 'D', text: 'Comandar missões de paz armadas no mar.' },
        { id: 'E', text: 'Fixar o preço do barril de petróleo.' }
      ],
      correctAnswer: 'A',
      explanation: 'A CIJ/ICJ é o tribunal internacional que julga disputas entre Estados soberanos sob a Carta da ONU.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 738, topic: topics[9],
      statement: 'O "Programa Nacional de Imunizações" (PNI) do Brasil, reconhecido internacionalmente pela erradicação da varíola e da poliomielite (paralisia infantil), tem como base operacional a vacinação gratuita fornecida pelo:',
      options: [
        { id: 'A', text: 'Sistema Único de Saúde (SUS).' },
        { id: 'B', text: 'Sistema bancário comercial.' },
        { id: 'C', text: 'Exército norte-americano.' },
        { id: 'D', text: 'Setor farmacêutico privado exclusivamente.' },
        { id: 'E', text: 'Consórcio de empresas de ônibus.' }
      ],
      correctAnswer: 'A',
      explanation: 'O PNI é um dos maiores e mais completos programas públicos de vacinação universal do mundo, gerido pelo SUS.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 739, topic: topics[0],
      statement: 'A Convenção de Minamata (2013), ratificada pelo Brasil, é um tratado global que visa proteger a saúde humana e o meio ambiente contra as emissões e liberações antrópicas de:',
      options: [
        { id: 'A', text: 'Mercúrio (Hg) e seus compostos altamente tóxicos.' },
        { id: 'B', text: 'Gás hélio inofensivo.' },
        { id: 'C', text: 'Sal de cozinha marinho.' },
        { id: 'D', text: 'Adubo de esterco bovino.' },
        { id: 'E', text: 'Água destilada.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Convenção de Minamata regula o uso, comércio e descarte de mercúrio (especialmente na mineração artesanal de ouro e lâmpadas).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 740, topic: topics[1],
      statement: 'De acordo com o Decreto nº 1.171/1994, a cortesia, a boa vontade, o cuidado e o tempo dedicados ao serviço público caracterizam o esforço pela disciplina, sendo dever do servidor tratar com igual atenção e urbanidade:',
      options: [
        { id: 'A', text: 'Todos os cidadãos que buscam os serviços do órgão, sem qualquer forma de discriminação, preconceito ou privilégio injustificado.' },
        { id: 'B', text: 'Apenas os parentes da chefia imediata.' },
        { id: 'C', text: 'Somente pessoas de alto poder aquisitivo.' },
        { id: 'D', text: 'Apenas quem pagar gorjetas informais.' },
        { id: 'E', text: 'Somente autoridades políticas eleitas.' }
      ],
      correctAnswer: 'A',
      explanation: 'Urbanidade, respeito e igualdade de tratamento a todos os cidadãos são deveres morais e funcionais inderrogáveis do servidor.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 741, topic: topics[2],
      statement: 'A Lei nº 14.230/2021 estabeleceu que as sanções de perda da função pública e de suspensão dos direitos políticos só se efetivam com:',
      options: [
        { id: 'A', text: 'O trânsito em julgado da sentença condenatória judicial.' },
        { id: 'B', text: 'O recebimento inicial da petição da ação civil.' },
        { id: 'C', text: 'A denúncia verbal na imprensa local.' },
        { id: 'D', text: 'A decisão liminar provisória de primeira instância.' },
        { id: 'E', text: 'A abertura do inquérito civil no MP.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 20 da Lei 8.429/92: a perda de cargo e suspensão de direitos políticos dependem estritamente do trânsito em julgado da condenação.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 742, topic: topics[3],
      statement: 'O "Portal da Transparência" do Governo Federal, mantido pela Controladoria-Geral da União (CGU), permite a qualquer cidadão consultar dados detalhados sobre:',
      options: [
        { id: 'A', text: 'Gastos públicos, salários de servidores, transferências para municípios, benefícios sociais, licitações, contratos e viagens a serviço.' },
        { id: 'B', text: 'Apenas fotos das viagens turísticas dos ministros.' },
        { id: 'C', text: 'Extratos de contas bancárias privadas de cidadãos.' },
        { id: 'D', text: 'Senhas de acesso a e-mails corporativos.' },
        { id: 'E', text: 'Dados fiscais sigilosos de empresas particulares.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Portal da Transparência da CGU é referência mundial em controle social dos recursos públicos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 743, topic: topics[4],
      statement: 'O direito fundamental de reunião pacífica, sem armas, em locais abertos ao público (Art. 5º, XVI, CF/88):',
      options: [
        { id: 'A', text: 'Independe de autorização do Poder Público, exigindo-se apenas prévio aviso à autoridade competente para evitar frustração de outra reunião no mesmo local.' },
        { id: 'B', text: 'Depende de autorização expressa concedida pelo prefeito com 30 dias de antecedência.' },
        { id: 'C', text: 'Pode ser proibido discricionariamente pela polícia sem motivo.' },
        { id: 'D', text: 'É restrito a membros de sindicatos credenciados.' },
        { id: 'E', text: 'Só pode ocorrer em dias de feriado nacional.' }
      ],
      correctAnswer: 'A',
      explanation: 'A CF/88 exige apenas o AVISO PRÉVIO à autoridade pública (não há necessidade de autorização prévia).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 744, topic: topics[5],
      statement: 'O "Controle Externo" da administração pública municipal, especialmente no que tange à fiscalização financeira e orçamentária, é exercido pela:',
      options: [
        { id: 'A', text: 'Câmara Municipal, com o auxílio do respectivo Tribunal de Contas (TCE ou TCM).' },
        { id: 'B', text: 'Polícia Rodoviária Federal.' },
        { id: 'C', text: 'Associação de moradores do bairro.' },
        { id: 'D', text: 'Receita Federal da União.' },
        { id: 'E', text: 'Guarda Municipal armada.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 31 da CF/88: o controle externo municipal é exercido pelo Poder Legislativo (Câmara Municipal) auxiliado pelo Tribunal de Contas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 745, topic: topics[6],
      statement: 'O "Censo Demográfico", realizado decenalmente pelo Instituto Brasileiro de Geografia e Estatística (IBGE), tem como utilidade central para as políticas públicas:',
      options: [
        { id: 'A', text: 'Traçar o perfil demográfico, socioeconômico e habitacional de toda a população brasileira, fornecendo a base indispensável para o cálculo do Fundo de Participação dos Municípios (FPM) e planejamento governamental.' },
        { id: 'B', text: 'Cobrar impostos atrasados dos moradores entrevistados.' },
        { id: 'C', text: 'Verificar a velocidade da internet em cada domicílio para multar operadoras.' },
        { id: 'D', text: 'Determinar a aprovação de alunos em escolas públicas.' },
        { id: 'E', text: 'Sortear prêmios em dinheiro na televisão.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Censo do IBGE é a mais detalhada pesquisa demográfica e social do país, orientando o orçamento e a distribuição federativa do FPM.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 746, topic: topics[7],
      statement: 'O "Efeito Albedo" na climatologia e física ambiental refere-se à:',
      options: [
        { id: 'A', text: 'Fração da radiação solar que é refletida de volta para o espaço pela superfície da Terra (sendo muito alto na neve e gelo e muito baixo na vegetação densa e oceanos).' },
        { id: 'B', text: 'Concentração de sal na água de degelo.' },
        { id: 'C', text: 'Velocidade do vento em tornados tropicais.' },
        { id: 'D', text: 'Pressão atmosférica ao nível do mar.' },
        { id: 'E', text: 'Temperatura máxima do magma vulcânico.' }
      ],
      correctAnswer: 'A',
      explanation: 'Albedo é a refletividade de uma superfície. O derretimento do gelo polar reduz o albedo, fazendo a Terra absorver mais calor (retroalimentação positiva do aquecimento).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 747, topic: topics[8],
      statement: 'A "Convenção das Nações Unidas sobre o Direito do Mar" (UNCLOS / Convenção de Montego Bay, 1982) fixou a largura do Mar Territorial dos Estados costeiros em até:',
      options: [
        { id: 'A', text: '12 milhas marítimas (cerca de 22,2 km).' },
        { id: 'B', text: '200 milhas náuticas (que corresponde ao limite da ZEE).' },
        { id: 'C', text: '500 quilômetros.' },
        { id: 'D', text: '3 milhas apenas.' },
        { id: 'E', text: '1.000 metros da praia.' }
      ],
      correctAnswer: 'A',
      explanation: 'Mar Territorial = 12 milhas náuticas (soberania plena). Zona Contígua = 24 milhas. Zona Econômica Exclusiva (ZEE) = 200 milhas náuticas.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 748, topic: topics[9],
      statement: 'O "Vetor da Doença de Chagas", endêmica em regiões rurais brasileiras com habitações rústicas de pau-a-pique, é o inseto hematófago popularmente conhecido como:',
      options: [
        { id: 'A', text: 'Barbeiro (ou bicudo / percevejo hematófago).' },
        { id: 'B', text: 'Mosquito da dengue.' },
        { id: 'C', text: 'Mosca doméstica.' },
        { id: 'D', text: 'Barata d\'água.' },
        { id: 'E', text: 'Besouro rola-bosta.' }
      ],
      correctAnswer: 'A',
      explanation: 'O protozoário Trypanosoma cruzi é transmitido pelas fezes do barbeiro eliminadas enquanto ele suga sangue.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 749, topic: topics[9],
      statement: 'A política de "Atenção Básica à Saúde" (Estratégia Saúde da Família - ESF) no SUS atua como:',
      options: [
        { id: 'A', text: 'Porta de entrada preferencial e coordenadora do cuidado, promovendo ações de prevenção de doenças, acompanhamento contínuo da comunidade e educação sanitária.' },
        { id: 'B', text: 'Hospital de trauma de emergência com UTI móvel.' },
        { id: 'C', text: 'Clínica de cirurgia plástica estética.' },
        { id: 'D', text: 'Laboratório de biologia molecular forense.' },
        { id: 'E', text: 'Centro exclusivo de atendimento a estrangeiros.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Atenção Primária/Básica resolve mais de 80% das demandas de saúde da população por meio de prevenção e acompanhamento comunitário.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 750, topic: topics[0],
      statement: 'O "Protocolo de Quioto" (1997), pioneiro nas metas climáticas vinculantes, estabeleceu o "Mecanismo de Desenvolvimento Limpo" (MDL), que permitiu:',
      options: [
        { id: 'A', text: 'A países desenvolvidos investirem em projetos de redução de emissões e energias limpas em países em desenvolvimento (como o Brasil), obtendo Reduções Certificadas de Emissão (RCEs/créditos de carbono).' },
        { id: 'B', text: 'A proibição do uso de plástico em todos os continentes.' },
        { id: 'C', text: 'A criação de um exército ambiental internacional.' },
        { id: 'D', text: 'A cobrança de IPTU global sobre florestas.' },
        { id: 'E', text: 'A exportação de lixo atômico para a Antártica.' }
      ],
      correctAnswer: 'A',
      explanation: 'O MDL (Clean Development Mechanism) foi o instrumento inovador do Protocolo de Quioto que inaugurou o mercado global de créditos de carbono com transferência de tecnologia verde.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  questions.push(...q_etica, ...q_improbidade, ...q_lai, ...q_constituicao_limpe, ...q_geografia_saude);

  questions.forEach(q => {
    q.subject = 'gerais';
    q.banca = 'FAFIPA / Concurso Público';
  });

  saveSubject('gerais.ts', 'GERAIS_QUESTIONS', questions);
}

buildGerais();
