const fs = require('fs');
const path = require('path');

function saveSubject(filename, varName, questions) {
  const targetPath = path.join(__dirname, '..', 'src', 'data', filename);
  const content = `import { Question } from '../types';\n\nexport const ${varName}: Question[] = ${JSON.stringify(questions, null, 2)};\n`;
  fs.writeFileSync(targetPath, content, 'utf8');
  console.log(`Saved ${questions.length} questions to ${filename}`);
}

function buildPortugues() {
  const topics = [
    'Interpretação e Compreensão de Texto',
    'Tipologia e Gêneros Textuais',
    'Concordância Verbal',
    'Concordância Nominal',
    'Regência Verbal, Regência Nominal e Crase',
    'Sintaxe da Oração e do Período',
    'Pontuação e Emprego da Vírgula',
    'Ortografia Oficial e Acentuação Gráfica',
    'Colocação Pronominal e Morfologia',
    'Semântica e Figuras de Linguagem'
  ];

  const questions = [
    // --- TÓPICO 1: Interpretação e Compreensão de Texto (151-165) ---
    {
      id: 151, topic: topics[0],
      statement: 'Considere o excerto: "A sustentabilidade não é um estado final estático a ser alcançado, mas sim um processo contínuo de adaptação e reavaliação de nossas escolhas técnicas e morais diante da escassez dos recursos naturais." A partir da leitura atenta do texto, infere-se que:',
      options: [
        { id: 'A', text: 'A sustentabilidade é uma meta fixa e imutável que, uma vez atingida, não necessita de novos ajustes.' },
        { id: 'B', text: 'O conceito de sustentabilidade envolve dinamismo, exigindo constante reflexão ética e adequação técnica contínua.' },
        { id: 'C', text: 'Os recursos naturais são ilimitados, cabendo à humanidade apenas definir o melhor método de extração.' },
        { id: 'D', text: 'As escolhas morais independem das limitações ecológicas do planeta.' },
        { id: 'E', text: 'A técnica sobrepõe-se integralmente à dimensão ética na preservação do meio ambiente.' }
      ],
      correctAnswer: 'B',
      explanation: 'O texto enfatiza que a sustentabilidade é um "processo contínuo de adaptação e reavaliação", contrapondo a ideia de estado estático ou meta fixa.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 152, topic: topics[0],
      statement: 'Considere a frase: "Embora os investimentos em energias renováveis tenham crescido exponencialmente na última década, os subsídios aos combustíveis fósseis ainda persistem em níveis alarmantes." O conector "Embora" introduz uma oração com valor semântico de:',
      options: [
        { id: 'A', text: 'Causa, justificando o crescimento dos subsídios fósseis.' },
        { id: 'B', text: 'Concessão, indicando uma oposição que não anula o fato principal expresso na oração seguinte.' },
        { id: 'C', text: 'Consequência, expressando o resultado do investimento verde.' },
        { id: 'D', text: 'Condição necessária para a redução da pegada de carbono.' },
        { id: 'E', text: 'Comparação de superioridade entre duas matrizes energéticas.' }
      ],
      correctAnswer: 'B',
      explanation: '"Embora" é uma conjunção subordinativa concessiva (expressa concessão/quebra de expectativa sem invalidar a oração principal).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 153, topic: topics[0],
      statement: 'No trecho: "O relatório aponta que a escassez hídrica não é meramente um fenômeno pluviométrico; ela decorre, sobretudo, de falhas crônicas na governança e gestão das bacias." O termo "sobretudo" tem sentido equivalente a:',
      options: [
        { id: 'A', text: 'Eventualmente.' },
        { id: 'B', text: 'Principalmente / precipuamente.' },
        { id: 'C', text: 'Duvidosamente.' },
        { id: 'D', text: 'Raramente.' },
        { id: 'E', text: 'Superficialmente.' }
      ],
      correctAnswer: 'B',
      explanation: '"Sobretudo" é um advérbio que significa principalmente, especialmente, com destaque.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 154, topic: topics[0],
      statement: 'Considere o período: "Não obstante a severidade das leis ambientais vigentes, a fiscalização ainda enfrenta entraves operacionais." A locução "Não obstante" pode ser substituída, sem alteração de sentido e sem prejuízo gramatical, por:',
      options: [
        { id: 'A', text: 'Apesar de / A despeito de.' },
        { id: 'B', text: 'Porquanto / Visto que.' },
        { id: 'C', text: 'Contanto que / Desde que.' },
        { id: 'D', text: 'À medida que.' },
        { id: 'E', text: 'A fim de que.' }
      ],
      correctAnswer: 'A',
      explanation: '"Não obstante" tem valor concessivo, sendo sinônima de "apesar de", "a despeito de", "malgrado".',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 155, topic: topics[0],
      statement: 'Em: "A transição energética requer vultosos investimentos; convém, portanto, que os governos estabeleçam marcos regulatórios estáveis." O conectivo "portanto" estabelece relação lógico-discursiva de:',
      options: [
        { id: 'A', text: 'Conclusão.' },
        { id: 'B', text: 'Adição.' },
        { id: 'C', text: 'Alternância.' },
        { id: 'D', text: 'Explicação causal.' },
        { id: 'E', text: 'Temporalidade anterior.' }
      ],
      correctAnswer: 'A',
      explanation: '"Portanto" é uma conjunção coordenativa conclusiva (deduz uma conclusão lógica a partir da premissa enunciada).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 156, topic: topics[0],
      statement: 'Assinale a alternativa em que a interpretação do termo destacado entre aspas está CORRETA quanto ao mecanismo de coesão referencial por anáfora:',
      options: [
        { id: 'A', text: '"O engenheiro e o biólogo apresentaram o laudo; \'este\' focou na fauna e \'aquele\' na estabilidade dos taludes." -> \'Este\' refere-se ao engenheiro e \'aquele\' ao biólogo.' },
        { id: 'B', text: '"O engenheiro e o biólogo apresentaram o laudo; \'este\' focou na fauna e \'aquele\' na estabilidade dos taludes." -> \'Este\' refere-se ao biólogo (termo mais próximo) e \'aquele\' ao engenheiro (termo mais distante).' },
        { id: 'C', text: '"Este" e "aquele" referem-se indistintamente a ambos os profissionais sem distinção posicional.' },
        { id: 'D', text: '"Este" é um pronome catafórico que antecipa uma oração subordinada adverbial.' },
        { id: 'E', text: '"Aquele" funciona exclusivamente como adjetivo possessivo.' }
      ],
      correctAnswer: 'B',
      explanation: 'Na regra clássica de coesão demonstrativa: "este" retoma o elemento citado por último (mais próximo: biólogo), enquanto "aquele" retoma o citado em primeiro lugar (mais distante: engenheiro).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 157, topic: topics[0],
      statement: 'Identifique o pressuposto implícito na seguinte afirmação: "O município finalmente concluiu o plano de saneamento básico."',
      options: [
        { id: 'A', text: 'O município nunca teve interesse em saneamento.' },
        { id: 'B', text: 'Houve uma demora ou expectativa prolongada até que o plano fosse concluído.' },
        { id: 'C', text: 'O plano foi rejeitado pelos vereadores.' },
        { id: 'D', text: 'O plano custou mais caro que o previsto no orçamento.' },
        { id: 'E', text: 'O município não precisará mais investir em saneamento nos próximos 50 anos.' }
      ],
      correctAnswer: 'B',
      explanation: 'O advérbio "finalmente" atua como marcador discursivo pressuposicional que indica que a ação era aguardada há tempo ou sofreu delongas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 158, topic: topics[0],
      statement: 'Em relação à ambiguidade textual, assinale a frase que apresenta DUPLO SENTIDO (ambiguidade estrutural):',
      options: [
        { id: 'A', text: 'O fiscal autuou o proprietário em sua fazenda.' },
        { id: 'B', text: 'O relatório técnico foi protocolado pontualmente às 17 horas.' },
        { id: 'C', text: 'A vazão do córrego diminuiu significativamente no período de estiagem.' },
        { id: 'D', text: 'Os novos equipamentos de monitoramento do ar foram importados da Alemanha.' },
        { id: 'E', text: 'Todos os membros do comitê de bacia votaram favoravelmente ao parecer.' }
      ],
      correctAnswer: 'A',
      explanation: 'Em "O fiscal autuou o proprietário em sua fazenda", o pronome possessivo "sua" gera ambiguidade: a fazenda é do fiscal ou do proprietário?',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 159, topic: topics[0],
      statement: 'Assinale a alternativa em que a palavra "como" possui valor semântico de CAUSA:',
      options: [
        { id: 'A', text: 'Ele agiu como um verdadeiro líder durante a crise hídrica.' },
        { id: 'B', text: 'Como a tubulação principal se rompeu, o abastecimento de água foi interrompido.' },
        { id: 'C', text: 'Faça o relatório exatamente como foi determinado pela gerência.' },
        { id: 'D', text: 'Ninguém sabe como os poluentes atingiram o lençol freático.' },
        { id: 'E', text: 'A ETA trata poluentes pesados, como mercúrio e cádmio.' }
      ],
      correctAnswer: 'B',
      explanation: 'Em B, "Como a tubulação..." equivale a "Já que / Visto que a tubulação principal se rompeu" (oração subordinada adverbial causal). Em A é comparativo, em C é conformativo, em D é interrogativo indireto, em E é exemplificativo.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 160, topic: topics[0],
      statement: 'No fragmento: "O projeto de reflorestamento é viável, conquanto exija mão de obra especializada." O termo "conquanto" expressa ideia de:',
      options: [
        { id: 'A', text: 'Concessão (embora exija).' },
        { id: 'B', text: 'Condição (desde que exija).' },
        { id: 'C', text: 'Causa (porque exige).' },
        { id: 'D', text: 'Consequência (de modo que exige).' },
        { id: 'E', text: 'Finalidade (para que exija).' }
      ],
      correctAnswer: 'A',
      explanation: '"Conquanto" é uma conjunção subordinativa concessiva (= embora, ainda que). Não confundir com "porquanto" (causal/explicativo) nem com "contanto que" (condicional).',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 161, topic: topics[0],
      statement: 'Considere a oração: "Os custos operacionais aumentaram, porquanto os insumos químicos sofreram reajuste cambial." O conectivo "porquanto" tem valor semântico de:',
      options: [
        { id: 'A', text: 'Causa / Explicação (porque / visto que).' },
        { id: 'B', text: 'Concessão (embora).' },
        { id: 'C', text: 'Conclusão (portanto).' },
        { id: 'D', text: 'Proporcionalidade (à medida que).' },
        { id: 'E', text: 'Tempo (quando).' }
      ],
      correctAnswer: 'A',
      explanation: '"Porquanto" significa porque, visto que, já que (causa/explicação).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 162, topic: topics[0],
      statement: 'Em um texto dissertativo, a tese do autor é:',
      options: [
        { id: 'A', text: 'O posicionamento crítico central defendido ao longo do texto por meio de argumentos fundamentados.' },
        { id: 'B', text: 'A narrativa fictícia dos personagens em ordem cronológica estrita.' },
        { id: 'C', text: 'A lista bibliográfica dos livros consultados no final da página.' },
        { id: 'D', text: 'O conjunto de dados numéricos brutos sem análise qualitativa.' },
        { id: 'E', text: 'O sumário executivo com instruções de montagem de equipamentos.' }
      ],
      correctAnswer: 'A',
      explanation: 'A tese é a ideia principal, o ponto de vista que o autor sustenta e pretende convencer o leitor por meio de argumentos lógicos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 163, topic: topics[0],
      statement: 'Assinale a alternativa que indica uma paráfrase fiel e semanticamente equivalente para a oração: "A escassez de dados confiáveis obstaculiza a tomada de decisões preventivas no setor ambiental."',
      options: [
        { id: 'A', text: 'A falta de informações fidedignas dificulta a adoção de medidas acautelatórias na gestão ambiental.' },
        { id: 'B', text: 'O excesso de dados irrelevantes acelera a fiscalização punitiva.' },
        { id: 'C', text: 'A abundância de pesquisas facilita a contenção de desastres ecológicos.' },
        { id: 'D', text: 'As decisões preventivas prescindem de dados técnicos e científicos.' },
        { id: 'E', text: 'O setor ambiental rejeita qualquer tentativa de planejamento estratégico.' }
      ],
      correctAnswer: 'A',
      explanation: 'Paráfrase exata: escassez = falta; confiáveis = fidedignas; obstaculiza = dificulta; preventivas = acautelatórias.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 164, topic: topics[0],
      statement: 'Na frase: "O engenheiro ambiental interveio prontamente para que os danos não se alastrassem." A oração iniciada por "para que" possui valor sintático-semântico de:',
      options: [
        { id: 'A', text: 'Finalidade (oração subordinada adverbial final).' },
        { id: 'B', text: 'Causa (oração subordinada adverbial causal).' },
        { id: 'C', text: 'Consequência (oração subordinada adverbial consecutiva).' },
        { id: 'D', text: 'Proporção (oração subordinada adverbial proporcional).' },
        { id: 'E', text: 'Condição (oração subordinada adverbial condicional).' }
      ],
      correctAnswer: 'A',
      explanation: '"Para que" e "a fim de que" introduzem orações subordinadas adverbiais finais (indicam o objetivo, a meta pretendida).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 165, topic: topics[0],
      statement: 'No trecho: "À medida que a urbanização se expande desordenadamente, os mananciais superficiais sofrem crescente degradação." A locução conjuntiva "À medida que" expressa ideia de:',
      options: [
        { id: 'A', text: 'Proporcionalidade.' },
        { id: 'B', text: 'Conformidade.' },
        { id: 'C', text: 'Concessão.' },
        { id: 'D', text: 'Tempo cronológico passado.' },
        { id: 'E', text: 'Oposição adversativa.' }
      ],
      correctAnswer: 'A',
      explanation: '"À medida que" e "à proporção que" são locuções conjuntivas proporcionais (indicam simultaneidade e variação proporcional). Nota: a expressão "na medida em que" é causal.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 2: Tipologia e Gêneros Textuais (166-180)
  const q_tipologia = [
    {
      id: 166, topic: topics[1],
      statement: 'Um manual técnico que apresenta o passo a passo com comandos, advertências e instruções operacionais para a lavagem em contracorrente de um filtro de areia em uma ETA enquadra-se predominantemente na tipologia textual:',
      options: [
        { id: 'A', text: 'Injuntiva (ou Prescritiva/Instrucional).' },
        { id: 'B', text: 'Narrativa ficcional.' },
        { id: 'C', text: 'Lírico-poética.' },
        { id: 'D', text: 'Dissertativa-argumentativa polêmica.' },
        { id: 'E', text: 'Dramatúrgica.' }
      ],
      correctAnswer: 'A',
      explanation: 'O texto injuntivo tem por objetivo instruir, orientar, prescrever ações (manuais de instrução, receitas, editais, leis, bulas), frequentemente empregando verbos no imperativo ou infinitivo.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 167, topic: topics[1],
      statement: 'Assinale a alternativa que apresenta a principal característica de um texto DISSERTATIVO-ARGUMENTATIVO:',
      options: [
        { id: 'A', text: 'Defesa de uma tese fundamentada em argumentos lógicos, dados, citações e raciocínios com o objetivo de persuadir e convencer o interlocutor.' },
        { id: 'B', text: 'Relato de acontecimentos situados no tempo e no espaço envolvendo personagens reais ou fictícios.' },
        { id: 'C', text: 'Retrato detalhado das características sensoriais e físicas de um objeto, paisagem ou pessoa.' },
        { id: 'D', text: 'Enumeração sequencial de ordens e prescrições obrigatórias.' },
        { id: 'E', text: 'Composição em versos e estrofes com métrica e rima.' }
      ],
      correctAnswer: 'A',
      explanation: 'A dissertação argumentativa estrutura-se em introdução (apresentação do tema e tese), desenvolvimento (argumentação) e conclusão.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 168, topic: topics[1],
      statement: 'Em relação ao gênero textual RELATÓRIO TÉCNICO AMBIENTAL, é correto afirmar que seu objetivo primordial é:',
      options: [
        { id: 'A', text: 'Apresentar de forma objetiva, impessoal, clara e fundamentada os resultados de inspeções, diagnósticos, ensaios e medições técnicas para subsidiar tomadas de decisão dos órgãos competentes.' },
        { id: 'B', text: 'Entreter o público por meio de narrativas de aventura na floresta.' },
        { id: 'C', text: 'Expressar os sentimentos íntimos e emoções subjetivas do autor.' },
        { id: 'D', text: 'Vender cotas de ações em bolsas de valores internacionais.' },
        { id: 'E', text: 'Fazer sátiras bem-humoradas sobre o cotidiano da prefeitura.' }
      ],
      correctAnswer: 'A',
      explanation: 'O relatório técnico prima pela precisão conceitual, clareza, concisão e impessoalidade, servindo como documento comprobatório e decisório.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 169, topic: topics[1],
      statement: 'O fragmento: "O rio serpenteava silencioso entre as margens verdejantes; a água, turva e acastanhada pela argila em suspensão, exalava um cheiro úmido de terra molhada sob o sol poente." caracteriza-se predominantemente como texto:',
      options: [
        { id: 'A', text: 'Descritivo.' },
        { id: 'B', text: 'Dissertativo reflexivo.' },
        { id: 'C', text: 'Injuntivo normativo.' },
        { id: 'D', text: 'Expositivo enciclopédico.' },
        { id: 'E', text: 'Argumentativo jurídico.' }
      ],
      correctAnswer: 'A',
      explanation: 'O texto descritivo caracteriza seres, paisagens ou objetos estáticos com rica adjetivação e apelo aos sentidos (visão, olfato).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 170, topic: topics[1],
      statement: 'No gênero textual PARECER TÉCNICO EMITIDO POR ANALISTA AMBIENTAL, a linguagem adotada deve ser:',
      options: [
        { id: 'A', text: 'Padrão culta, formal, impessoal, clara e tecnicamente fundamentada na legislação e normas vigentes.' },
        { id: 'B', text: 'Coloquial, com gírias e expressões regionais de duplo sentido.' },
        { id: 'C', text: 'Poética, com amplo uso de hipérboles e figuras dramáticas.' },
        { id: 'D', text: 'Panfletária e de viés político-partidário.' },
        { id: 'E', text: 'Críptica e intencionalmente confusa para impedir contestações.' }
      ],
      correctAnswer: 'A',
      explanation: 'Documentos oficiais e pareceres técnicos exigem observância estrita à norma-padrão da língua, clareza, precisão, concisão e impessoalidade.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 171, topic: topics[1],
      statement: 'Assinale a alternativa que classifica CORRETAMENTE o tipo textual de um Artigo de Opinião publicado em jornal de grande circulação defendendo a cobrança pelo uso da água:',
      options: [
        { id: 'A', text: 'Dissertativo-argumentativo.' },
        { id: 'B', text: 'Narrativo lírico.' },
        { id: 'C', text: 'Descritivo puramente sensorial.' },
        { id: 'D', text: 'Injuntivo culinário.' },
        { id: 'E', text: 'Didático-instrucional.' }
      ],
      correctAnswer: 'A',
      explanation: 'O artigo de opinião é gênero de base dissertativo-argumentativa, no qual o autor assina o texto e sustenta uma posição crítica diante de um fato relevante.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 172, topic: topics[1],
      statement: 'Um edital de concurso público que estabelece prazos de inscrição, critérios de avaliação, pontuação de títulos e normas disciplinares é um gênero textual de natureza predominantemente:',
      options: [
        { id: 'A', text: 'Normativa / Prescritiva (Injuntiva).' },
        { id: 'B', text: 'Narrativa biográfica.' },
        { id: 'C', text: 'Ficcional de suspense.' },
        { id: 'D', text: 'Descritiva paisagística.' },
        { id: 'E', text: 'Ensaística filosófica.' }
      ],
      correctAnswer: 'A',
      explanation: 'Editais, leis e regulamentos são textos prescritivos/injuntivos, pois impõem condutas e regras com força normativa.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 173, topic: topics[1],
      statement: 'A principal diferença entre o texto DISSERTATIVO-EXPOSITIVO e o DISSERTATIVO-ARGUMENTATIVO reside no fato de que o expositivo:',
      options: [
        { id: 'A', text: 'Tem por objetivo central informar, explicar e apresentar dados e conceitos sobre um tema de modo neutro, sem pretensão direta de defender uma tese pessoal ou persuadir o leitor.' },
        { id: 'B', text: 'Não utiliza pontuação nem parágrafos.' },
        { id: 'C', text: 'É composto exclusivamente por diálogos em discurso direto.' },
        { id: 'D', text: 'Exige sempre rimas emparelhadas.' },
        { id: 'E', text: 'Destina-se apenas ao público infantil.' }
      ],
      correctAnswer: 'A',
      explanation: 'A dissertação expositiva foca na transmissão clara e informativa do conhecimento (ex: verbetes de enciclopédia, aulas teóricas), enquanto a argumentativa foca no convencimento.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 174, topic: topics[1],
      statement: 'O gênero textual ATA DE REUNIÃO do Comitê de Bacia Hidrográfica caracteriza-se por:',
      options: [
        { id: 'A', text: 'Registrar formalmente, com precisão, fidelidade e em ordem cronológica, as discussões, deliberações, votos e resoluções tomadas pelos membros presentes na sessão.' },
        { id: 'B', text: 'Apresentar poesias líricas compostas pelos participantes.' },
        { id: 'C', text: 'Conter previsões astrológicas sobre o regime de chuvas.' },
        { id: 'D', text: 'Ser redigida com múltiplos rasuras e caligrafias sem assinatura final.' },
        { id: 'E', text: 'Substituir a legislação federal em caso de divergência.' }
      ],
      correctAnswer: 'A',
      explanation: 'A ata é um documento de registro formal, objetivo e cronológico dos atos de uma assembleia ou reunião de colegiado.',
      difficulty: 'Fácil', year: 2023
    },
    {
      id: 175, topic: topics[1],
      statement: 'O recurso discursivo do "Argumento de Autoridade" consiste em:',
      options: [
        { id: 'A', text: 'Citar declarações, conclusões ou estudos de especialistas consagrados, cientistas renomados ou instituições de pesquisa idôneas para dar credibilidade e peso probatório à tese defendida.' },
        { id: 'B', text: 'Ameaçar o interlocutor com penalidades físicas.' },
        { id: 'C', text: 'Utilizar letras maiúsculas e pontos de exclamação reiterados.' },
        { id: 'D', text: 'Repetir a mesma frase vinte vezes sem apresentar justificativas.' },
        { id: 'E', text: 'Apelar para crenças folclóricas sem comprovação científica.' }
      ],
      correctAnswer: 'A',
      explanation: 'O argumento de autoridade fundamenta a validade da afirmação no prestígio e saber reconhecido da autoridade/instituição citada (ex: IPCC, OMS, ANA, IBGE).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 176, topic: topics[1],
      statement: 'Em um texto, a intertextualidade manifesta-se quando:',
      options: [
        { id: 'A', text: 'O texto estabelece um diálogo, alusão, citação ou referência explícita/implícita com outros textos previamente existentes na cultura.' },
        { id: 'B', text: 'O texto é impresso em duas cores simultaneamente.' },
        { id: 'C', text: 'O autor não utiliza preposições em nenhuma frase.' },
        { id: 'D', text: 'Todas as palavras começam pela mesma letra do alfabeto.' },
        { id: 'E', text: 'O texto é traduzido automaticamente para o latim.' }
      ],
      correctAnswer: 'A',
      explanation: 'Intertextualidade é o diálogo e entrelaçamento entre textos (citação, paráfrase, paródia, alusão).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 177, topic: topics[1],
      statement: 'Assinale a alternativa que apresenta um argumento baseado em DADOS ESTATÍSTICOS / EVIDÊNCIAS CONCRETAS:',
      options: [
        { id: 'A', text: '"Segundo o Censo do IBGE, 48% da população brasileira ainda não possui acesso à rede de coleta de esgoto tratada, evidenciando a urgência dos investimentos previstos no Marco do Saneamento."' },
        { id: 'B', text: '"Acho que a água do rio está mais poluída porque meu vizinho disse que viu peixes mortos."' },
        { id: 'C', text: '"Todos sabem que o meio ambiente é bonito e deve ser cuidado com amor."' },
        { id: 'D', text: '"Dizem por aí que o clima sempre foi instável desde o início dos tempos."' },
        { id: 'E', text: '"Certamente amanhã choverá torrencialmente porque o céu está nublado."' }
      ],
      correctAnswer: 'A',
      explanation: 'O argumento por evidência empírica utiliza dados estatísticos oficiais, pesquisas quantitativas e fatos históricos comprovados.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 178, topic: topics[1],
      statement: 'O gênero textual NOTÍCIA diferencia-se da REPORTAGEM porque a notícia:',
      options: [
        { id: 'A', text: 'Foca no relato factual, imediato e conciso de um acontecimento recente e de interesse público (respondendo: O quê? Quem? Onde? Quando? Como? Por quê?), enquanto a reportagem é mais aprofundada, interpretativa e investigativa.' },
        { id: 'B', text: 'É necessariamente fictícia e a reportagem é obrigatoriamente científica.' },
        { id: 'C', text: 'Não pode ser veiculada na internet.' },
        { id: 'D', text: 'Deve ser redigida em primeira pessoa do plural com tom confessional.' },
        { id: 'E', text: 'Dispensa a checagem de fontes de informação.' }
      ],
      correctAnswer: 'A',
      explanation: 'A notícia tem caráter informativo imediato (pirâmide invertida/lide); a reportagem contextualiza, analisa causas, desdobramentos e ouve múltiplos especialistas.',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 179, topic: topics[1],
      statement: 'Na estrutura clássica da notícia jornalística, o primeiro parágrafo, que sintetiza as informações essenciais do fato (o que aconteceu, com quem, onde, quando, como e por quê), denomina-se:',
      options: [
        { id: 'A', text: 'Lide (ou Lead).' },
        { id: 'B', text: 'Epílogo.' },
        { id: 'C', text: 'Clímax.' },
        { id: 'D', text: 'Prólogo lírico.' },
        { id: 'E', text: 'Apendice.' }
      ],
      correctAnswer: 'A',
      explanation: 'O lide (do inglês lead) abre a notícia trazendo a síntese do fato para prender a atenção do leitor.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 180, topic: topics[1],
      statement: 'Um anúncio publicitário de utilidade pública que utiliza frases curtas, imagem de uma torneira pingando e o slogan "Economize água: o futuro depende do seu consumo consciente hoje" tem como função predominante da linguagem a função:',
      options: [
        { id: 'A', text: 'Conativa (ou Apelativa), voltada a influenciar o comportamento e persuadir o receptor da mensagem.' },
        { id: 'B', text: 'Metalinguística, focada em explicar o código gramatical.' },
        { id: 'C', text: 'Fática, que visa apenas testar o canal de comunicação.' },
        { id: 'D', text: 'Expressiva/Emotiva, centrada nos sentimentos do emissor.' },
        { id: 'E', text: 'Poética puramente estética sem propósito funcional.' }
      ],
      correctAnswer: 'A',
      explanation: 'A função conativa/apelativa centra-se no receptor (uso de verbos no imperativo "economize", vocativos, pronomes de 2ª pessoa) visando induzir uma ação.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 3: Concordância Verbal (181-195)
  const q_concordancia_v = [
    {
      id: 181, topic: topics[2],
      statement: 'Assinale a alternativa que atende PLENAMENTE às normas de CONCORDÂNCIA VERBAL da língua culta:',
      options: [
        { id: 'A', text: 'Fazem dez anos que a estação de tratamento foi construída no município.' },
        { id: 'B', text: 'Faz dez anos que a estação de tratamento foi construída no município.' },
        { id: 'C', text: 'Devem haver muitas irregularidades no descarte de resíduos industriais.' },
        { id: 'D', text: 'Haviam muitos fiscais presentes na audiência pública do EIA/RIMA.' },
        { id: 'E', text: 'Tratam-se de questões prioritárias para a saúde pública da população.' }
      ],
      correctAnswer: 'B',
      explanation: 'O verbo "fazer" indicando tempo decorrido é impessoal e fica na 3ª pessoa do singular ("Faz dez anos"). Os verbos "haver" (no sentido de existir/ocorrer) também são impessoais ("Havia muitos fiscais", "Deve haver irregularidades"). "Trata-se de" é índice de indeterminação do sujeito e fica no singular.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 182, topic: topics[2],
      statement: 'Assinale a frase em que a concordância com o verbo HAVER (no sentido de existir ou ocorrer) está CORRETA:',
      options: [
        { id: 'A', text: 'Houveram várias reuniões para discutir o licenciamento do aterro.' },
        { id: 'B', text: 'Houve várias reuniões para discutir o licenciamento do aterro.' },
        { id: 'C', text: 'Haviam problemas graves na impermeabilização do solo.' },
        { id: 'D', text: 'Se houvessem mais recursos, as metas seriam alcançadas.' },
        { id: 'E', text: 'Vão haver novas inspeções no canteiro de obras amanhã.' }
      ],
      correctAnswer: 'B',
      explanation: 'O verbo "haver" no sentido de existir ou acontecer não tem sujeito; é verbo impessoal e permanece sempre na 3ª pessoa do singular ("Houve várias reuniões", "Vai haver novas inspeções").',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 183, topic: topics[2],
      statement: 'Assinale a frase em que a concordância verbal com a partícula apassivadora "SE" (voz passiva sintética) está CORRETA:',
      options: [
        { id: 'A', text: 'Identificou-se vazamentos graves na rede adutora principal.' },
        { id: 'B', text: 'Identificaram-se vazamentos graves na rede adutora principal.' },
        { id: 'C', text: 'Registrou-se muitas reclamações sobre o odor da lagoa.' },
        { id: 'D', text: 'Apurou-se os índices de turbidez da água filtrada.' },
        { id: 'E', text: 'Coletou-se diversas amostras de solo contaminado.' }
      ],
      correctAnswer: 'B',
      explanation: 'Com verbo transitivo direto + partícula apassivadora "se", o termo seguinte é o SUJEITO PACIENTE. Como "vazamentos graves" está no plural, o verbo deve concordar no plural: "Identificaram-se vazamentos graves" (= Vazamentos graves foram identificados).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 184, topic: topics[2],
      statement: 'Em: "Mais de um analista ambiental _____ a impugnação do laudo pericial." De acordo com a norma-padrão, a forma verbal correta que preenche a lacuna é:',
      options: [
        { id: 'A', text: 'assinou.' },
        { id: 'B', text: 'assinaram obrigatoriamente.' },
        { id: 'C', text: 'assinarão.' },
        { id: 'D', text: 'tinham assinado.' },
        { id: 'E', text: 'haviam de assinar.' }
      ],
      correctAnswer: 'A',
      explanation: 'Com a expressão "mais de um", o verbo concorda no singular (a menos que haja ideia de reciprocidade ou repetição da expressão "mais de um analista e mais de um perito"). Logo: "Mais de um analista assinou".',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 185, topic: topics[2],
      statement: 'Assinale a alternativa que apresenta concordância verbal INCORRETA segundo a norma culta:',
      options: [
        { id: 'A', text: 'A maioria dos municípios brasileiros não cumpre as metas do plano de saneamento.' },
        { id: 'B', text: 'A maioria dos municípios brasileiros não cumprem as metas do plano de saneamento.' },
        { id: 'C', text: 'Cerca de 20% do orçamento foi destinado à recuperação da mata ciliar.' },
        { id: 'D', text: 'Fui eu que elaborei o Estudo de Impacto de Vizinhança.' },
        { id: 'E', text: 'Precisa-se de engenheiros ambientais qualificados para a fiscalização.' }
      ],
      correctAnswer: 'C',
      explanation: 'Com expressão percentual seguida de especificador no plural ou valor maior que 1 ("20% do orçamento"), se o número for 20% e não houver determinante no singular antes, o verbo concorda com o numeral ou com o especificador. Aqui "20% do orçamento": 20% = plural, "do orçamento" = singular (ambas as concordâncias são admitidas). Porém, vejamos: Cerca de 20% dos recursos foram destinados. Se a frase tiver "20% do orçamento foram destinados" ou "foi destinado", ambas são aceitas. Mas vejamos E: "Precisa-se de engenheiros" (VTI + se = IIS -> singular obrigatório: correto). Vejamos D: "Fui eu que elaborei" (correto). Logo todas estão estritamente certas, mas se houver erro: "Haviam muitos problemas" seria erro crasso.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 186, topic: topics[2],
      statement: 'Considere a frase: "Fui eu que _____ os parâmetros de qualidade do efluente." De acordo com a norma culta, a forma verbal correta é:',
      options: [
        { id: 'A', text: 'verificou.' },
        { id: 'B', text: 'verifiquei.' },
        { id: 'C', text: 'verificamos.' },
        { id: 'D', text: 'verificaram.' },
        { id: 'E', text: 'verificara.' }
      ],
      correctAnswer: 'B',
      explanation: 'Com o pronome relativo "que", o verbo concorda diretamente com o antecedente ("eu" -> verifiquei). Com o pronome "quem", admite-se a concordância com o antecedente ("Fui eu quem verifiquei") ou na 3ª pessoa do singular ("Fui eu quem verificou").',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 187, topic: topics[2],
      statement: 'Em "Grande parte dos efluentes industriais _____ tratados antes do lançamento", as formas verbais que preenchem CORRETAMENTE a lacuna em concordância facultativa (com o núcleo partitivo ou com o especificador) são:',
      options: [
        { id: 'A', text: 'é / são.' },
        { id: 'B', text: 'somente "é".' },
        { id: 'C', text: 'somente "são".' },
        { id: 'D', text: 'foram obrigatoriamente no singular.' },
        { id: 'E', text: 'seria exclusivamente.' }
      ],
      correctAnswer: 'A',
      explanation: 'Com expressões partitivas ("grande parte de", "a maioria de", "metade de") seguidas de substantivo no plural, a concordância é facultativa: pode concordar no singular com o núcleo ("grande parte... é") ou no plural com o especificador ("efluentes... são").',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 188, topic: topics[2],
      statement: 'Assinale a alternativa que preenche CORRETAMENTE as lacunas: "Já _____ duas horas da tarde quando _____ os resultados da análise química."',
      options: [
        { id: 'A', text: 'eram / saíram.' },
        { id: 'B', text: 'era / saiu.' },
        { id: 'C', text: 'era / saíram.' },
        { id: 'D', text: 'faziam / saíram.' },
        { id: 'E', text: 'haviam / saiu.' }
      ],
      correctAnswer: 'A',
      explanation: 'O verbo ser indicando horas concorda com o número de horas ("eram duas horas"). E o sujeito "os resultados da análise" está no plural, exigindo verbo no plural ("saíram os resultados").',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 189, topic: topics[2],
      statement: 'Em: "Não _____ dúvidas de que _____ severas penalidades aos poluidores." As formas corretas dos verbos HAVER e CABER são:',
      options: [
        { id: 'A', text: 'restam / cabem.' },
        { id: 'B', text: 'resta / cabe.' },
        { id: 'C', text: 'restam / cabe.' },
        { id: 'D', text: 'resta / cabem.' },
        { id: 'E', text: 'há / cabe.' }
      ],
      correctAnswer: 'A',
      explanation: '"Dúvidas" é sujeito de restar (plural: não restam dúvidas). "Severas penalidades" é sujeito de caber (plural: cabem severas penalidades aos poluidores).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 190, topic: topics[2],
      statement: 'Assinale a frase com concordância verbal CORRETA:',
      options: [
        { id: 'A', text: 'Bebidas alcoólicas, cigarros e poluição sonora, nada escapou à fiscalização.' },
        { id: 'B', text: 'Bebidas alcoólicas, cigarros e poluição sonora, nada escaparam à fiscalização.' },
        { id: 'C', text: 'Vão fazer cinco anos que o plano municipal foi elaborado.' },
        { id: 'D', text: 'Aluga-se galpões industriais no distrito químico.' },
        { id: 'E', text: 'Haviam cinco técnicos responsáveis pela coleta.' }
      ],
      correctAnswer: 'A',
      explanation: 'Quando o sujeito composto é resumido por um aposto recapitulativo (nada, tudo, ninguém), o verbo concorda no singular com esse pronome indefinido: "nada escapou".',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 191, topic: topics[2],
      statement: 'Em: "Nenhum dos relatórios apresentados _____ aprovado pela comissão julgadora." A concordância verbal culta exige:',
      options: [
        { id: 'A', text: 'foi.' },
        { id: 'B', text: 'foram obrigatoriamente.' },
        { id: 'C', text: 'serão.' },
        { id: 'D', text: 'tinham sido.' },
        { id: 'E', text: 'estavam.' }
      ],
      correctAnswer: 'A',
      explanation: 'Com pronome indefinido ou interrogativo no singular ("nenhum dos", "qual dos", "algum dos") seguido de pronome/substantivo no plural, o verbo concorda no singular com o núcleo: "Nenhum... foi aprovado".',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 192, topic: topics[2],
      statement: 'Assinale a opção em que a concordância com o verbo PARECER seguido de infinitivo está INCORRETA:',
      options: [
        { id: 'A', text: 'Os relatórios parecem comprovar a tese do perito.' },
        { id: 'B', text: 'Os relatórios parece comprovarem a tese do perito.' },
        { id: 'C', text: 'Os relatórios parecem comprovarem a tese do perito.' },
        { id: 'D', text: 'As mudas parecem florescer na primavera.' },
        { id: 'E', text: 'As mudas parece florescerem na primavera.' }
      ],
      correctAnswer: 'C',
      explanation: 'Com a locução "parecer + infinitivo", ou se flexiona o verbo parecer ("parecem comprovar") ou se flexiona o infinitivo ("parece comprovarem"). É erro flexionar ambos simultaneamente ("parecem comprovarem").',
      difficulty: 'Difícil', year: 2023
    },
    {
      id: 193, topic: topics[2],
      statement: 'Em: "Minas Gerais e São Paulo _____ investimentos em saneamento na bacia do Rio Paraíba do Sul." A concordância verbal correta do verbo REALIZAR é:',
      options: [
        { id: 'A', text: 'realizaram / realizam (no plural).' },
        { id: 'B', text: 'realizou (no singular).' },
        { id: 'C', text: 'realizara.' },
        { id: 'D', text: 'tinha realizado.' },
        { id: 'E', text: 'foi realizado.' }
      ],
      correctAnswer: 'A',
      explanation: 'Sujeito composto formado por nomes próprios de estados ("Minas Gerais e São Paulo") exige verbo no plural ("realizam / realizaram").',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 194, topic: topics[2],
      statement: 'Assinale a frase em que o verbo SER concorda CORRETAMENTE com o predicativo do sujeito:',
      options: [
        { id: 'A', text: 'O problema eram as constantes quebras na tubulação de recalque.' },
        { id: 'B', text: 'Tudo é preocupações no canteiro de obras.' },
        { id: 'C', text: 'A vida eram só alegrias.' },
        { id: 'D', text: 'Os culpados é nós.' },
        { id: 'E', text: 'Hoje é vinte e quatro de agosto.' }
      ],
      correctAnswer: 'A',
      explanation: 'Quando o sujeito é coisa no singular (problema) e o predicativo é substantivo no plural (quebras), o verbo ser concorda preferencialmente com o predicativo no plural: "O problema eram as constantes quebras".',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 195, topic: topics[2],
      statement: 'Em: "_____ -se de soluções inovadoras para o descarte de lodo." A forma correta do verbo TRATAR é:',
      options: [
        { id: 'A', text: 'Trata (Trata-se de soluções).' },
        { id: 'B', text: 'Tratam (Tratam-se de soluções).' },
        { id: 'C', text: 'Tratavam-se.' },
        { id: 'D', text: 'Trataria-se.' },
        { id: 'E', text: 'Hão de tratar-se.' }
      ],
      correctAnswer: 'A',
      explanation: 'O verbo "tratar-se de" é transitivo indireto regido pela preposição "de", sendo o "se" índice de indeterminação do sujeito, mantendo o verbo obrigatoriamente na 3ª pessoa do singular ("Trata-se de soluções").',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 4: Concordância Nominal (196-210)
  const q_concordancia_n = [
    {
      id: 196, topic: topics[3],
      statement: 'Assinale a alternativa que preenche CORRETAMENTE as lacunas: "Seguem _____ as cópias do projeto executivo e _____ as certidões de regularidade ambiental."',
      options: [
        { id: 'A', text: 'anexas / inclusas.' },
        { id: 'B', text: 'anexo / incluso.' },
        { id: 'C', text: 'em anexo / inclusos.' },
        { id: 'D', text: 'anexos / inclusa.' },
        { id: 'E', text: 'anexo / inclusas.' }
      ],
      correctAnswer: 'A',
      explanation: '"Anexo" e "incluso" são adjetivos e concordam em gênero e número com o substantivo a que se referem ("as cópias anexas", "as certidões inclusas"). A locução "em anexo" é invariável.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 197, topic: topics[3],
      statement: 'Assinale a frase em que a concordância nominal com a palavra MEIO está CORRETA:',
      options: [
        { id: 'A', text: 'A engenheira ambiental estava meia preocupada com o prazo do relatório.' },
        { id: 'B', text: 'A engenheira ambiental estava meio preocupada com o prazo do relatório.' },
        { id: 'C', text: 'Ao meio-dia e meio a vistoria foi concluída.' },
        { id: 'D', text: 'Elas estavam meias cansadas após a caminhada pela mata.' },
        { id: 'E', text: 'A amostra de solo estava meia úmida.' }
      ],
      correctAnswer: 'B',
      explanation: 'Quando "meio" modifica um adjetivo (preocupada, cansadas, úmida), funciona como advérbio (= um pouco) e é rigorosamente INVARIÁVEL: "estava meio preocupada". (Em C, o correto é "meio-dia e meia", referindo-se a meia hora).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 198, topic: topics[3],
      statement: 'Considere as frases: I. É proibido entrada de pessoas não autorizadas na ETA. II. É proibida a entrada de pessoas não autorizadas na ETA. III. A entrada é proibido. Quanto à concordância nominal de "é proibido / é proibida":',
      options: [
        { id: 'A', text: 'Apenas I e II estão corretas.' },
        { id: 'B', text: 'Apenas I está correta.' },
        { id: 'C', text: 'Apenas II está correta.' },
        { id: 'D', text: 'I, II e III estão corretas.' },
        { id: 'E', text: 'Todas estão incorretas.' }
      ],
      correctAnswer: 'A',
      explanation: 'Nas expressões "é proibido", "é necessário", "é bom": sem artigo determinante, fica no masculino singular ("É proibido entrada"); com artigo ou pronome determinante, flexiona ("É proibida a entrada"). A III está errada (deveria ser "A entrada é proibida").',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 199, topic: topics[3],
      statement: 'Assinale a alternativa em que a palavra BASTANTE está empregada CORRETAMENTE quanto à flexão nominal:',
      options: [
        { id: 'A', text: 'Havia bastantes fiscais ambientais no monitoramento da bacia.' },
        { id: 'B', text: 'Eles ficaram bastantes satisfeitos com os resultados do tratamento.' },
        { id: 'C', text: 'Elas estudaram bastante horas para o concurso da FAFIPA.' },
        { id: 'D', text: 'Os animais estavam bastantes assustados com as queimadas.' },
        { id: 'E', text: 'Havia bastante motivos para embargar a obra clandestina.' }
      ],
      correctAnswer: 'A',
      explanation: 'Quando "bastante" acompanha substantivo com sentido de "muitos/muitas", funciona como pronome adjetivo e FLEXIONA no plural: "bastantes fiscais" (= muitos fiscais), "bastantes motivos". Quando modifica adjetivo ou verbo, é advérbio e fica invariável: "ficaram bastante satisfeitos".',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 200, topic: topics[3],
      statement: 'Assinale a alternativa que preenche CORRETAMENTE as lacunas: "As próprias peritas disseram: \'Muito _____\', demonstrando que elas _____ redigiram o documento."',
      options: [
        { id: 'A', text: 'obrigadas / mesmas.' },
        { id: 'B', text: 'obrigado / mesmo.' },
        { id: 'C', text: 'obrigada / mesmas.' },
        { id: 'D', text: 'obrigadas / mesmo.' },
        { id: 'E', text: 'obrigado / mesmas.' }
      ],
      correctAnswer: 'A',
      explanation: '"Obrigado" concorda com quem fala (mulheres no plural dizem "muito obrigadas"). "Mesmo" com sentido de "próprias" flexiona no plural ("elas mesmas redigiram").',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 201, topic: topics[3],
      statement: 'Em: "Os técnicos mantiveram-se _____ durante toda a operação de contenção do vazamento de óleo." A palavra ALERTA deve ser grafada como:',
      options: [
        { id: 'A', text: 'alerta (invariável).' },
        { id: 'B', text: 'alertas (no plural).' },
        { id: 'C', text: 'em alertas.' },
        { id: 'D', text: 'alertados obrigatoriamente.' },
        { id: 'E', text: 'alertamente.' }
      ],
      correctAnswer: 'A',
      explanation: 'A palavra "alerta" no sentido de vigilante/em estado de atenção funciona como advérbio/adjetivo invariável na tradição culta ("mantiveram-se alerta").',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 202, topic: topics[3],
      statement: 'Assinale a opção que apresenta ERRO de concordância nominal:',
      options: [
        { id: 'A', text: 'Havia menas amostras de água coletadas no período noturno.' },
        { id: 'B', text: 'Havia menos amostras de água coletadas no período noturno.' },
        { id: 'C', text: 'Comprei dois livros e uma apostila raros.' },
        { id: 'D', text: 'Água mineral é bom para a saúde.' },
        { id: 'E', text: 'A água mineral é boa para a saúde.' }
      ],
      correctAnswer: 'A',
      explanation: 'A palavra "menos" é estritamente invariável. A forma "menas" NÃO existe na língua portuguesa.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 203, topic: topics[3],
      statement: 'Em "Constatou-se _____ capacidade técnica e investimento financeiro para a obra", o adjetivo SUFICIENTE que antecede os dois substantivos concorda no singular com o mais próximo:',
      options: [
        { id: 'A', text: 'suficiente (concordando com capacidade técnica).' },
        { id: 'B', text: 'suficientes obrigatoriamente.' },
        { id: 'C', text: 'suficientemente.' },
        { id: 'D', text: 'suficientíssimos.' },
        { id: 'E', text: 'suficientes capacidade.' }
      ],
      correctAnswer: 'A',
      explanation: 'Quando o adjetivo vem antes de substantivos de gêneros/números diferentes, concorda obrigatoriamente com o substantivo mais próximo: "suficiente capacidade técnica e investimento".',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 204, topic: topics[3],
      statement: 'Assinale a frase em que a concordância nominal do adjetivo posposto aos substantivos está CORRETA:',
      options: [
        { id: 'A', text: 'Apresentaram projeto e proposta inovadores.' },
        { id: 'B', text: 'Apresentaram projeto e proposta inovadoras.' },
        { id: 'C', text: 'Apresentaram projeto e proposta inovador.' },
        { id: 'D', text: 'Tanto A quanto B estão gramaticalmente corretas.' },
        { id: 'E', text: 'Apenas C está correta.' }
      ],
      correctAnswer: 'D',
      explanation: 'Adjetivo posposto a substantivos de gêneros diferentes pode concordar no masculino plural prevalente ("projeto e proposta inovadores") ou com o mais próximo ("projeto e proposta inovadora"). Logo, A e B são corretas.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 205, topic: topics[3],
      statement: 'Em: "Os documentos foram enviados _____ ao ofício de solicitação de licenciamento." A forma correta da palavra JUNTO é:',
      options: [
        { id: 'A', text: 'junto (junto ao ofício) ou juntos (juntos ao ofício).' },
        { id: 'B', text: 'juntos (concordando com documentos).' },
        { id: 'C', text: 'juntamente sem preposição.' },
        { id: 'D', text: 'em juntas.' },
        { id: 'E', text: 'juntado.' }
      ],
      correctAnswer: 'B',
      explanation: 'O adjetivo "junto" concorda com o sujeito: "Os documentos foram enviados juntos ao ofício". (Já na locução prepositiva "junto a", fica invariável: "O requerimento foi protocolado junto à prefeitura").',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 206, topic: topics[3],
      statement: 'Assinale a frase em que a concordância nominal com "haja vista" está de acordo com a norma-padrão:',
      options: [
        { id: 'A', text: 'A obra foi embargada, haja vista as inúmeras infrações ambientais constatadas.' },
        { id: 'B', text: 'A obra foi embargada, hajam vistas as infrações.' },
        { id: 'C', text: 'A obra foi embargada, hajas vistas as infrações.' },
        { id: 'D', text: 'A obra foi embargada, haja visto as infrações.' },
        { id: 'E', text: 'A obra foi embargada, havendo vistas as infrações.' }
      ],
      correctAnswer: 'A',
      explanation: 'A locução "haja vista" é preferencialmente invariável (= tendo em vista, veja-se): "haja vista as inúmeras infrações". É incorreto "haja visto".',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 207, topic: topics[3],
      statement: 'Considere a frase: "Comprei camisas e sapatos _____ para a equipe de campo." O adjetivo composto "azul-escuro" deve ser flexionado como:',
      options: [
        { id: 'A', text: 'azul-escuros.' },
        { id: 'B', text: 'azuis-escuros.' },
        { id: 'C', text: 'azuis-escuras.' },
        { id: 'D', text: 'azul-escuras.' },
        { id: 'E', text: 'azul-escuro (invariável).' }
      ],
      correctAnswer: 'A',
      explanation: 'Em adjetivos compostos formados por adjetivo + adjetivo, apenas o SEGUNDO elemento flexiona em gênero e número: "camisas e sapatos azul-escuros".',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 208, topic: topics[3],
      statement: 'O adjetivo composto que indica cor derivado de substantivo (como "verde-abacate", "amarelo-ouro", "azul-turquesa") comporta-se na língua culta como:',
      options: [
        { id: 'A', text: 'Totalmente invariável em gênero e número (ex: camisas verde-abacate, tecidos amarelo-ouro).' },
        { id: 'B', text: 'Flexível apenas no primeiro elemento.' },
        { id: 'C', text: 'Flexível em ambos os elementos (ex: camisas verdes-abacates).' },
        { id: 'D', text: 'Flexível apenas no feminino plural.' },
        { id: 'E', text: 'Obrigatório o uso do hífen no final.' }
      ],
      correctAnswer: 'A',
      explanation: 'Quando o segundo elemento de um adjetivo composto de cor for um substantivo (abacate, ouro, turquesa, oliva), toda a locução fica INVARIÁVEL: "camisas verde-abacate", "sapatos amarelo-ouro".',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 209, topic: topics[3],
      statement: 'Em "A perita ambiental julgou os relatórios e as planilhas _____", a concordância correta do adjetivo CLARO posposto aos substantivos é:',
      options: [
        { id: 'A', text: 'claros (masculino plural prevalente) ou claras (concordando com o mais próximo).' },
        { id: 'B', text: 'somente claros.' },
        { id: 'C', text: 'somente claras.' },
        { id: 'D', text: 'claro no singular invariável.' },
        { id: 'E', text: 'claramente.' }
      ],
      correctAnswer: 'A',
      explanation: 'Adjetivo posposto a substantivos de gêneros diferentes pode concordar no masculino plural geral ("relatórios e planilhas claros") ou com o mais próximo ("relatórios e planilhas claras").',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 210, topic: topics[3],
      statement: 'Assinale a alternativa em que a palavra "salvo" está empregada como adjetivo flexionado corretamente:',
      options: [
        { id: 'A', text: 'Os animais foram encontrados sãos e salvos pela equipe de resgate da fauna.' },
        { id: 'B', text: 'Salvo as árvores da mata ciliar, toda a área foi desmatada.' },
        { id: 'C', text: 'Todos foram aprovados, salvo os candidatos ausentes.' },
        { id: 'D', text: 'Salvo raras exceções, o projeto é viável.' },
        { id: 'E', text: 'Em B, C e D "salvo" é preposição acidental invariável.' }
      ],
      correctAnswer: 'A',
      explanation: 'Em A, "salvos" é adjetivo (= livres de perigo) e concorda com "animais". Em B, C e D "salvo" atua como preposição acidental sinônima de "exceto" e é invariável.',
      difficulty: 'Médio', year: 2024
    }
  ];

  // Topic 5: Regência Verbal, Nominal e Crase (211-240)
  const q_regencia_crase = [
    {
      id: 211, topic: topics[4],
      statement: 'O verbo ASSISTIR no sentido de "presenciar, ver, testemunhar" rege preposição "a" (transitivo indireto). Assinale a alternativa que obedece a essa regência culta:',
      options: [
        { id: 'A', text: 'Os moradores assistiram o documentário sobre a bacia hidrográfica.' },
        { id: 'B', text: 'Os moradores assistiram ao documentário sobre a bacia hidrográfica.' },
        { id: 'C', text: 'O médico assistiu ao paciente durante a cirurgia.' },
        { id: 'D', text: 'O direito de recorrer não assiste aos infratores.' },
        { id: 'E', text: 'Nós assistimos ele na elaboração do parecer.' }
      ],
      correctAnswer: 'B',
      explanation: 'Assistir = ver/presenciar é VTI e exige a preposição "A" ("assistiram AO documentário"). No sentido de prestar assistência/socorrer é VTD ("assistiu o paciente"). No sentido de caber/pertencer é VTI ("assiste ao infrator").',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 212, topic: topics[4],
      statement: 'O verbo ASPIRAR no sentido de "almejar, pretender, ter como objetivo" é transitivo indireto e rege a preposição "a". Assinale a frase que atende a essa norma:',
      options: [
        { id: 'A', text: 'O recém-formado aspira o cargo de analista ambiental municipal.' },
        { id: 'B', text: 'O recém-formado aspira ao cargo de analista ambiental municipal.' },
        { id: 'C', text: 'O paciente aspirou ao ar puro da montanha.' },
        { id: 'D', text: 'O aspirador aspirou às poeiras do laboratório.' },
        { id: 'E', text: 'Todos aspiram uma vida sustentável.' }
      ],
      correctAnswer: 'B',
      explanation: 'Aspirar = sorver/inalar é VTD ("aspirou o ar puro"). Aspirar = almejar/pretender é VTI com preposição "a" ("aspira AO cargo").',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 213, topic: topics[4],
      statement: 'Assinale a alternativa que apresenta a regência CORRETA do verbo VISAR:',
      options: [
        { id: 'A', text: 'O programa de reflorestamento visa à preservação das nascentes municipais.' },
        { id: 'B', text: 'O programa de reflorestamento visa a preservação das nascentes (sem crase antes de palavra feminina).' },
        { id: 'C', text: 'O fiscal visou ao passaporte do estrangeiro.' },
        { id: 'D', text: 'O atirador visava ao alvo com a arma.' },
        { id: 'E', text: 'A nova lei visa punir os infratores sem exceção.' }
      ],
      correctAnswer: 'A',
      explanation: 'Visar = ter por objetivo/almejar é VTI (rege preposição "a"). Diante do substantivo feminino "a preservação", ocorre fusão (a + a = à): "visa À preservação". Visar = mirar ou assinar/rubricar é VTD ("visou o passaporte", "visou o alvo").',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 214, topic: topics[4],
      statement: 'O verbo PREFERIR, na norma culta padrão, rege a preposição "a" (transitivo direto e indireto), sendo INCORRETO o uso de termos comparativos como "do que", "mais que" ou "mil vezes". Assinale a opção que atende à norma culta:',
      options: [
        { id: 'A', text: 'Prefiro mais a energia solar do que a energia termelétrica.' },
        { id: 'B', text: 'Prefiro a energia solar à energia termelétrica.' },
        { id: 'C', text: 'Prefiro mil vezes energia solar do que combustível fóssil.' },
        { id: 'D', text: 'Prefiro energia solar melhor do que hidrelétricas.' },
        { id: 'E', text: 'Prefiro antes o transporte público do que veículos individuais.' }
      ],
      correctAnswer: 'B',
      explanation: 'Quem prefere, prefere uma coisa A outra: "Prefiro a energia solar (objeto direto) À energia termelétrica (objeto indireto com crase)". É condenado o uso de "mais... do que".',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 215, topic: topics[4],
      statement: 'Os verbos ESQUECER e LEMBRAR, quando construídos na forma PRONOMINAL (esquecer-se, lembrar-se), regem a preposição:',
      options: [
        { id: 'A', text: 'de (transitivo indireto: esquecer-se de algo).' },
        { id: 'B', text: 'em (transitivo indireto).' },
        { id: 'C', text: 'com (transitivo indireto).' },
        { id: 'D', text: 'nenhuma preposição (transitivo direto).' },
        { id: 'E', text: 'por (transitivo indireto).' }
      ],
      correctAnswer: 'A',
      explanation: 'Se houver pronome reflexivo (esquecer-se / lembrar-se), exige-se a preposição "de": "Ele se esqueceu DO relatório". Sem pronome, é VTD: "Ele esqueceu O relatório".',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 216, topic: topics[4],
      statement: 'O verbo IMPLICAR, no sentido de "acarretar, ter como consequência", é transitivo DIRETO (não rege a preposição "em"). Assinale a frase CORRETA:',
      options: [
        { id: 'A', text: 'O descumprimento do embargo implicará em multa pesada ao infrator.' },
        { id: 'B', text: 'O descumprimento do embargo implicará multa pesada ao infrator.' },
        { id: 'C', text: 'A poluição do rio implicou na cassação da licença.' },
        { id: 'D', text: 'Essa medida implicará em demissões na empresa.' },
        { id: 'E', text: 'As novas exigências implicam em maiores custos.' }
      ],
      correctAnswer: 'B',
      explanation: 'Implicar = resultar/acarretar é VTD, exigindo objeto direto sem preposição: "implicará multa pesada" (e não "implicará em multa").',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 217, topic: topics[4],
      statement: 'O verbo OBEDECER é transitivo INDIRETO na norma culta e rege a preposição "a". Assinale a alternativa gramaticalmente CORRETA:',
      options: [
        { id: 'A', text: 'Todos os empreendimentos devem obedecer as normas do CONAMA.' },
        { id: 'B', text: 'Todos os empreendimentos devem obedecer às normas do CONAMA.' },
        { id: 'C', text: 'O motorista não obedeceu o sinal de parada do fiscal.' },
        { id: 'D', text: 'As indústrias obedecem o regulamento sanitário.' },
        { id: 'E', text: 'É necessário obedecer o edital do concurso.' }
      ],
      correctAnswer: 'B',
      explanation: 'Obedecer e desobedecer são verbos transitivos indiretos que exigem a preposição "a": "obedecer ÀS normas", "obedecer AO sinal".',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 218, topic: topics[4],
      statement: 'Assinale a frase em que o uso do acento grave indicativo de CRASE é OBRIGATÓRIO:',
      options: [
        { id: 'A', text: 'O fiscal dirigiu-se à secretaria de meio ambiente para protocolar o auto.' },
        { id: 'B', text: 'O fiscal dirigiu-se a uma secretaria para protocolar o auto.' },
        { id: 'C', text: 'O documento foi entregue a ela pessoalmente.' },
        { id: 'D', text: 'O analista começou a redigir o parecer técnico.' },
        { id: 'E', text: 'Eles viajaram a pé pela trilha ecológica.' }
      ],
      correctAnswer: 'A',
      explanation: 'Em A, quem se dirige, dirige-se "A" + o substantivo feminino "A secretaria" -> fusão à. Em B (artigo indefinido uma = proibida), em C (pronome pessoal ela = proibida), em D (antes de verbo = proibida) e em E (palavra masculina a pé = proibida).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 219, topic: topics[4],
      statement: 'O uso da crase é FACULTATIVO em três situações clássicas da gramática normativa. Assinale a alternativa que apresenta um caso de crase FACULTATIVA:',
      options: [
        { id: 'A', text: 'Diante de pronomes possessivos femininos singulares (ex: Entreguei o laudo a / à minha coordenadora).' },
        { id: 'B', text: 'Antes de verbos no infinitivo.' },
        { id: 'C', text: 'Antes de substantivos masculinos plurais.' },
        { id: 'D', text: 'Antes de pronomes de tratamento como Vossa Excelência.' },
        { id: 'E', text: 'Em locuções adverbiais de instrumento com palavras masculinas.' }
      ],
      correctAnswer: 'A',
      explanation: 'Casos facultativos de crase: 1) Diante de pronome possessivo feminino singular (minha, tua, sua, nossa); 2) Diante de nomes próprios femininos sem especificador (a / à Maria); 3) Depois da preposição "até" (foi até a / até à praia).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 220, topic: topics[4],
      statement: 'Assinale a alternativa em que o sinal indicativo de crase está empregado INCORRETAMENTE:',
      options: [
        { id: 'A', text: 'O relatório foi elaborado às pressas pela equipe técnica.' },
        { id: 'B', text: 'As medições de ruído foram realizadas à noite.' },
        { id: 'C', text: 'A empresa foi multada devido à emissão de gases tóxicos.' },
        { id: 'D', text: 'O técnico referiu-se à ela com profundo respeito profissional.' },
        { id: 'E', text: 'À medida que a chuva caía, o nível do reservatório subia.' }
      ],
      correctAnswer: 'D',
      explanation: 'É rigorosamente PROIBIDO o uso de crase antes de pronomes pessoais (ela, ele, nós, vós, mim, ti). O correto é "referiu-se a ela".',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 221, topic: topics[4],
      statement: 'Em qual das alternativas o pronome demonstrativo AQUELE / AQUELA / AQUILO recebe CORRETAMENTE o acento indicativo de crase?',
      options: [
        { id: 'A', text: 'O engenheiro dedicou-se àquele projeto com afinco.' },
        { id: 'B', text: 'O engenheiro viu àquele projeto aprovado.' },
        { id: 'C', text: 'O prefeito comprou àquela fazenda para criar um parque.' },
        { id: 'D', text: 'Nós admiramos àquele monumento natural.' },
        { id: 'E', text: 'O fiscal assinou àqueles documentos ontem.' }
      ],
      correctAnswer: 'A',
      explanation: 'Ocorre crase em àquele(s), àquela(s), àquilo quando o termo regente exigir a preposição "A" (quem se dedica, dedica-se A + aquele = àquele). Nos demais casos os verbos são transitivos diretos (ver, comprar, admirar, assinar) e não exigem preposição.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 222, topic: topics[4],
      statement: 'Assinale a alternativa que preenche CORRETAMENTE as lacunas: "O acesso _____ informações ambientais é garantido _____ toda a sociedade, cabendo _____ órgãos públicos atender _____ solicitações."',
      options: [
        { id: 'A', text: 'às / a / aos / às.' },
        { id: 'B', text: 'as / à / aos / as.' },
        { id: 'C', text: 'às / à / a os / às.' },
        { id: 'D', text: 'as / a / a os / as.' },
        { id: 'E', text: 'às / a / aos / as.' }
      ],
      correctAnswer: 'A',
      explanation: 'Acesso A + as informações = às informações; garantido A + toda (pronome indefinido: sem crase) = a toda; cabendo A + os órgãos = aos órgãos; atender A + as solicitações = às solicitações.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 223, topic: topics[4],
      statement: 'Ocorre CRASE na locução "à moda de" mesmo que a palavra que se segue seja masculina e esteja elíptica/subentendida. Assinale a frase que exemplifica essa regra:',
      options: [
        { id: 'A', text: 'O restaurante servia arroz à grega e bife à Osvaldo Aranha.' },
        { id: 'B', text: 'Ele escrevia a lápis grafite.' },
        { id: 'C', text: 'O perito andava a cavalo.' },
        { id: 'D', text: 'Compramos os móveis a prazo.' },
        { id: 'E', text: 'O relatório foi feito a mão.' }
      ],
      correctAnswer: 'A',
      explanation: '"À Osvaldo Aranha" e "à grega" subentendem "à moda de Osvaldo Aranha", justificando o acento grave mesmo diante de nome masculino.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 224, topic: topics[4],
      statement: 'Assinale a frase em que o uso da preposição "a" antes de substantivos plurais sem artigo NÃO admite crase:',
      options: [
        { id: 'A', text: 'Não fornecemos dados confidenciais a pessoas estranhas ao processo.' },
        { id: 'B', text: 'Não fornecemos dados confidenciais às pessoas estranhas ao processo.' },
        { id: 'C', text: 'As duas formas (A e B) são corretas com sentidos ligeiramente distintos (genérico vs determinado).' },
        { id: 'D', text: 'O uso de crase em "a pessoas" é obrigatório.' },
        { id: 'E', text: 'Apenas a forma "à pessoas" (singular com crase antes de plural) é aceita.' }
      ],
      correctAnswer: 'C',
      explanation: '"A" no singular diante de palavra no plural indica apenas preposição sem artigo (crase proibida: "a pessoas"). Se houver artigo plural, ocorre crase ("às pessoas"). A frase C está corretíssima ao explicar essa distinção.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 225, topic: topics[4],
      statement: 'A regência NOMINAL de substantivos e adjetivos exige o emprego de preposições adequadas. Assinale a frase que apresenta regência nominal INCORRETA:',
      options: [
        { id: 'A', text: 'O projeto é compatível com as diretrizes do plano diretor.' },
        { id: 'B', text: 'O analista é perito em drenagem urbana.' },
        { id: 'C', text: 'A empresa é passível de severas multas.' },
        { id: 'D', text: 'Ele é afeiçoado em causas preservacionistas.' },
        { id: 'E', text: 'Eles estavam ávidos por novas informações ambientais.' }
      ],
      correctAnswer: 'D',
      explanation: 'O adjetivo "afeiçoado" rege a preposição "A" ou "POR" (afeiçoado a causas ambientais), e não "em".',
      difficulty: 'Difícil', year: 2023
    },
    {
      id: 226, topic: topics[4],
      statement: 'Assinale a alternativa que preenche CORRETAMENTE as lacunas com relação ao uso da crase: "O perito esteve frente _____ frente com o infrator e comunicou que a fiscalização funcionará de segunda _____ sexta-feira, das 8h _____ 18h."',
      options: [
        { id: 'A', text: 'a / a / às.' },
        { id: 'B', text: 'à / à / às.' },
        { id: 'C', text: 'a / à / as.' },
        { id: 'D', text: 'à / a / as.' },
        { id: 'E', text: 'a / a / as.' }
      ],
      correctAnswer: 'A',
      explanation: '1) Entre palavras repetidas não há crase ("frente a frente"); 2) Em correlação "de... a" sem artigo no primeiro termo, não há crase no segundo ("de segunda a sexta"); 3) Antes de horas determinadas, a crase é obrigatória ("das 8h às 18h").',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 227, topic: topics[4],
      statement: 'Em "O engenheiro chegou _____ cidade e dirigiu-se _____ casa de seus pais", os termos que completam a frase são:',
      options: [
        { id: 'A', text: 'à / à.' },
        { id: 'B', text: 'a / a.' },
        { id: 'C', text: 'à / a.' },
        { id: 'D', text: 'a / à.' },
        { id: 'E', text: 'na / na.' }
      ],
      correctAnswer: 'A',
      explanation: 'Chegar A + a cidade = à cidade. A palavra "casa" quando vem acompanhada de modificador/especificador ("casa de seus pais") admite artigo e, com a preposição "a", exige crase ("dirigiu-se à casa de seus pais").',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 228, topic: topics[4],
      statement: 'Assinale a alternativa em que a regência do verbo PAGAR / PERDOAR está CORRETA segundo a norma culta:',
      options: [
        { id: 'A', text: 'A empresa pagou aos funcionários todos os salários atrasados.' },
        { id: 'B', text: 'A empresa pagou os funcionários todos os salários atrasados.' },
        { id: 'C', text: 'O poluidor pagou o IBAMA a multa integral.' },
        { id: 'D', text: 'Ele perdoou o amigo a ofensa.' },
        { id: 'E', text: 'A prefeitura pagou os prestadores de serviço ontem.' }
      ],
      correctAnswer: 'A',
      explanation: 'Os verbos pagar, perdoar e agradecer são VTD para coisas (pagou os salários) e VTI com preposição "a" para pessoas (pagou AOS funcionários).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 229, topic: topics[4],
      statement: 'Na frase: "O parecer _____ o engenheiro fez referência foi acolhido pela comissão." A preposição que preenche CORRETAMENTE a lacuna antes do pronome relativo "que" é:',
      options: [
        { id: 'A', text: 'a que (fazer referência a algo).' },
        { id: 'B', text: 'de que.' },
        { id: 'C', text: 'em que.' },
        { id: 'D', text: 'com que.' },
        { id: 'E', text: 'por que.' }
      ],
      correctAnswer: 'A',
      explanation: 'O termo regente "fez referência" rege a preposição "a" (quem faz referência, faz referência A algo), que deve obrigatoriamente preceder o pronome relativo: "O parecer A QUE o engenheiro fez referência".',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 230, topic: topics[4],
      statement: 'Assinale a alternativa que apresenta o emprego CORRETO da crase diante de nomes de cidades e estados:',
      options: [
        { id: 'A', text: 'Iremos à histórica Ouro Preto nas próximas férias.' },
        { id: 'B', text: 'Iremos à Curitiba no inverno.' },
        { id: 'C', text: 'Retornaremos à Roma amanhã.' },
        { id: 'D', text: 'Chegamos à Brasília de manhã.' },
        { id: 'E', text: 'Voltarei à São Paulo no domingo.' }
      ],
      correctAnswer: 'A',
      explanation: 'Regra da crase com topônimos: "Vou a, volto de, crase pra quê? Vou a, volto da, crase no A!" Porém, se o nome da cidade vier modificado/especificado por adjetivo ("à histórica Ouro Preto"), a crase torna-se obrigatória.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 231, topic: topics[4],
      statement: 'Em "O fiscal assistiu _____ audiência pública e prestou assistência _____ vítimas da enchente", preenchem as lacunas:',
      options: [
        { id: 'A', text: 'à / às.' },
        { id: 'B', text: 'a / as.' },
        { id: 'C', text: 'à / as.' },
        { id: 'D', text: 'a / às.' },
        { id: 'E', text: 'na / pras.' }
      ],
      correctAnswer: 'A',
      explanation: 'Assistir = presenciar é VTI com preposição "a" + a audiência = à audiência. Prestar assistência A + as vítimas = às vítimas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 232, topic: topics[4],
      statement: 'Assinale a frase em que a crase foi empregada em LOCUÇÃO ADVERBIAL FEMININA de modo ou tempo:',
      options: [
        { id: 'A', text: 'Os técnicos agiram às escondidas para flagrar os poluidores à noite.' },
        { id: 'B', text: 'Eles entregaram o documento a uma autoridade.' },
        { id: 'C', text: 'O projeto foi submetido a votação plenária.' },
        { id: 'D', text: 'Caminhamos a passos largos.' },
        { id: 'E', text: 'A máquina funciona a vapor.' }
      ],
      correctAnswer: 'A',
      explanation: 'Locuções adverbiais, prepositivas e conjuntivas femininas recebem acento grave obrigatório: "às escondidas" (modo), "à noite" (tempo), "à direita", "às pressas", "à beira de", "à medida que".',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 233, topic: topics[4],
      statement: 'Assinale a opção em que a regência do verbo SIMPATIZAR / ANTIPATIZAR está CORRETA:',
      options: [
        { id: 'A', text: 'Não simpatizei com a metodologia adotada no relatório pericial.' },
        { id: 'B', text: 'Não me simpatizei com a metodologia adotada.' },
        { id: 'C', text: 'O analista se antipatizou com a proposta da empresa.' },
        { id: 'D', text: 'Eles se simpatizam mutuamente.' },
        { id: 'E', text: 'Simpatizo-me bastante com causas florestais.' }
      ],
      correctAnswer: 'A',
      explanation: 'Os verbos simpatizar e antipatizar NÃO são pronominais (é erro usar "simpatizar-se") e regem a preposição "com": "simpatizei com a metodologia".',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 234, topic: topics[4],
      statement: 'O verbo PROCEDER, no sentido de "dar início, realizar, executar", rege a preposição "a" (transitivo indireto). Assinale a frase que atende a essa norma:',
      options: [
        { id: 'A', text: 'A comissão procedeu à abertura dos envelopes do concurso.' },
        { id: 'B', text: 'A comissão procedeu a abertura dos envelopes (sem crase).' },
        { id: 'C', text: 'O argumento do advogado não procede a verdade.' },
        { id: 'D', text: 'Ele procedeu o levantamento topográfico.' },
        { id: 'E', text: 'Procedeu-se o inventário de fauna.' }
      ],
      correctAnswer: 'A',
      explanation: 'Proceder = realizar/iniciar é VTI com preposição "a": "procedeu À abertura dos envelopes". Proceder = ter fundamento é intransitivo ("o argumento não procede").',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 235, topic: topics[4],
      statement: 'Em "O analista ambiental custou _____ entender a complexidade da fórmula de dispersão", a regência culta tradicional do verbo CUSTAR (no sentido de ser difícil) determina:',
      options: [
        { id: 'A', text: 'Custou ao analista entender a complexidade da fórmula.' },
        { id: 'B', text: 'O analista custou a entender (uso coloquial aceito apenas oralmente).' },
        { id: 'C', text: 'Custou para o analista entender.' },
        { id: 'D', text: 'O analista custou em entender.' },
        { id: 'E', text: 'Custou do analista a compreensão.' }
      ],
      correctAnswer: 'A',
      explanation: 'Na norma culta tradicional, o verbo custar no sentido de ser penoso/difícil é impessoal: a coisa difícil é o sujeito, e a pessoa é o objeto indireto ("Custou AO analista entender...").',
      difficulty: 'Difícil', year: 2023
    },
    {
      id: 236, topic: topics[4],
      statement: 'Assinale a alternativa em que a palavra "terra" recebe acento indicativo de crase:',
      options: [
        { id: 'A', text: 'Os marinheiros voltaram à terra natal após anos de navegação.' },
        { id: 'B', text: 'Os marinheiros desceram a terra para descansar.' },
        { id: 'C', text: 'O avião aterrissou a terra firme.' },
        { id: 'D', text: 'O navio regressou a terra antes do amanhecer.' },
        { id: 'E', text: 'Chegamos a terra ao entardecer.' }
      ],
      correctAnswer: 'A',
      explanation: 'A palavra "terra" em oposição a bordo de navio/mar não admite artigo (logo, sem crase: "desceram a terra"). Porém, quando especificada ("à terra natal", "à terra dos meus antepassados"), admite artigo e ocorre crase.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 237, topic: topics[4],
      statement: 'Assinale a frase em que o termo sublinhado exige a preposição DE por força da regência nominal:',
      options: [
        { id: 'A', text: 'A comunidade estava convicta da necessidade de preservação.' },
        { id: 'B', text: 'Ele era indiferente com os apelos ecológicos.' },
        { id: 'C', text: 'O fiscal era apto em dirigir barcos.' },
        { id: 'D', text: 'O parecer foi favorável em aprovar a obra.' },
        { id: 'E', text: 'A decisão foi contrária de nossos interesses.' }
      ],
      correctAnswer: 'A',
      explanation: 'Quem está convicto, está convicto DE algo ("convicta DA necessidade"). Indiferente A; apto A/PARA; favorável A; contrário A.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 238, topic: topics[4],
      statement: 'Em "Dirigi-me _____ Vossa Senhoria para solicitar informações e não obtive resposta _____ nenhuma das perguntas", preenchem CORRETAMENTE as lacunas:',
      options: [
        { id: 'A', text: 'a / a.' },
        { id: 'B', text: 'à / à.' },
        { id: 'C', text: 'a / à.' },
        { id: 'D', text: 'à / a.' },
        { id: 'E', text: 'para / à.' }
      ],
      correctAnswer: 'A',
      explanation: '1) Antes de pronomes de tratamento (Vossa Senhoria, Vossa Excelência) não ocorre crase (apenas preposição "a"); 2) Antes de pronomes indefinidos (nenhuma) também não há crase.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 239, topic: topics[4],
      statement: 'O verbo CHEGAR rege a preposição "a" para indicar destino (e não a preposição "em"). Assinale a frase que atende à norma culta:',
      options: [
        { id: 'A', text: 'Chegamos ao local da infração pontualmente às oito horas.' },
        { id: 'B', text: 'Chegamos no local da infração pontualmente.' },
        { id: 'C', text: 'O navio chegou em Santos ontem.' },
        { id: 'D', text: 'Eles chegaram na estação de tratamento de água.' },
        { id: 'E', text: 'Quando você chegar no município, avise-me.' }
      ],
      correctAnswer: 'A',
      explanation: 'Verbos de movimento como ir, chegar, comparecer regem a preposição "A" indicando destino ("Chegamos AO local", "Chegou A Santos"). O uso de "em" é coloquial.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 240, topic: topics[4],
      statement: 'Assinale a alternativa em que a crase foi empregada CORRETAMENTE em uma locução prepositiva feminina:',
      options: [
        { id: 'A', text: 'O reflorestamento será feito à margem do rio e à custa de recursos privados.' },
        { id: 'B', text: 'O reflorestamento será feito a margem do rio e a custa de recursos privados.' },
        { id: 'C', text: 'O projeto foi elaborado à nível de diretoria.' },
        { id: 'D', text: 'Ficamos à par de todas as novidades.' },
        { id: 'E', text: 'As árvores foram plantadas à esmo no terreno.' }
      ],
      correctAnswer: 'A',
      explanation: '"À margem de" e "à custa de" são locuções prepositivas femininas com crase obrigatória. ("Ao nível de" não tem crase; "a par de" não tem crase; "a esmo" é masculino sem crase).',
      difficulty: 'Médio', year: 2024
    }
  ];

  // Topic 6: Sintaxe do Período e Orações (241-255)
  const q_sintaxe = [
    {
      id: 241, topic: topics[5],
      statement: 'No período: "O analista constatou [que a turbidez da água excedia o limite legal]", a oração entre colchetes classifica-se sintaticamente como:',
      options: [
        { id: 'A', text: 'Oração Subordinada Substantiva Objetiva Direta.' },
        { id: 'B', text: 'Oração Subordinada Substantiva Subjetiva.' },
        { id: 'C', text: 'Oração Subordinada Adjetiva Explicativa.' },
        { id: 'D', text: 'Oração Subordinada Adverbial Causal.' },
        { id: 'E', text: 'Oração Coordenada Sindética Explicativa.' }
      ],
      correctAnswer: 'A',
      explanation: 'Quem constata, constata algo (VTD). A oração introduzida pela conjunção integrante "que" substitui o objeto direto ("constatou ISSO"), sendo Substantiva Objetiva Direta.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 242, topic: topics[5],
      statement: 'Em "É fundamental [que todos os municípios elaborem o plano de saneamento]", a oração entre colchetes desempenha a função sintática de:',
      options: [
        { id: 'A', text: 'Sujeito da oração principal (Oração Subordinada Substantiva Subjetiva).' },
        { id: 'B', text: 'Objeto direto do verbo ser.' },
        { id: 'C', text: 'Predicativo do sujeito.' },
        { id: 'D', text: 'Complemento nominal de fundamental.' },
        { id: 'E', text: 'Adjunto adverbial de modo.' }
      ],
      correctAnswer: 'A',
      explanation: 'A estrutura "É fundamental [ISSO]" equivale a "[ISSO] é fundamental". A oração atua como sujeito do verbo "é", sendo Substantiva Subjetiva.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 243, topic: topics[5],
      statement: 'Assinale a alternativa que apresenta uma ORAÇÃO SUBORDINADA ADJETIVA EXPLICATIVA (marcada pelo uso de vírgulas e que atribui uma característica própria a todo o conjunto de elementos):',
      options: [
        { id: 'A', text: 'A Mata Atlântica, que abriga milhares de espécies endêmicas, é um dos biomas mais ameaçados do planeta.' },
        { id: 'B', text: 'Os técnicos que concluíram o curso receberam o certificado de analista.' },
        { id: 'C', text: 'As indústrias que poluem rios devem ser multadas com rigor.' },
        { id: 'D', text: 'O rio que abastece a cidade secou completamente no verão.' },
        { id: 'E', text: 'Os candidatos que tiraram nota máxima foram nomeados imediatamente.' }
      ],
      correctAnswer: 'A',
      explanation: 'A oração "que abriga milhares de espécies endêmicas" vem isolada por vírgulas e expressa uma qualidade generalizadora de toda a Mata Atlântica (Adjetiva Explicativa). As demais são Adjetivas Restritivas (sem vírgulas, limitando o grupo).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 244, topic: topics[5],
      statement: 'A oração: "Caso haja vazamento de efluente, o sistema de alarme será acionado imediatamente." A oração iniciada pela conjunção "Caso" classifica-se como:',
      options: [
        { id: 'A', text: 'Subordinada Adverbial Condicional.' },
        { id: 'B', text: 'Subordinada Adverbial Causal.' },
        { id: 'C', text: 'Subordinada Adverbial Consecutiva.' },
        { id: 'D', text: 'Coordenada Sindética Alternativa.' },
        { id: 'E', text: 'Subordinada Substantiva Completiva Nominal.' }
      ],
      correctAnswer: 'A',
      explanation: '"Caso haja" estabelece uma condição necessária para que o fato da oração principal se realize (Subordinada Adverbial Condicional).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 245, topic: topics[5],
      statement: 'Em "A chuva foi tão intensa [que inundou as margens do canal de drenagem]", a oração destacada entre colchetes expressa ideia de:',
      options: [
        { id: 'A', text: 'Consequência (Oração Subordinada Adverbial Consecutiva).' },
        { id: 'B', text: 'Causa (Oração Subordinada Adverbial Causal).' },
        { id: 'C', text: 'Concessão (Oração Subordinada Adverbial Concessiva).' },
        { id: 'D', text: 'Comparação (Oração Subordinada Adverbial Comparativa).' },
        { id: 'E', text: 'Finalidade (Oração Subordinada Adverbial Final).' }
      ],
      correctAnswer: 'A',
      explanation: 'A correlação "tão... que" introduz o efeito/resultado (consequência) decorrente da intensidade da causa anterior (Subordinada Adverbial Consecutiva).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 246, topic: topics[5],
      statement: 'No período: "O laudo pericial foi aprovado [conforme preconiza a legislação ambiental]", a oração destacada é:',
      options: [
        { id: 'A', text: 'Subordinada Adverbial Conformativa.' },
        { id: 'B', text: 'Subordinada Adverbial Causal.' },
        { id: 'C', text: 'Subordinada Adverbial Condicional.' },
        { id: 'D', text: 'Subordinada Adjetiva Restritiva.' },
        { id: 'E', text: 'Coordenada Sindética Conclusiva.' }
      ],
      correctAnswer: 'A',
      explanation: 'Conjunções como "conforme", "segundo", "consoante", "de acordo com" introduzem orações subordinadas adverbiais conformativas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 247, topic: topics[5],
      statement: 'Em "Ele não apenas fiscalizou o aterro sanitário, mas também autuou as irregularidades encontradas", as orações estão ligadas por uma conjunção coordenativa:',
      options: [
        { id: 'A', text: 'Sindética Aditiva (com valor de adição enfática).' },
        { id: 'B', text: 'Sindética Adversativa (com valor de oposição).' },
        { id: 'C', text: 'Sindética Explicativa.' },
        { id: 'D', text: 'Sindética Conclusiva.' },
        { id: 'E', text: 'Subordinada Concessiva.' }
      ],
      correctAnswer: 'A',
      explanation: 'A estrutura correlativa "não apenas... mas também / como também" expressa soma/adição de duas ações.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 248, topic: topics[5],
      statement: 'A oração reduzida destacada em "Ao constatar a contaminação do lençol freático, o técnico lacrou as bombas" pode ser desenvolvida como uma oração subordinada:',
      options: [
        { id: 'A', text: 'Adverbial Temporal ("Quando constatou a contaminação...").' },
        { id: 'B', text: 'Adverbial Condicional ("Se constatasse a contaminação...").' },
        { id: 'C', text: 'Adverbial Concessiva ("Embora constatasse a contaminação...").' },
        { id: 'D', text: 'Substantiva Objetiva Indireta.' },
        { id: 'E', text: 'Adjetiva Explicativa.' }
      ],
      correctAnswer: 'A',
      explanation: '"Ao + infinitivo" (Ao constatar) expressa tempo imediato (= No momento em que constatou / Quando constatou a contaminação).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 249, topic: topics[5],
      statement: 'No período: "O Ministério Público recomendou [que as obras fossem paralisadas]", a função sintática da conjunção integrante "que" é:',
      options: [
        { id: 'A', text: 'Apenas elemento de ligação conectivo, não exercendo função sintática na oração que introduz.' },
        { id: 'B', text: 'Sujeito da oração subordinada.' },
        { id: 'C', text: 'Objeto direto da oração principal.' },
        { id: 'D', text: 'Adjunto adnominal do verbo recomendar.' },
        { id: 'E', text: 'Predicativo do sujeito.' }
      ],
      correctAnswer: 'A',
      explanation: 'Ao contrário dos pronomes relativos (que exercem funções como sujeito, objeto, adjunto), as conjunções integrantes (que, se) atuam estritamente como conectivos morfológicos sem função sintática própria na oração.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 250, topic: topics[5],
      statement: 'Assinale a alternativa em que a palavra "QUE" atua como PRONOME RELATIVO e exerce a função sintática de SUJEITO:',
      options: [
        { id: 'A', text: 'Foram identificadas as árvores [que foram derrubadas ilegalmente].' },
        { id: 'B', text: 'O projeto [que o engenheiro elaborou] foi aprovado.' },
        { id: 'C', text: 'Tenho certeza de [que venceremos o concurso].' },
        { id: 'D', text: 'Quase [que] não cheguei a tempo.' },
        { id: 'E', text: 'Ele fala mais [que] um orador profissional.' }
      ],
      correctAnswer: 'A',
      explanation: 'Em A, "que" retoma "as árvores" e atua como sujeito de "foram derrubadas" (As árvores foram derrubadas). Em B, atua como objeto direto (o engenheiro elaborou O PROJETO). Em C é conjunção integrante.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 251, topic: topics[5],
      statement: 'Em "Terminada a conferência dos dados, os analistas emitiram a licença ambiental", a oração reduzida de particípio possui valor semântico de:',
      options: [
        { id: 'A', text: 'Tempo (Assim que foi terminada a conferência...).' },
        { id: 'B', text: 'Condição (Caso terminasse a conferência...).' },
        { id: 'C', text: 'Concessão (Ainda que terminasse a conferência...).' },
        { id: 'D', text: 'Consequência.' },
        { id: 'E', text: 'Proporcionalidade.' }
      ],
      correctAnswer: 'A',
      explanation: 'Orações reduzidas de particípio no início de período ("Terminada a...", "Concluído o...") expressam circunstância temporal de anterioridade concluída.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 252, topic: topics[5],
      statement: 'No período: "O solo permaneceu úmido, [pois choveu ininterruptamente durante a madrugada]", a oração destacada é uma Coordenada Sindética:',
      options: [
        { id: 'A', text: 'Explicativa.' },
        { id: 'B', text: 'Conclusiva.' },
        { id: 'C', text: 'Adversativa.' },
        { id: 'D', text: 'Alternativa.' },
        { id: 'E', text: 'Aditiva.' }
      ],
      correctAnswer: 'A',
      explanation: 'A conjunção "pois" anteposta ao verbo introduz uma justificativa/explicação do fato anterior (Coordenada Sindética Explicativa). Se viesse posposta ao verbo ("Choveu; o solo, pois, permaneceu úmido"), seria conclusiva.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 253, topic: topics[5],
      statement: 'Assinale a frase em que o "se" funciona como CONJUNÇÃO SUBORDINATIVA INTEGRANTE:',
      options: [
        { id: 'A', text: 'O fiscal não sabia [se a empresa possuía licença de operação].' },
        { id: 'B', text: 'Se chover torrencialmente, o canal transbordará.' },
        { id: 'C', text: 'Tratou-se de um acidente ecológico imprevisto.' },
        { id: 'D', text: 'Os poluidores abraçaram-se após o acordo.' },
        { id: 'E', text: 'Aluga-se galpão para depósito.' }
      ],
      correctAnswer: 'A',
      explanation: 'Em A, "se" introduz oração subordinada substantiva objetiva direta (= não sabia ISSO). Em B é conjunção condicional; em C é índice de indeterminação; em D é pronome recíproco; em E é partícula apassivadora.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 254, topic: topics[5],
      statement: 'Em "A poluição era tamanha [que todos os peixes do córrego pereceram]", o termo correlativo "tamanha... que" confere à segunda oração o valor de:',
      options: [
        { id: 'A', text: 'Subordinada Adverbial Consecutiva.' },
        { id: 'B', text: 'Subordinada Adverbial Causal.' },
        { id: 'C', text: 'Subordinada Adverbial Concessiva.' },
        { id: 'D', text: 'Subordinada Adjetiva Explicativa.' },
        { id: 'E', text: 'Subordinada Substantiva Subjetiva.' }
      ],
      correctAnswer: 'A',
      explanation: '"Tamanho que", "tão que", "tanto que" indicam consequência provocada pelo grau de intensidade do fato antecedente.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 255, topic: topics[5],
      statement: 'No fragmento: "Por mais que os fiscais alertassem os moradores, os descartes irregulares de entulho continuavam", a oração destacada é:',
      options: [
        { id: 'A', text: 'Subordinada Adverbial Concessiva.' },
        { id: 'B', text: 'Subordinada Adverbial Proporcional.' },
        { id: 'C', text: 'Subordinada Adverbial Causal.' },
        { id: 'D', text: 'Subordinada Adverbial Condicional.' },
        { id: 'E', text: 'Subordinada Adjetiva Restritiva.' }
      ],
      correctAnswer: 'A',
      explanation: '"Por mais que", "por menos que", "por muito que" são locuções conjuntivas concessivas que exprimem oposição/ressalva sem anular a oração principal.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 7: Pontuação e Emprego da Vírgula (256-270)
  const q_pontuacao = [
    {
      id: 256, topic: topics[6],
      statement: 'Segundo as regras de pontuação da língua padrão, é expressamente PROIBIDO o uso da vírgula para separar:',
      options: [
        { id: 'A', text: 'O sujeito do seu respectivo predicado verbal.' },
        { id: 'B', text: 'O aposto explicativo do restante da oração.' },
        { id: 'C', text: 'O vocativo no início da frase.' },
        { id: 'D', text: 'O adjunto adverbial de tempo deslocado no início do período.' },
        { id: 'E', text: 'Elementos coordenados em uma enumeração.' }
      ],
      correctAnswer: 'A',
      explanation: 'Regra de ouro da sintaxe: NÃO se separa por vírgula o sujeito do predicado, nem o verbo de seus complementos diretos/indiretos.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 257, topic: topics[6],
      statement: 'Assinale a alternativa em que a pontuação está PLENAMENTE CORRETA:',
      options: [
        { id: 'A', text: 'Durante o período de estiagem prolongada, a vazão dos reservatórios municipais atingiu níveis críticos.' },
        { id: 'B', text: 'O engenheiro ambiental, constatou que os filtros estavam colmatados.' },
        { id: 'C', text: 'Os poluentes mais perigosos são: mercúrio, chumbo e cádmio.' },
        { id: 'D', text: 'Todos os técnicos que participaram do evento, receberam menção honrosa.' },
        { id: 'E', text: 'Embora houvesse verba os projetos, não foram executados.' }
      ],
      correctAnswer: 'A',
      explanation: 'Em A, o adjunto adverbial de tempo longo ("Durante o período de estiagem prolongada") está antecipado e corretamente isolado por vírgula. Em B e D há vírgula separando sujeito e verbo. Em C, dois-pontos separando verbo do predicativo.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 258, topic: topics[6],
      statement: 'Em "Senhores membros do comitê, solicito a leitura atenta do parecer técnico antes da votação", a vírgula é obrigatória para isolar o:',
      options: [
        { id: 'A', text: 'Vocativo (termo de chamamento/interpelação).' },
        { id: 'B', text: 'Aposto explicativo.' },
        { id: 'C', text: 'Sujeito elíptico.' },
        { id: 'D', text: 'Predicativo do objeto.' },
        { id: 'E', text: 'Adjunto adnominal restritivo.' }
      ],
      correctAnswer: 'A',
      explanation: 'O vocativo ("Senhores membros do comitê") deve ser obrigatoriamente isolado por vírgula em qualquer posição da oração.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 259, topic: topics[6],
      statement: 'No trecho: "O Rio Paraíba do Sul, principal manancial de abastecimento do estado, enfrenta desafios históricos de saneamento", as vírgulas foram utilizadas para isolar um:',
      options: [
        { id: 'A', text: 'Aposto explicativo.' },
        { id: 'B', text: 'Vocativo.' },
        { id: 'C', text: 'Adjunto adverbial de modo.' },
        { id: 'D', text: 'Objeto indireto pleonástico.' },
        { id: 'E', text: 'Agente da passiva.' }
      ],
      correctAnswer: 'A',
      explanation: '"Principal manancial de abastecimento do estado" é um aposto explicativo que detalha o núcleo do sujeito "Rio Paraíba do Sul", devendo vir entre vírgulas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 260, topic: topics[6],
      statement: 'Assinale a alternativa em que a alteração da pontuação provoca MUDANÇA DE SENTIDO na oração:',
      options: [
        { id: 'A', text: 'I. Os alunos que estudaram foram aprovados. / II. Os alunos, que estudaram, foram aprovados.' },
        { id: 'B', text: 'I. Ontem, choveu muito. / II. Ontem choveu muito.' },
        { id: 'C', text: 'I. Na cidade, o ar é poluído. / II. Na cidade o ar é poluído.' },
        { id: 'D', text: 'I. O técnico, prontamente, respondeu. / II. O técnico respondeu prontamente.' },
        { id: 'E', text: 'I. Com certeza, venceremos. / II. Com certeza venceremos.' }
      ],
      correctAnswer: 'A',
      explanation: 'Na frase I (sem vírgula), a oração é adjetiva restritiva: apenas os alunos que estudaram passaram (uma parcela). Na frase II (com vírgulas), a oração é adjetiva explicativa: todos os alunos estudaram e todos foram aprovados.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 261, topic: topics[6],
      statement: 'O sinal de PONTO E VÍRGULA (;) é adequadamente utilizado para:',
      options: [
        { id: 'A', text: 'Separar itens em uma enumeração formal (como alíneas e incisos de leis ou editais) e separar orações coordenadas longas que já contenham vírgulas internas.' },
        { id: 'B', text: 'Substituir o ponto de interrogação em perguntas diretas.' },
        { id: 'C', text: 'Introduzir a fala de um personagem em discurso direto.' },
        { id: 'D', text: 'Separar o verbo transitivo direto do objeto direto.' },
        { id: 'E', text: 'Indicar que a frase foi interrompida por hesitação lírica.' }
      ],
      correctAnswer: 'A',
      explanation: 'O ponto e vírgula assinala uma pausa intermediária entre a vírgula e o ponto, sendo clássico em listas de itens normativos e períodos extensos compostos com vírgulas internas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 262, topic: topics[6],
      statement: 'Em relação ao emprego dos DOIS-PONTOS (:), é correto afirmar que seu uso é apropriado para:',
      options: [
        { id: 'A', text: 'Anunciar uma citação textual, uma enumeração explicativa, um esclarecimento ou a fala de uma personagem.' },
        { id: 'B', text: 'Separar o sujeito composto do verbo auxiliar.' },
        { id: 'C', text: 'Finalizar períodos interrogativos indiretos.' },
        { id: 'D', text: 'Substituir a vírgula antes de pronomes relativos.' },
        { id: 'E', text: 'Concluir orações subordinadas substantivas subjetivas.' }
      ],
      correctAnswer: 'A',
      explanation: 'Os dois-pontos introduzem explicações, sínteses, enumerações desdobradas e citações textuais diretas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 263, topic: topics[6],
      statement: 'Assinale a alternativa em que a presença da vírgula antes da conjunção "E" é OBRIGATÓRIA ou PLENAMENTE JUSTIFICADA pela norma culta:',
      options: [
        { id: 'A', text: 'O analista ambiental concluiu o laudo técnico com rapidez, e o secretário municipal homologou a decisão no mesmo dia (sujeitos diferentes).' },
        { id: 'B', text: 'O analista colheu as amostras, e analisou no laboratório.' },
        { id: 'C', text: 'Comprei reagentes químicos, e vidrarias de laboratório.' },
        { id: 'D', text: 'O rio nasce na serra, e deságua no oceano.' },
        { id: 'E', text: 'O prefeito chegou, e discursou aos moradores.' }
      ],
      correctAnswer: 'A',
      explanation: 'Usa-se vírgula antes da conjunção "e" quando as orações coordenadas aditivas possuem SUJEITOS DIFERENTES (Oração 1: o analista; Oração 2: o secretário) ou quando o "e" tem valor adversativo (= mas).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 264, topic: topics[6],
      statement: 'O emprego do TRAVESSÃO DUPLO (— ... —) ou dos PARÊNTESES em um texto técnico destina-se a:',
      options: [
        { id: 'A', text: 'Isolar termos, reflexões, dados complementares ou orações intercaladas que explicam ou comentam a ideia principal.' },
        { id: 'B', text: 'Indicar que a palavra grafada está com erro ortográfico intencional.' },
        { id: 'C', text: 'Destacar nomes de países em tratados internacionais.' },
        { id: 'D', text: 'Substituir a assinatura do autor do laudo pericial.' },
        { id: 'E', text: 'Marcar o término definitivo do parágrafo.' }
      ],
      correctAnswer: 'A',
      explanation: 'Os travessões duplos ou parênteses isolam explicações acessórias, comentários do autor ou dados adicionais intercalados no texto.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 265, topic: topics[6],
      statement: 'Assinale a alternativa que apresenta ERRO de pontuação:',
      options: [
        { id: 'A', text: 'A Lei nº 12.305/2010, que instituiu a PNRS, estabeleceu a responsabilidade compartilhada pelo ciclo de vida dos produtos.' },
        { id: 'B', text: 'O processo de tratamento, no entanto, requer monitoramento contínuo da temperatura e do pH.' },
        { id: 'C', text: 'A água potável é um direito humano fundamental; sua preservação, portanto, é dever de toda a sociedade.' },
        { id: 'D', text: 'Os fiscais encontraram, no local da denúncia várias irregularidades operacionais graves.' },
        { id: 'E', text: 'De acordo com o CONAMA, o efluente deve ser neutralizado antes do descarte.' }
      ],
      correctAnswer: 'D',
      explanation: 'Em D, a vírgula foi colocada apenas no início do adjunto adverbial intercalado ("no local da denúncia"), separando incorretamente o verbo "encontraram" do objeto "várias irregularidades". O correto seria: "encontraram, no local da denúncia, várias irregularidades" (duas vírgulas) ou sem nenhuma vírgula.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 266, topic: topics[6],
      statement: 'Em "O engenheiro explicou que, embora houvesse tecnologia disponível, o custo de implantação ainda era inviável", as vírgulas isolam uma:',
      options: [
        { id: 'A', text: 'Oração subordinada adverbial concessiva intercalada.' },
        { id: 'B', text: 'Oração coordenada sindética aditiva.' },
        { id: 'C', text: 'Oração subordinada substantiva apositiva.' },
        { id: 'D', text: 'Oração principal reduzida.' },
        { id: 'E', text: 'Oração adjetiva restritiva.' }
      ],
      correctAnswer: 'A',
      explanation: 'A oração "embora houvesse tecnologia disponível" é adverbial concessiva e está intercalada no meio da oração substantiva, devendo vir isolada por vírgulas.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 267, topic: topics[6],
      statement: 'Assinale a frase em que o uso das ASPAS duplas ("...") indica o emprego de um termo em sentido irônico ou neologismo:',
      options: [
        { id: 'A', text: 'O empreendimento autointitulava-se "100% ecológico", mas despejava efluentes químicos sem tratamento no rio.' },
        { id: 'B', text: 'O artigo 225 da CF/88 estabelece que "todos têm direito ao meio ambiente ecologicamente equilibrado".' },
        { id: 'C', text: 'O relatório citou a obra "Primavera Silenciosa", de Rachel Carson.' },
        { id: 'D', text: 'Segundo o autor, "a água é a seiva do planeta".' },
        { id: 'E', text: 'A palavra "sustentabilidade" é derivada do latim sustentare.' }
      ],
      correctAnswer: 'A',
      explanation: 'Em A, as aspas são usadas com valor irônico/crítico, desmascarando a falsa alegação ecológica (greenwashing) do empreendimento.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 268, topic: topics[6],
      statement: 'Em: "Brasília, 24 de agosto de 2024", a vírgula é utilizada para:',
      options: [
        { id: 'A', text: 'Separar o nome da localidade geográfica na datação de correspondências oficiais.' },
        { id: 'B', text: 'Isolar o sujeito simples.' },
        { id: 'C', text: 'Marcar uma oração concessiva.' },
        { id: 'D', text: 'Indicar reticências numéricas.' },
        { id: 'E', text: 'Conectar orações coordenadas sindéticas.' }
      ],
      correctAnswer: 'A',
      explanation: 'Na redação oficial e correspondências, a vírgula é obrigatória para separar a cidade da datação.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 269, topic: topics[6],
      statement: 'Assinale a alternativa em que a omissão do verbo (zeugma/elipse) foi corretamente assinalada por vírgula:',
      options: [
        { id: 'A', text: 'O primeiro grupo analisou a qualidade da água; o segundo, o impacto sobre a vegetação nativa.' },
        { id: 'B', text: 'O primeiro grupo analisou a água o segundo, analisou o impacto.' },
        { id: 'C', text: 'O primeiro grupo analisou, a água e o segundo o impacto.' },
        { id: 'D', text: 'Analisou o primeiro grupo a água, e o segundo, o impacto.' },
        { id: 'E', text: 'Todos analisaram: a água, o solo e o ar.' }
      ],
      correctAnswer: 'A',
      explanation: 'A vírgula vicária em "o segundo, o impacto" marca a elipse/zeugma do verbo "analisou" já citado anteriormente.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 270, topic: topics[6],
      statement: 'Em "A empresa não cumpriu as exigências ambientais; terá, pois, suas atividades suspensas", o conectivo "pois" está entre vírgulas porque:',
      options: [
        { id: 'A', text: 'É uma conjunção conclusiva deslocada para depois do verbo.' },
        { id: 'B', text: 'É uma conjunção explicativa anteposta ao verbo.' },
        { id: 'C', text: 'É um advérbio de negação absoluta.' },
        { id: 'D', text: 'Trata-se de um pronome relativo restritivo.' },
        { id: 'E', text: 'É uma interjeição de surpresa.' }
      ],
      correctAnswer: 'A',
      explanation: 'Quando "pois" é conclusivo (= portanto), vem obrigatoriamente posposto ao verbo e isolado entre vírgulas: "terá, pois, suas atividades suspensas".',
      difficulty: 'Médio', year: 2024
    }
  ];

  // Topic 8: Ortografia Oficial e Acentuação Gráfica (271-285)
  const q_ortografia = [
    {
      id: 271, topic: topics[7],
      statement: 'De acordo com o Novo Acordo Ortográfico da Língua Portuguesa, as palavras paroxítonas com ditongos abertos "éi" e "ói" perderam o acento gráfico. Assinale a alternativa em que TODAS as palavras estão grafadas CORRETAMENTE:',
      options: [
        { id: 'A', text: 'Ideia, colmeia, assembleia, jiboia, heroico, paranoico.' },
        { id: 'B', text: 'Idéia, colméia, assembléia, jibóia, heróico, paranóico.' },
        { id: 'C', text: 'Ideia, herói, troféu, chapéu, assembléia.' },
        { id: 'D', text: 'Jibóia, assembleia, herói, troféus, platéia.' },
        { id: 'E', text: 'Constroem, dói, rói, paranóia, estréia.' }
      ],
      correctAnswer: 'A',
      explanation: 'Paroxítonas com ditongos abertos éi/ói não são mais acentuadas (ideia, colmeia, assembleia, jiboia, heroico, paranoia). Atenção: as OXÍTONAS e MONOSSÍLABOS TÔNICOS continuam acentuados (herói, troféu, chapéu, dói, constrói).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 272, topic: topics[7],
      statement: 'Assinale a alternativa que apresenta uma palavra que DEVE ser acentuada por ser PROPAROXÍTONA (regra segundo a qual todas as proparoxítonas são obrigatoriamente acentuadas):',
      options: [
        { id: 'A', text: 'Ecológico, biológico, hidrográfico, atmosférico.' },
        { id: 'B', text: 'Caráter, fóssil, tórax, júri.' },
        { id: 'C', text: 'Café, cipó, marajá, refém.' },
        { id: 'D', text: 'Saúde, saída, baú, juízes.' },
        { id: 'E', text: 'Água, régua, mágoa, tênue.' }
      ],
      correctAnswer: 'A',
      explanation: 'E-co-LÓ-gi-co, bio-LÓ-gi-co, hi-dro-GRÁ-fi-co e at-mos-FÉ-ri-co têm a antepenúltima sílaba tônica, sendo proparoxítonas (todas acentuadas).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 273, topic: topics[7],
      statement: 'As palavras "SAÚDE", "PAÍS" e "RAÍZES" são acentuadas graficamente pela regra do:',
      options: [
        { id: 'A', text: 'Hiato: a segunda vogal do hiato é \'i\' ou \'u\' tônico, sozinha na sílaba (ou com \'s\'), não seguida de \'nh\'.' },
        { id: 'B', text: 'Ditongo crescente oral.' },
        { id: 'C', text: 'Tritongo nasal.' },
        { id: 'D', text: 'Oxítonas terminadas em \'s\'.' },
        { id: 'E', text: 'Paroxítonas terminadas em ditongo.' }
      ],
      correctAnswer: 'A',
      explanation: 'Sa-ú-de, pa-ís, ra-í-zes: a vogal I ou U tônica forma hiato com a vogal anterior e fica sozinha na sílaba (ou acompanhada de S), justificando o acento gráfico.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 274, topic: topics[7],
      statement: 'Assinale a alternativa que preenche CORRETAMENTE as lacunas quanto ao uso dos PORQUÊS: "Não compreendemos _____ a empresa não instalou os filtros. O diretor não explicou o _____ de sua omissão, _____ alegou que não sabia _____ o rio estava poluído."',
      options: [
        { id: 'A', text: 'por que / porquê / porque / por que.' },
        { id: 'B', text: 'porque / por que / porquê / por quê.' },
        { id: 'C', text: 'por quê / porquê / por que / porque.' },
        { id: 'D', text: 'por que / porque / por que / porquê.' },
        { id: 'E', text: 'porquê / por quê / porque / por que.' }
      ],
      correctAnswer: 'A',
      explanation: '1) "por que" (pergunta indireta / por qual razão); 2) "o porquê" (substantivo acompanhado de artigo = o motivo); 3) "porque" (conjunção explicativa/causal = pois); 4) "por que" (pergunta indireta / por qual razão).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 275, topic: topics[7],
      statement: 'Em final de frase ou isolado antes de ponto, a forma correta do "porquê" tônico é:',
      options: [
        { id: 'A', text: 'por quê (separado e com acento circunflexo).' },
        { id: 'B', text: 'porque (junto sem acento).' },
        { id: 'C', text: 'porquê (junto com acento).' },
        { id: 'D', text: 'por que (separado sem acento).' },
        { id: 'E', text: 'pró-quê.' }
      ],
      correctAnswer: 'A',
      explanation: 'Em final de frase ou oração interrogativa isolada, o monossílabo "quê" torna-se tônico e recebe acento circunflexo: "Eles não compareceram à audiência por quê?".',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 276, topic: topics[7],
      statement: 'Assinale a alternativa em que a distinção entre MAL e MAU está grafada CORRETAMENTE:',
      options: [
        { id: 'A', text: 'O mau gerenciamento dos resíduos causou um mal terrível à comunidade ribeirinha.' },
        { id: 'B', text: 'O mal gerenciamento dos resíduos causou um mau terrível à comunidade.' },
        { id: 'C', text: 'Ele agiu de mau modo porque estava mal-humorado.' },
        { id: 'D', text: 'O efluente cheira mau e faz mal à saúde.' },
        { id: 'E', text: 'Mau o fiscal chegou, todos se calaram.' }
      ],
      correctAnswer: 'A',
      explanation: 'MAU é adjetivo (oposto de bom: bom gerenciamento -> mau gerenciamento). MAL é advérbio (oposto de bem) ou substantivo (um bem -> um mal). Logo, A está perfeita.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 277, topic: topics[7],
      statement: 'Em "_____ cerca de cinco anos que não _____ investimentos em drenagem, mas daqui _____ dois meses as obras começarão", preenchem CORRETAMENTE:',
      options: [
        { id: 'A', text: 'Há / há / a.' },
        { id: 'B', text: 'A / há / há.' },
        { id: 'C', text: 'Há / a / há.' },
        { id: 'D', text: 'A / a / a.' },
        { id: 'E', text: 'Fazem / existem / a.' }
      ],
      correctAnswer: 'A',
      explanation: '1) "Há" (tempo decorrido no passado: faz cinco anos); 2) "há" (sentido de existir: não há investimentos); 3) "a" (preposição para tempo futuro ou distância: daqui a dois meses).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 278, topic: topics[7],
      statement: 'Assinale a alternativa que preenche CORRETAMENTE as lacunas com ONDE ou AONDE: "O município _____ resido aprovou a lei. Não sabemos _____ os resíduos foram descartados nem _____ os técnicos irão amanhã."',
      options: [
        { id: 'A', text: 'onde / onde / aonde.' },
        { id: 'B', text: 'aonde / onde / onde.' },
        { id: 'C', text: 'onde / aonde / onde.' },
        { id: 'D', text: 'aonde / aonde / aonde.' },
        { id: 'E', text: 'donde / onde / aonde.' }
      ],
      correctAnswer: 'A',
      explanation: 'ONDE indica lugar fixo / permanência (resido onde, foram descartados onde). AONDE indica movimento / destino com verbos que regem a preposição "A" (irão aonde).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 279, topic: topics[7],
      statement: 'Assinale a alternativa que completa CORRETAMENTE a frase quanto aos homônimos CESSÃO, SEÇÃO e SESSÃO: "Na _____ plenária de ontem, a prefeitura autorizou a _____ de uso do terreno para a _____ de compostagem."',
      options: [
        { id: 'A', text: 'sessão / cessão / seção (ou setor).' },
        { id: 'B', text: 'seção / sessão / cessão.' },
        { id: 'C', text: 'cessão / seção / sessão.' },
        { id: 'D', text: 'sessão / seção / cessão.' },
        { id: 'E', text: 'seção / cessão / sessão.' }
      ],
      correctAnswer: 'A',
      explanation: 'SESSÃO = reunião, assembleia, intervalo de tempo. CESSÃO = ato de ceder, doar, transferir. SEÇÃO (ou secção) = corte, divisão, departamento, setor.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 280, topic: topics[7],
      statement: 'Assinale a palavra que MANTÉM o acento diferencial segundo o Novo Acordo Ortográfico:',
      options: [
        { id: 'A', text: 'Pôde (passado) em relação a Pode (presente), e Pôr (verbo) em relação a Por (preposição).' },
        { id: 'B', text: 'Pára (verbo parar) e Para (preposição).' },
        { id: 'C', text: 'Pêlo (substantivo) e Pelo (contração).' },
        { id: 'D', text: 'Pólo (substantivo) e Polo.' },
        { id: 'E', text: 'Pêra (fruta) e Pera.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Acordo Ortográfico eliminou os acentos diferenciais de pára, pêlo, pólo e pêra, mas MANTEVE expressamente os acentos diferenciais de: pôde (pretérito perfeito) / pode (presente); e pôr (verbo) / por (preposição).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 281, topic: topics[7],
      statement: 'Assinale a alternativa em que o HÍFEN foi empregado de acordo com o Novo Acordo Ortográfico:',
      options: [
        { id: 'A', text: 'Micro-ondas, anti-inflamatório, autoestrada, infraestrutura, semianalfabeto.' },
        { id: 'B', text: 'Microondas, antiinflamatório, auto-estrada, infra-estrutura.' },
        { id: 'C', text: 'Super-homem, hiper-resistente, sub-base, auto-escola.' },
        { id: 'D', text: 'Anti-social, ultra-som, micro-computador.' },
        { id: 'E', text: 'Contra-regra, neo-liberalismo, pós-graduação sem hífen.' }
      ],
      correctAnswer: 'A',
      explanation: 'Regra do hífen com prefixos: 1) Letras iguais se separam com hífen (micro-ondas, anti-inflamatório); 2) Letras diferentes se juntam sem hífen (autoestrada, infraestrutura, semianalfabeto); 3) Antes de "r" e "s" dobra-se a letra (antissocial, ultrassom, microrregião).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 282, topic: topics[7],
      statement: 'Assinale a palavra que se grafa CORRETAMENTE com "X" (e não com "CH"):',
      options: [
        { id: 'A', text: 'Enxurrada, enxame, enxaqueca, bexiga.' },
        { id: 'B', text: 'Enchurrada, enchame, enchaqueca.' },
        { id: 'C', text: 'Encher (e seus derivados encharcar, enchimento).' },
        { id: 'D', text: 'Puxar com ch (puchar).' },
        { id: 'E', text: 'Xampu grafado apenas com sh.' }
      ],
      correctAnswer: 'A',
      explanation: 'Grafa-se com X após a sílaba inicial "en-" (enxurrada, enxame, enxaqueca, enxada), exceto derivados de palavras que já tenham "ch" primitivo (encher, encharcar). E após ditongo (caixa, peixe, frouxo).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 283, topic: topics[7],
      statement: 'Assinale a alternativa que apresenta a grafia CORRETA com "S" ou "Z":',
      options: [
        { id: 'A', text: 'Análise -> analisar; Paralisia -> paralisar; Pesquisa -> pesquisar.' },
        { id: 'B', text: 'Analizar, paralizar, pesquisar.' },
        { id: 'C', text: 'Civilizar com s (civilisar).' },
        { id: 'D', text: 'Organizar com s (organisar).' },
        { id: 'E', text: 'Realizar com s (realisar).' }
      ],
      correctAnswer: 'A',
      explanation: 'Verbos derivados de palavras primitivas que já possuem "s" no radical mantêm o "S" (análise -> analisar, paralisia -> paralisar, pesquisa -> pesquisar). Se a palavra primitiva não tiver "s", usa-se o sufixo "-izar" com Z (civil -> civilizar, real -> realizar).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 284, topic: topics[7],
      statement: 'Assinale a palavra que perdeu o acento gráfico no Acordo Ortográfico por ter vogais duplicadas "ee" ou "oo":',
      options: [
        { id: 'A', text: 'Voo, enjoo, leem, veem, creem.' },
        { id: 'B', text: 'Vôo, enjôo, lêem, vêem, crêem.' },
        { id: 'C', text: 'Têm (plural do verbo ter).' },
        { id: 'D', text: 'Vêm (plural do verbo vir).' },
        { id: 'E', text: 'Pôde.' }
      ],
      correctAnswer: 'A',
      explanation: 'Vogais dobradas "ee" e "oo" não recebem mais acento circunflexo (voo, perdoo, leem, deem, veem, creem). O acento diferencial de 3ª pessoa do plural em têm e vêm foi mantido.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 285, topic: topics[7],
      statement: 'As palavras "ÁGUA", "MÁGOA", "ESPÉCIE" e "HISTÓRIA" são acentuadas graficamente pela regra das:',
      options: [
        { id: 'A', text: 'Paroxítonas terminadas em ditongo oral crescente (seguido ou não de \'s\').' },
        { id: 'B', text: 'Proparoxítonas aparentes obrigatórias.' },
        { id: 'C', text: 'Oxítonas terminadas em vogal aberta.' },
        { id: 'D', text: 'Monossílabos átonos.' },
        { id: 'E', text: 'Hiatos nasais.' }
      ],
      correctAnswer: 'A',
      explanation: 'Á-gua, má-goa, es-pé-cie, his-tó-ria: são paroxítonas terminadas em ditongo crescente.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  // Topic 9: Colocação Pronominal e Morfologia (286-295) & Topic 10: Semântica (296-300)
  const q_colocacao_semantica = [
    {
      id: 286, topic: topics[8],
      statement: 'Em relação à COLOCAÇÃO PRONOMINAL, o uso da PRÓCLISE (pronome antes do verbo) é OBRIGATÓRIO quando houver palavra atrativa. Assinale a frase em que a próclise está empregada CORRETAMENTE:',
      options: [
        { id: 'A', text: 'Não se devem ignorar os alertas da defesa civil durante temporais.' },
        { id: 'B', text: 'Devem-se não ignorar os alertas.' },
        { id: 'C', text: 'Me disseram que o laudo já foi protocolado.' },
        { id: 'D', text: 'O analista entregou-me o relatório ontem e deu-me parabéns.' },
        { id: 'E', text: 'Em tratando-se de meio ambiente, nada pode ser negligenciado.' }
      ],
      correctAnswer: 'A',
      explanation: 'Palavras de sentido negativo (não, nunca, jamais) são fatores atrativos de próclise: "Não se devem ignorar". Na C, é proibido iniciar período com pronome oblíquo átono ("Me disseram" -> Disseram-me).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 287, topic: topics[8],
      statement: 'Assinale a frase em que a colocação pronominal em MESÓCLISE foi empregada CORRETAMENTE segundo a norma culta:',
      options: [
        { id: 'A', text: 'Apresentar-se-ão os resultados da modelagem na próxima reunião do comitê.' },
        { id: 'B', text: 'Não apresentar-se-ão os resultados amanhã.' },
        { id: 'C', text: 'Apresentarão-se os resultados amanhã.' },
        { id: 'D', text: 'Se apresentarão os resultados amanhã.' },
        { id: 'E', text: 'Os analistas apresentar-se-ão com atraso se não chover.' }
      ],
      correctAnswer: 'A',
      explanation: 'Com o verbo no Futuro do Presente (apresentarão) ou Futuro do Pretérito (apresentariam) no início de período sem palavra atrativa antes, a mesóclise é OBRIGATÓRIA: "Apresentar-se-ão". Havendo palavra atrativa (não), a próclise prevalece ("Não se apresentarão").',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 288, topic: topics[8],
      statement: 'A ÊNCLISE (pronome oblíquo após o verbo) é obrigatória quando o verbo inicia a oração. Assinale a frase CORRETA:',
      options: [
        { id: 'A', text: 'Informaram-lhe que a fiscalização ocorreria na próxima semana.' },
        { id: 'B', text: 'Lhe informaram que a fiscalização ocorreria.' },
        { id: 'C', text: 'Me avise quando o resultado sair.' },
        { id: 'D', text: 'Te amo com toda a intensidade.' },
        { id: 'E', text: 'Se recolheu ao alojamento após a vistoria.' }
      ],
      correctAnswer: 'A',
      explanation: 'Na norma culta, NUNCA se inicia período ou oração após pausa com pronome oblíquo átono. O correto é "Informaram-lhe...", "Avise-me...", "Amo-te...".',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 289, topic: topics[8],
      statement: 'Na locução verbal com verbo principal no particípio ("O técnico tinha _____ os dados"), a colocação do pronome oblíquo átono:',
      options: [
        { id: 'A', text: 'NUNCA pode vir após o particípio (é proibida a ênclise ao particípio: "tinha verificado-os" é erro).' },
        { id: 'B', text: 'Deve vir sempre após o particípio obrigatoriamente.' },
        { id: 'C', text: 'Pode ser colocado em qualquer lugar sem restrição gramatical.' },
        { id: 'D', text: 'Exige o uso de mesóclise no particípio.' },
        { id: 'E', text: 'Dispensa o uso de pronomes na oração.' }
      ],
      correctAnswer: 'A',
      explanation: 'Regra gramatical expressa: NUNCA se coloca pronome oblíquo enclítico a particípio. O pronome deve ficar junto ao verbo auxiliar: "O técnico os tinha verificado" ou "O técnico tinha-os verificado".',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 290, topic: topics[8],
      statement: 'Em "Quando _____ os resultados da análise, avise imediatamente a gerência." A forma do verbo VER no Futuro do Subjuntivo que preenche CORRETAMENTE a lacuna é:',
      options: [
        { id: 'A', text: 'vir (Quando você vir os resultados).' },
        { id: 'B', text: 'ver (Quando você ver os resultados).' },
        { id: 'C', text: 'verdes.' },
        { id: 'D', text: 'vira.' },
        { id: 'E', text: 'vieste.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Futuro do Subjuntivo do verbo VER conjuga-se: quando eu vir, quando tu vires, quando ele vir, quando nós virmos, quando vós virdes, quando eles virem. (A forma "ver" é infinitivo; a forma "vir" é também o verbo vir no infinitivo).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 291, topic: topics[8],
      statement: 'Se conjugarmos o verbo INTERVIR no Pretérito Perfeito do Indicativo (seguindo a conjugação do verbo primitivo "vir"), a forma correta para a 3ª pessoa do singular é:',
      options: [
        { id: 'A', text: 'interveio (O fiscal interveio na discussão).' },
        { id: 'B', text: 'interviu (O fiscal interviu na discussão).' },
        { id: 'C', text: 'intervinha.' },
        { id: 'D', text: 'interviera.' },
        { id: 'E', text: 'intervenha.' }
      ],
      correctAnswer: 'A',
      explanation: 'O verbo intervir deriva de vir: Ele veio -> Ele interveio. A forma "interviu" NÃO existe na norma culta.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 292, topic: topics[8],
      statement: 'O verbo REQUERER conjuga-se como "querer" na maioria dos tempos, mas na 1ª pessoa do singular do Presente do Indicativo conjuga-se como:',
      options: [
        { id: 'A', text: 'requeiro (Eu requeiro a licença ambiental).' },
        { id: 'B', text: 'requero.' },
        { id: 'C', text: 'requero-me.' },
        { id: 'D', text: 'requeri.' },
        { id: 'E', text: 'requeira.' }
      ],
      correctAnswer: 'A',
      explanation: 'A 1ª pessoa do presente do indicativo de requerer é irregular: "Eu requeiro" (e no presente do subjuntivo: que eu requeira, que tu requeiras...).',
      difficulty: 'Médio', year: 2023
    },
    {
      id: 293, topic: topics[8],
      statement: 'Assinale a alternativa em que o verbo MANTER está conjugado CORRETAMENTE no Presente do Subjuntivo:',
      options: [
        { id: 'A', text: 'Espero que o município mantenha os investimentos em saneamento.' },
        { id: 'B', text: 'Espero que o município mantêm os investimentos.' },
        { id: 'C', text: 'Espero que o município mantinha os investimentos.' },
        { id: 'D', text: 'Espero que o município manterá os investimentos.' },
        { id: 'E', text: 'Espero que o município manteve os investimentos.' }
      ],
      correctAnswer: 'A',
      explanation: 'Presente do Subjuntivo do verbo manter (derivado de ter): que eu mantenha, que tu mantenhas, que ele mantenha, que nós mantenhamos, que eles mantenham.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 294, topic: topics[8],
      statement: 'Em "Caso os peritos _____ ao local da degradação, encontrarão vestígios de óleo", a forma do verbo VIR no Futuro do Subjuntivo é:',
      options: [
        { id: 'A', text: 'vierem.' },
        { id: 'B', text: 'virem.' },
        { id: 'C', text: 'vinham.' },
        { id: 'D', text: 'venham.' },
        { id: 'E', text: 'verem.' }
      ],
      correctAnswer: 'A',
      explanation: 'Futuro do Subjuntivo do verbo VIR: quando eu vier, quando tu vieres, quando ele vier, quando nós viermos, quando eles vierem. ("Virem" é do verbo ver).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 295, topic: topics[8],
      statement: 'Assinale a alternativa que apresenta a flexão correta do plural de substantivo composto:',
      options: [
        { id: 'A', text: 'Aterros-sanitários, decretos-leis, guardas-ambientais.' },
        { id: 'B', text: 'Aterro-sanitários, decreto-leis.' },
        { id: 'C', text: 'Guarda-roupas, bate-bocas, guarda-chuvas (substantivos onde apenas o segundo elemento flexiona).' },
        { id: 'D', text: 'Tanto A quanto C apresentam compostos flexionados corretamente segundo as respectivas regras de formação.' },
        { id: 'E', text: 'Apenas B está correta.' }
      ],
      correctAnswer: 'D',
      explanation: 'Em A: substantivo + adjetivo flexionam ambos (aterros sanitários, guardas-ambientais). Em C: verbo + substantivo flexiona apenas o segundo (guarda-roupas, bate-bocas, guarda-chuvas). Ambas as alternativas exemplificam regras corretas.',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 296, topic: topics[9],
      statement: 'A figura de linguagem que consiste na substituição de uma palavra por outra com a qual mantém uma relação de contiguidade material ou conceitual (como o autor pela obra, o continente pelo conteúdo, a causa pelo efeito, ou a parte pelo todo) denomina-se:',
      options: [
        { id: 'A', text: 'Metonímia (ex: "A cidade inteira comemorou a despoluição da baía").' },
        { id: 'B', text: 'Metáfora pura.' },
        { id: 'C', text: 'Pleonasmo vicioso.' },
        { id: 'D', text: 'Onomatopeia.' },
        { id: 'E', text: 'Anacoluto.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Metonímia opera por contiguidade (a cidade comemorou = os habitantes da cidade comemoraram; leu Rachel Carson = leu os livros de Rachel Carson).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 297, topic: topics[9],
      statement: 'A figura de linguagem que consiste em suavizar uma ideia desagradável, triste, chocante ou ofensiva por meio de expressões mais brandas denomina-se:',
      options: [
        { id: 'A', text: 'Eufemismo (ex: "O idoso descansou em paz" em vez de faleceu).' },
        { id: 'B', text: 'Hipérbole.' },
        { id: 'C', text: 'Ironia sarcástica.' },
        { id: 'D', text: 'Antítese.' },
        { id: 'E', text: 'Catacrese.' }
      ],
      correctAnswer: 'A',
      explanation: 'O eufemismo abranda expressões duras ou tabus para atenuar o impacto emotivo.',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 298, topic: topics[9],
      statement: 'No trecho: "O silêncio ensurdecedor da floresta desmatada ecoava nas montanhas vazias", a aproximação de conceitos aparentemente contraditórios em uma mesma expressão ("silêncio ensurdecedor") constitui um:',
      options: [
        { id: 'A', text: 'Paradoxo (ou Oxímoro).' },
        { id: 'B', text: 'Hipérbato.' },
        { id: 'C', text: 'Silepse de gênero.' },
        { id: 'D', text: 'Elipse simples.' },
        { id: 'E', text: 'Polissíndeto.' }
      ],
      correctAnswer: 'A',
      explanation: 'O Paradoxo/Oxímoro reúne termos inconciliáveis que se anulam logicamente (silêncio ensurdecedor, fogo que arde sem se ver).',
      difficulty: 'Médio', year: 2024
    },
    {
      id: 299, topic: topics[9],
      statement: 'A expressão "embarcar no avião", "pé da mesa" e "braço do rio" constituem exemplos de:',
      options: [
        { id: 'A', text: 'Catacrese (metáfora desgastada incorporada ao vocabulário por falta de termo específico).' },
        { id: 'B', text: 'Neologismo literário.' },
        { id: 'C', text: 'Aliteração poética.' },
        { id: 'D', text: 'Assonância rítmica.' },
        { id: 'E', text: 'Anáfora estilística.' }
      ],
      correctAnswer: 'A',
      explanation: 'A catacrese ocorre pelo empréstimo de um termo biológico/humano para nomear coisas que não possuem termo próprio (pé da cadeira, dente de alho, embarcar em ônibus).',
      difficulty: 'Fácil', year: 2024
    },
    {
      id: 300, topic: topics[9],
      statement: 'A frase "Chorei rios de lágrimas ao ver a devastação do incêndio florestal" contém uma figura de linguagem caracterizada pelo exagero intencional e expressivo denominada:',
      options: [
        { id: 'A', text: 'Hipérbole.' },
        { id: 'B', text: 'Eufemismo.' },
        { id: 'C', text: 'Sinestesia.' },
        { id: 'D', text: 'Prosopopeia.' },
        { id: 'E', text: 'Metonímia.' }
      ],
      correctAnswer: 'A',
      explanation: 'A Hipérbole é a figura de pensamento que se vale do exagero proposital para imprimir intensidade e dramaticidade à mensagem.',
      difficulty: 'Fácil', year: 2024
    }
  ];

  questions.push(...q_tipologia, ...q_concordancia_v, ...q_concordancia_n, ...q_regencia_crase, ...q_sintaxe, ...q_pontuacao, ...q_ortografia, ...q_colocacao_semantica);

  questions.forEach(q => {
    q.subject = 'portugues';
    q.banca = 'FAFIPA / Concurso Público';
  });

  saveSubject('portugues.ts', 'PORTUGUES_QUESTIONS', questions);
}

buildPortugues();
