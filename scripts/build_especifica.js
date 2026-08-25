const fs = require('fs');
const path = require('path');

console.log('Generating 750 comprehensive questions for Simulado FAFIPA - Engenharia Ambiental...');

// Helper to save a ts file
function saveSubject(filename, varName, questions) {
  const targetPath = path.join(__dirname, '..', 'src', 'data', filename);
  const content = `import { Question } from '../types';\n\nexport const ${varName}: Question[] = ${JSON.stringify(questions, null, 2)};\n`;
  fs.writeFileSync(targetPath, content, 'utf8');
  console.log(`Saved ${questions.length} questions to ${filename}`);
}

// -------------------------------------------------------------
// SUBJECT 1: ESPECÍFICA DE ENGENHARIA AMBIENTAL (150 Questões)
// -------------------------------------------------------------
function buildEspecifica() {
  const questions = [];
  
  // Topic list for Específica
  const topics = [
    'Legislação Ambiental e PNMA (Lei 6.938/81)',
    'Recursos Hídricos e Saneamento (Lei 9.433/97, CONAMA 357/430)',
    'Tratamento de Água e Abastecimento (ETA)',
    'Tratamento de Efluentes Sanitários e Industriais (ETE)',
    'Gestão de Resíduos Sólidos e PNRS (Lei 12.305/10, NBR 10.004)',
    'Licenciamento Ambiental e EIA/RIMA (CONAMA 001/86, 237/97, LC 140/11)',
    'Poluição Atmosférica e Qualidade do Ar (CONAMA 491/18)',
    'Recuperação de Áreas Degradadas (PRAD) e Contaminação de Solos (CONAMA 420/09)',
    'Geoprocessamento, SIG, Sensoriamento Remoto e CAR',
    'Gestão Ambiental (ISO 14001), Crimes Ambientais (Lei 9.605/98) e Código Florestal (Lei 12.651/12)'
  ];

  // We will build 150 unique, comprehensive questions covering all 10 topics (15 per topic)
  const qDatabase = [
    // --- TÓPICO 1: PNMA & Legislação (1-15) ---
    {
      id: 1, topic: topics[0],
      statement: 'De acordo com a Lei Federal nº 6.938/1981, que dispõe sobre a Política Nacional do Meio Ambiente (PNMA), o Sistema Nacional do Meio Ambiente (SISNAMA) possui uma estrutura descentralizada. Assinale a alternativa que indica corretamente a competência do CONAMA (Conselho Nacional do Meio Ambiente):',
      options: [
        { id: 'A', text: 'Órgão executor, responsável pela fiscalização direta e aplicação de multas federais.' },
        { id: 'B', text: 'Órgão consultivo e deliberativo, competente para propor diretrizes de políticas governamentais e deliberar sobre normas e padrões ambientais.' },
        { id: 'C', text: 'Órgão central, incumbido de planejar, coordenar e supervisionar a política nacional.' },
        { id: 'D', text: 'Órgão seccional, composto exclusivamente pelas agências reguladoras estaduais de saneamento.' },
        { id: 'E', text: 'Órgão local, integrado pelas secretarias municipais de meio ambiente.' }
      ],
      correctAnswer: 'B',
      explanation: 'Nos termos do Art. 6º, II, da Lei nº 6.938/1981, o CONAMA é o órgão consultivo e deliberativo do SISNAMA, responsável por estabelecer normas, critérios e padrões de qualidade ambiental.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 2, topic: topics[0],
      statement: 'A responsabilidade civil por danos causados ao meio ambiente no direito brasileiro, nos termos do Art. 14, § 1º, da Lei nº 6.938/1981 e da jurisprudência pacífica dos Tribunais Superiores (STF e STJ):',
      options: [
        { id: 'A', text: 'É subjetiva, exigindo a comprovação inequívoca de dolo ou negligência na conduta do agente.' },
        { id: 'B', text: 'É objetiva, fundada na teoria do risco integral, desconsiderando excludentes de caso fortuito e força maior na obrigação de reparar o dano.' },
        { id: 'C', text: 'Prescreve no prazo quinquenal a contar da data de consumação da degradação ambiental.' },
        { id: 'D', text: 'Depende de prévia condenação na esfera penal de crimes ambientais.' },
        { id: 'E', text: 'Aplica-se unicamente a pessoas jurídicas de direito público.' }
      ],
      correctAnswer: 'B',
      explanation: 'A responsabilidade civil ambiental é objetiva sob a modalidade do risco integral. Ademais, conforme o STF (Tema 999), a pretensão de reparação do dano ambiental é imprescritível.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 3, topic: topics[0],
      statement: 'Assinale a alternativa que apresenta EXCLUSIVAMENTE instrumentos previstos no Art. 9º da Política Nacional do Meio Ambiente (Lei nº 6.938/1981):',
      options: [
        { id: 'A', text: 'Padrões de qualidade ambiental, Zoneamento Ambiental e Avaliação de Impactos Ambientais.' },
        { id: 'B', text: 'Usucapião especial urbano, Tombamento histórico e Desapropriação sancionatória.' },
        { id: 'C', text: 'Outorga onerosa do direito de construir, Estudo de Impacto de Vizinhança e IPTU progressivo.' },
        { id: 'D', text: 'Auditoria fiscal tributária, Inscrição na dívida ativa e Prisão em flagrante delito.' },
        { id: 'E', text: 'Cobrança pelo uso da água, Plano diretor municipal e Licença sanitária.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Art. 9º da Lei 6.938/81 prevê padrões de qualidade (I), zoneamento ambiental (II), AIA (III), licenciamento (IV), incentivos tecnológicos (V), criação de áreas protegidas (VI), SINIMA (VII), CTF (VIII), penalidades (IX), RQMA (X), garantia de dados (XI) e instrumentos econômicos (XII).',
      difficulty: 'Fácil', year: 2023
    },
    {
      id: 4, topic: topics[0],
      statement: 'Sobre a Lei Complementar nº 140/2011, que disciplina a cooperação federativa em matéria ambiental, é correto afirmar:',
      options: [
        { id: 'A', text: 'O licenciamento ambiental de um mesmo empreendimento deve ser realizado concomitantemente pela União, pelo Estado e pelo Município.' },
        { id: 'B', text: 'O licenciamento ambiental é conduzido por um único ente federativo, cabendo aos demais órgãos manifestação não vinculante.' },
        { id: 'C', text: 'Os Municípios não detêm competência para licenciar atividades com impacto ambiental restrito ao seu território.' },
        { id: 'D', text: 'A lavratura de auto de infração ambiental em caso de urgência é proibida aos órgãos que não emitiram a licença.' },
        { id: 'E', text: 'A União detém a competência privativa para licenciar todas as atividades industriais do país.' }
      ],
      correctAnswer: 'B',
      explanation: 'O Art. 13 da LC 140/2011 determina a unidade do licenciamento ambiental: o empreendimento é licenciado por um único ente federativo.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 5, topic: topics[0],
      statement: 'A Taxa de Controle e Fiscalização Ambiental (TCFA), prevista na Lei Federal nº 6.938/1981, tem como fato gerador:',
      options: [
        { id: 'A', text: 'O volume anual de efluentes tratados descarregados em corpos hídricos.' },
        { id: 'B', text: 'O exercício regular do poder de polícia pelo IBAMA para controle de atividades potencialmente poluidoras.' },
        { id: 'C', text: 'A receita operacional bruta das indústrias petroquímicas e mineradoras.' },
        { id: 'D', text: 'A área total em hectares desmatada mediante autorização florestal.' },
        { id: 'E', text: 'A emissão de dióxido de carbono acima da cota permitida no mercado de carbono.' }
      ],
      correctAnswer: 'B',
      explanation: 'Art. 17-B da Lei 6.938/81: o fato gerador da TCFA é o exercício regular do poder de polícia conferido ao IBAMA.',
      difficulty: 'Fácil', year: 2023
    },
    {
      id: 6, topic: topics[0],
      statement: 'O princípio que orienta a tomada de medidas preventivas imediatas diante da ameaça de danos graves ou irreversíveis, mesmo na ausência de certeza científica absoluta, denomina-se:',
      options: [
        { id: 'A', text: 'Princípio da Prevenção.' },
        { id: 'B', text: 'Princípio da Precaução.' },
        { id: 'C', text: 'Princípio do Poluidor-Pagador.' },
        { id: 'D', text: 'Princípio da Proibição do Retrocesso Ecológico.' },
        { id: 'E', text: 'Princípio da Participação Comunitária.' }
      ],
      correctAnswer: 'B',
      explanation: 'O Princípio da Precaução incide na incerteza científica (in dubio pro natura). A Prevenção incide perante riscos certos e comprovados.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 7, topic: topics[0],
      statement: 'Conforme a Lei nº 6.938/1981, a Servidão Ambiental consiste no instrumento pelo qual o proprietário rural:',
      options: [
        { id: 'A', text: 'Transfere compulsoriamente a propriedade de sua Reserva Legal para o domínio público da União.' },
        { id: 'B', text: 'Renuncia voluntariamente, em caráter permanente ou temporário, ao direito de uso, exploração ou supressão da vegetação nativa em área adicional.' },
        { id: 'C', text: 'Substitui a área de Preservação Permanente degradada por compensação financeira em dinheiro.' },
        { id: 'D', text: 'Autoriza a passagem de linhas de transmissão de energia elétrica em troca de isenção de ITR.' },
        { id: 'E', text: 'Permite a exploração mineral de subsolo mediante arrendamento comercial.' }
      ],
      correctAnswer: 'B',
      explanation: 'Art. 9º-A da Lei 6.938/81: servidão ambiental é a renúncia voluntária ao direito de exploração da vegetação em área adicional às APPs e Reserva Legal mínima.',
      difficulty: 'Médio', year: 2022
    },
    {
      id: 8, topic: topics[0],
      statement: 'No âmbito do SISNAMA, o órgão central com atribuição de planejar, coordenar e supervisionar a Política Nacional do Meio Ambiente é:',
      options: [
        { id: 'A', text: 'O Conselho Nacional do Meio Ambiente (CONAMA).' },
        { id: 'B', text: 'O Instituto Brasileiro do Meio Ambiente e dos Recursos Naturais Renováveis (IBAMA).' },
        { id: 'C', text: 'O Ministério do Meio Ambiente e Mudança do Clima (MMA).' },
        { id: 'D', text: 'O Instituto Chico Mendes de Conservação da Biodiversidade (ICMBio).' },
        { id: 'E', text: 'O Conselho de Governo da Presidência da República.' }
      ],
      correctAnswer: 'C',
      explanation: 'Art. 6º, III, da Lei 6.938/81: o Ministério do Meio Ambiente atua como órgão central do SISNAMA.',
      difficulty: 'Fácil', year: 2023
    },
    {
      id: 9, topic: topics[0],
      statement: 'A Lei nº 6.938/1981 define POLUIDOR como a pessoa física ou jurídica, de direito público ou privado, responsável:',
      options: [
        { id: 'A', text: 'Direta ou indiretamente, por atividade causadora de degradação ambiental.' },
        { id: 'B', text: 'Apenas diretamente e desde que comprovado seu dolo específico.' },
        { id: 'C', text: 'Exclusivamente quando autuada em flagrante por órgão policial.' },
        { id: 'D', text: 'Apenas em áreas de unidades de conservação de proteção integral.' },
        { id: 'E', text: 'Desde que condenada judicialmente por sentença transitada em julgado.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 3º, IV, da Lei 6.938/81: poluidor é a pessoa física ou jurídica, de direito público ou privado, responsável, direta ou indiretamente, por atividade causadora de degradação.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 10, topic: topics[0],
      statement: 'O Cadastro Técnico Federal de Atividades e Instrumentos de Defesa Ambiental (CTF/AIDA) é destinado ao registro obrigatório de:',
      options: [
        { id: 'A', text: 'Pessoas físicas ou jurídicas que se dedicam à consultoria técnica sobre problemas ecológicos e ambientais e à indústria de equipamentos de controle ambiental.' },
        { id: 'B', text: 'Veículos automotores que transportam cargas de produtos químicos perigosos.' },
        { id: 'C', text: 'Propriedades rurais que possuem excedente de Reserva Legal para fins de emissão de CRA.' },
        { id: 'D', text: 'Barragens de rejeitos de mineração de classe de dano potencial alto.' },
        { id: 'E', text: 'Fiscais ambientais municipais com poder de polícia administrativo.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 17, I, da Lei 6.938/81: CTF/AIDA registra consultores, técnicos e fabricantes de equipamentos de controle ambiental. O CTF/APP registra as atividades potencialmente poluidoras.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 11, topic: topics[0],
      statement: 'O princípio ambiental que determina que os custos associados à prevenção, mitigação e controle da poluição devem ser internalizados pelo empreendedor em sua atividade produtiva denomina-se:',
      options: [
        { id: 'A', text: 'Princípio do Usuário-Pagador.' },
        { id: 'B', text: 'Princípio do Poluidor-Pagador.' },
        { id: 'C', text: 'Princípio da Solidariedade Intergeracional.' },
        { id: 'D', text: 'Princípio da Proporcionalidade Estrita.' },
        { id: 'E', text: 'Princípio da Função Social da Posse.' }
      ],
      correctAnswer: 'B',
      explanation: 'O Princípio do Poluidor-Pagador visa evitar a socialização das perdas ecológicas e privatização dos lucros, exigindo que o poluidor suporte os custos de controle e mitigação.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 12, topic: topics[0],
      statement: 'A fixação de padrões de emissão de poluentes atmosféricos e de efluentes líquidos no Brasil é competência normativa primordial do:',
      options: [
        { id: 'A', text: 'CONAMA, por meio de Resoluções normativas.' },
        { id: 'B', text: 'Ministério da Saúde, por meio de portarias de vigilância epidemiológica.' },
        { id: 'C', text: 'Comitê de Bacia Hidrográfica correspondente ao corpo receptor.' },
        { id: 'D', text: 'Corpo de Bombeiros Militar do Estado.' },
        { id: 'E', text: 'Conselho Nacional de Recursos Hídricos (CNRH).' }
      ],
      correctAnswer: 'A',
      explanation: 'O CONAMA tem competência legal (Lei 6.938/81, Art. 8º) para deliberar sobre normas e padrões de controle da poluição (ex: CONAMA 357, 430, 491).',
      difficulty: 'Fácil', year: 2023
    },
    {
      id: 13, topic: topics[0],
      statement: 'O Zoneamento Ecológico-Econômico (ZEE) tem por diretriz fundamental:',
      options: [
        { id: 'A', text: 'A proibição absoluta de qualquer atividade agropecuária em território nacional.' },
        { id: 'B', text: 'A compatibilização do desenvolvimento socioeconômico com a conservação da biodiversidade e a capacidade de suporte dos ecossistemas.' },
        { id: 'C', text: 'A revogação de todas as licenças ambientais emitidas anteriormente à sua publicação.' },
        { id: 'D', text: 'A delimitação exclusiva de perímetros urbanos para expansão imobiliária.' },
        { id: 'E', text: 'A determinação de valores monetários para a cobrança pelo uso de recursos minerais.' }
      ],
      correctAnswer: 'B',
      explanation: 'O ZEE (Decreto 4.297/02) orienta o planejamento territorial integrando vulnerabilidade ambiental, potencialidades ecológicas e dinâmicas socioeconômicas.',
      difficulty: 'Médio', year: 2022
    },
    {
      id: 14, topic: topics[0],
      statement: 'Assinale a alternativa que indica uma competência exclusiva dos órgãos seccionais do SISNAMA:',
      options: [
        { id: 'A', text: 'Assessorar diretamente o Presidente da República na formulação da política externa ambiental.' },
        { id: 'B', text: 'Executar e fazer cumprir as diretrizes e normas ambientais no âmbito de seus respectivos territórios estaduais.' },
        { id: 'C', text: 'Licenciar usinas nucleares e bases aeroespaciais no território brasileiro.' },
        { id: 'D', text: 'Fixar as cotas nacionais de importação de substâncias destruidoras da camada de ozônio.' },
        { id: 'E', text: 'Criar tratados internacionais sobre mudanças climáticas e biodiversidade.' }
      ],
      correctAnswer: 'B',
      explanation: 'Art. 6º, V, da Lei 6.938/81: os órgãos seccionais são os órgãos estaduais responsáveis pela execução de programas, projetos e fiscalização ambiental no estado.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 15, topic: topics[0],
      statement: 'Nos termos da jurisprudência do Superior Tribunal de Justiça (Súmula 613/STJ), em matéria ambiental:',
      options: [
        { id: 'A', text: 'Não se admite a aplicação da teoria do fato consumado para legitimar ocupações ilícitas em áreas protegidas.' },
        { id: 'B', text: 'Admite-se amplamente o direito adquirido de poluir quando o empreendimento opera há mais de 10 anos.' },
        { id: 'C', text: 'A responsabilidade por dano ambiental transmite-se apenas mediante previsão expressa no contrato de compra e venda.' },
        { id: 'D', text: 'A obrigação de recuperar área de preservação permanente tem caráter pessoal, não acompanhando o imóvel.' },
        { id: 'E', text: 'O valor da multa administrativa substitui integralmente a obrigação de recuperar a área degradada.' }
      ],
      correctAnswer: 'A',
      explanation: 'Súmula 613 do STJ: "Não se admite a aplicação da teoria do fato consumado em tema de direito ambiental." As obrigações ambientais são propter rem (acompanham a coisa).',
      difficulty: 'Difícil', year: 2024
    }
  ];

  // Topic 2: Recursos Hídricos e Saneamento (16-30)
  const q_hidricos = [
    {
      id: 16, topic: topics[1],
      statement: 'A Lei Federal nº 9.433/1997 (Política Nacional de Recursos Hídricos - PNRH) estabelece fundamentos essenciais sobre a gestão da água no Brasil. Assinale a alternativa que apresenta um fundamento CORRETO:',
      options: [
        { id: 'A', text: 'A água é um bem de domínio privado, suscetível de apropriação definitiva por proprietários de terras ribeirinhas.' },
        { id: 'B', text: 'A água é um recurso natural limitado, dotado de valor econômico.' },
        { id: 'C', text: 'Em situações de escassez, o uso prioritário dos recursos hídricos é o abastecimento industrial e a irrigação agrícola.' },
        { id: 'D', text: 'A gestão dos recursos hídricos deve ser centralizada exclusivamente no Poder Executivo Federal.' },
        { id: 'E', text: 'A unidade territorial fundamental para a implementação da PNRH é o município.' }
      ],
      correctAnswer: 'B',
      explanation: 'Art. 1º da Lei 9.433/97: I - a água é bem de domínio público; II - recurso natural limitado, dotado de valor econômico; III - em escassez, prioridade para consumo humano e dessedentação de animais; IV - gestão deve proporcionar uso múltiplo; V - bacia hidrográfica é a unidade territorial de atuação.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 17, topic: topics[1],
      statement: 'Constitui instrumento de gestão da Política Nacional de Recursos Hídricos (Lei nº 9.433/1997):',
      options: [
        { id: 'A', text: 'A outorga dos direitos de uso de recursos hídricos.' },
        { id: 'B', text: 'O zoneamento ecológico-econômico industrial.' },
        { id: 'C', text: 'O estudo de impacto de vizinhança.' },
        { id: 'D', text: 'A certidão negativa de débitos ambientais.' },
        { id: 'E', text: 'O termo de ajustamento de conduta hidrográfico.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 5º da Lei 9.433/97: instrumentos da PNRH são: I - Planos de Recursos Hídricos; II - Enquadramento dos corpos de água em classes; III - Outorga de direito de uso; IV - Cobrança pelo uso; V - Compensação a municípios; VI - Sistema de Informações (SNIRH).',
      difficulty: 'Fácil', year: 2023
    },
    {
      id: 18, topic: topics[1],
      statement: 'De acordo com a Lei nº 9.433/1997, a outorga de direito de uso de recursos hídricos:',
      options: [
        { id: 'A', text: 'Implica a alienação parcial das águas públicas ao titular da outorga, conferindo-lhe propriedade definitiva.' },
        { id: 'B', text: 'Tem por objetivos assegurar o controle quantitativo e qualitativo dos usos da água e o efetivo exercício dos direitos de acesso à água.' },
        { id: 'C', text: 'É expedida em caráter perpétuo e irrevogável, não podendo ser suspensa nem mesmo em secas extremas.' },
        { id: 'D', text: 'É obrigatória para o uso de recursos hídricos destinados à satisfação das necessidades de pequenos núcleos rurais.' },
        { id: 'E', text: 'Substitui integralmente o processo de licenciamento ambiental do empreendimento.' }
      ],
      correctAnswer: 'B',
      explanation: 'Art. 11 da Lei 9.433/97: a outorga não aliena a água, mas concede direito de uso; tem por objetivo assegurar o controle quantitativo e qualitativo e o direito de acesso.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 19, topic: topics[1],
      statement: 'A Resolução CONAMA nº 357/2005 classifica as águas doces em cinco classes (Especial, 1, 2, 3 e 4). As águas doces que se destinam ao abastecimento para consumo humano após tratamento simplificado pertencem à:',
      options: [
        { id: 'A', text: 'Classe 4.' },
        { id: 'B', text: 'Classe 3.' },
        { id: 'C', text: 'Classe 2.' },
        { id: 'D', text: 'Classe 1.' },
        { id: 'E', text: 'Classe Especial (que dispensa qualquer forma de desinfecção).' }
      ],
      correctAnswer: 'D',
      explanation: 'Águas doces Classe 1: abastecimento para consumo humano após tratamento simplificado. Classe 2: abastecimento após tratamento convencional. Classe 3: abastecimento após tratamento convencional ou avançado. Classe 4: navegação e harmonia paisagística.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 20, topic: topics[1],
      statement: 'Conforme a Resolução CONAMA nº 430/2011, que dispõe sobre condições e padrões de lançamento de efluentes, o efluente de qualquer fonte poluidora somente poderá ser lançado em corpo receptor se cumprir certas condições. Dentre elas, o pH do efluente lançado deve estar na faixa de:',
      options: [
        { id: 'A', text: '1,0 a 4,0.' },
        { id: 'B', text: '3,0 a 6,0.' },
        { id: 'C', text: '5,0 a 9,0.' },
        { id: 'D', text: '8,0 a 12,0.' },
        { id: 'E', text: '6,5 a 7,5 obrigatoriamente.' }
      ],
      correctAnswer: 'C',
      explanation: 'Art. 16, I, da Resolução CONAMA nº 430/2011: padrão de lançamento de efluentes exige pH entre 5,0 e 9,0.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 21, topic: topics[1],
      statement: 'O Marco Legal do Saneamento Básico (Lei Federal nº 11.445/2007, atualizada pela Lei nº 14.026/2020) fixou como metas de universalização o atendimento de:',
      options: [
        { id: 'A', text: '80% da população com água potável e 70% com esgoto até 2025.' },
        { id: 'B', text: '99% da população com água potável e 90% com coleta e tratamento de esgotos até 31 de dezembro de 2033.' },
        { id: 'C', text: '100% de água e esgoto em todas as capitais até 2028, sem metas para cidades do interior.' },
        { id: 'D', text: '90% de água potável e 50% de esgotos tratados até 2040.' },
        { id: 'E', text: 'Universalização imediata no prazo improrrogável de 24 meses contados da publicação da lei.' }
      ],
      correctAnswer: 'B',
      explanation: 'Art. 11-B da Lei 11.445/07 (alterada pela Lei 14.026/20): contratos devem prever metas de 99% para água potável e 90% para coleta e tratamento de esgotos até 31 de dezembro de 2033.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 22, topic: topics[1],
      statement: 'Na curva de autodepuração de corpos d\'água receptores de matéria orgânica biodegradável (modelo de Streeter-Phelps), o ponto onde a concentração de Oxigênio Dissolvido (OD) atinge o valor mínimo denomina-se:',
      options: [
        { id: 'A', text: 'Zona de águas limpas.' },
        { id: 'B', text: 'Ponto crítico de déficit de oxigênio.' },
        { id: 'C', text: 'Ponto de inflexão anaeróbia.' },
        { id: 'D', text: 'Taxa máxima de reaeração superficial.' },
        { id: 'E', text: 'Zona de recuperação eutrófica.' }
      ],
      correctAnswer: 'B',
      explanation: 'No modelo de Streeter-Phelps, a taxa de desoxigenação (consumo de OD pela oxidação da matéria orgânica) inicialmente supera a taxa de reaeração, gerando o ponto crítico (tempo crítico tc e déficit crítico Dc), onde o OD atinge o mínimo.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 23, topic: topics[1],
      statement: 'Os Comitês de Bacia Hidrográfica, criados pela Lei nº 9.433/1997 como instâncias colegiadas do SINGREH, têm como atribuições principais:',
      options: [
        { id: 'A', text: 'Aprovar o Plano de Recursos Hídricos da bacia e propor ao Conselho respectivo os valores a serem cobrados pelo uso da água.' },
        { id: 'B', text: 'Construir diretamente barragens e operar sistemas públicos de saneamento municipal.' },
        { id: 'C', text: 'Julgar recursos de crimes ambientais em instância recursal única.' },
        { id: 'D', text: 'Emitir alvarás de funcionamento para indústrias petroquímicas.' },
        { id: 'E', text: 'Arrecadar diretamente os impostos estaduais sobre circulação de mercadorias.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 38 da Lei 9.433/97: compete aos Comitês de Bacia promover o debate, arbitrar conflitos em 1ª instância, aprovar o Plano de Recursos Hídricos e propor mecanismos e valores da cobrança pelo uso da água.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 24, topic: topics[1],
      statement: 'A Agência Nacional de Águas e Saneamento Básico (ANA), com as alterações introduzidas pela Lei nº 14.026/2020, passou a ter como nova atribuição regulatória:',
      options: [
        { id: 'A', text: 'Editar normas de referência para a regulação dos serviços públicos de saneamento básico em todo o território nacional.' },
        { id: 'B', text: 'Fixar diretamente a tarifa de água cobrada nas contas residenciais de todos os municípios do país.' },
        { id: 'C', text: 'Substituir as agências reguladoras estaduais e municipais de saneamento.' },
        { id: 'D', text: 'Operar as estações de tratamento de água e esgoto das capitais.' },
        { id: 'E', text: 'Conceder alvarás de construção civil em áreas urbanas consolidadas.' }
      ],
      correctAnswer: 'A',
      explanation: 'Com o novo marco legal, a ANA assumiu a competência de instituir normas de referência regulatórias para o setor de saneamento básico (padrões de qualidade, regulação tarifária, metas de universalização).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 25, topic: topics[1],
      statement: 'O processo no qual um corpo hídrico recebe aporte excessivo de nutrientes (principalmente Nitrogênio e Fósforo), provocando proliferação descontrolada de algas e cianobactérias, redução da transparência e eventual depleção de oxigênio dissolvido, denomina-se:',
      options: [
        { id: 'A', text: 'Acidificação.' },
        { id: 'B', text: 'Eutrofização.' },
        { id: 'C', text: 'Salinização.' },
        { id: 'D', text: 'Bioacumulação.' },
        { id: 'E', text: 'Magnificação trófica.' }
      ],
      correctAnswer: 'B',
      explanation: 'A eutrofização é o enriquecimento de águas por nutrientes (N e P), estimulando o crescimento maciço de fitoplâncton/macrófitas e deteriorando a qualidade da água.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 26, topic: topics[1],
      statement: 'Na hidrologia aplicada, o Método Racional (Q = C · I · A / 360) é amplamente empregado no dimensionamento de microdrenagem pluvial. O coeficiente "C" nessa equação representa:',
      options: [
        { id: 'A', text: 'A condutividade hidráulica saturada do aquífero freático em m/s.' },
        { id: 'B', text: 'O coeficiente de escoamento superficial (runoff), que reflete a fração da precipitação que se transforma em vazão superficial.' },
        { id: 'C', text: 'A capacidade de campo do solo em volume percentual.' },
        { id: 'D', text: 'O coeficiente de rugosidade de Manning da tubulação.' },
        { id: 'E', text: 'A declividade média do canal principal em metros por quilômetro.' }
      ],
      correctAnswer: 'B',
      explanation: 'O coeficiente C (runoff) é adimensional (varia de 0 a 1) e depende da permeabilidade, cobertura vegetal, tipo de solo e declividade da bacia hidrográfica.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 27, topic: topics[1],
      statement: 'Em estudos hidrológicos de bacias, o Tempo de Concentração (tc) é definido como:',
      options: [
        { id: 'A', text: 'O tempo decorrido entre o pico de chuva e o início do escoamento superficial.' },
        { id: 'B', text: 'O tempo necessário para que toda a bacia hidrográfica contribua simultaneamente para a vazão na seção de controle (exutório).' },
        { id: 'C', text: 'A duração total da tempestade com período de retorno de 100 anos.' },
        { id: 'D', text: 'O intervalo médio de retorno entre duas cheias consecutivas de mesma magnitude.' },
        { id: 'E', text: 'O tempo de detenção hidráulica do efluente em um lago artificial.' }
      ],
      correctAnswer: 'B',
      explanation: 'Tempo de concentração (tc) é o tempo que a gota de chuva caída no ponto hidraulicamente mais distante leva para alcançar o exutório da bacia.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 28, topic: topics[1],
      statement: 'A Cobrança pelo Uso de Recursos Hídricos, nos termos da Lei nº 9.433/1997, tem como objetivos:',
      options: [
        { id: 'A', text: 'Reconhecer a água como bem econômico, incentivar a racionalização de seu uso e obter recursos financeiros para financiamento dos programas do Plano de Recursos Hídricos da bacia.' },
        { id: 'B', text: 'Punir criminalmente os usuários que consumirem mais de 100 m³ diários de água.' },
        { id: 'C', text: 'Equiparar a tarifa de água ao imposto sobre valor agregado de âmbito federal.' },
        { id: 'D', text: 'Privatizar a gestão dos aquíferos subterrâneos e rios transfronteiriços.' },
        { id: 'E', text: 'Cobrir integralmente o déficit previdenciário dos estados.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 19 da Lei 9.433/97: a cobrança objetiva dar ao usuário indicação do real valor da água, incentivar a racionalização e arrecadar recursos para investimento na própria bacia.',
      difficulty: 'Fácil', year: 2023
    },
    {
      id: 29, topic: topics[1],
      statement: 'Segundo a Resolução CONAMA nº 357/2005, o lançamento de efluentes tratados em corpos de água doce NÃO poderá elevar a temperatura do corpo receptor em mais de:',
      options: [
        { id: 'A', text: '0,5 ºC.' },
        { id: 'B', text: '3 ºC acima da temperatura natural, nem ultrapassar 40 ºC.' },
        { id: 'C', text: '10 ºC em qualquer estação do ano.' },
        { id: 'D', text: '15 ºC desde que haja aeração mecânica instalada.' },
        { id: 'E', text: 'Não há limite térmico estabelecido na resolução.' }
      ],
      correctAnswer: 'B',
      explanation: 'Art. 34 da Resolução CONAMA 430/11 / 357/05: efluentes não devem elevar a temperatura do corpo receptor em mais de 3 ºC (com limite máximo de 40 ºC).',
      difficulty: 'Difícil', year: 2022
    },
    {
      id: 30, topic: topics[1],
      statement: 'A Demanda Bioquímica de Oxigênio (DBO5,20) é um parâmetro fundamental de caracterização de águas e efluentes que quantifica:',
      options: [
        { id: 'A', text: 'A quantidade total de oxigênio necessária para oxidar quimicamente todos os compostos inorgânicos com dicromato de potássio.' },
        { id: 'B', text: 'A quantidade de oxigênio molecular consumida por microrganismos aeróbios para estabilizar a matéria orgânica biodegradável durante 5 dias a 20 ºC.' },
        { id: 'C', text: 'O teor de oxigênio dissolvido imediatamente disponível na água para a respiração dos peixes.' },
        { id: 'D', text: 'A concentração de carbono orgânico total (COT) retida em membrana de 0,45 µm.' },
        { id: 'E', text: 'A quantidade de cloro residual livre presente na rede de distribuição de água.' }
      ],
      correctAnswer: 'B',
      explanation: 'A DBO5,20 mede o oxigênio consumido por microrganismos aeróbios na degradação biológica da matéria orgânica em 5 dias a 20 ºC.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 3: Tratamento de Água (ETA) (31-45)
  const q_eta = [
    {
      id: 31, topic: topics[2],
      statement: 'Na tecnologia de tratamento de água em uma ETA de ciclo convencional, a sequência correta e cronológica das operações unitárias é:',
      options: [
        { id: 'A', text: 'Filtração -> Floculação -> Coagulação -> Decantação -> Desinfecção.' },
        { id: 'B', text: 'Coagulação -> Floculação -> Decantação -> Filtração -> Desinfecção / Fluoretação.' },
        { id: 'C', text: 'Decantação -> Coagulação -> Filtração -> Floculação -> Neutralização.' },
        { id: 'D', text: 'Desinfecção -> Filtração -> Coagulação -> Floculação -> Decantação.' },
        { id: 'E', text: 'Floculação -> Filtração -> Decantação -> Coagulação -> Correção de pH.' }
      ],
      correctAnswer: 'B',
      explanation: 'A sequência clássica do ciclo completo convencional é: Mistura Rápida (Coagulação) -> Mistura Lenta (Floculação) -> Decantação (Sedimentação) -> Filtração -> Desinfecção, Fluoretação e Correção final de pH.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 32, topic: topics[2],
      statement: 'A etapa de COAGULAÇÃO no tratamento de água tem como objetivo primordial:',
      options: [
        { id: 'A', text: 'Remover bactérias patogênicas por ação oxidante bactericida do cloro gasoso.' },
        { id: 'B', text: 'Desestabilizar as partículas coloidais em suspensão (que possuem cargas predominantemente negativas), reduzindo o potencial Zeta por meio da adição de coagulantes químicos sob agitação rápida e intensa.' },
        { id: 'C', text: 'Promover a sedimentação por gravidade dos flocos já formados em escoamento laminar.' },
        { id: 'D', text: 'Reter partículas microscópicas através do leito filtrante de areia e antracito.' },
        { id: 'E', text: 'Adicionar flúor para prevenção da cárie dentária na população consumidora.' }
      ],
      correctAnswer: 'B',
      explanation: 'A coagulação atua na desestabilização de coloides (neutralização de cargas eletrostáticas / dupla camada elétrica) mediante gradiente de velocidade alto (mistura rápida) com coagulantes como Al2(SO4)3 ou FeCl3.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 33, topic: topics[2],
      statement: 'Assinale a alternativa que indica o coagulante químico MAIS amplamente utilizado nas ETAs brasileiras, que opera em faixa ótima de pH entre 6,0 e 7,5:',
      options: [
        { id: 'A', text: 'Sulfato de Alumínio [Al2(SO4)3·14H2O].' },
        { id: 'B', text: 'Permanganato de Potássio [KMnO4].' },
        { id: 'C', text: 'Hipoclorito de Sódio [NaClO].' },
        { id: 'D', text: 'Fluossilicato de Sódio [Na2SiF6].' },
        { id: 'E', text: 'Carvão ativado pulverizado (CAP).' }
      ],
      correctAnswer: 'A',
      explanation: 'O Sulfato de Alumínio é o sal metálico trivalente mais empregado no Brasil devido ao custo-benefício e excelente eficiência na faixa de pH 6,0 a 7,5.',
      difficulty: 'Fácil', year: 2023
    },
    {
      id: 34, topic: topics[2],
      statement: 'O ensaio de laboratório padronizado utilizado em Estações de Tratamento de Água para determinar a dosagem ótima de coagulante, pH de coagulação e parâmetros de floculação denomina-se:',
      options: [
        { id: 'A', text: 'Ensaio de Proctor Normal.' },
        { id: 'B', text: 'Jar Test (Ensaio de Coagulação/Floculação em múltiplos reatores).' },
        { id: 'C', text: 'Ensaio de Demanda Bioquímica de Oxigênio (DBO).' },
        { id: 'D', text: 'Ensaio de Cisalhamento Direto.' },
        { id: 'E', text: 'Ensaio de Peneiramento Granulométrico NBR 7181.' }
      ],
      correctAnswer: 'B',
      explanation: 'O Jar Test (teste de jarros) simula em escala de bancada a mistura rápida, mistura lenta e sedimentação para encontrar a dosagem ideal de coagulante e polímeros.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 35, topic: topics[2],
      statement: 'Na filtração rápida de água com leito duplo, a combinação usual de materiais filtrantes dispostos de cima para baixo é:',
      options: [
        { id: 'A', text: 'Areia fina no topo e cascalho grosso na base, sem outros materiais.' },
        { id: 'B', text: 'Antracito (menor densidade, maior granulometria) na camada superior e Areia (maior densidade, menor granulometria) na camada inferior.' },
        { id: 'C', text: 'Areia na camada superior e Antracito na camada inferior.' },
        { id: 'D', text: 'Carvão vegetal comum no topo e brita zero na base.' },
        { id: 'E', text: 'Geomembrana de PEAD no topo e geotêxtil tecido na base.' }
      ],
      correctAnswer: 'B',
      explanation: 'O leito duplo antracito/areia aproveita a menor densidade e maior tamanho do grão de antracito, permitindo que a água passe primeiro pelo antracito (retenção de flocos maiores) e depois pela areia (polimento), promovendo filtração em profundidade.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 36, topic: topics[2],
      statement: 'A Portaria GM/MS nº 888/2021 do Ministério da Saúde estabelece os procedimentos de controle e vigilância da qualidade da água para consumo humano. O valor máximo permitido (VMP) para a TURBIDEZ na saída do tratamento (água filtrada) em ETAs com filtração rápida é de:',
      options: [
        { id: 'A', text: '0,5 uT (em 95% das amostras mensais) e 1,0 uT em qualquer amostra.' },
        { id: 'B', text: '5,0 uT em qualquer ponto.' },
        { id: 'C', text: '15,0 uT no cavalete do consumidor.' },
        { id: 'D', text: '50,0 uT na saída dos decantadores.' },
        { id: 'E', text: 'Zero absoluto (0,00 uT) obrigatoriamente.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Portaria GM/MS 888/2021 exige padrão de turbidez no efluente filtrado de 0,5 uT (em 95% das amostras) e máximo de 1,0 uT para assegurar a remoção de oocistos de Cryptosporidium e cistos de Giardia.',
      difficulty: 'Difícil', year: 2024
    },
    {
      id: 37, topic: topics[2],
      statement: 'A cloração da água de abastecimento gera espécies de cloro livre com poder desinfetante. Dentre elas, a espécie química com MAIOR poder bactericida e virucida em meio aquoso é o:',
      options: [
        { id: 'A', text: 'Íon Hipoclorito (OCl-).' },
        { id: 'B', text: 'Ácido Hipocloroso (HOCl).' },
        { id: 'C', text: 'Íon Cloreto (Cl-).' },
        { id: 'D', text: 'Gás Clorofórmio (CHCl3).' },
        { id: 'E', text: 'Monocloramina (NH2Cl).' }
      ],
      correctAnswer: 'B',
      explanation: 'O Ácido Hipocloroso (HOCl) não tem carga elétrica e atravessa a membrana bacteriana até 80 a 100 vezes mais rápido que o íon hipoclorito (OCl-), sendo predominante em pH ácido a neutro (< 7,5).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 38, topic: topics[2],
      statement: 'A formação de subprodutos indesejáveis da desinfecção (DBPs), como os Tri-halometanos (THMs), ocorre na água tratada principalmente pela reação do cloro livre com:',
      options: [
        { id: 'A', text: 'Matéria orgânica natural precursora (ácidos húmicos e fúlvicos).' },
        { id: 'B', text: 'Íons fluoreto adicionados na fluoretação.' },
        { id: 'C', text: 'Sulfato de cálcio dissolvido.' },
        { id: 'D', text: 'Microplásticos suspensos.' },
        { id: 'E', text: 'Oxigênio dissolvido gasoso.' }
      ],
      correctAnswer: 'A',
      explanation: 'Os THMs (como clorofórmio e bromodiclorometano) são formados quando o cloro reage com substâncias húmicas e fúlvicas (matéria orgânica precursora).',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 39, topic: topics[2],
      statement: 'A tecnologia de FLOTAÇÃO POR AR DISSOLVIDO (FAD) é especialmente recomendada no tratamento de água bruta em substituição à decantação convencional quando:',
      options: [
        { id: 'A', text: 'A água bruta apresenta alta turbidez inorgânica com partículas pesadas de areia.' },
        { id: 'B', text: 'A água bruta apresenta baixa turbidez, cor elevada e alta concentração de algas e cianobactérias com baixa densidade.' },
        { id: 'C', text: 'A vazão a ser tratada é estritamente inferior a 1 litro por segundo.' },
        { id: 'D', text: 'O coagulante utilizado é exclusivamente cloreto de sódio.' },
        { id: 'E', text: 'A água bruta possui dureza cálcica extremamente elevada (> 500 mg/L).' }
      ],
      correctAnswer: 'B',
      explanation: 'A flotação por ar dissolvido é altamente eficaz para separar partículas e flocos leves com densidade próxima à da água, como algas e cor verdadeira em águas de mananciais eutrofizados.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 40, topic: topics[2],
      statement: 'O fenômeno hidráulico em filtros rápidos de areia que ocorre quando a perda de carga acumulada no leito filtrante torna a pressão interna inferior à pressão atmosférica, liberando bolhas de ar dissolvido que bloqueiam o escoamento, denomina-se:',
      options: [
        { id: 'A', text: 'Cavitação centrífuga.' },
        { id: 'B', text: 'Pressão negativa (colmatação com desprendimento de ar).' },
        { id: 'C', text: 'Transiente hidráulico de Golpe de Aríete.' },
        { id: 'D', text: 'Filtração em fluxo cruzado.' },
        { id: 'E', text: 'Expansão fluidizada anômala.' }
      ],
      correctAnswer: 'B',
      explanation: 'A pressão negativa ocorre no interior do meio filtrante quando a perda de carga supera a carga hidráulica disponível, liberando gases que provocam perda de eficiência e ruptura do leito.',
      difficulty: 'Difícil', year: 2023
    },
    {
      id: 41, topic: topics[2],
      statement: 'Para garantir a proteção microbiológica contínua na rede de distribuição de água de abastecimento, a Portaria GM/MS nº 888/2021 exige a manutenção de um teor residual mínimo de cloro livre de:',
      options: [
        { id: 'A', text: '0,01 mg/L.' },
        { id: 'B', text: '0,2 mg/L em qualquer ponto da rede de distribuição.' },
        { id: 'C', text: '2,0 mg/L em todos os pontos.' },
        { id: 'D', text: '5,0 mg/L na caixa d\'água residencial.' },
        { id: 'E', text: 'Não há exigência de cloro residual na rede.' }
      ],
      correctAnswer: 'B',
      explanation: 'É obrigatória a manutenção de no mínimo 0,2 mg/L de cloro residual livre (ou 2,0 mg/L de cloro residual combinado) em qualquer ponto da rede de distribuição para garantir efeito residual desinfetante.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 42, topic: topics[2],
      statement: 'A determinação da DUREZA TOTAL da água avalia a concentração de sais dissolvidos de cátions polivalentes, representada principalmente por:',
      options: [
        { id: 'A', text: 'Sódio (Na+) e Potássio (K+).' },
        { id: 'B', text: 'Cálcio (Ca2+) e Magnésio (Mg2+).' },
        { id: 'C', text: 'Ferro (Fe2+) e Manganês (Mn2+) exclusivamente.' },
        { id: 'D', text: 'Cloreto (Cl-) e Fluoreto (F-).' },
        { id: 'E', text: 'Nitrito (NO2-) e Nitrato (NO3-).' }
      ],
      correctAnswer: 'B',
      explanation: 'Dureza da água é a medida da capacidade da água de precipitar sabão, sendo decorrente essencialmente das concentrações de íons Cálcio (Ca2+) e Magnésio (Mg2+), expressa em mg/L de CaCO3.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 43, topic: topics[2],
      statement: 'A técnica de abrandamento de água dura que utiliza resinas trocadoras de íons substitui os íons de Ca2+ e Mg2+ presentes na água por íons de:',
      options: [
        { id: 'A', text: 'Chumbo (Pb2+).' },
        { id: 'B', text: 'Sódio (Na+) ou Hidrogênio (H+).' },
        { id: 'C', text: 'Alumínio (Al3+).' },
        { id: 'D', text: 'Mercúrio (Hg2+).' },
        { id: 'E', text: 'Arsênio (As3+).' }
      ],
      correctAnswer: 'B',
      explanation: 'No abrandamento por resina catiônica em ciclo sódico, os íons divalentes Ca2+ e Mg2+ são retidos na matriz da resina e substituídos estequiometricamente por íons Na+ inócuos.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 44, topic: topics[2],
      statement: 'A unidade de mistura rápida de uma ETA que utiliza a turbulência gerada pela perda de energia hidráulica na passagem da água por um ressalto hidráulico denomina-se:',
      options: [
        { id: 'A', text: 'Calha Parshall.' },
        { id: 'B', text: 'Floculador de palhetas mecanizado.' },
        { id: 'C', text: 'Decantador de placas paralelas.' },
        { id: 'D', text: 'Câmara de carga estática.' },
        { id: 'E', text: 'Desarenador de fluxo helicoidal.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Calha Parshall atua simultaneamente como medidor de vazão em canal aberto e misturador rápido hidráulico devido ao ressalto hidráulico na garganta/seção divergente.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 45, topic: topics[2],
      statement: 'O composto químico adicionado à água potável no processo de fluoretação para prevenção de cáries, fornecido na forma líquida de fácil aplicação dosadora, é o:',
      options: [
        { id: 'A', text: 'Ácido Fluossilícico (H2SiF6).' },
        { id: 'B', text: 'Ácido Clorídrico (HCl).' },
        { id: 'C', text: 'Sulfato Ferroso (FeSO4).' },
        { id: 'D', text: 'Hidróxido de Sódio (NaOH).' },
        { id: 'E', text: 'Hipoclorito de Cálcio [Ca(ClO)2].' }
      ],
      correctAnswer: 'A',
      explanation: 'O ácido fluossilícico (H2SiF6) é o produto químico líquido mais utilizado para a fluoretação de águas de abastecimento no Brasil.',
      difficulty: 'Médio', year: 2023
    }
  ];

  // Topic 4: Tratamento de Efluentes (ETE) (46-60)
  const q_ete = [
    {
      id: 46, topic: topics[3],
      statement: 'Em uma Estação de Tratamento de Esgotos (ETE), as operações que compõem o TRATAMENTO PRELIMINAR têm por finalidade primordial:',
      options: [
        { id: 'A', text: 'Oxidar compostos orgânicos solúveis por aeração forçada com difusores de bolhas finas.' },
        { id: 'B', text: 'Remover sólidos grosseiros (por gradeamento) e areia/sólidos minerais pesados (por desarenação) para proteger bombas e equipamentos subsequentes.' },
        { id: 'C', text: 'Remover nutrientes como fósforo e nitrogênio por precipitação química.' },
        { id: 'D', text: 'Desidratar o lodo biológico secundário em filtro prensa.' },
        { id: 'E', text: 'Desinfectar o efluente final com radiação ultravioleta.' }
      ],
      correctAnswer: 'B',
      explanation: 'O tratamento preliminar (grades finas/médias/grosseiras, desarenadores e caixas de gordura) visa reter sólidos grosseiros e areia, protegendo tubulações e equipamentos mecânicos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 47, topic: topics[3],
      statement: 'O processo de LODOS ATIVADOS na modalidade Aeração Prolongada caracteriza-se por:',
      options: [
        { id: 'A', text: 'Baixa idade do lodo (1 a 3 dias) e elevada produção diária de biomassa.' },
        { id: 'B', text: 'Tempo de detenção hidráulica longo (16 a 24 horas), alta idade do lodo (18 a 30 dias), baixa relação Alimento/Microrganismo (F/M) e digestão aeróbia do lodo no próprio reator aeróbio.' },
        { id: 'C', text: 'Dispensa completa do decantador secundário e de recirculação de lodo.' },
        { id: 'D', text: 'Operação estritamente anaeróbia em temperatura de 55 ºC (faixa termofílica).' },
        { id: 'E', text: 'Remoção exclusiva de metais pesados por quelação sintética.' }
      ],
      correctAnswer: 'B',
      explanation: 'Na aeração prolongada, o lodo permanece no reator tempo suficiente para mineralizar a matéria orgânica e estabilizar a própria biomassa (auto-oxidação/respiração endógena).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 48, topic: topics[3],
      statement: 'O Reator Anaeróbio de Fluxo Ascendente e Manta de Lodo (UASB - Upflow Anaerobic Sludge Blanket) destaca-se no saneamento brasileiro. Assinale a alternativa que apresenta uma vantagem do reator UASB frente a sistemas aeróbios convencionais:',
      options: [
        { id: 'A', text: 'Dispensa completa de tratamento pós-reator para remoção de DBO e patógenos.' },
        { id: 'B', text: 'Baixo consumo de energia elétrica, menor produção de lodo biológico, boa desidratabilidade do lodo e geração de biogás (metano).' },
        { id: 'C', text: 'Altíssima eficiência na remoção de nitrogênio amoniacal e fósforo sem necessidade de polimento.' },
        { id: 'D', text: 'Inexistência de odores em qualquer condição de sobrecarga orgânica.' },
        { id: 'E', text: 'Tempo de partida imediato sem necessidade de inoculação.' }
      ],
      correctAnswer: 'B',
      explanation: 'Reatores UASB operam sem aeração mecânica (baixo consumo de energia), produzem cerca de 1/3 do lodo de sistemas aeróbios, geram biogás rico em metano (CH4) e ocupam área compacta.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 49, topic: topics[3],
      statement: 'Na digestão anaeróbia de efluentes em reatores biológicos, as fases bioquímicas de degradação da matéria orgânica ocorrem na seguinte sequência sequencial:',
      options: [
        { id: 'A', text: 'Metanogênese -> Hidrólise -> Acidogênese -> Acetogênese.' },
        { id: 'B', text: 'Hidrólise -> Acidogênese -> Acetogênese -> Metanogênese.' },
        { id: 'C', text: 'Acetogênese -> Metanogênese -> Hidrólise -> Nitrificação.' },
        { id: 'D', text: 'Desnitrificação -> Acidogênese -> Sulfatoredutora -> Lise.' },
        { id: 'E', text: 'Metanogênese -> Desnitrificação -> Floculação -> Decantação.' }
      ],
      correctAnswer: 'B',
      explanation: 'A digestão anaeróbia ocorre em 4 fases: 1) Hidrólise (polímeros complexos em monômeros); 2) Acidogênese (ácidos orgânicos e álcoois); 3) Acetogênese (acetato, H2 e CO2); 4) Metanogênese (produção de metano e CO2).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 50, topic: topics[3],
      statement: 'O processo biológico de NITRIFICAÇÃO em estações de tratamento de efluentes compreende a oxidação do nitrogênio amoniacal em duas etapas consecutivas coordenadas por bactérias autotróficas. A conversão de Amônia (NH4+) a Nitrito (NO2-) e posteriormente de Nitrito a Nitrato (NO3-) é realizada, respectivamente, por:',
      options: [
        { id: 'A', text: 'Bactérias Nitrossolubilizadoras e Algas Clorofíceas.' },
        { id: 'B', text: 'Bactérias do gênero Nitrosomonas e bactérias do gênero Nitrobacter.' },
        { id: 'C', text: 'Fungos filamentosos e Protozoários ciliados.' },
        { id: 'D', text: 'Bactérias Metanogênicas e Clostridium perfringens.' },
        { id: 'E', text: 'Escherichia coli e Pseudomonas aeruginosa.' }
      ],
      correctAnswer: 'B',
      explanation: 'A nitrificação é aeróbia: 1) Nitrosação (NH4+ -> NO2-) por Nitrosomonas; 2) Nitratação (NO2- -> NO3-) por Nitrobacter (ou Nitrospira).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 51, topic: topics[3],
      statement: 'O processo biológico de DESNITRIFICAÇÃO, que converte o Nitrato (NO3-) em gás Nitrogênio elementar (N2) liberado para a atmosfera, ocorre em ambiente:',
      options: [
        { id: 'A', text: 'Aeróbio saturado de oxigênio dissolvido (> 4,0 mg/L).' },
        { id: 'B', text: 'Anóxico (ausência de oxigênio livre, com presença de nitrato como aceptor de elétrons e disponibilidade de carbono orgânico).' },
        { id: 'C', text: 'Estritamente aerófilo sob radiação gama intensa.' },
        { id: 'D', text: 'Hiperoxigenado sob pressão hidrostática de 10 atmosferas.' },
        { id: 'E', text: 'Ácido extremo com pH inferior a 2,0.' }
      ],
      correctAnswer: 'B',
      explanation: 'A desnitrificação biológica é realizada por bactérias heterotróficas facultativas em condições anóxicas (sem O2 livre, usando o nitrato como aceptor final de elétrons).',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 52, topic: topics[3],
      statement: 'Em sistemas de lodos ativados, a presença excessiva de bactérias filamentosas que impede a sedimentação adequada da biomassa no decantador secundário, gerando lodo com alto índice volumétrico (IVL > 150 mL/g) e perda de sólidos no efluente final, é conhecida como:',
      options: [
        { id: 'A', text: 'Bulking Filamentoso (Entumescimento do lodo).' },
        { id: 'B', text: 'Desnitrificação espontânea ascendente (Rising sludge).' },
        { id: 'C', text: 'Pin-point floc.' },
        { id: 'D', text: 'Digestão facultativa.' },
        { id: 'E', text: 'Efeito Joule biológico.' }
      ],
      correctAnswer: 'A',
      explanation: 'O intumescimento ou bulking filamentoso é causado pelo crescimento descontrolado de microrganismos filamentosos devido a baixo OD, baixa relação F/M, deficiência de nutrientes ou choque de carga.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 53, topic: topics[3],
      statement: 'Nas lagoas de estabilização de esgotos, as LAGOA FACULTATIVAS caracterizam-se por apresentar três zonas distintas de atividade biológica:',
      options: [
        { id: 'A', text: 'Zona aeróbia superficial (simbiose entre algas e bactérias), zona facultativa intermediária e zona anaeróbia de fundo (lodo sedimentado).' },
        { id: 'B', text: 'Zona ultrafiltrante, zona de osmose reversa e zona eletrolítica.' },
        { id: 'C', text: 'Zona térmica, zona de combustão e zona de pirólise.' },
        { id: 'D', text: 'Três camadas exclusivamente anaeróbias sem presença de algas.' },
        { id: 'E', text: 'Zona de flotação ácida, zona salina e zona alcalina.' }
      ],
      correctAnswer: 'A',
      explanation: 'Nas lagoas facultativas, a superfície é aeróbia (as algas produzem O2 via fotossíntese e as bactérias produzem CO2), a região intermediária é facultativa e o fundo é anaeróbio.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 54, topic: topics[3],
      statement: 'A principal função de uma LAGOA DE MATURAÇÃO instalada após lagoas facultativas ou reatores anaeróbios é:',
      options: [
        { id: 'A', text: 'Remover areia e brita mineral.' },
        { id: 'B', text: 'Promover a remoção expressiva de patógenos (coliformes termotolerantes, vírus e cistos/ovos de helmintos) por ação da radiação solar UV, pH elevado e predação.' },
        { id: 'C', text: 'Aquecer a água para lançamento em rios tropicais.' },
        { id: 'D', text: 'Concentrar o lodo primário para incineração.' },
        { id: 'E', text: 'Adicionar nitrogênio amoniacal para enriquecimento agrícola.' }
      ],
      correctAnswer: 'B',
      explanation: 'As lagoas de maturação são rasas (0,8 a 1,5 m), permitindo alta penetração de radiação UV e desinfecção natural altamente eficiente contra patógenos.',
      difficulty: 'Fácil', year: 2023
    },
    {
      id: 55, topic: topics[3],
      statement: 'O parâmetro Relação Alimento/Microrganismo (relação F/M), expresso em kg DBO / (kg SSV · dia), mede:',
      options: [
        { id: 'A', text: 'A taxa diária de matéria orgânica aplicada em relação à biomassa ativa presente no reator biológico.' },
        { id: 'B', text: 'A quantidade de cloro necessária para inativar cistos de protozoários.' },
        { id: 'C', text: 'O volume de esgoto tratado por habitante equivalente em 24 horas.' },
        { id: 'D', text: 'O teor de oxigênio consumido na nitrificação total da amônia.' },
        { id: 'E', text: 'O peso de areia retida no desarenador longitudinal.' }
      ],
      correctAnswer: 'A',
      explanation: 'A relação F/M (Food to Microorganisms) correlaciona a carga de DBO afluente com a massa de sólidos suspensos voláteis (SSV) no tanque de aeração.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 56, topic: topics[3],
      statement: 'A remoção química de FÓSFORO em efluentes é rotineiramente realizada pela dosagem de coagulantes minerais que promovem a precipitação do fosfato insolúvel. Os sais mais comuns para essa finalidade são:',
      options: [
        { id: 'A', text: 'Cloreto férrico (FeCl3), Sulfato de alumínio [Al2(SO4)3] ou Cal hidratada [Ca(OH)2].' },
        { id: 'B', text: 'Bicarbonato de sódio e Nitrato de potássio.' },
        { id: 'C', text: 'Glicerol sintético e Metanol anidro.' },
        { id: 'D', text: 'Fluoreto de cálcio e Ácido bórico.' },
        { id: 'E', text: 'Permanganato de potássio e Carbonato de lítio.' }
      ],
      correctAnswer: 'A',
      explanation: 'Os íons Fe3+, Al3+ e Ca2+ reagem com o ortofosfato solúvel (PO4^3-) formando precipitados insolúveis de FePO4, AlPO4 ou hidroxiapatita que decantam no decantador secundário.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 57, topic: topics[3],
      statement: 'No tratamento do lodo gerado em ETEs, a etapa de ESPESSAMENTO tem como objetivo:',
      options: [
        { id: 'A', text: 'Reduzir o teor de umidade do lodo por sedimentação por gravidade ou flotação, diminuindo significativamente seu volume antes da digestão ou desidratação.' },
        { id: 'B', text: 'Secar o lodo a 105 ºC até umidade zero.' },
        { id: 'C', text: 'Adicionar bactérias patogênicas para acelerar a decomposição.' },
        { id: 'D', text: 'Neutralizar metais pesados por vitrificação a laser.' },
        { id: 'E', text: 'Separar o óleo diesel presente no lodo.' }
      ],
      correctAnswer: 'A',
      explanation: 'O espessamento reduz o volume do lodo (aumentando a concentração de sólidos de 1-2% para 4-6%), o que diminui substancialmente o tamanho requerido para digestores e unidades de desidratação.',
      difficulty: 'Fácil', year: 2023
    },
    {
      id: 58, topic: topics[3],
      statement: 'Dentre os equipamentos mecânicos utilizados para a DESIDRATAÇÃO do lodo em ETEs com uso de polímeros condicionadores, NÃO se inclui:',
      options: [
        { id: 'A', text: 'Centrífuga decanter (Decanter centrífugo).' },
        { id: 'B', text: 'Filtro prensa de placas.' },
        { id: 'C', text: 'Filtro prensa de esteira (Belt press).' },
        { id: 'D', text: 'Misturador rápido mecânico com turbina de pás planas.' },
        { id: 'E', text: 'Leito de secagem de lodo.' }
      ],
      correctAnswer: 'D',
      explanation: 'O misturador rápido é equipamento de mistura química em ETAs, não um equipamento de desidratação mecânica de lodo.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 59, topic: topics[3],
      statement: 'A Resolução CONAMA nº 375/2006 define critérios e procedimentos para o uso agrícola de lodos de esgoto gerados em ETEs. Para que o lodo possa ser aplicado na agricultura, é OBRIGATÓRIO que ele passe previamente por processo de:',
      options: [
        { id: 'A', text: 'Estabilização (redução de matéria orgânica e atração de vetores) e higienização (redução de patógenos).' },
        { id: 'B', text: 'Incineração total a 1200 ºC.' },
        { id: 'C', text: 'Diluição em água potável na proporção de 1:1000.' },
        { id: 'D', text: 'Armazenamento em tambores metálicos lacrados por 50 anos.' },
        { id: 'E', text: 'Acidificação com ácido sulfúrico concentrado.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Resolução CONAMA 375/06 exige processos de redução de patógenos (Classe A ou B) e estabilização (como calagem a pH > 12, digestão anaeróbia/termofílica ou compostagem) para aplicação no solo.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 60, topic: topics[3],
      statement: 'Um efluente industrial possui vazão média de 1.200 m³/dia e concentração média de DBO de 500 mg/L. A carga orgânica diária de DBO desse efluente é de:',
      options: [
        { id: 'A', text: '60 kg DBO/dia.' },
        { id: 'B', text: '600 kg DBO/dia.' },
        { id: 'C', text: '6.000 kg DBO/dia.' },
        { id: 'D', text: '60.000 kg DBO/dia.' },
        { id: 'E', text: '240 kg DBO/dia.' }
      ],
      correctAnswer: 'B',
      explanation: 'Carga = Vazão (m³/dia) · Concentração (g/m³ ou mg/L) / 1000 = 1.200 · 500 / 1000 = 600 kg DBO/dia.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 5: Resíduos Sólidos e PNRS (61-75)
  const q_residuos = [
    {
      id: 61, topic: topics[4],
      statement: 'A Lei Federal nº 12.305/2010 institui a Política Nacional de Resíduos Sólidos (PNRS). A ordem de prioridade estabelecida no Art. 9º para a gestão e gerenciamento de resíduos sólidos é:',
      options: [
        { id: 'A', text: 'Disposição final em aterro -> Reciclagem -> Não geração -> Tratamento -> Reutilização.' },
        { id: 'B', text: 'Não geração -> Redução -> Reutilização -> Reciclagem -> Tratamento dos resíduos sólidos -> Disposição final ambientalmente adequada dos rejeitos.' },
        { id: 'C', text: 'Incineração -> Compostagem -> Reciclagem -> Coprocessamento -> Aterro sanitário.' },
        { id: 'D', text: 'Coleta seletiva -> Aterramento em lixão -> Recuperação energética -> Não geração.' },
        { id: 'E', text: 'Reutilização -> Reciclagem -> Não geração -> Redução -> Disposição final.' }
      ],
      correctAnswer: 'B',
      explanation: 'Art. 9º da Lei 12.305/10: a ordem de prioridade é: não geração, redução, reutilização, reciclagem, tratamento dos resíduos sólidos e disposição final ambientalmente adequada dos rejeitos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 62, topic: topics[4],
      statement: 'Segundo a PNRS (Lei nº 12.305/2010), REJEITO é definido como:',
      options: [
        { id: 'A', text: 'Qualquer material descartado que possa ser reinserido no ciclo produtivo mediante compostagem ou reciclagem mecânica.' },
        { id: 'B', text: 'Resíduo sólido que, depois de esgotadas todas as possibilidades de tratamento e recuperação por processos tecnológicos disponíveis e economicamente viáveis, não apresente outra possibilidade que não a disposição final ambientalmente adequada.' },
        { id: 'C', text: 'Exclusivamente os resíduos perigosos gerados em instalações radiativas hospitalares.' },
        { id: 'D', text: 'Sobra de alimentos orgânicos gerados no preparo de refeições domésticas.' },
        { id: 'E', text: 'Embalagens de defensivos agrícolas vazias devolvidas aos postos de recolhimento.' }
      ],
      correctAnswer: 'B',
      explanation: 'Art. 3º, XV, da Lei 12.305/10: rejeitos são resíduos sólidos que, após esgotadas as possibilidades de tratamento e recuperação tecnológica e economicamente viáveis, não apresentam outra alternativa que não a disposição final adequada.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 63, topic: topics[4],
      statement: 'A norma ABNT NBR 10.004 classifica os resíduos sólidos em função de seus riscos potenciais ao meio ambiente e à saúde pública. Os RESÍDUOS CLASSE I são aqueles caracterizados como:',
      options: [
        { id: 'A', text: 'Inertes (rochas, tijolos, concreto limpo).' },
        { id: 'B', text: 'Perigosos, que apresentam pelo menos uma das características: inflamabilidade, corrosividade, reatividade, toxicidade ou patogenicidade.' },
        { id: 'C', text: 'Não inertes e biodegradáveis (restos de alimentos e papéis comuns).' },
        { id: 'D', text: 'Reutilizáveis diretamente sem tratamento prévio.' },
        { id: 'E', text: 'Resíduos da construção civil exclusivamente.' }
      ],
      correctAnswer: 'B',
      explanation: 'NBR 10.004: Classe I = Perigosos (inflamáveis, corrosivos, reativos, tóxicos ou patogênicos); Classe II A = Não Inertes; Classe II B = Inertes.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 64, topic: topics[4],
      statement: 'De acordo com a NBR 10.004, um resíduo da construção civil constituído por fragmentos de tijolos cerâmicos, concreto e argamassa que, quando submetido ao teste de solubilização (NBR 10.006), não tem nenhum de seus constituintes solubilizados em concentrações superiores aos padrões de água potável, é classificado como:',
      options: [
        { id: 'A', text: 'Classe I - Perigoso.' },
        { id: 'B', text: 'Classe II A - Não Inerte.' },
        { id: 'C', text: 'Classe II B - Inerte.' },
        { id: 'D', text: 'Classe Especial Radioativo.' },
        { id: 'E', text: 'Resíduo de Serviço de Saúde Grupo A.' }
      ],
      correctAnswer: 'C',
      explanation: 'Resíduos Classe II B (Inertes) não se decompõem, não são biodegradáveis e não alteram a qualidade da água nos testes de lixiviação e solubilização.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 65, topic: topics[4],
      statement: 'A LOGÍSTICA REVERSA, instrumento da PNRS (Lei nº 12.305/2010), é OBRIGATÓRIA, de forma independente do serviço público de limpeza urbana, para fabricantes, importadores, distribuidores e comerciantes de:',
      options: [
        { id: 'A', text: 'Pneus inservíveis, agrotóxicos e suas embalagens, pilhas e baterias, óleos lubrificantes e suas embalagens, lâmpadas fluorescentes e produtos eletroeletrônicos.' },
        { id: 'B', text: 'Frutas, legumes e verduras comercializados em feiras livres.' },
        { id: 'C', text: 'Jornais impressos e livros didáticos descartados.' },
        { id: 'D', text: 'Areia, brita e cimento ensacado da construção civil.' },
        { id: 'E', text: 'Madeira tratada de demolição de galpões.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 33 da Lei 12.305/10: são obrigados a estruturar sistemas de logística reversa os setores de: agrotóxicos/embalagens, pilhas/baterias, pneus, óleos lubrificantes/embalagens, lâmpadas (fluorescentes, mercúrio, sódio) e produtos eletroeletrônicos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 66, topic: topics[4],
      statement: 'O chorume (líquido percolado ou lixiviado) gerado em aterros sanitários de resíduos sólidos urbanos caracteriza-se fundamentalmente por apresentar:',
      options: [
        { id: 'A', text: 'Baixa carga orgânica e ausência total de metais e nitrogênio.' },
        { id: 'B', text: 'Elevadas concentrações de matéria orgânica dissolvida (altos valores de DBO e DQO), alta concentração de nitrogênio amoniacal, cor escura, odor ofensivo e potencial presença de metais pesados e compostos xenobióticos.' },
        { id: 'C', text: 'Propriedades potáveis sem risco de contaminação ao lençol freático.' },
        { id: 'D', text: 'Composição puramente inorgânica formada por carbonato de sódio.' },
        { id: 'E', text: 'pH extremamente alcalino (> 13,0) em todas as fases da vida útil do aterro.' }
      ],
      correctAnswer: 'B',
      explanation: 'O lixiviado/chorume decorre da umidade dos resíduos e infiltração de água pluvial, solubilizando compostos orgânicos, amônia, sais e metais, exigindo rigoroso sistema de drenagem e tratamento.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 67, topic: topics[4],
      statement: 'No projeto e execução de um ATERRO SANITÁRIO de resíduos sólidos urbanos (RSU), a barreira de impermeabilização de fundo de alta segurança ambiental é tipicamente composta por:',
      options: [
        { id: 'A', text: 'Camada de brita solta de 5 cm de espessura.' },
        { id: 'B', text: 'Camada de solo argiloso compactado (espessura mínima de 60 cm a 1,0 m com condutividade hidráulica k <= 10^-7 cm/s) sobreposta por geomembrana sintética de polietileno de alta densidade (PEAD) de no mínimo 1,5 mm a 2,0 mm e geotêxtil de proteção.' },
        { id: 'C', text: 'Piso de concreto armado comum sem juntas de dilatação.' },
        { id: 'D', text: 'Lona plástica fina de PVC agrícola de 0,1 mm.' },
        { id: 'E', text: 'Manta de fibra de vidro permeável.' }
      ],
      correctAnswer: 'B',
      explanation: 'O sistema de revestimento basal composto (argila compactada de baixíssima permeabilidade k <= 10^-9 m/s + geomembrana de PEAD + geotêxtil) impede a percolação de chorume para o aquífero subterrâneo.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 68, topic: topics[4],
      statement: 'O BIOGÁS gerado no interior de aterros sanitários devido à digestão anaeróbia da fração orgânica dos resíduos é composto majoritariamente por:',
      options: [
        { id: 'A', text: 'Oxigênio (O2) e Hidrogênio (H2).' },
        { id: 'B', text: 'Metano (CH4, cerca de 50% a 60%) e Dióxido de Carbono (CO2, cerca de 40% a 50%), além de traços de gás sulfídrico (H2S), vapor de água e compostos orgânicos voláteis.' },
        { id: 'C', text: 'Monóxido de Carbono (CO) e Ozônio (O3).' },
        { id: 'D', text: 'Cloro gasoso (Cl2) e Hélio (He).' },
        { id: 'E', text: 'Dióxido de Enxofre (SO2) puro a 100%.' }
      ],
      correctAnswer: 'B',
      explanation: 'O biogás de aterro é composto predominantemente por CH4 (50-60%) e CO2 (40-50%). O metano tem alto potencial de aquecimento global (GWP ~28 vezes o CO2), devendo ser drenado e queimado em flares ou aproveitado energeticamente.',
      difficulty: 'Fácil', year: 2023
    },
    {
      id: 69, topic: topics[4],
      statement: 'Em relação aos Resíduos de Serviços de Saúde (RSS), regulamentados pela RDC ANVISA nº 222/2018 e Resolução CONAMA nº 358/2005, os materiais perfurocortantes (agulhas, ampolas de vidro, lâminas de bisturi e lancetas) pertencem ao:',
      options: [
        { id: 'A', text: 'Grupo A (Biológico potencialmente infectante).' },
        { id: 'B', text: 'Grupo B (Químico perigoso).' },
        { id: 'C', text: 'Grupo C (Rejeitos radioativos).' },
        { id: 'D', text: 'Grupo D (Resíduos comuns/recicláveis).' },
        { id: 'E', text: 'Grupo E (Perfurocortantes ou escarificantes).' }
      ],
      correctAnswer: 'E',
      explanation: 'Classificação dos RSS: Grupo A (Biológicos), Grupo B (Químicos), Grupo C (Radioativos), Grupo D (Comuns) e Grupo E (Perfurocortantes).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 70, topic: topics[4],
      statement: 'A técnica de destinação térmica de resíduos perigosos e industriais que utiliza fornos de clínquer na indústria de cimento, promovendo a destruição térmica completa e o aproveitamento do valor energético dos resíduos sem geração de novas cinzas de descarte, denomina-se:',
      options: [
        { id: 'A', text: 'Compostagem termofílica acelerada.' },
        { id: 'B', text: 'Coprocessamento.' },
        { id: 'C', text: 'Pirólise a vácuo criogênico.' },
        { id: 'D', text: 'Esterilização por autoclave a vapor.' },
        { id: 'E', text: 'Liofilização industrial.' }
      ],
      correctAnswer: 'B',
      explanation: 'O coprocessamento utiliza temperaturas extremas (> 1450 ºC) e tempo de residência elevado em fornos de cimento para destruir resíduos industriais e substituir combustíveis fósseis ou matérias-primas.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 71, topic: topics[4],
      statement: 'A COMPOSTAGEM de resíduos orgânicos é um processo biológico aeróbio controlado que transforma restos vegetais e esterco em adubo orgânico (húmus). A relação inicial Carbono/Nitrogênio (C/N) considerada ÓTIMA para o bom desenvolvimento microbiológico da leira de compostagem está na faixa de:',
      options: [
        { id: 'A', text: '5:1 a 10:1.' },
        { id: 'B', text: '25:1 a 35:1.' },
        { id: 'C', text: '80:1 a 120:1.' },
        { id: 'D', text: '200:1 a 300:1.' },
        { id: 'E', text: '1:1 exclusivamente.' }
      ],
      correctAnswer: 'B',
      explanation: 'A relação C/N ideal na compostagem é de 25:1 a 30:1. Relações muito baixas (< 20:1) causam perda de nitrogênio na forma de gás amônia com mau cheiro; relações muito altas (> 40:1) retardam o processo por escassez de nitrogênio.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 72, topic: topics[4],
      statement: 'De acordo com a Resolução CONAMA nº 307/2002, que estabelece diretrizes para a gestão de resíduos da construção civil (RCC), as tintas, solventes, óleos e materiais contaminados com amianto pertencem à:',
      options: [
        { id: 'A', text: 'Classe A (Reutilizáveis ou recicláveis como agregados).' },
        { id: 'B', text: 'Classe B (Recicláveis para outras destinações como plásticos, papel e papelão).' },
        { id: 'C', text: 'Classe C (Resíduos para os quais não foram desenvolvidas tecnologias viáveis de reciclagem).' },
        { id: 'D', text: 'Classe D (Resíduos perigosos oriundos do processo de construção).' },
        { id: 'E', text: 'Classe Especial da Construção Civil.' }
      ],
      correctAnswer: 'D',
      explanation: 'Art. 3º, IV, da Res. CONAMA 307/02: Classe D são resíduos perigosos da construção, como tintas, solventes, óleos, amianto ou produtos contaminados.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 73, topic: topics[4],
      statement: 'O Plano Municipal de Gestão Integrada de Resíduos Sólidos (PMGIRS), previsto na Lei nº 12.305/2010, é condição para que os municípios tenham acesso a recursos da União destinados a empreendimentos e serviços de limpeza urbana. O PMGIRS deve ser atualizado com periodicidade mínima de:',
      options: [
        { id: 'A', text: '1 ano.' },
        { id: 'B', text: '4 anos (compatível com o plano plurianual).' },
        { id: 'C', text: '10 anos.' },
        { id: 'D', text: '20 anos.' },
        { id: 'E', text: 'Não há prazo de revisão fixado na legislação.' }
      ],
      correctAnswer: 'B',
      explanation: 'Art. 19 da Lei 12.305/10: o plano municipal de gestão integrada de resíduos sólidos tem horizonte de 20 anos e deve ser revisado a cada 4 anos.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 74, topic: topics[4],
      statement: 'A Lei nº 12.305/2010 veda expressamente no gerenciamento de resíduos sólidos certas formas de destinação. Assinale a prática expressamente PROIBIDA pela legislação federal:',
      options: [
        { id: 'A', text: 'Lançamento in natura a céu aberto (lixões) e queima a céu aberto ou em recipientes não licenciados.' },
        { id: 'B', text: 'Coprocessamento de pneus em fornos de clínquer.' },
        { id: 'C', text: 'Reciclagem mecânica de garrafas PET.' },
        { id: 'D', text: 'Aterro sanitário com queima de biogás em flare.' },
        { id: 'E', text: 'Compostagem termofílica de resíduos de podas e feiras livres.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 47 da Lei 12.305/10: são proibidas formas de destinação como: lançamento em praias, mar, rios; lançamento a céu aberto (lixões); queima a céu aberto; e utilização de resíduos em alimentação animal sem tratamento adequado.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 75, topic: topics[4],
      statement: 'Na operação de um ATERRO SANITÁRIO, a prática operacional obrigatória que consiste no espalhamento, compactação dos resíduos em camadas e cobertura diária com solo argiloso (ou lona plástica) ao final de cada jornada de trabalho tem como objetivos principais:',
      options: [
        { id: 'A', text: 'Minimizar a proliferação de vetores (moscas, baratas, roedores), evitar a atração de aves (urubus), diminuir a emanação de odores, reduzir a infiltração de águas de chuva e prevenir incêndios espontâneos.' },
        { id: 'B', text: 'Acelerar a dissolução dos resíduos plásticos na água freática.' },
        { id: 'C', text: 'Permitir a circulação de catadores de materiais recicláveis sobre as células em atividade.' },
        { id: 'D', text: 'Aumentar a área de exposição dos resíduos ao oxigênio atmosférico.' },
        { id: 'E', text: 'Gerar adubo orgânico de aplicação direta no cultivo de hortaliças.' }
      ],
      correctAnswer: 'A',
      explanation: 'A cobertura diária com terra é essencial para a higiene sanitária do aterro, isolando os resíduos do ar, contendo odores e bloqueando a proliferação de vetores.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 6: Licenciamento Ambiental e EIA/RIMA (76-90)
  const q_licenciamento = [
    {
      id: 76, topic: topics[5],
      statement: 'A Resolução CONAMA nº 237/1997 estabelece o procedimento trifásico do licenciamento ambiental ordinário no Brasil. A licença concedida na fase preliminar do planejamento, que aprova a localização e concepção do empreendimento, atestando a sua viabilidade ambiental, denomina-se:',
      options: [
        { id: 'A', text: 'Licença de Instalação (LI).' },
        { id: 'B', text: 'Licença Prévia (LP).' },
        { id: 'C', text: 'Licença de Operação (LO).' },
        { id: 'D', text: 'Autorização Ambiental de Funcionamento (AAF).' },
        { id: 'E', text: 'Licença Ambiental Simplificada (LAS).' }
      ],
      correctAnswer: 'B',
      explanation: 'Art. 8º, I, da Res. CONAMA 237/97: a Licença Prévia (LP) é concedida na fase de planejamento, aprovando localização, concepção e atestando a viabilidade ambiental.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 77, topic: topics[5],
      statement: 'A Licença de Instalação (LI), segundo a Resolução CONAMA nº 237/1997, tem como efeito jurídico:',
      options: [
        { id: 'A', text: 'Autorizar o início das operações industriais e a comercialização dos produtos.' },
        { id: 'B', text: 'Autorizar a instalação do empreendimento ou atividade de acordo com as especificações dos planos, programas e projetos aprovados, incluindo as medidas de controle ambiental.' },
        { id: 'C', text: 'Aprovar apenas o plano diretor de drenagem pluvial.' },
        { id: 'D', text: 'Conceder a outorga definitiva e perpétua de uso de recursos hídricos.' },
        { id: 'E', text: 'Dispensar o cumprimento de condicionantes ambientais fixadas na Licença Prévia.' }
      ],
      correctAnswer: 'B',
      explanation: 'A Licença de Instalação (LI) autoriza o início da construção civil e implantação da infraestrutura conforme os projetos executivos e planos de controle ambiental aprovados.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 78, topic: topics[5],
      statement: 'A Licença de Operação (LO) autoriza o funcionamento da atividade ou empreendimento após a verificação do efetivo cumprimento das condicionantes ambientais das licenças anteriores. De acordo com a Resolução CONAMA nº 237/1997, os prazos de validade mínimo e máximo fixados para a LO são, respectivamente:',
      options: [
        { id: 'A', text: '1 ano e 3 anos.' },
        { id: 'B', text: '4 anos e 10 anos.' },
        { id: 'C', text: '5 anos e 20 anos.' },
        { id: 'D', text: '2 anos e 5 anos.' },
        { id: 'E', text: 'Prazo indeterminado sem necessidade de renovação.' }
      ],
      correctAnswer: 'B',
      explanation: 'Art. 18, III, da Resolução CONAMA 237/97: o prazo de validade da Licença de Operação (LO) deverá ser de, no mínimo, 4 anos e, no máximo, 10 anos.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 79, topic: topics[5],
      statement: 'Para que a renovação da Licença de Operação (LO) de um empreendimento prorrogue automaticamente sua validade até a manifestação definitiva do órgão ambiental competente, o requerimento de renovação deve ser protocolado pelo empreendedor com antecedência mínima de:',
      options: [
        { id: 'A', text: '30 dias antes da data de expiração.' },
        { id: 'B', text: '60 dias antes da data de expiração.' },
        { id: 'C', text: '120 dias antes da data de expiração de seu prazo de validade.' },
        { id: 'D', text: '180 dias antes da data de expiração.' },
        { id: 'E', text: '1 ano antes da data de expiração.' }
      ],
      correctAnswer: 'C',
      explanation: 'Art. 14, § 4º, da LC 140/2011 e Art. 18, § 4º, da Res. CONAMA 237/97: a renovação de licenças deve ser requerida com antecedência mínima de 120 dias da expiração, ficando prorrogada até decisão final.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 80, topic: topics[5],
      statement: 'A Resolução CONAMA nº 001/1986 estabelece as diretrizes gerais para o Estudo de Impacto Ambiental (EIA) e respectivo Relatório de Impacto Ambiental (RIMA). Assinale a atividade que exige OBRIGATORIAMENTE a elaboração de EIA/RIMA para seu licenciamento ambiental:',
      options: [
        { id: 'A', text: 'Aterro sanitário de grande porte, usinas termelétricas e hidrelétricas com potência superior a 10 MW, rodovias de pistas múltiplas, portos e ferrovias.' },
        { id: 'B', text: 'Padarias comunitárias e açougues de bairro.' },
        { id: 'C', text: 'Reforma de fachadas de prédios residenciais urbanos.' },
        { id: 'D', text: 'Hortas comunitárias em quintais urbanos.' },
        { id: 'E', text: 'Pequenas marcenarias com menos de 5 funcionários.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 2º da Resolução CONAMA 001/1986: lista empreendimentos sujeitos a EIA/RIMA (grandes rodovias, ferrovias, portos, aeroportos, usinas > 10 MW, aterros de grande porte, mineração).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 81, topic: topics[5],
      statement: 'O Relatório de Impacto Ambiental (RIMA), documento integrante do processo de avaliação de impacto ambiental, tem como característica fundamental de redação:',
      options: [
        { id: 'A', text: 'Linguagem estritamente hermética e repleta de fórmulas termodinâmicas inacessíveis ao público leigo.' },
        { id: 'B', text: 'Linguagem clara, objetiva e acessível, em linguagem corrente, ilustrado por mapas, gráficos e cartas, de modo que suas conclusões possam ser facilmente compreendidas pela população e participantes de audiências públicas.' },
        { id: 'C', text: 'Caráter sigiloso e confidencial, restrito apenas aos analistas ambientais e diretores do empreendimento.' },
        { id: 'D', text: 'Substituir a necessidade de equipe técnica multidisciplinar habilitada.' },
        { id: 'E', text: 'Ser elaborado obrigatoriamente após a conclusão das obras e início da operação.' }
      ],
      correctAnswer: 'B',
      explanation: 'Art. 9º da Res. CONAMA 001/86: o RIMA deve ser apresentado de forma clara e acessível, em linguagem corrente, permitindo a compreensão por todos os segmentos da sociedade.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 82, topic: topics[5],
      statement: 'A realização de AUDIÊNCIA PÚBLICA no processo de licenciamento ambiental com EIA/RIMA, conforme a Resolução CONAMA nº 009/1987, torna-se OBRIGATÓRIA quando solicitada por:',
      options: [
        { id: 'A', text: 'Pelo órgão ambiental licenciador, pelo Ministério Público ou por solicitação de 50 (cinquenta) ou mais cidadãos.' },
        { id: 'B', text: 'Exclusivamente pelo proprietário do terreno onde a obra será executada.' },
        { id: 'C', text: 'Apenas por decisão do Supremo Tribunal Federal.' },
        { id: 'D', text: 'Pelo prefeito municipal em caso de obras federais exclusivas.' },
        { id: 'E', text: 'Por no mínimo 10.000 eleitores registrados no município.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 2º da Res. CONAMA 009/87: a audiência pública será obrigatória sempre que o órgão julgar necessário, ou quando solicitada por entidade civil, pelo Ministério Público ou por 50 ou mais cidadãos.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 83, topic: topics[5],
      statement: 'Na elaboração do diagnóstico ambiental de um EIA/RIMA, a análise deve contemplar a caracterização detalhada de três meios ecológicos fundamentais:',
      options: [
        { id: 'A', text: 'Meio Físico (ar, água, solo, subsolo), Meio Biótico (fauna e flora) e Meio Socioeconômico (uso e ocupação do solo, economia, patrimônio histórico/cultural e bem-estar humano).' },
        { id: 'B', text: 'Meio Químico, Meio Físico-Químico e Meio Termodinâmico.' },
        { id: 'C', text: 'Meio Urbano Central, Meio Periférico e Meio Rural.' },
        { id: 'D', text: 'Meio Aéreo, Meio Espacial e Meio Marítimo Internacional.' },
        { id: 'E', text: 'Meio Comercial, Meio Financeiro e Meio Tributário.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 6º da Res. CONAMA 001/86: o diagnóstico ambiental compreende a descrição e análise dos recursos ambientais do Meio Físico, Meio Biótico e Meio Socioeconômico.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 84, topic: topics[5],
      statement: 'No método de avaliação de impactos ambientais da MATRIZ DE LEOPOLD (Leopold et al., 1971), cada interação identificada entre uma ação antrópica e um fator ambiental é avaliada em termos de:',
      options: [
        { id: 'A', text: 'Magnitude (escala ou extensão da alteração) e Importância (significância ou peso relativo do impacto).' },
        { id: 'B', text: 'Custo financeiro em dólares e tempo de retorno do investimento (payback).' },
        { id: 'C', text: 'Densidade populacional e taxa de natalidade do município.' },
        { id: 'D', text: 'Potência instalada em megawatts e vazão volumétrica.' },
        { id: 'E', text: 'Índice de refração óptica e velocidade do som no meio.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Matriz de Leopold cruza ações do projeto (colunas) com fatores ambientais (linhas), atribuindo a cada célula notas de 1 a 10 para Magnitude e Importância.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 85, topic: topics[5],
      statement: 'Em um Estudo de Impacto Ambiental, as medidas propostas pelo empreendedor que visam atenuar, reduzir ou diminuir a gravidade de um impacto adverso inevitável denominam-se:',
      options: [
        { id: 'A', text: 'Medidas Compensatórias.' },
        { id: 'B', text: 'Medidas Mitigadoras.' },
        { id: 'C', text: 'Medidas Potencializadoras.' },
        { id: 'D', text: 'Medidas Punitivas.' },
        { id: 'E', text: 'Medidas Sancionatórias.' }
      ],
      correctAnswer: 'B',
      explanation: 'Medidas Mitigadoras visam atenuar/reduzir os impactos adversos. Medidas Compensatórias destinam-se a compensar impactos negativos não mitigáveis.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 86, topic: topics[5],
      statement: 'Em relação à equipe técnica responsável pela elaboração do Estudo de Impacto Ambiental (EIA), a Resolução CONAMA nº 001/1986 estabelece que:',
      options: [
        { id: 'A', text: 'O EIA deve ser realizado por equipe multidisciplinar habilitada, não dependente direta ou indiretamente do proponente do projeto, sendo os profissionais legalmente responsáveis pelas informações apresentadas.' },
        { id: 'B', text: 'O EIA pode ser elaborado por um único profissional sem registro em conselho de classe.' },
        { id: 'C', text: 'Os técnicos do órgão ambiental licenciador devem compor a equipe que elabora o estudo.' },
        { id: 'D', text: 'A responsabilidade civil e criminal pelas informações recai exclusivamente sobre a empresa contratante.' },
        { id: 'E', text: 'O estudo não necessita de recolhimento de Anotação de Responsabilidade Técnica (ART/RRT).' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 7º da Res. CONAMA 001/86: o estudo deve ser realizado por equipe multidisciplinar habilitada, que responderá legal e tecnicamente pelas informações e análises.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 87, topic: topics[5],
      statement: 'No zoneamento de áreas de influência de um EIA/RIMA, a área que sofre os impactos diretos e imediatos da implantação e operação do empreendimento (como desmatamento no canteiro de obras e ruído das máquinas) é classificada como:',
      options: [
        { id: 'A', text: 'Área de Influência Indireta (AII).' },
        { id: 'B', text: 'Área Diretamente Afetada (ADA).' },
        { id: 'C', text: 'Área de Influência Regional (AIR).' },
        { id: 'D', text: 'Área de Proteção Especial (APE).' },
        { id: 'E', text: 'Zona de Amortecimento Distante (ZAD).' }
      ],
      correctAnswer: 'B',
      explanation: 'A delimitação espacial compreende: ADA (Área Diretamente Afetada - sítio da obra), AID (Área de Influência Direta - entorno imediato onde incidem os impactos diretos) e AII (Área de Influência Indireta - abrangência dos impactos indiretos/bacia/região).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 88, topic: topics[5],
      statement: 'A Avaliação Ambiental Estratégica (AAE) diferencia-se da Avaliação de Impacto Ambiental (AIA) de projetos específicos porque a AAE:',
      options: [
        { id: 'A', text: 'Avalia planos, programas e políticas públicas setoriais governamentais antes da concepção de projetos individuais, permitindo escolhas macroestratégicas sustentáveis.' },
        { id: 'B', text: 'Aplica-se unicamente a microempresas comerciais com menos de 10 m² de área.' },
        { id: 'C', text: 'Substitui a necessidade de licenças de operação para fábricas de produtos químicos.' },
        { id: 'D', text: 'Dispensa a participação pública e consultas sociais.' },
        { id: 'E', text: 'É conduzida exclusivamente por órgãos militares federais.' }
      ],
      correctAnswer: 'A',
      explanation: 'A AAE atua no nível estratégico (políticas, planos e programas), integrando a variável ambiental no processo decisório governamental antes que os projetos individuais sejam concebidos.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 89, topic: topics[5],
      statement: 'Em caso de indeferimento de pedido de licença ambiental pelo órgão competente, cabe recurso administrativo:',
      options: [
        { id: 'A', text: 'No prazo e forma estabelecidos na legislação ambiental aplicável, assegurados o contraditório e a ampla defesa.' },
        { id: 'B', text: 'Apenas mediante pagamento de caução em ouro no valor do empreendimento.' },
        { id: 'C', text: 'Exclusivamente por via judicial perante o Tribunal Marítimo.' },
        { id: 'D', text: 'Sendo expressamente vedado qualquer tipo de recurso no âmbito administrativo.' },
        { id: 'E', text: 'Apenas se houver manifestação favorável unânime de todos os moradores do município.' }
      ],
      correctAnswer: 'A',
      explanation: 'O processo administrativo de licenciamento ambiental segue os princípios da legalidade, do devido processo legal, do contraditório e da ampla defesa, cabendo recursos na forma da lei.',
      difficulty: 'Fácil', year: 2023
    },
    {
      id: 90, topic: topics[5],
      statement: 'Quando um empreendimento causar impacto ambiental negativo de significativa repercussão, com base no EIA/RIMA, o empreendedor é obrigado a apoiar a implantação e manutenção de Unidade de Conservação (Compensação Ambiental do Art. 36 da Lei nº 9.985/2000 - SNUC). O montante de recursos a ser destinado:',
      options: [
        { id: 'A', text: 'É fixado pelo órgão ambiental licenciador com base no grau de impacto ambiental causado pelo empreendimento.' },
        { id: 'B', text: 'Deve ser exatamente 50% do lucro líquido da empresa nos últimos 10 anos.' },
        { id: 'C', text: 'É recolhido aos cofres da prefeitura municipal sem vinculação a unidades de conservação.' },
        { id: 'D', text: 'Não pode ser exigido de empresas concessionárias de serviços públicos de energia elétrica.' },
        { id: 'E', text: 'Destina-se exclusivamente à compra de automóveis para a polícia militar.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 36 da Lei 9.985/2000 (com entendimento consolidado do STF): o valor da compensação é proporcional ao grau de impacto ambiental (GI) do empreendimento, destinado a Unidades de Conservação de Proteção Integral.',
      difficulty: 'Médio', year: 2024
    }
  ];

  // Topic 7: Poluição Atmosférica e Mudanças Climáticas (91-105)
  const q_ar = [
    {
      id: 91, topic: topics[6],
      statement: 'A Resolução CONAMA nº 491/2018 estabelece os padrões nacionais de qualidade do ar. Os poluentes atmosféricos são divididos em primários e secundários. Assinale a alternativa que apresenta um poluente SECUNDÁRIO, formado na atmosfera por reações fotoquímicas complexas na presença de luz solar:',
      options: [
        { id: 'A', text: 'Ozônio Troposférico (O3).' },
        { id: 'B', text: 'Dióxido de Enxofre (SO2) emitido diretamente pela queima de carvão.' },
        { id: 'C', text: 'Monóxido de Carbono (CO) emitido pelo escapamento veicular.' },
        { id: 'D', text: 'Fuligem e partículas primárias de carbono elementar.' },
        { id: 'E', text: 'Metano (CH4) proveniente de jazidas de gás natural.' }
      ],
      correctAnswer: 'A',
      explanation: 'O ozônio na troposfera (nível do solo) é um poluente secundário formado por reações fotoquímicas envolvendo óxidos de nitrogênio (NOx), compostos orgânicos voláteis (COVs) e radiação solar ultravioleta.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 92, topic: topics[6],
      statement: 'O material particulado fino com diâmetro aerodinâmico menor que 2,5 micrômetros (MP2,5) é considerado especialmente nocivo à saúde humana porque:',
      options: [
        { id: 'A', text: 'Fica retido completamente nos pelos nasais e na cavidade orofaríngea superior.' },
        { id: 'B', text: 'Consegue penetrar profundamente no trato respiratório, atingindo os bronquíolos terminais e alvéolos pulmonares e podendo passar para a corrente sanguínea.' },
        { id: 'C', text: 'Não contém substâncias tóxicas ou metais pesados adsorvidos em sua matriz.' },
        { id: 'D', text: 'Reage instantaneamente com a água da chuva transformando-se em gás hélio inócuo.' },
        { id: 'E', text: 'Apenas causa irritação visual temporária sem impactos cardiorrespiratórios.' }
      ],
      correctAnswer: 'B',
      explanation: 'O MP2,5 (partículas finas) atinge os alvéolos pulmonares e pode translocar para o sistema circulatório, associando-se a doenças respiratórias graves, infartos e câncer pulmonar.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 93, topic: topics[6],
      statement: 'O fenômeno meteorológico caracterizado pelo aprisionamento de uma camada de ar frio próximo à superfície terrestre por uma camada de ar quente superior, impedindo a convecção vertical e dificultando a dispersão de poluentes atmosféricos em cidades, denomina-se:',
      options: [
        { id: 'A', text: 'Efeito Coriolis.' },
        { id: 'B', text: 'Inversão Térmica.' },
        { id: 'C', text: 'Ciclone extratropical.' },
        { id: 'D', text: 'Frente fria oclusa.' },
        { id: 'E', text: 'Vento catabático costeiro.' }
      ],
      correctAnswer: 'B',
      explanation: 'A inversão térmica ocorre comumente no inverno sob noites límpidas: o solo esfria rapidamente resfriando o ar adjacente, que fica sob uma camada de ar mais quente, bloqueando a dispersão vertical e concentrando a poluição.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 94, topic: topics[6],
      statement: 'O equipamento de controle de poluição do ar que opera pelo princípio da FORÇA CENTRÍFUGA, promovendo a separação mecânica de partículas sólidas de maior granulometria (MP > 10 µm) dos gases que entram tangencialmente em alta velocidade, denomina-se:',
      options: [
        { id: 'A', text: 'Filtro de mangas de tecido filtrante.' },
        { id: 'B', text: 'Ciclone (ou separador ciclônico).' },
        { id: 'C', text: 'Precipitador eletrostático a seco.' },
        { id: 'D', text: 'Biofiltro de leito orgânico empacotado.' },
        { id: 'E', text: 'Condensador barométrico de contato direto.' }
      ],
      correctAnswer: 'B',
      explanation: 'Os ciclones usam a força centrífuga do vórtice induzido pela entrada tangencial do gás para projetar as partículas contra as paredes cônicas, onde perdem velocidade e caem no cone inferior.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 95, topic: topics[6],
      statement: 'Em instalações industriais que exigem altíssima eficiência de coleta de material particulado fino (MP2,5 e MP10 com eficiência superior a 99,5%), o equipamento de controle mais indicado que opera por passagem do fluxo gasoso através de elementos de tecido poroso em ciclos periódicos de limpeza por pulso de ar comprimido (pulse jet) é o:',
      options: [
        { id: 'A', text: 'Filtro de Manga (Baghouse filter).' },
        { id: 'B', text: 'Câmara de sedimentação gravitacional simples.' },
        { id: 'C', text: 'Queimador de tocha aberta (Flare).' },
        { id: 'D', text: 'Ciclone de baixa perda de carga.' },
        { id: 'E', text: 'Exaustor centrífugo axial.' }
      ],
      correctAnswer: 'A',
      explanation: 'Os filtros de manga utilizam mangas de feltro agulhado ou tecidos sintéticos e oferecem eficiência superior a 99,9% mesmo para partículas submicrométricas.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 96, topic: topics[6],
      statement: 'O PRECIPITADOR ELETROSTÁTICO (ESP) é um equipamento de controle de emissões em grandes termelétricas e siderúrgicas cujo princípio de funcionamento baseia-se em:',
      options: [
        { id: 'A', text: 'Ionização das partículas de poeira por descarga de alta voltagem contínua (efeito corona) e migração eletrostática dessas partículas carregadas para placas coletoras aterradas.' },
        { id: 'B', text: 'Absorção química de gases em solução aquosa de hidróxido de sódio.' },
        { id: 'C', text: 'Passagem do gás por membranas de microfiltração tangencial hidrofóbica.' },
        { id: 'D', text: 'Aquecimento do gás até 1500 ºC para combustão total de cinzas minerais.' },
        { id: 'E', text: 'Uso de campos magnéticos permanentes para atração de partículas diamagnéticas.' }
      ],
      correctAnswer: 'A',
      explanation: 'O precipitador eletrostático gera uma diferença de potencial elevada (30 a 70 kV) nos eletrodos de emissão, ionizando o gás e carregando negativamente as partículas, que migram para as placas coletoras.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 97, topic: topics[6],
      statement: 'O equipamento de controle de emissões que utiliza a atomização de gotas líquidas em uma garganta de alta velocidade (efeito Venturi) para capturar simultaneamente material particulado e gases solúveis denomina-se:',
      options: [
        { id: 'A', text: 'Lavador Venturi (Venturi Scrubber).' },
        { id: 'B', text: 'Câmara de poeira tipo Howard.' },
        { id: 'C', text: 'Filtro rotativo a tambor submerso.' },
        { id: 'D', text: 'Desumidificador de leito dessecante.' },
        { id: 'E', text: 'Separador magnético de tambor de alta intensidade.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Lavador Venturi acelera o gás na seção convergente/garganta (50 a 150 m/s), onde o líquido é injetado e atomizado em minúsculas gotas, colidindo com partículas e absorvendo gases ácidos.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 98, topic: topics[6],
      statement: 'A CHUVA ÁCIDA é provocada principalmente pela emissão antrópica na atmosfera de quais gases precursores, que reagem com vapor de água formando ácido sulfúrico e ácido nítrico?',
      options: [
        { id: 'A', text: 'Dióxido de Enxofre (SO2) e Óxidos de Nitrogênio (NOx).' },
        { id: 'B', text: 'Metano (CH4) e Gás Carbônico (CO2) exclusivamente.' },
        { id: 'C', text: 'Gás Argônio (Ar) e Hélio (He).' },
        { id: 'D', text: 'Monóxido de Carbono (CO) e Gás Hidrogênio (H2).' },
        { id: 'E', text: 'Clorofluorcarbonetos (CFC-11 e CFC-12).' }
      ],
      correctAnswer: 'A',
      explanation: 'A chuva ácida (pH < 5,6) resulta da oxidação e hidratação do SO2 (queima de carvão/óleo combustível) formando H2SO4 e do NOx (queima veicular/industrial) formando HNO3.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 99, topic: topics[6],
      statement: 'O Protocolo de Montreal (1987), ratificado por praticamente todos os países do mundo, teve como objetivo histórico bem-sucedido a eliminação gradual da produção e consumo de substâncias que:',
      options: [
        { id: 'A', text: 'Destroem a Camada de Ozônio Estratosférico (como os Clorofluorcarbonetos - CFCs e Halons).' },
        { id: 'B', text: 'Provocam a salinização de bacias hidrográficas tropicais.' },
        { id: 'C', text: 'Causam a bioacumulação de mercúrio em peixes carnívoros.' },
        { id: 'D', text: 'Aumentam o teor de fosfato nas águas de lavouras irrigadas.' },
        { id: 'E', text: 'Emitem radiação alfa e gama em reatores nucleares desativados.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Protocolo de Montreal baniu e substituiu os CFCs e outras substâncias destruidoras da camada de ozônio (SDOs), permitindo a recuperação gradual do ozônio estratosférico.',
      difficulty: 'Fácil', year: 2023
    },
    {
      id: 100, topic: topics[6],
      statement: 'O Potencial de Aquecimento Global (GWP - Global Warming Potential) é uma métrica que compara a capacidade de retenção de calor na atmosfera de um gás em relação a um gás de referência ao longo de um horizonte temporal (usualmente 100 anos). O gás de referência com GWP definido como igual a 1 (um) é o:',
      options: [
        { id: 'A', text: 'Dióxido de Carbono (CO2).' },
        { id: 'B', text: 'Metano (CH4).' },
        { id: 'C', text: 'Óxido Nitroso (N2O).' },
        { id: 'D', text: 'Hexafluoreto de Enxofre (SF6).' },
        { id: 'E', text: 'Trifluoreto de Nitrogênio (NF3).' }
      ],
      correctAnswer: 'A',
      explanation: 'O CO2 é o gás padrão de referência (GWP = 1). As emissões de outros GEEs são expressas em CO2 equivalente (CO2e) multiplicando sua massa pelo respectivo GWP (ex: CH4 ~28, N2O ~265, SF6 ~23.500).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 101, topic: topics[6],
      statement: 'A Resolução CONAMA nº 491/2018 estabelece o Padrão de Qualidade do Ar Final (PF) e os Padrões Provisórios ou Intermediários (PI-1, PI-2, PI-3). A finalidade dos padrões intermediários é:',
      options: [
        { id: 'A', text: 'Permitir que a qualidade do ar seja gradualmente melhorada pelos órgãos ambientais mediante metas progressivas e planos de controle até que se alcance o padrão final (baseado nos valores guia da OMS).' },
        { id: 'B', text: 'Liberar as indústrias automotivas do uso de catalisadores automotivos.' },
        { id: 'C', text: 'Aumentar os limites de emissão para favorecer a instalação de usinas a carvão.' },
        { id: 'D', text: 'Substituir a fiscalização ambiental por relatórios autorreferenciados sem valor legal.' },
        { id: 'E', text: 'Extinguir o índice de qualidade do ar (IQAr) divulgado à população.' }
      ],
      correctAnswer: 'A',
      explanation: 'A CONAMA 491/18 adota abordagem gradativa: os padrões intermediários (PI-1, PI-2, PI-3) estabelecem valores decrescentes de concentração de poluentes como metas rumo ao Padrão Final (PF).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 102, topic: topics[6],
      statement: 'O SMOG FOTOQUÍMICO é uma forma grave de poluição atmosférica urbana caracterizada pela formação de névoa marrom-amarelada, irritação ocular e respiratória severa. Esse fenômeno é impulsionado principalmente pela presença simultânea de:',
      options: [
        { id: 'A', text: 'Óxidos de Nitrogênio (NOx), Compostos Orgânicos Voláteis (COVs) e Radiação Solar intensa.' },
        { id: 'B', text: 'Monóxido de carbono e vapor de água sob temperaturas abaixo de zero.' },
        { id: 'C', text: 'Gás hélio e poeira de calcário em dias nublados chuvosos.' },
        { id: 'D', text: 'Cinzas vulcânicas e gás metano no fundo de vales profundos.' },
        { id: 'E', text: 'Sal marinho em suspensão em regiões costeiras sem tráfego veicular.' }
      ],
      correctAnswer: 'A',
      explanation: 'O smog fotoquímico resulta de reações em cadeia iniciadas pela fotólise do NO2 por radiação solar ultravioleta na presença de hidrocarbonetos/COVs, gerando ozônio e nitrato de peroxiacetila (PAN).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 103, topic: topics[6],
      statement: 'Para a remoção de odores e compostos orgânicos voláteis (COVs) gasosos em baixas concentrações em dutos de exaustão industrial, o processo de separação física que utiliza um meio sólido poroso com elevadíssima área superficial específica (cerca de 500 a 1.500 m²/g) denomina-se:',
      options: [
        { id: 'A', text: 'Adsorção em Carvão Ativado.' },
        { id: 'B', text: 'Centrifugação gasosa isotópica.' },
        { id: 'C', text: 'Decantação estática por gravidade.' },
        { id: 'D', text: 'Lixiviação ácida sob pressão.' },
        { id: 'E', text: 'Eletrólise ígnea.' }
      ],
      correctAnswer: 'A',
      explanation: 'A adsorção em leitos de carvão ativado retém moléculas gasosas de poluentes em seus microporos e mesoporos por forças de van der Waals (adsorção física).',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 104, topic: topics[6],
      statement: 'O Acordo de Paris (2015), adotado na COP 21 no âmbito da Convenção-Quadro das Nações Unidas sobre Mudança do Clima (UNFCCC), tem como compromisso central:',
      options: [
        { id: 'A', text: 'Manter o aumento da temperatura média global bem abaixo de 2 ºC em relação aos níveis pré-industriais e prosseguir com esforços para limitar o aumento a 1,5 ºC.' },
        { id: 'B', text: 'Proibir a navegação marítima comercial movida a diesel até 2020.' },
        { id: 'C', text: 'Impor taxas alfandegárias idênticas sobre todos os produtos agrícolas do hemisfério sul.' },
        { id: 'D', text: 'Obrigar os países em desenvolvimento a zerar o consumo de energia elétrica.' },
        { id: 'E', text: 'Substituir todas as fontes de energia mundiais exclusivamente por usinas nucleares.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Art. 2º do Acordo de Paris estabelece o objetivo de manter o aumento da temperatura global bem abaixo de 2 ºC acima dos níveis pré-industriais e buscar esforços para limitá-lo a 1,5 ºC.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 105, topic: topics[6],
      statement: 'No dimensionamento e verificação de dispersão de poluentes em chaminés industriais, o modelo gaussiano de dispersão atmosférica considera que a concentração do poluente na pluma se distribui espacialmente segundo uma curva normal (gaussiana) em torno do eixo central da pluma. A altura efetiva da chaminé (He) corresponde a:',
      options: [
        { id: 'A', text: 'Apenas a altura física geométrica da chaminé (h).' },
        { id: 'B', text: 'A soma da altura física da chaminé (h) com a elevação da pluma (Δh) decorrente do empuxo térmico dos gases e do momento cinético da velocidade de saída.' },
        { id: 'C', text: 'A diferença entre a altura da chaminé e a cota do nível do mar.' },
        { id: 'D', text: 'A distância horizontal da chaminé até o receptor mais próximo.' },
        { id: 'E', text: 'O diâmetro interno da seção circular de saída do duto.' }
      ],
      correctAnswer: 'B',
      explanation: 'He = hs + Δh. A altura efetiva é a soma da altura geométrica da chaminé (hs) com a sobrelevação da pluma (Δh), provocada pela velocidade de ejeção e diferença de densidade/temperatura em relação ao ar.',
      difficulty: 'Difícil', year: 2023
    }
  ];

  // Topic 8: PRAD e Contaminação de Solos (106-120)
  const q_prad = [
    {
      id: 106, topic: topics[7],
      statement: 'A Resolução CONAMA nº 420/2009 dispõe sobre critérios e valores orientadores de qualidade do solo quanto à presença de substâncias químicas e estabelece diretrizes para o gerenciamento ambiental de áreas contaminadas. Os três valores orientadores de concentração estabelecidos na resolução são:',
      options: [
        { id: 'A', text: 'Valor de Referência de Qualidade (VRQ), Valor de Prevenção (VP) e Valor de Intervenção (VI).' },
        { id: 'B', text: 'Valor de Compra, Valor de Venda e Valor Venal.' },
        { id: 'C', text: 'Valor Mínimo, Valor Médio e Valor Máximo Absoluto.' },
        { id: 'D', text: 'Valor Térmico, Valor Hidráulico e Valor Acústico.' },
        { id: 'E', text: 'Valor Basal, Valor Intermediário e Valor de Descarte.' }
      ],
      correctAnswer: 'A',
      explanation: 'Resolução CONAMA 420/09: VRQ (concentração natural do elemento sem interferência antrópica); VP (limite além do qual podem ocorrer alterações prejudiciais à qualidade do solo); VI (concentração acima da qual existem riscos potenciais à saúde humana para cenários agrícola, residencial e industrial).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 107, topic: topics[7],
      statement: 'Na sucessão ecológica aplicada à Recuperação de Áreas Degradadas (PRAD), as ESPÉCIES PIONEIRAS na revegetação vegetal destacam-se por apresentar quais características ecológicas?',
      options: [
        { id: 'A', text: 'Crescimento rápido, rusticidade, tolerância à alta luminosidade e insolação direta, produção abundante de sementes pequenas de fácil dispersão e capacidade de melhorar as condições edáficas iniciais.' },
        { id: 'B', text: 'Crescimento extremamente lento, exigência de sombra densa permanente e sementes pesadas que germinam apenas em solos saturados de matéria orgânica.' },
        { id: 'C', text: 'Incapacidade total de realizar simbiose com micorrizas ou bactérias fixadoras de nitrogênio.' },
        { id: 'D', text: 'Produção exclusiva de flores subterrâneas com reprodução estritamente clonal.' },
        { id: 'E', text: 'Necessidade de adubação química diária e irrigação por gotejamento ininterrupta.' }
      ],
      correctAnswer: 'A',
      explanation: 'As espécies pioneiras colonizam ambientes abertos e degradados, tolerando pleno sol, fixando nitrogênio e gerando biomassa para permitir o estabelecimento das espécies secundárias e climácicas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 108, topic: topics[7],
      statement: 'O processo erosivo hídrico linear que tem início como um sulco superficial e evolui para uma incisão profunda e avançada no solo, atingindo o horizonte freático e provocando desmoronamento progressivo de taludes laterais, denomina-se:',
      options: [
        { id: 'A', text: 'Erosão laminar uniforme.' },
        { id: 'B', text: 'Voçoroca (ou boçoroca).' },
        { id: 'C', text: 'Pedogênese aluvial.' },
        { id: 'D', text: 'Compactação superficial por pisoteio.' },
        { id: 'E', text: 'Lixiviação química de bases trocáveis.' }
      ],
      correctAnswer: 'B',
      explanation: 'A voçoroca é a forma mais grave de erosão hídrica linear acelerada, caracterizada por incisões profundas que interceptam o lençol freático, exigindo obras de bioengenharia e drenagem profunda para contenção.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 109, topic: topics[7],
      statement: 'Em projetos de controle de erosão e estabilização geotécnica de taludes em áreas degradadas, a técnica de BIOENGENHARIA que utiliza mantas orgânicas flexíveis (biodegradáveis, fabricadas com fibra de coco ou palha) associadas a hidrossemeadura de sementes nativas e fixação com grampos denomina-se:',
      options: [
        { id: 'A', text: 'Biomanta antierosiva.' },
        { id: 'B', text: 'Muro de concreto ciclópico usinado.' },
        { id: 'C', text: 'Cortina atirantada pesada.' },
        { id: 'D', text: 'Solo grampeado com concreto projetado.' },
        { id: 'E', text: 'Gabião metálico tipo caixa.' }
      ],
      correctAnswer: 'A',
      explanation: 'As biomantas protegem o solo contra o impacto direto das gotas de chuva (splash) e escoamento superficial enquanto as sementes germinam e enraízam.',
      difficulty: 'Fácil', year: 2023
    },
    {
      id: 110, topic: topics[7],
      statement: 'A técnica de remediação in situ de solos contaminados por compostos orgânicos voláteis (COVs, como gasolina e solventes clorados) na zona vadosa (não saturada), que consiste na indução de fluxo de ar através de poços de extração a vácuo para volatilizar e extrair os contaminantes, denomina-se:',
      options: [
        { id: 'A', text: 'Extração de Vapores do Solo (SVE - Soil Vapor Extraction).' },
        { id: 'B', text: 'Aterro de confinamento de classe I.' },
        { id: 'C', text: 'Fitoextração de metais pesados.' },
        { id: 'D', text: 'Solidificação com cimento Portland.' },
        { id: 'E', text: 'Vitrificação por plasma térmico in situ.' }
      ],
      correctAnswer: 'A',
      explanation: 'A extração de vapores do solo (SVE) aplica vácuo nos poros do solo não saturado para extrair vapores de solventes e combustíveis voláteis para tratamento em carvão ativado na superfície.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 111, topic: topics[7],
      statement: 'A FITORREMEDIAÇÃO é uma tecnologia sustentável de remediação que utiliza plantas vivas e seus microrganismos associados para degradar, imobilizar ou extrair contaminantes do solo e da água. A modalidade em que as plantas absorvem metais pesados do solo pelas raízes e os translocam para as folhas e caules (que são posteriormente colhidos e incinerados com segurança) é chamada de:',
      options: [
        { id: 'A', text: 'Fitoestabilização.' },
        { id: 'B', text: 'Fitoextração (ou fitoacumulação).' },
        { id: 'C', text: 'Fitovolatilização.' },
        { id: 'D', text: 'Rizodegradação.' },
        { id: 'E', text: 'Fitodegradação enzimática.' }
      ],
      correctAnswer: 'B',
      explanation: 'Fitoextração consiste no uso de plantas hiperacumuladoras para absorver metais do solo e concentrá-los na biomassa aérea colhível.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 112, topic: topics[7],
      statement: 'O ensaio de permeabilidade de solos em laboratório com permeâmetro de carga constante é mais adequado para a determinação do coeficiente de condutividade hidráulica (k) de:',
      options: [
        { id: 'A', text: 'Solos granulares permeáveis (areias e pedregulhos).' },
        { id: 'B', text: 'Argilas muito compactas e impermeáveis.' },
        { id: 'C', text: 'Rochas basálticas sãs sem fraturas.' },
        { id: 'D', text: 'Camadas de asfalto impermeabilizante.' },
        { id: 'E', text: 'Solos turfosos congelados.' }
      ],
      correctAnswer: 'A',
      explanation: 'Carga constante é utilizada para solos de alta condutividade hidráulica (areias e cascalhos, k > 10^-3 cm/s). Para argilas e siltes impermeáveis, usa-se o permeâmetro de carga variável.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 113, topic: topics[7],
      statement: 'No gerenciamento de áreas contaminadas segundo a Resolução CONAMA nº 420/2009, a etapa inicial que consiste no levantamento de dados históricos, análise de fotos aéreas, vistorias de campo e entrevistas para identificar atividades suspeitas de contaminação denomina-se:',
      options: [
        { id: 'A', text: 'Avaliação Preliminar.' },
        { id: 'B', text: 'Investigação Detalhada com modelagem hidrogeológica tridimensional.' },
        { id: 'C', text: 'Avaliação de Risco à Saúde Humana em modelo matemático multimídia.' },
        { id: 'D', text: 'Remediação em escala piloto industrial.' },
        { id: 'E', text: 'Monitoramento pós-encerramento de 20 anos.' }
      ],
      correctAnswer: 'A',
      explanation: 'O fluxo de gerenciamento inicia-se com a Avaliação Preliminar (levantamento não intrusivo), seguida da Investigação Confirmatória, Investigação Detalhada, Avaliação de Risco e Plano de Intervenção/Remediação.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 114, topic: topics[7],
      statement: 'Na contaminação de aquíferos subterrâneos por derivados de petróleo, a fase líquida imiscível e menos densa que a água subterrânea que flutua sobre o topo da franja capilar e lençol freático é denominada:',
      options: [
        { id: 'A', text: 'DNAPL (Dense Non-Aqueous Phase Liquid).' },
        { id: 'B', text: 'LNAPL (Light Non-Aqueous Phase Liquid - Líquido de Fase Não Aquosa Leve).' },
        { id: 'C', text: 'Fase dissolvida saturada.' },
        { id: 'D', text: 'Fase gasosa adsorvida.' },
        { id: 'E', text: 'Precipitado insolúvel de fundo.' }
      ],
      correctAnswer: 'B',
      explanation: 'LNAPLs (gasolina, diesel, querosene) têm densidade < 1,0 g/cm³ e flutuam no lençol freático. DNAPLs (solventes clorados como PCE e TCE) têm densidade > 1,0 g/cm³ e afundam até o fundo do aquífero.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 115, topic: topics[7],
      statement: 'O processo de BIORREMEDIAÇÃO que consiste na injeção ou adição de nutrientes essenciais (como compostos de Nitrogênio e Fósforo) e oxigênio no solo para estimular a atividade degradadora das populações bacterianas autóctones já presentes no local denomina-se:',
      options: [
        { id: 'A', text: 'Bioaumento (Bioaugmentation).' },
        { id: 'B', text: 'Bioestimulação (Biostimulation).' },
        { id: 'C', text: 'Eletrocinética.' },
        { id: 'D', text: 'Incineração ex situ.' },
        { id: 'E', text: 'Flotação por ar induzido.' }
      ],
      correctAnswer: 'B',
      explanation: 'Bioestimulação = adição de nutrientes e aceptores de elétrons para ativar microrganismos nativos. Bioaumento = inoculação de microrganismos exógenos especializados.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 116, topic: topics[7],
      statement: 'A técnica agrícola e ambiental de conservação de solos que consiste no plantio e cultivo de lavouras em linhas transversais à declividade natural do terreno, acompanhando as curvas de nível, tem como objetivo primordial:',
      options: [
        { id: 'A', text: 'Reduzir a velocidade do escoamento superficial da água de chuva, aumentando a infiltração no solo e minimizando o arraste de sedimentos e nutrientes.' },
        { id: 'B', text: 'Aumentar a velocidade do escoamento da água para drenar o solo rapidamente.' },
        { id: 'C', text: 'Permitir a passagem de máquinas pesadas em velocidade máxima descendente.' },
        { id: 'D', text: 'Facilitar a lixiviação de fertilizantes para os corpos d\'água.' },
        { id: 'E', text: 'Eliminar a necessidade de rotação de culturas.' }
      ],
      correctAnswer: 'A',
      explanation: 'O plantio em curvas de nível cria barreiras mecânicas à descida da água, reduzindo a energia cinética do escoamento e a erosão laminar e em sulcos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 117, topic: topics[7],
      statement: 'O Plano de Recuperação de Áreas Degradadas (PRAD) é um instrumento técnico exigido pelo órgão ambiental no licenciamento de atividades minerárias e obras com supressão de vegetação. O objetivo final do PRAD é:',
      options: [
        { id: 'A', text: 'Restabelecer a forma do relevo, a estabilidade física do solo e a função ecológica e produtiva da área degradada de forma sustentável e compatível com o plano de uso futuro.' },
        { id: 'B', text: 'Assegurar que a empresa não pague impostos municipais durante a mineração.' },
        { id: 'C', text: 'Transformar obrigatoriamente toda área degradada em lago artificial para piscicultura comercial.' },
        { id: 'D', text: 'Pavimentar toda a superfície com asfalto impermeável.' },
        { id: 'E', text: 'Substituir a vegetação nativa por espécies exóticas invasoras de crescimento rápido como eucalipto e pinus exclusivamente.' }
      ],
      correctAnswer: 'A',
      explanation: 'O PRAD visa promover o retorno do sítio degradado a uma forma de utilização, de acordo com plano pré-estabelecido, alcançando estabilidade do solo e reabilitação dos processos ecológicos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 118, topic: topics[7],
      statement: 'A capacidade de troca de cátions (CTC) de um solo mede sua habilidade em reter e disponibilizar cátions nutrientes (Ca2+, Mg2+, K+, Na+) para as plantas e é fortemente influenciada pelo teor de:',
      options: [
        { id: 'A', text: 'Matéria orgânica decomposta (húmus) e fração argila do solo.' },
        { id: 'B', text: 'Quartzo e areia grossa exclusivamente.' },
        { id: 'C', text: 'Pedregulhos de granito.' },
        { id: 'D', text: 'Gás nitrogênio na atmosfera.' },
        { id: 'E', text: 'Vidro moído reciclado.' }
      ],
      correctAnswer: 'A',
      explanation: 'Os coloides de argila e matéria orgânica possuem cargas elétricas superficiais negativas que atraem e retêm cátions, aumentando a fertilidade do solo e a capacidade de retenção de nutrientes.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 119, topic: topics[7],
      statement: 'Na avaliação de risco à saúde humana em áreas contaminadas, o conceito de "Via de Ingresso" ou "Via de Exposição" refere-se ao mecanismo pelo qual o contaminante entra no organismo humano. As três principais vias de exposição avaliadas são:',
      options: [
        { id: 'A', text: 'Ingestão (água, solo ou alimentos contaminados), Inalação (vapores ou material particulado) e Contato Dérmico (absorção cutânea através da pele).' },
        { id: 'B', text: 'Visão, Audição e Olfato.' },
        { id: 'C', text: 'Radiação cósmica, Pressão hidrostática e Ondas de rádio.' },
        { id: 'D', text: 'Convecção, Condução e Radiação térmica.' },
        { id: 'E', text: 'Injeção intravenosa obrigatória e transfusão de plasma.' }
      ],
      correctAnswer: 'A',
      explanation: 'A modelagem de risco toxicológico avalia a dose diária crônica absorvida por via oral (ingestão), inalatória (inalação de vapores/poeiras) e dérmica (contato do solo/água com a pele).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 120, topic: topics[7],
      statement: 'A técnica de despoluição de águas subterrâneas contaminadas conhecida como BARREIRA REATIVA PERMEÁVEL (PRB - Permeable Reactive Barrier) consiste em:',
      options: [
        { id: 'A', text: 'Construir uma trincheira subterrânea perpendicular ao fluxo da pluma preenchida com material reativo (como ferro de valência zero - Fe0), através da qual a água subterrânea flui naturalmente por gradiente hidráulico sofrendo degradação ou retenção dos poluentes.' },
        { id: 'B', text: 'Instalar um muro de concreto impermeável de 50 metros de profundidade que bloqueia permanentemente o fluxo de água.' },
        { id: 'C', text: 'Bombear toda a água do aquífero para evaporar em tanques a céu aberto.' },
        { id: 'D', text: 'Injetar óleo diesel no aquífero para encapsular os metais pesados.' },
        { id: 'E', text: 'Congelar o solo com nitrogênio líquido permanentemente.' }
      ],
      correctAnswer: 'A',
      explanation: 'As PRBs tratam passivamente a pluma de contaminantes in situ: a água flui pelo leito poroso reativo (ex: Fe0 desclora solventes clorados) sem custo de bombeamento superficial.',
      difficulty: 'Médio', year: 2024
    }
  ];

  // Topic 9: Geoprocessamento, SIG e Sensoriamento Remoto (121-135)
  const q_sig = [
    {
      id: 121, topic: topics[8],
      statement: 'O Sistema Geodésico de Referência oficial adotado no Brasil pelo IBGE (Resolução PR nº 01/2005) para todas as atividades de mapeamento, georreferenciamento e cadastramento ambiental é o:',
      options: [
        { id: 'A', text: 'SAD 69 (South American Datum 1969).' },
        { id: 'B', text: 'SIRGAS 2000 (Sistema de Referência Geocêntrico para as Américas).' },
        { id: 'C', text: 'Córrego Alegre.' },
        { id: 'D', text: 'WGS 84 militar norte-americano.' },
        { id: 'E', text: 'Astro Chuá.' }
      ],
      correctAnswer: 'B',
      explanation: 'O SIRGAS 2000 é o referencial geodésico oficial do Sistema Geodésico Brasileiro (SGB), sendo geocêntrico e compatível com as tecnologias GNSS/GPS modernas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 122, topic: topics[8],
      statement: 'No Sistema de Projeção Cartográfica Universal Transversa de Mercator (UTM), a superfície terrestre é dividida em 60 fusos de longitude, cada um com amplitude angular de:',
      options: [
        { id: 'A', text: '3 graus.' },
        { id: 'B', text: '6 graus.' },
        { id: 'C', text: '10 graus.' },
        { id: 'D', text: '15 graus.' },
        { id: 'E', text: '30 graus.' }
      ],
      correctAnswer: 'B',
      explanation: 'A projeção UTM divide a Terra em 60 fusos de 6º de longitude cada (60 x 6º = 360º), numerados de 1 a 60 de oeste para leste a partir do antimeridiano de Greenwich (180º W).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 123, topic: topics[8],
      statement: 'Em Sistemas de Informações Geográficas (SIG), a estrutura de dados MATRICIAL (RASTER) é caracterizada por:',
      options: [
        { id: 'A', text: 'Representar feições geográficas por pontos, linhas e polígonos com coordenadas vetoriais precisas.' },
        { id: 'B', text: 'Uma malha regular quadriculada de células (pixels) organizadas em linhas e colunas, onde cada célula armazena um valor numérico que representa a informação do atributo (ex: imagens de satélite, elevação MDE).' },
        { id: 'C', text: 'Tabelas relacionais sem qualquer componente espacial.' },
        { id: 'D', text: 'Arquivos de áudio com instruções verbais de navegação.' },
        { id: 'E', text: 'Modelos CAD 3D exclusivamente vetoriais em curvas de Bézier.' }
      ],
      correctAnswer: 'B',
      explanation: 'O modelo Raster é uma matriz contínua de pixels (linhas e colunas), ideal para variáveis contínuas como elevação (MDE), temperatura e imagens orbitais.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 124, topic: topics[8],
      statement: 'O Índice de Vegetação por Diferença Normalizada (NDVI - Normalized Difference Vegetation Index), amplamente utilizado no monitoramento ambiental de florestas e desmatamento por sensoriamento remoto, é calculado a partir da reflectância nas bandas do:',
      options: [
        { id: 'A', text: 'Infravermelho Próximo (NIR) e Vermelho Visível (RED), pela fórmula: NDVI = (NIR - RED) / (NIR + RED).' },
        { id: 'B', text: 'Azul e Verde, pela fórmula: NDVI = Azul / Verde.' },
        { id: 'C', text: 'Infravermelho Termal e Ultravioleta, pela fórmula: NDVI = Termal - UV.' },
        { id: 'D', text: 'Micro-ondas e Raios X.' },
        { id: 'E', text: 'Banda Pancromática dividida pela altitude do satélite.' }
      ],
      correctAnswer: 'A',
      explanation: 'A vegetação verde saudável absorve o vermelho (pela clorofila) e reflete fortemente o infravermelho próximo (pela estrutura celular foliar do mesófilo), resultando em valores de NDVI positivos e elevados (0,5 a 0,9).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 125, topic: topics[8],
      statement: 'A RESOLUÇÃO ESPACIAL de um sensor orbital de sensoriamento remoto define:',
      options: [
        { id: 'A', text: 'O número e a largura das faixas do espectro eletromagnético que o sensor é capaz de registrar.' },
        { id: 'B', text: 'A menor dimensão linear do terreno representada por um pixel na imagem (tamanho do pixel no chão, ex: 10 m no Sentinel-2, 30 m no Landsat-8).' },
        { id: 'C', text: 'O intervalo de tempo que o satélite leva para revisitar e fotografar o mesmo ponto na Terra.' },
        { id: 'D', text: 'O número de níveis de cinza (bits de quantização) que o sensor pode quantificar.' },
        { id: 'E', text: 'A altitude da órbita do satélite em quilômetros.' }
      ],
      correctAnswer: 'B',
      explanation: 'Resolução espacial = tamanho da área no solo correspondente a um pixel. Resolução espectral = bandas; Resolução temporal = tempo de revisita; Resolução radiométrica = sensibilidade em bits.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 126, topic: topics[8],
      statement: 'O Cadastro Ambiental Rural (CAR), criado pelo Código Florestal (Lei Federal nº 12.651/2012), é um instrumento obrigatório para todos os imóveis rurais do país. A natureza jurídica do CAR é:',
      options: [
        { id: 'A', text: 'Registro público eletrônico de âmbito nacional, obrigatório para todos os imóveis rurais, com a finalidade de integrar as informações ambientais das propriedades rurais, compondo base de dados para controle, monitoramento e combate ao desmatamento.' },
        { id: 'B', text: 'Título definitivo de propriedade imobiliária que substitui a escritura no Cartório de Registro de Imóveis.' },
        { id: 'C', text: 'Licença ambiental definitiva de exploração agropecuária irrestrita.' },
        { id: 'D', text: 'Imposto municipal sobre a posse de tratores e colheitadeiras.' },
        { id: 'E', text: 'Cadastro facultativo exclusivo para grandes latifúndios exportadores de soja.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 29 da Lei 12.651/12: o CAR é registro público eletrônico obrigatório para todos os imóveis rurais, integrando dados de APPs, Reserva Legal, áreas de uso restrito e remanescentes florestais.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 127, topic: topics[8],
      statement: 'Em um SIG, a operação de geoprocessamento que cria uma zona poligonal de influência ao redor de uma feição geográfica (ponto, linha ou polígono) a uma distância pré-determinada (por exemplo, faixa de 30 metros ao longo de um curso d\'água) denomina-se:',
      options: [
        { id: 'A', text: 'Buffer (ou Área de Entorno/Amortecimento).' },
        { id: 'B', text: 'Dissolve (Dissolver feições).' },
        { id: 'C', text: 'Clip (Recortar).' },
        { id: 'D', text: 'Union (União de tabelas).' },
        { id: 'E', text: 'Krigagem esférica.' }
      ],
      correctAnswer: 'A',
      explanation: 'A ferramenta Buffer gera polígonos de raio ou largura constante ao redor de geometrias, sendo fundamental para delimitar faixas de APP de cursos d\'água, nascentes e estradas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 128, topic: topics[8],
      statement: 'O método geoestatístico de interpolação espacial amplamente utilizado em geologia e solos que estima valores de uma variável regionalizada em locais não amostrados, calculando ponderadores com base na correlação espacial modelada por um Semivariograma e garantindo estimador não viesado de variância mínima, denomina-se:',
      options: [
        { id: 'A', text: 'Krigagem (Kriging).' },
        { id: 'B', text: 'Interpolação por Vizinho Mais Próximo (Nearest Neighbor).' },
        { id: 'C', text: 'Regressão Linear Simples sem termos espaciais.' },
        { id: 'D', text: 'Média aritmética simples de todas as amostras do estado.' },
        { id: 'E', text: 'Transformada Rápida de Fourier (FFT).' }
      ],
      correctAnswer: 'A',
      explanation: 'A Krigagem é o método geoestatístico por excelência, que utiliza a função do semivariograma para modelar a dependência espacial e ponderar as amostras vizinhas (BLUE - Best Linear Unbiased Estimator).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 129, topic: topics[8],
      statement: 'O Modelo Digital de Elevação (MDE) gerado por sensores interferométricos de radar (como a missão SRTM) permite a derivação de diversos parâmetros topográficos e hidrológicos essenciais em SIG, EXCETO:',
      options: [
        { id: 'A', text: 'Mapa de declividade (slope) e orientação das encostas (aspect).' },
        { id: 'B', text: 'Direção de fluxo e acumulação de fluxo superficial para delimitação automática de bacias hidrográficas.' },
        { id: 'C', text: 'Curvas de nível e relevo sombreado (hillshade).' },
        { id: 'D', text: 'Classificação mineralógica e teor exato de ouro no subsolo a 500 metros de profundidade.' },
        { id: 'E', text: 'Rede de drenagem potencial.' }
      ],
      correctAnswer: 'D',
      explanation: 'O MDE representa a altitude da superfície do terreno, permitindo extrair declividade, bacias e drenagem, mas não fornece dados mineralógicos ou geológicos de subsolo profundo.',
      difficulty: 'Fácil', year: 2023
    },
    {
      id: 130, topic: topics[8],
      statement: 'No georreferenciamento de imóveis rurais no Brasil segundo as normas do INCRA (Lei nº 10.267/2001), o levantamento de vértices de limites de propriedade exige o uso de receptores GNSS de precisão que operam pelo método:',
      options: [
        { id: 'A', text: 'Navegação por smartphone civil com precisão de 15 metros.' },
        { id: 'B', text: 'Posicionamento por Ponto Preciso (PPP) ou Relativo Estático com receptores GNSS geodésicos de dupla frequência (L1/L2).' },
        { id: 'C', text: 'Bússola de mão e passos contados a pé.' },
        { id: 'D', text: 'Estimativa visual a partir de imagens do Google Earth sem pontos de apoio.' },
        { id: 'E', text: 'Medição com odômetro veicular acoplado a trator.' }
      ],
      correctAnswer: 'B',
      explanation: 'As normas do INCRA exigem precisão posicional submétrica/centimétrica (ex: 0,5 m para limites artificiais e 0,1 m para vértices de apoio), obtida via receptores geodésicos e pós-processamento com a RBMC.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 131, topic: topics[8],
      statement: 'Na representação em escala cartográfica, uma distância de 5 centímetros medida em uma carta topográfica na escala 1:50.000 corresponde no terreno real a uma distância linear de:',
      options: [
        { id: 'A', text: '250 metros.' },
        { id: 'B', text: '2,5 quilômetros (2.500 metros).' },
        { id: 'C', text: '25 quilômetros.' },
        { id: 'D', text: '500 metros.' },
        { id: 'E', text: '50 metros.' }
      ],
      correctAnswer: 'B',
      explanation: 'D = d · E = 5 cm · 50.000 = 250.000 cm = 2.500 metros = 2,5 km.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 132, topic: topics[8],
      statement: 'A técnica de CLASSIFICAÇÃO SUPERVISIONADA de imagens de satélite para mapeamento do uso e cobertura da terra diferencia-se da classificação não supervisionada porque:',
      options: [
        { id: 'A', text: 'Requer que o analista ambiental selecione previamente na imagem "amostras de treinamento" de classes conhecidas (ex: água, mata, pastagem, solo exposto) para treinar o algoritmo estatístico classificador (como Maximum Likelihood ou Random Forest).' },
        { id: 'B', text: 'Não utiliza nenhum tipo de algoritmo computacional.' },
        { id: 'C', text: 'Agrupa os pixels automaticamente por clusters espectrais sem conhecimento prévio do terreno.' },
        { id: 'D', text: 'Aplica-se apenas a imagens em preto e branco de alta resolução temporal.' },
        { id: 'E', text: 'Gera mapas sem possibilidade de validação por matriz de confusão.' }
      ],
      correctAnswer: 'A',
      explanation: 'Na classificação supervisionada, o analista define áreas de treino conhecidas com assinaturas espectrais de referência para que o classificador mapeie toda a cena.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 133, topic: topics[8],
      statement: 'Em sensoriamento remoto, a região do espectro eletromagnético com comprimentos de onda entre 0,7 µm e 1,4 µm, invisível ao olho humano mas essencial para o estudo da biomassa vegetal e vigor foliar, corresponde à faixa do:',
      options: [
        { id: 'A', text: 'Luz Visível Azul.' },
        { id: 'B', text: 'Infravermelho Próximo (NIR - Near Infrared).' },
        { id: 'C', text: 'Raios Gama.' },
        { id: 'D', text: 'Micro-ondas banda X.' },
        { id: 'E', text: 'Ultravioleta B.' }
      ],
      correctAnswer: 'B',
      explanation: 'O Infravermelho Próximo (0,7 a 1,4 µm) tem reflexão máxima nas estruturas celulares das folhas verdes saudáveis, sendo o alicerce dos índices de vegetação.',
      difficulty: 'Fácil', year: 2023
    },
    {
      id: 134, topic: topics[8],
      statement: 'A operação de geoprocessamento em SIG que extrai feições de uma camada de entrada que estão contidas dentro do limite poligonal de outra camada de contorno (atuando como uma "fôrma de corte"), preservando apenas a área de interesse e seus atributos, denomina-se:',
      options: [
        { id: 'A', text: 'Clip (Recortar).' },
        { id: 'B', text: 'Buffer circular.' },
        { id: 'C', text: 'Convex Hull.' },
        { id: 'D', text: 'Voronoi / Polígonos de Thiessen.' },
        { id: 'E', text: 'Krigagem ordinária.' }
      ],
      correctAnswer: 'A',
      explanation: 'A ferramenta Clip recorta o layer de entrada com base no polígono de recorte, mantendo a geometria e tabela de atributos apenas dentro do limite recortado.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 135, topic: topics[8],
      statement: 'O Sistema de Cadastro Ambiental Rural (SICAR) é a plataforma eletrônica federal de âmbito nacional sob responsabilidade do Ministério do Meio Ambiente e do Serviço Florestal Brasileiro. No SICAR, a sobreposição indevida de cadastros declarados de imóveis rurais sobre Terras Indígenas homologadas ou Unidades de Conservação de Proteção Integral acarreta:',
      options: [
        { id: 'A', text: 'Bloqueio, suspensão ou cancelamento do cadastro após análise técnica pelos órgãos competentes.' },
        { id: 'B', text: 'Desapropriação sumária e automática da Terra Indígena em favor do posseiro.' },
        { id: 'C', text: 'Aprovação automática sem necessidade de conferência cartográfica.' },
        { id: 'D', text: 'Concessão de isenção de imposto de renda ao proprietário autodeclarado.' },
        { id: 'E', text: 'Emissão imediata de licença de desmatamento.' }
      ],
      correctAnswer: 'A',
      explanation: 'O SICAR cruza a malha fundiária declarada com terras indígenas e UCs; a sobreposição veda a validação e gera pendências/cancelamento do CAR.',
      difficulty: 'Médio', year: 2024
    }
  ];

  // Topic 10: Gestão Ambiental, Crimes e Código Florestal (136-150)
  const q_gestao_crimes = [
    {
      id: 136, topic: topics[9],
      statement: 'A norma ABNT NBR ISO 14001:2015 especifica os requisitos para um Sistema de Gestão Ambiental (SGA). A estrutura metodológica fundamental sobre a qual a ISO 14001 é construída é o ciclo de melhoria contínua denominado:',
      options: [
        { id: 'A', text: 'Ciclo PDCA (Plan - Do - Check - Act / Planejar - Executar - Checar - Agir).' },
        { id: 'B', text: 'Matriz SWOT (Forças, Fraquezas, Oportunidades e Ameaças).' },
        { id: 'C', text: 'Diagrama de Ishikawa (Espinha de Peixe).' },
        { id: 'D', text: 'Metodologia 5S.' },
        { id: 'E', text: 'Curva ABC de inventário.' }
      ],
      correctAnswer: 'A',
      explanation: 'O SGA segundo a ISO 14001:2015 baseia-se no ciclo PDCA (Planejar os objetivos e processos; Executar/implementar; Checar e monitorar; Agir para melhoria contínua).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 137, topic: topics[9],
      statement: 'Na terminologia da norma ISO 14001:2015, a diferença conceitual entre "Aspecto Ambiental" e "Impacto Ambiental" é:',
      options: [
        { id: 'A', text: 'Aspecto Ambiental é o elemento das atividades, produtos ou serviços de uma organização que interage ou pode interagir com o meio ambiente (a causa, ex: emissão de gases); Impacto Ambiental é a modificação no meio ambiente decorrente desse aspecto (o efeito, ex: poluição do ar).' },
        { id: 'B', text: 'Impacto é a causa inicial gerada pela indústria e Aspecto é o custo financeiro da multa.' },
        { id: 'C', text: 'Não há diferença conceitual, sendo termos estritamente sinônimos na norma.' },
        { id: 'D', text: 'Aspecto refere-se apenas à fauna e Impacto refere-se apenas à flora.' },
        { id: 'E', text: 'Aspecto é a auditoria externa e Impacto é o selo de certificação verde.' }
      ],
      correctAnswer: 'A',
      explanation: 'Causa e Efeito: Aspecto = elemento da atividade que interage com o meio ambiente (ex: consumo de água, geração de resíduos). Impacto = qualquer alteração no meio ambiente resultante desse aspecto.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 138, topic: topics[9],
      statement: 'A Lei Federal nº 9.605/1998 (Lei de Crimes Ambientais) inovou no ordenamento jurídico brasileiro ao prever expressamente a responsabilidade penal da PESSOA JURÍDICA. Nos termos do Art. 3º dessa lei, as pessoas jurídicas serão responsabilizadas penalmente quando a infração for cometida:',
      options: [
        { id: 'A', text: 'Por decisão de seu representante legal ou contratual, ou de seu órgão colegiado, no interesse ou benefício da sua entidade.' },
        { id: 'B', text: 'Apenas se todos os funcionários da empresa confessarem o crime em juízo.' },
        { id: 'C', text: 'Exclusivamente quando se tratar de empresa pública federal com capital 100% estatal.' },
        { id: 'D', text: 'Com pena privativa de liberdade em regime fechado aplicada aos diretores sem julgamento prévio.' },
        { id: 'E', text: 'Desde que o dano ambiental tenha atingido mais de três estados da federação.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 3º da Lei 9.605/98: as pessoas jurídicas respondem penal, civil e administrativamente quando a infração for cometida por decisão de seu representante ou colegiado, no interesse ou benefício da empresa.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 139, topic: topics[9],
      statement: 'Dentre as penas aplicáveis à pessoa jurídica condenada por crime ambiental na Lei nº 9.605/1998 (Art. 21), NÃO se inclui:',
      options: [
        { id: 'A', text: 'Multa.' },
        { id: 'B', text: 'Penas restritivas de direitos (suspensão parcial ou total de atividades, interdição temporária de estabelecimento e proibição de contratar com o Poder Público).' },
        { id: 'C', text: 'Prestação de serviços à comunidade (custeio de programas ambientais e execução de obras de recuperação).' },
        { id: 'D', text: 'Pena de prisão em regime fechado na penitenciária para a pessoa jurídica.' },
        { id: 'E', text: 'Liquidação forçada (quando a pessoa jurídica for constituída ou utilizada com o fim preponderante de cometer crime ambiental).' }
      ],
      correctAnswer: 'D',
      explanation: 'Pessoas jurídicas são sujeitas a multa, penas restritivas de direitos, prestação de serviços à comunidade e liquidação forçada. Prisão é pena exclusiva de pessoas físicas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 140, topic: topics[9],
      statement: 'O Sistema Nacional de Unidades de Conservação da Natureza (SNUC - Lei Federal nº 9.985/2000) divide as Unidades de Conservação em dois grandes grupos: Proteção Integral e Uso Sustentável. Assinale a alternativa que apresenta EXCLUSIVAMENTE unidades de PROTEÇÃO INTEGRAL:',
      options: [
        { id: 'A', text: 'Estação Ecológica, Reserva Biológica, Parque Nacional, Monumento Natural e Refúgio de Vida Silvestre.' },
        { id: 'B', text: 'Área de Proteção Ambiental (APA), Floresta Nacional e Reserva Extrativista.' },
        { id: 'C', text: 'Reserva de Desenvolvimento Sustentável e Reserva de Fauna.' },
        { id: 'D', text: 'Área de Relevante Interesse Ecológico (ARIE) e RPPN.' },
        { id: 'E', text: 'Reserva Particular do Patrimônio Natural e Horto Florestal Municipal.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 8º da Lei 9.985/2000: o grupo de Proteção Integral é composto por: Estação Ecológica, Reserva Biológica, Parque Nacional/Estadual/Municipal, Monumento Natural e Refúgio de Vida Silvestre.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 141, topic: topics[9],
      statement: 'Segundo o SNUC (Lei nº 9.985/2000), o objetivo básico das Unidades de Conservação de PROTEÇÃO INTEGRAL é:',
      options: [
        { id: 'A', text: 'Preservar a natureza, sendo admitido apenas o uso indireto dos seus recursos naturais (como pesquisa científica, educação ambiental e turismo ecológico controlado), com exceção dos casos previstos em lei.' },
        { id: 'B', text: 'Compatibilizar a conservação da natureza com o uso direto sustentável de parcela dos seus recursos naturais por comunidades tradicionais.' },
        { id: 'C', text: 'Permitir a exploração mineral e desmatamento sob regime de concessão florestal de grande porte.' },
        { id: 'D', text: 'Assentar trabalhadores rurais desabrigados para agricultura intensiva.' },
        { id: 'E', text: 'Construir distritos industriais de exportação.' }
      ],
      correctAnswer: 'A',
      explanation: 'Proteção Integral admite apenas uso indireto (não envolve consumo, coleta ou dano). O Uso Sustentável compatibiliza conservação com uso direto sustentável dos recursos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 142, topic: topics[9],
      statement: 'O Novo Código Florestal (Lei Federal nº 12.651/2012) define ÁREA DE PRESERVAÇÃO PERMANENTE (APP) como área protegida, coberta ou não por vegetação nativa, com a função ambiental de:',
      options: [
        { id: 'A', text: 'Preservar os recursos hídricos, a paisagem, a estabilidade geológica e a biodiversidade, facilitar o fluxo gênico de fauna e flora, proteger o solo e assegurar o bem-estar das populações humanas.' },
        { id: 'B', text: 'Garantir espaço exclusivo para a construção de rodovias e ferrovias expressas.' },
        { id: 'C', text: 'Fornecer madeira para serrarias sob regime de corte raso anual.' },
        { id: 'D', text: 'Permitir o loteamento imobiliário fechado de alto padrão à beira de represas.' },
        { id: 'E', text: 'Impedir qualquer tipo de fiscalização dos órgãos ambientais.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 3º, II, da Lei 12.651/12: define a função ambiental fundamental das Áreas de Preservação Permanente (APPs).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 143, topic: topics[9],
      statement: 'De acordo com o Art. 4º da Lei Federal nº 12.651/2012, constitui Área de Preservação Permanente (APP) ao longo de qualquer curso d\'água natural perene e intermitente, com largura inferior a 10 metros, a faixa marginal mínima de:',
      options: [
        { id: 'A', text: '5 metros.' },
        { id: 'B', text: '15 metros.' },
        { id: 'C', text: '30 metros.' },
        { id: 'D', text: '50 metros.' },
        { id: 'E', text: '100 metros.' }
      ],
      correctAnswer: 'C',
      explanation: 'Art. 4º, I, "a", da Lei 12.651/12: faixa marginal de 30 metros para cursos d\'água com menos de 10 metros de largura.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 144, topic: topics[9],
      statement: 'Conforme a Lei nº 12.651/2012, no entorno de NASCENTES e olhos d\'água perenes, qualquer que seja sua situação topográfica, a Área de Preservação Permanente (APP) deve ter um raio mínimo de:',
      options: [
        { id: 'A', text: '15 metros.' },
        { id: 'B', text: '30 metros.' },
        { id: 'C', text: '50 metros.' },
        { id: 'D', text: '100 metros.' },
        { id: 'E', text: '500 metros.' }
      ],
      correctAnswer: 'C',
      explanation: 'Art. 4º, IV, da Lei 12.651/12: nascentes e olhos d\'água perenes exigem faixa marginal de APP em raio mínimo de 50 metros.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 145, topic: topics[9],
      statement: 'No que tange à RESERVA LEGAL (RL) estabelecida no Código Florestal (Lei nº 12.651/2012), assinale o percentual mínimo de cobertura de vegetação nativa exigido para imóveis rurais localizados no bioma Amazônia em áreas de florestas:',
      options: [
        { id: 'A', text: '20%.' },
        { id: 'B', text: '35%.' },
        { id: 'C', text: '50%.' },
        { id: 'D', text: '80%.' },
        { id: 'E', text: '100%.' }
      ],
      correctAnswer: 'D',
      explanation: 'Art. 12 da Lei 12.651/12: Reserva Legal na Amazônia Legal: 80% em área de floresta; 35% em cerrado na Amazônia Legal; 20% em campos gerais na Amazônia Legal; e 20% nas demais regiões do país.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 146, topic: topics[9],
      statement: 'Segundo o Código Florestal (Lei nº 12.651/2012), a intervenção ou supressão de vegetação nativa em Área de Preservação Permanente (APP) somente poderá ser autorizada pelo órgão ambiental em hipóteses de:',
      options: [
        { id: 'A', text: 'Utilidade pública, interesse social ou baixo impacto ambiental, nos termos previstos na lei.' },
        { id: 'B', text: 'Expansão de loteamentos urbanos comerciais para geração de lucro imobiliário.' },
        { id: 'C', text: 'Qualquer atividade desde que o proprietário pague a taxa municipal em dia.' },
        { id: 'D', text: 'Instalação de indústrias petroquímicas privadas sem tratamento de efluentes.' },
        { id: 'E', text: 'Prazos de colheita agrícola sem necessidade de autorização prévia.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 8º da Lei 12.651/12: intervenção em APP é medida excepcional permitida apenas nos casos taxativos de utilidade pública, interesse social ou atividades de baixo impacto ambiental.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 147, topic: topics[9],
      statement: 'O Programa de Regularização Ambiental (PRA), instituído pela Lei Federal nº 12.651/2012, é voltado à adequação ambiental dos imóveis rurais que possuíam passivos de APP e Reserva Legal em áreas consolidadas até 22 de julho de 2008. A adesão ao PRA assegura ao produtor rural:',
      options: [
        { id: 'A', text: 'A suspensão da exigibilidade das multas administrativas aplicadas por supressões irregulares anteriores a 22 de julho de 2008 enquanto o termo de compromisso estiver sendo cumprido, convertendo-se em serviços de preservação após a recuperação.' },
        { id: 'B', text: 'A isenção total de qualquer recuperação florestal em seu imóvel.' },
        { id: 'C', text: 'A transferência de sua dívida tributária para a União.' },
        { id: 'D', text: 'A autorização para desmatar mais 50% de sua Reserva Legal remanescente.' },
        { id: 'E', text: 'O cancelamento imediato de todas as Unidades de Conservação vizinhas.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 59 da Lei 12.651/12: a adesão e cumprimento do PRA suspende a aplicação de multas por desmatamento consolidado até 22/07/2008, e, cumpridas as obrigações, as multas são consideradas convertidas/extintas.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 148, topic: topics[9],
      statement: 'De acordo com a Lei de Crimes Ambientais (Lei nº 9.605/1998, Art. 54), a conduta de "Causar poluição de qualquer natureza em níveis tais que resultem ou possam resultar em danos à saúde humana, ou que provoquem a mortandade de animais ou a destruição significativa da flora" é punida com:',
      options: [
        { id: 'A', text: 'Pena de reclusão ou detenção, e multa.' },
        { id: 'B', text: 'Apenas advertência verbal sem registro em ficha cadastral.' },
        { id: 'C', text: 'Trabalho comunitário obrigatório aos domingos exclusivamente.' },
        { id: 'D', text: 'Perdão judicial automático se a empresa for de pequeno porte.' },
        { id: 'E', text: 'Indenização simbólica de 1 salário mínimo.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 54 da Lei 9.605/98: crime de poluição prevê pena de reclusão (ou detenção na modalidade culposa) e multa, com causas de aumento em casos de poluição hídrica ou interrupção de abastecimento público.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 149, topic: topics[9],
      statement: 'O Código Florestal (Lei nº 12.651/2012) autoriza o cômputo da área das Áreas de Preservação Permanente (APP) no cálculo do percentual da Reserva Legal (RL) do imóvel rural, desde que cumpridos certos requisitos, DENTRE OS QUAIS:',
      options: [
        { id: 'A', text: 'O benefício não implique a conversão de novas áreas para o uso alternativo do solo, a área a ser computada esteja conservada ou em processo de recuperação, e o imóvel esteja inscrito no CAR.' },
        { id: 'B', text: 'O proprietário seja obrigado a pagar uma taxa de cômputo em dinheiro ao IBAMA.' },
        { id: 'C', text: 'A área de APP seja desmatada para plantio de eucalipto.' },
        { id: 'D', text: 'O imóvel tenha área superior a 10.000 módulos fiscais.' },
        { id: 'E', text: 'Haja autorização expressa e individualizada do Congresso Nacional.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 15 da Lei 12.651/12: o cômputo de APP na RL é admitido desde que não implique nova conversão de solo, a APP esteja preservada/em recuperação e o proprietário tenha requerido inscrição no CAR.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 150, topic: topics[9],
      statement: 'A Cota de Reserva Ambiental (CRA), título nominativo representativo de área com vegetação nativa sob regime de servidão ambiental ou excedente de Reserva Legal, instituída pelo Código Florestal (Lei nº 12.651/2012), pode ser utilizada para:',
      options: [
        { id: 'A', text: 'Compensar o déficit de Reserva Legal de outro imóvel rural localizado no mesmo bioma.' },
        { id: 'B', text: 'Substituir a área de Preservação Permanente degradada nas margens de rios.' },
        { id: 'C', text: 'Quitar multas de trânsito em rodovias federais.' },
        { id: 'D', text: 'Comprar tratores e implementos agrícolas com subsídio estatal direto.' },
        { id: 'E', text: 'Autorizar o desmatamento ilegal em terras indígenas.' }
      ],
      correctAnswer: 'A',
      explanation: 'Art. 44 e seguintes da Lei 12.651/12: a CRA é um instrumento de mercado que permite ao proprietário com déficit de Reserva Legal compensá-lo adquirindo CRAs de outro imóvel rural localizado no mesmo bioma.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Concatenate all 150 questions
  questions.push(
    ...qDatabase,
    ...q_hidricos,
    ...q_eta,
    ...q_ete,
    ...q_residuos,
    ...q_licenciamento,
    ...q_ar,
    ...q_prad,
    ...q_sig,
    ...q_gestao_crimes
  );

  // Set subject to especifica
  questions.forEach(q => {
    q.subject = 'especifica';
    q.banca = 'FAFIPA / Concurso Ambiental';
  });

  saveSubject('especifica.ts', 'ESPECIFICA_QUESTIONS', questions);
}

buildEspecifica();
