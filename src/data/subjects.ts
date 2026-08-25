import type { SubjectMeta } from '../types';

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'especifica',
    name: 'Conhecimentos Específicos - Engenharia Ambiental',
    shortName: 'Específica',
    description: 'Legislação ambiental e municipal (Lei Orgânica, Estatuto do Servidor), PNMA (Lei 6.938/81), SNUC (Lei 9.985/00), PNRS (Lei 12.305/10), Recursos Hídricos (Lei Estadual PR 12.726/99), Crimes Ambientais (Lei 9.605/98 e Dec. 6.514/08), Licenciamento e EIA/RIMA (CONAMA 001/86, 237/97, 009/87), ETA/ETE, Microbiologia, Físico-Química, Topografia/SIG, Laudos e Termodinâmica.',
    icon: '🌿',
    color: 'emerald',
    totalQuestions: 150,
    topics: [
      'Lei Orgânica do Município e Estatuto do Servidor Público',
      'Política Nacional do Meio Ambiente (Lei 6.938/81 e SISNAMA)',
      'Licenciamento e Fiscalização (CONAMA 001/86, 237/97, 009/87 e EIA/RIMA)',
      'Infrações e Crimes Ambientais (Lei Federal 9.605/98 e Decreto 6.514/08)',
      'Unidades de Conservação e SNUC (Lei Federal 9.985/2000)',
      'Gestão de Resíduos Sólidos (Lei 12.305/10 e NBR 10.004)',
      'Recursos Hídricos e Saneamento (Lei Estadual PR 12.726/99, ETA e ETE)',
      'Qualidade do Solo e Águas Subterrâneas (CONAMA 420/09 e PRAD)',
      'Biologia, Microbiologia, Físico-Química e Termodinâmica Ambiental',
      'Topografia, Geodésia, Cartografia, Sensoriamento Remoto, SIG e Laudos'
    ]
  },
  {
    id: 'portugues',
    name: 'Língua Portuguesa',
    shortName: 'Português',
    description: 'Análise e interpretação de texto, comunicação e variações linguísticas, tipologias e gêneros textuais, coesão e coerência, ortografia oficial (acentuação, encontros vocálicos/consonantais, dígrafos), classes de palavras, semântica, sintaxe, concordâncias nominal/verbal, pontuação, uso dos porquês e literatura brasileira (figuras de linguagem, prosa e poesia).',
    icon: '📖',
    color: 'blue',
    totalQuestions: 150,
    topics: [
      'Análise e Interpretação de Texto (Compreensão, Ponto de Vista, Inferências)',
      'Comunicação, Linguagem e Variações Linguísticas',
      'Gêneros e Tipologias Textuais',
      'Elementos de Coesão e Coerência Textual',
      'Ortografia Oficial, Fonemas, Letras, Sílabas, Dígrafos e Acentuação',
      'Emprego e Flexão das Classes de Palavras',
      'Semântica (Sinônimos, Antônimos, Sentido Conotativo e Denotativo)',
      'Funções Sintáticas do Período Simples e Composto',
      'Concordância Nominal, Concordância Verbal e Regência com Crase',
      'Pontuação, Emprego dos Porquês e Literatura Brasileira (Figuras de Linguagem)'
    ]
  },
  {
    id: 'matematica',
    name: 'Raciocínio Lógico-Matemático',
    shortName: 'Raciocínio Lógico',
    description: 'Operações fundamentais, aproximações e estimativas, teoria dos conjuntos e Venn, lógica proposicional, falácias e silogismos, princípios lógicos, conectivos, negação, contrapositiva, equivalências, Princípio da Casa dos Pombos, funções afim/quadrática, MMC/MDC, sequências, geometria plana (Pitágoras, Tales, áreas), geometria espacial (prismas, cilindros), geometria analítica, estatística descritiva, matemática financeira e regra de três.',
    icon: '📐',
    color: 'indigo',
    totalQuestions: 150,
    topics: [
      'Quatro Operações, Arredondamentos, Estimativas, MMC, MDC e Conjuntos',
      'Lógica Proposicional, Tabelas-Verdade, Conectivos e Princípios Fundamentais',
      'Falácias, Silogismos, Condições Necessárias/Suficientes e Casa dos Pombos',
      'Negações, Contrapositiva, Recíproca e Equivalências Lógicas',
      'Sequências Lógicas de Números, Figuras e Letras',
      'Funções (Afim e Quadrática), Relações e Sistemas Lineares',
      'Geometria Plana (Pitágoras, Tales, Paralelismo, Ângulos e Áreas)',
      'Geometria Espacial (Prismas, Cilindros, Volumes) e Analítica (Plano Cartesiano)',
      'Estatística Descritiva (Média, Moda, Mediana, Tabelas e Gráficos)',
      'Matemática Financeira (Juros Simples/Compostos, Porcentagem) e Regra de Três'
    ]
  },
  {
    id: 'tecnologia',
    name: 'Informática',
    shortName: 'Informática',
    description: 'Conceitos de informática, hardware de entrada/saída, software, atalhos de teclado, gerenciamento de arquivos e segurança de dados, sistemas operacionais (Windows 10/11 e Linux Ubuntu), processador de texto Word 2016, planilhas Excel 2016, navegadores de internet, nuvem Google Drive, e-mails (Outlook, Gmail, Webmail Zimbra), busca na web e inteligência artificial generativa (ChatGPT, Copilot, Gemini).',
    icon: '💻',
    color: 'teal',
    totalQuestions: 150,
    topics: [
      'Conceitos de Informática, Hardware (Entrada/Saída) e Software',
      'Sistemas Operacionais: Windows 10/11 e Linux Ubuntu (Atalhos e Gerenciamento)',
      'Segurança de Dados, Backups e Políticas de Proteção',
      'Processador de Texto: Microsoft Word 2016',
      'Planilhas Eletrônicas: Microsoft Excel 2016 (Fórmulas e Funções)',
      'Navegadores de Internet, Cache, Cookies e Pesquisa Avançada na Web',
      'Armazenamento Externo e Nuvem (Google Drive: Compartilhamento e Sincronização)',
      'Correio Eletrônico: Outlook, Gmail e Webmail Zimbra',
      'Inteligência Artificial Generativa de Texto (ChatGPT, Microsoft Copilot, Google Gemini)',
      'LGPD e Boas Práticas Digitais no Setor Público'
    ]
  },
  {
    id: 'gerais',
    name: 'Conhecimentos Gerais e Legislação',
    shortName: 'Gerais',
    description: 'Lei Orgânica Municipal, Estatuto dos Servidores Públicos, Ética no Serviço Público (Decreto 1.171/94), Lei de Improbidade Administrativa (Lei 8.429/92 e Lei 14.230/21), Lei de Acesso à Informação (LAI Lei 12.527/11), Direitos Fundamentais e Meio Ambiente na CF/88 (Art. 5º, 37 e 225), Biomas Brasileiros, Indicadores Socioeconômicos, Geopolítica e Saúde Pública (SUS e Vetores).',
    icon: '🌍',
    color: 'amber',
    totalQuestions: 150,
    topics: [
      'Lei Orgânica do Município e Regime Jurídico dos Servidores Públicos',
      'Ética e Conduta no Serviço Público (Decreto Federal 1.171/94)',
      'Lei de Improbidade Administrativa (Lei 8.429/92 atualizada pela Lei 14.230/21)',
      'Lei de Acesso à Informação (LAI - Lei Federal 12.527/11)',
      'Constituição Federal de 1988: Direitos Fundamentais (Art. 5º) e Princípios (Art. 37 LIMPE)',
      'Constituição Federal de 1988: Meio Ambiente (Art. 225) e Ação Popular / ACP',
      'Cenário Socioeconômico, Indicadores (IPCA, Selic, PIB, IDH) e Políticas Públicas',
      'Geografia e Biomas Brasileiros (Cerrado, Mata Atlântica, Amazônia, Caatinga, Pantanal)',
      'Geopolítica Internacional, ODS Agenda 2030, Clima e Acordos Globais',
      'Saúde Pública, SUS (Lei 8.080/90), Saneamento Básico e Doenças de Veiculação Hídrica'
    ]
  }
];
