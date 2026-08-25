import type { Question } from '../types';

export const MATEMATICA_QUESTIONS: Question[] = [
  {
    "id": 301,
    "topic": "Raciocínio Lógico Proposicional e Tabela-Verdade",
    "statement": "Considere a proposição condicional: \"Se o nível de cloro residual estiver adequado, então a água estará segura para consumo humano.\" Sabendo que a primeira proposição é VERDADEIRA e a segunda é FALSA, o valor lógico da proposição condicional composta é:",
    "options": [
      {
        "id": "A",
        "text": "Contraditório."
      },
      {
        "id": "B",
        "text": "Verdadeiro."
      },
      {
        "id": "C",
        "text": "Tautológico."
      },
      {
        "id": "D",
        "text": "Inconclusivo."
      },
      {
        "id": "E",
        "text": "Falso."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Na tabela-verdade da condicional (p -> q), a única linha com valor lógico FALSO é quando o antecedente é verdadeiro e o consequente é falso (V -> F = F, \"Vera Fischer é Falsa\").",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 302,
    "topic": "Raciocínio Lógico Proposicional e Tabela-Verdade",
    "statement": "Uma proposição composta que resulta SEMPRE em valor lógico VERDADEIRO (V), independentemente dos valores lógicos atribuídos às suas proposições simples componentes, é denominada:",
    "options": [
      {
        "id": "A",
        "text": "Contradição."
      },
      {
        "id": "B",
        "text": "Paradoxo."
      },
      {
        "id": "C",
        "text": "Contingência."
      },
      {
        "id": "D",
        "text": "Tautologia."
      },
      {
        "id": "E",
        "text": "Falácia."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Tautologia é a proposição composta cuja coluna final da tabela-verdade contém exclusivamente valores Verdadeiros (V). Se contiver apenas Falsos, é Contradição; se mesclar V e F, é Contingência.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 303,
    "topic": "Raciocínio Lógico Proposicional e Tabela-Verdade",
    "statement": "A proposição lógica \"p ∨ ~p\" (p ou não p) é um exemplo clássico de:",
    "options": [
      {
        "id": "A",
        "text": "Silogismo hipotético nulo."
      },
      {
        "id": "B",
        "text": "Contradição."
      },
      {
        "id": "C",
        "text": "Bicondicional contingente."
      },
      {
        "id": "D",
        "text": "Tautologia (Princípio do Terceiro Excluído)."
      },
      {
        "id": "E",
        "text": "Equivalência de De Morgan."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Se p é V, ~p é F -> V ∨ F = V. Se p é F, ~p é V -> F ∨ V = V. Como o resultado é sempre V, trata-se de uma tautologia.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 304,
    "topic": "Raciocínio Lógico Proposicional e Tabela-Verdade",
    "statement": "Dadas três proposições simples independentes p, q e r, o número total de linhas da tabela-verdade completa correspondente a uma proposição composta que envolva essas três variáveis é:",
    "options": [
      {
        "id": "A",
        "text": "6."
      },
      {
        "id": "B",
        "text": "3."
      },
      {
        "id": "C",
        "text": "16."
      },
      {
        "id": "D",
        "text": "8."
      },
      {
        "id": "E",
        "text": "9."
      }
    ],
    "correctAnswer": "D",
    "explanation": "O número de linhas de uma tabela-verdade é dado por 2^n, onde n é o número de proposições simples. Para n = 3: 2³ = 8 linhas.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 305,
    "topic": "Raciocínio Lógico Proposicional e Tabela-Verdade",
    "statement": "A proposição composta BICONDICIONAL \"p <-> q\" (p se e somente se q) tem valor lógico VERDADEIRO apenas quando:",
    "options": [
      {
        "id": "A",
        "text": "Ambas as proposições (p e q) possuem o mesmo valor lógico (ambas verdadeiras ou ambas falsas)."
      },
      {
        "id": "B",
        "text": "p é verdadeira e q é falsa."
      },
      {
        "id": "C",
        "text": "p é falsa e q é verdadeira."
      },
      {
        "id": "D",
        "text": "Pelo menos uma das proposições é verdadeira."
      },
      {
        "id": "E",
        "text": "Ambas as proposições são falsas exclusivamente."
      }
    ],
    "correctAnswer": "A",
    "explanation": "O conectivo bicondicional (<->) é V quando p e q têm valores lógicos iguais (V <-> V = V e F <-> F = V). Quando têm valores opostos, o resultado é F.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 306,
    "topic": "Raciocínio Lógico Proposicional e Tabela-Verdade",
    "statement": "A proposição COMPOSTA DISJUNÇÃO EXCLUSIVA \"p ⊻ q\" (ou p ou q, mas não ambos) é VERDADEIRA quando:",
    "options": [
      {
        "id": "A",
        "text": "Ambas as proposições são verdadeiras simultaneamente."
      },
      {
        "id": "B",
        "text": "q é verdadeira em todas as hipóteses."
      },
      {
        "id": "C",
        "text": "Exatamente uma das proposições simples é verdadeira e a outra é falsa (valores lógicos distintos)."
      },
      {
        "id": "D",
        "text": "Ambas as proposições são falsas simultaneamente."
      },
      {
        "id": "E",
        "text": "p é falsa independente de q."
      }
    ],
    "correctAnswer": "C",
    "explanation": "A disjunção exclusiva (ou... ou) exige que apenas uma proposição seja satisfeita: V ⊻ F = V e F ⊻ V = V. Se ambas forem V ou ambas F, o resultado é F.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 307,
    "topic": "Raciocínio Lógico Proposicional e Tabela-Verdade",
    "statement": "Assinale a alternativa que apresenta uma SENTENÇA FECHADA que pode ser classificada estritamente como PROPOSIÇÃO LÓGICA (com valor V ou F):",
    "options": [
      {
        "id": "A",
        "text": "\"x + 5 = 12\" (sem o valor de x definido)."
      },
      {
        "id": "B",
        "text": "\"Feche a comporta do canal imediatamente!\""
      },
      {
        "id": "C",
        "text": "\"Qual é a concentração de DBO do efluente?\""
      },
      {
        "id": "D",
        "text": "\"Que bela reserva florestal!\""
      },
      {
        "id": "E",
        "text": "\"O município de São Paulo possui mais de 10 milhões de habitantes.\""
      }
    ],
    "correctAnswer": "E",
    "explanation": "Proposição lógica é uma sentença declarativa com sentido completo que pode ser julgada em V ou F. Frases imperativas (B), interrogativas (C), exclamativas (D) e sentenças abertas (E) não são proposições.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 308,
    "topic": "Raciocínio Lógico Proposicional e Tabela-Verdade",
    "statement": "A conjunção lógica \"p ∧ q\" (p e q) é VERDADEIRA se, e somente se:",
    "options": [
      {
        "id": "A",
        "text": "Ambas as proposições simples p e q forem verdadeiras simultaneamente."
      },
      {
        "id": "B",
        "text": "O valor lógico de p for desconhecido."
      },
      {
        "id": "C",
        "text": "Pelo menos uma das proposições for verdadeira."
      },
      {
        "id": "D",
        "text": "A primeira for falsa e a segunda verdadeira."
      },
      {
        "id": "E",
        "text": "Ambas forem falsas."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Na conjunção (∧), basta uma proposição ser falsa para que toda a sentença seja Falsa. Ela é Verdadeira exclusivamente na linha V ∧ V = V.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 309,
    "topic": "Raciocínio Lógico Proposicional e Tabela-Verdade",
    "statement": "Considere as proposições: p: \"O solo é permeável\" (Falsa) e q: \"O lençol freático está protegido\" (Verdadeira). O valor lógico da condicional \"p -> q\" é:",
    "options": [
      {
        "id": "A",
        "text": "Nulo."
      },
      {
        "id": "B",
        "text": "Falso."
      },
      {
        "id": "C",
        "text": "Tautológico."
      },
      {
        "id": "D",
        "text": "Indeterminado."
      },
      {
        "id": "E",
        "text": "Verdadeiro."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Na condicional (p -> q), quando o antecedente é Falso (p = F), o resultado é sempre VERDADEIRO (F -> V = V e F -> F = V).",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 310,
    "topic": "Raciocínio Lógico Proposicional e Tabela-Verdade",
    "statement": "A negação da proposição \"p ∧ q\" pela Primeira Lei de De Morgan equivale logicamente a:",
    "options": [
      {
        "id": "A",
        "text": "~p ∧ ~q."
      },
      {
        "id": "B",
        "text": "p ∨ q."
      },
      {
        "id": "C",
        "text": "~p ∨ ~q (não p OU não q)."
      },
      {
        "id": "D",
        "text": "p -> ~q."
      },
      {
        "id": "E",
        "text": "~p -> q."
      }
    ],
    "correctAnswer": "C",
    "explanation": "Pela Lei de De Morgan: ~(p ∧ q) ≡ ~p ∨ ~q. Nega-se a primeira, nega-se a segunda e troca-se o conectivo \"e\" pelo \"ou\".",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 311,
    "topic": "Raciocínio Lógico Proposicional e Tabela-Verdade",
    "statement": "A negação da proposição \"p ∨ q\" pela Segunda Lei de De Morgan equivale a:",
    "options": [
      {
        "id": "A",
        "text": "~p -> ~q."
      },
      {
        "id": "B",
        "text": "~p ∧ ~q (não p E não q)."
      },
      {
        "id": "C",
        "text": "~p ∨ ~q."
      },
      {
        "id": "D",
        "text": "p ∧ ~q."
      },
      {
        "id": "E",
        "text": "p <-> q."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Pela Lei de De Morgan: ~(p ∨ q) ≡ ~p ∧ ~q. Nega-se a primeira, nega-se a segunda e troca-se o \"ou\" pelo \"e\".",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 312,
    "topic": "Raciocínio Lógico Proposicional e Tabela-Verdade",
    "statement": "A tabela-verdade da proposição composta \"(p ∧ q) ∧ (~p)\" apresenta em sua coluna de resultado final:",
    "options": [
      {
        "id": "A",
        "text": "Exclusivamente valores Verdadeiros (Tautologia)."
      },
      {
        "id": "B",
        "text": "Três valores V e um valor F."
      },
      {
        "id": "C",
        "text": "Três valores F e um valor V."
      },
      {
        "id": "D",
        "text": "Dois valores V e dois valores F."
      },
      {
        "id": "E",
        "text": "Exclusivamente valores Falsos (trata-se de uma Contradição lógica)."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Como temos p e ~p na mesma conjunção (p ∧ ~p ≡ F), o resultado é sempre Falso (F ∧ q = F) em todas as 4 linhas, configurando uma Contradição.",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 313,
    "topic": "Raciocínio Lógico Proposicional e Tabela-Verdade",
    "statement": "Dada a afirmação: \"O engenheiro ambiental elaborou o laudo E o fiscal aprovou a licença.\" A negação lógica dessa proposição composta é:",
    "options": [
      {
        "id": "A",
        "text": "O engenheiro ambiental nunca elabora laudos técnicos."
      },
      {
        "id": "B",
        "text": "O engenheiro elaborou o laudo se e somente se o fiscal aprovou."
      },
      {
        "id": "C",
        "text": "O engenheiro ambiental não elaborou o laudo e o fiscal não aprovou a licença."
      },
      {
        "id": "D",
        "text": "O engenheiro ambiental NÃO elaborou o laudo OU o fiscal NÃO aprovou a licença."
      },
      {
        "id": "E",
        "text": "Se o engenheiro elaborou o laudo, então o fiscal aprovou a licença."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Negação de (p e q) = (não p ou não q): \"O engenheiro não elaborou OU o fiscal não aprovou\".",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 314,
    "topic": "Raciocínio Lógico Proposicional e Tabela-Verdade",
    "statement": "A proposição condicional \"p -> q\" é logicamente equivalente à sua CONTRAPOSITIVA:",
    "options": [
      {
        "id": "A",
        "text": "~q -> ~p (Se não q, então não p)."
      },
      {
        "id": "B",
        "text": "~p ∧ q."
      },
      {
        "id": "C",
        "text": "p ∧ ~q."
      },
      {
        "id": "D",
        "text": "q -> p."
      },
      {
        "id": "E",
        "text": "~p -> ~q."
      }
    ],
    "correctAnswer": "A",
    "explanation": "A equivalência por contraposição (contrapositiva) inverte e nega ambas as proposições: (p -> q) ≡ (~q -> ~p).",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 315,
    "topic": "Raciocínio Lógico Proposicional e Tabela-Verdade",
    "statement": "Assinale a alternativa que expressa a equivalência lógica de \"Se chover intensamente, então o reservatório transbordará\" na forma de uma DISJUNÇÃO (~p ∨ q):",
    "options": [
      {
        "id": "A",
        "text": "Se o reservatório transbordar, então choveu."
      },
      {
        "id": "B",
        "text": "Não chove e o reservatório não transborda."
      },
      {
        "id": "C",
        "text": "Chove intensamente e o reservatório transborda."
      },
      {
        "id": "D",
        "text": "Chove intensamente ou o reservatório não transborda."
      },
      {
        "id": "E",
        "text": "NÃO chove intensamente OU o reservatório transborda."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Regra da equivalência da condicional em disjunção: (p -> q) ≡ (~p ∨ q) (\"Nega a primeira OU mantém a segunda\"). Logo: \"Não chove intensamente OU o reservatório transborda\".",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 316,
    "topic": "Equivalências Lógicas e Leis de De Morgan",
    "statement": "A NEGAÇÃO LÓGICA de uma proposição condicional \"Se p, então q\" [~(p -> q)] é dada pela regra do \"MANÉ\" (Mantém a primeira E Nega a segunda):",
    "options": [
      {
        "id": "A",
        "text": "~q -> ~p."
      },
      {
        "id": "B",
        "text": "p ∨ ~q."
      },
      {
        "id": "C",
        "text": "~p ∨ q."
      },
      {
        "id": "D",
        "text": "p ∧ ~q (p E não q)."
      },
      {
        "id": "E",
        "text": "~p -> ~q."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Para negar uma condicional (p -> q), mantemos o antecedente e negamos o consequente conectando com \"E\": ~(p -> q) ≡ p ∧ ~q.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 317,
    "topic": "Equivalências Lógicas e Leis de De Morgan",
    "statement": "Assinale a negação lógica correta da sentença: \"Se a fiscalização for rigorosa, então o desmatamento diminuirá.\"",
    "options": [
      {
        "id": "A",
        "text": "Nenhuma fiscalização é rigorosa no país."
      },
      {
        "id": "B",
        "text": "Se a fiscalização não for rigorosa, o desmatamento não diminui."
      },
      {
        "id": "C",
        "text": "O desmatamento diminui se e somente se houver fiscalização."
      },
      {
        "id": "D",
        "text": "A fiscalização não é rigorosa ou o desmatamento diminui."
      },
      {
        "id": "E",
        "text": "A fiscalização é rigorosa E o desmatamento NÃO diminui."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Regra MANÉ: Mantém \"A fiscalização é rigorosa\" + conectivo \"E\" + Nega \"o desmatamento NÃO diminui\".",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 318,
    "topic": "Equivalências Lógicas e Leis de De Morgan",
    "statement": "A negação lógica da proposição quantificada universal afirmativa \"TODO engenheiro ambiental é pós-graduado\" é:",
    "options": [
      {
        "id": "A",
        "text": "Algum engenheiro ambiental é pós-graduado."
      },
      {
        "id": "B",
        "text": "Todos os engenheiros ambientais não são pós-graduados."
      },
      {
        "id": "C",
        "text": "PELO MENOS UM (ou Algum / Existe) engenheiro ambiental NÃO é pós-graduado."
      },
      {
        "id": "D",
        "text": "Quem não é pós-graduado não é engenheiro."
      },
      {
        "id": "E",
        "text": "Nenhum engenheiro ambiental é pós-graduado."
      }
    ],
    "correctAnswer": "C",
    "explanation": "A negação de \"TODO A é B\" é \"EXISTE / ALGUM / PELO MENOS UM A que NÃO é B\" (quebra da universalidade). Dizer que \"Nenhum é\" é um erro clássico de exagero.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 319,
    "topic": "Equivalências Lógicas e Leis de De Morgan",
    "statement": "A negação lógica da proposição \"NENHUM rio do município está poluído\" é:",
    "options": [
      {
        "id": "A",
        "text": "A maioria dos rios não tem água potável."
      },
      {
        "id": "B",
        "text": "Não existem rios no município."
      },
      {
        "id": "C",
        "text": "PELO MENOS UM (ou Algum / Existe) rio do município ESTÁ poluído."
      },
      {
        "id": "D",
        "text": "Todos os rios do município estão poluídos."
      },
      {
        "id": "E",
        "text": "Nenhum rio está limpo."
      }
    ],
    "correctAnswer": "C",
    "explanation": "A negação de \"NENHUM A é B\" é \"EXISTE / ALGUM A que É B\". Basta que um único rio esteja poluído para derrubar a premissa de que nenhum está.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 320,
    "topic": "Equivalências Lógicas e Leis de De Morgan",
    "statement": "Considere a afirmação: \"Existe pelo menos um filtro na ETA que está com defeito.\" A negação lógica rigorosa dessa sentença é:",
    "options": [
      {
        "id": "A",
        "text": "TODOS os filtros da ETA estão sem defeito (funcionando perfeitamente) / NENHUM filtro da ETA está com defeito."
      },
      {
        "id": "B",
        "text": "A metade dos filtros está quebrada."
      },
      {
        "id": "C",
        "text": "A ETA não possui filtros de areia."
      },
      {
        "id": "D",
        "text": "Alguns filtros estão com defeito."
      },
      {
        "id": "E",
        "text": "Existe um filtro que funciona bem."
      }
    ],
    "correctAnswer": "A",
    "explanation": "A negação de \"Existe algum / Pelo menos um que tem defeito\" é a universal \"Nenhum tem defeito\" (ou \"Todos não têm defeito\").",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 321,
    "topic": "Equivalências Lógicas e Leis de De Morgan",
    "statement": "Considere as premissas: Premissa 1: Se o efluente for tratado, o rio não será poluído. Premissa 2: O rio foi poluído. Conclusão lógica necessária (Modus Tollens):",
    "options": [
      {
        "id": "A",
        "text": "O efluente NÃO foi tratado."
      },
      {
        "id": "B",
        "text": "Não houve lançamento de efluente."
      },
      {
        "id": "C",
        "text": "As premissas são contraditórias entre si."
      },
      {
        "id": "D",
        "text": "O rio sempre esteve despoluído."
      },
      {
        "id": "E",
        "text": "O efluente foi tratado adequadamente."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Pela regra de inferência Modus Tollens: p -> q; ~q; logo, ~p. Se tratado -> não poluído; foi poluído (~q); logo, não foi tratado (~p).",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 322,
    "topic": "Equivalências Lógicas e Leis de De Morgan",
    "statement": "Considere as premissas: Premissa 1: Todo analista ambiental sabe elaborar EIA/RIMA. Premissa 2: Carlos é analista ambiental. Conclusão lógica por silogismo categórico:",
    "options": [
      {
        "id": "A",
        "text": "Carlos é o único analista aprovado no concurso."
      },
      {
        "id": "B",
        "text": "Carlos não sabe elaborar EIA/RIMA."
      },
      {
        "id": "C",
        "text": "Carlos sabe elaborar EIA/RIMA."
      },
      {
        "id": "D",
        "text": "Quem sabe elaborar EIA/RIMA chama-se Carlos."
      },
      {
        "id": "E",
        "text": "Apenas Carlos elabora relatórios técnicos."
      }
    ],
    "correctAnswer": "C",
    "explanation": "Silogismo categórico dedutivo: Se todo A é B, e C é elemento de A, então C é B.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 323,
    "topic": "Equivalências Lógicas e Leis de De Morgan",
    "statement": "A proposição \"Se estudo com disciplina, sou aprovado no concurso da FAFIPA\" é logicamente equivalente a:",
    "options": [
      {
        "id": "A",
        "text": "Sou aprovado ou não estudo."
      },
      {
        "id": "B",
        "text": "Se NÃO sou aprovado no concurso da FAFIPA, então NÃO estudei com disciplina."
      },
      {
        "id": "C",
        "text": "Estudo com disciplina e não sou aprovado."
      },
      {
        "id": "D",
        "text": "Se não estudo, não sou aprovado."
      },
      {
        "id": "E",
        "text": "Se sou aprovado, então estudei com disciplina."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Equivalência por contrapositiva: (p -> q) ≡ (~q -> ~p). \"Se não sou aprovado, então não estudei com disciplina\".",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 324,
    "topic": "Equivalências Lógicas e Leis de De Morgan",
    "statement": "Assinale a alternativa que apresenta a negação lógica da afirmação: \"O fiscal aplicou a multa E a empresa recorreu da decisão.\"",
    "options": [
      {
        "id": "A",
        "text": "Se o fiscal aplicou a multa, a empresa não recorreu."
      },
      {
        "id": "B",
        "text": "O fiscal NÃO aplicou a multa OU a empresa NÃO recorreu da decisão."
      },
      {
        "id": "C",
        "text": "A empresa pagou a multa à vista."
      },
      {
        "id": "D",
        "text": "Nem o fiscal multou nem a empresa recorreu."
      },
      {
        "id": "E",
        "text": "O fiscal não aplicou a multa e a empresa não recorreu."
      }
    ],
    "correctAnswer": "B",
    "explanation": "De Morgan: ~(p ∧ q) ≡ ~p ∨ ~q. Nega-se a primeira (O fiscal não aplicou a multa), troca-se \"E\" por \"OU\", e nega-se a segunda (a empresa não recorreu).",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 325,
    "topic": "Equivalências Lógicas e Leis de De Morgan",
    "statement": "Dada a afirmação: \"Todos os animais resgatados eram aves ou répteis.\" A negação lógica dessa sentença é:",
    "options": [
      {
        "id": "A",
        "text": "Nenhum animal era ave nem réptil."
      },
      {
        "id": "B",
        "text": "Pelo menos um animal resgatado NÃO era ave E NÃO era réptil (era de outra classe)."
      },
      {
        "id": "C",
        "text": "Algumas aves foram resgatadas."
      },
      {
        "id": "D",
        "text": "Todos os animais eram mamíferos."
      },
      {
        "id": "E",
        "text": "Nenhum réptil foi encontrado na mata."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Nega-se o quantificador \"Todos\" com \"Pelo menos um\", e nega-se o predicado composto (ave OU réptil) com a lei de De Morgan: (NÃO ave E NÃO réptil).",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 326,
    "topic": "Equivalências Lógicas e Leis de De Morgan",
    "statement": "Em um argumento dedutivo válido, se todas as premissas forem verdadeiras, a conclusão será:",
    "options": [
      {
        "id": "A",
        "text": "Obrigatoriamente verdadeira."
      },
      {
        "id": "B",
        "text": "Subjetiva ao leitor."
      },
      {
        "id": "C",
        "text": "Indeterminada."
      },
      {
        "id": "D",
        "text": "Provavelmente verdadeira com 50% de chance."
      },
      {
        "id": "E",
        "text": "Falsa por contradição."
      }
    ],
    "correctAnswer": "A",
    "explanation": "A definição clássica de validade dedutiva estabelece que é impossível as premissas serem verdadeiras e a conclusão ser falsa.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 327,
    "topic": "Equivalências Lógicas e Leis de De Morgan",
    "statement": "Considere a sentença: \"Ou o relatório é entregue até as 18h ou a licença será cancelada.\" Sabendo que a licença NÃO foi cancelada, conclui-se logicamente que:",
    "options": [
      {
        "id": "A",
        "text": "Nenhuma conclusão é possível."
      },
      {
        "id": "B",
        "text": "A licença nunca existiu."
      },
      {
        "id": "C",
        "text": "O relatório foi cancelado."
      },
      {
        "id": "D",
        "text": "O relatório não foi entregue."
      },
      {
        "id": "E",
        "text": "O relatório foi entregue até as 18h."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Na disjunção exclusiva (p ⊻ q), uma e apenas uma das opções deve ser verdadeira. Se q é falso (licença não foi cancelada), então p deve ser verdadeiro (o relatório foi entregue).",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 328,
    "topic": "Equivalências Lógicas e Leis de De Morgan",
    "statement": "A proposição \"Se Marcos é biólogo, então trabalha no parque\" é FALSA. Disso pode-se concluir com certeza absoluta que:",
    "options": [
      {
        "id": "A",
        "text": "Marcos é engenheiro."
      },
      {
        "id": "B",
        "text": "Marcos é biólogo e NÃO trabalha no parque."
      },
      {
        "id": "C",
        "text": "Marcos não é biólogo e não trabalha no parque."
      },
      {
        "id": "D",
        "text": "Marcos não é biólogo e trabalha no parque."
      },
      {
        "id": "E",
        "text": "O parque está fechado."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Uma condicional (p -> q) só é FALSA quando o antecedente é Verdadeiro (Marcos é biólogo) e o consequente é Falso (Marcos não trabalha no parque).",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 329,
    "topic": "Equivalências Lógicas e Leis de De Morgan",
    "statement": "Assinale a alternativa que apresenta a negação lógica da proposição: \"Não choveu e não ventou durante o monitoramento.\"",
    "options": [
      {
        "id": "A",
        "text": "Não choveu ou não ventou."
      },
      {
        "id": "B",
        "text": "O tempo estava ensolarado."
      },
      {
        "id": "C",
        "text": "Se choveu, ventou."
      },
      {
        "id": "D",
        "text": "Choveu e ventou."
      },
      {
        "id": "E",
        "text": "Choveu OU ventou durante o monitoramento."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Temos (~p ∧ ~q). A negação é ~(~p ∧ ~q) ≡ ~(~p) ∨ ~(~q) ≡ p ∨ q (\"Choveu OU ventou\").",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 330,
    "topic": "Equivalências Lógicas e Leis de De Morgan",
    "statement": "A afirmação \"Alguns funcionários da secretaria são engenheiros\" garante logicamente que:",
    "options": [
      {
        "id": "A",
        "text": "Apenas homens são engenheiros."
      },
      {
        "id": "B",
        "text": "Todos os funcionários são engenheiros."
      },
      {
        "id": "C",
        "text": "Exatamente 50% dos funcionários são engenheiros."
      },
      {
        "id": "D",
        "text": "Nenhum funcionário é engenheiro."
      },
      {
        "id": "E",
        "text": "Existe pelo menos um funcionário da secretaria que é engenheiro."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Na lógica formal, o quantificador existencial \"Algum\" significa \"pelo menos um\", \"ao menos um\", \"existe um\".",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 331,
    "topic": "Porcentagem, Variação Percentual e Lucro/Prejuízo",
    "statement": "Uma Estação de Tratamento de Efluentes recebia uma carga de 800 kg de DBO/dia. Após a implantação de uma nova unidade de aeração, a carga de DBO lançada no corpo receptor caiu para 120 kg de DBO/dia. O percentual de EFICIÊNCIA de remoção de DBO alcançado pelo sistema é de:",
    "options": [
      {
        "id": "A",
        "text": "80%."
      },
      {
        "id": "B",
        "text": "75%."
      },
      {
        "id": "C",
        "text": "90%."
      },
      {
        "id": "D",
        "text": "88%."
      },
      {
        "id": "E",
        "text": "85%."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Eficiência = (Carga inicial - Carga final) / Carga inicial = (800 - 120) / 800 = 680 / 800 = 0,85 = 85%.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 332,
    "topic": "Porcentagem, Variação Percentual e Lucro/Prejuízo",
    "statement": "O preço de um sensor medidor de vazão eletromagnético sofreu um aumento de 20% em janeiro e, em março, sofreu um novo aumento de 15% sobre o valor já reajustado. O aumento percentual ACUMULADO total sobre o preço original foi de:",
    "options": [
      {
        "id": "A",
        "text": "40%."
      },
      {
        "id": "B",
        "text": "37,5%."
      },
      {
        "id": "C",
        "text": "35%."
      },
      {
        "id": "D",
        "text": "38%."
      },
      {
        "id": "E",
        "text": "32%."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Fator acumulado = 1,20 · 1,15 = 1,38 -> aumento de 38% (e não a soma simples de 35%).",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 333,
    "topic": "Porcentagem, Variação Percentual e Lucro/Prejuízo",
    "statement": "Um equipamento de laboratório custava R$ 5.000,00 e, durante uma promoção para órgãos públicos, foi vendido com 25% de desconto. Se o pagamento for à vista, a loja ainda concede um desconto adicional de 10% sobre o preço promocional. O valor final pago à vista pelo equipamento foi de:",
    "options": [
      {
        "id": "A",
        "text": "R$ 3.750,00."
      },
      {
        "id": "B",
        "text": "R$ 3.125,00."
      },
      {
        "id": "C",
        "text": "R$ 3.375,00."
      },
      {
        "id": "D",
        "text": "R$ 3.500,00."
      },
      {
        "id": "E",
        "text": "R$ 3.250,00."
      }
    ],
    "correctAnswer": "C",
    "explanation": "Preço com 25% de desconto = 5000 · 0,75 = R$ 3.750,00. Desconto adicional de 10% = 3750 · 0,90 = R$ 3.375,00.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 334,
    "topic": "Porcentagem, Variação Percentual e Lucro/Prejuízo",
    "statement": "Em um município com 250.000 habitantes, 68% da população é atendida por rede coletora de esgoto e, desse volume coletado, 85% passa por estações de tratamento de esgotos antes de ser lançado nos rios. O número absoluto de habitantes que têm seu esgoto EFETIVAMENTE COLETADO E TRATADO é:",
    "options": [
      {
        "id": "A",
        "text": "136.000 habitantes."
      },
      {
        "id": "B",
        "text": "170.000 habitantes."
      },
      {
        "id": "C",
        "text": "155.000 habitantes."
      },
      {
        "id": "D",
        "text": "212.500 habitantes."
      },
      {
        "id": "E",
        "text": "144.500 habitantes."
      }
    ],
    "correctAnswer": "E",
    "explanation": "População com esgoto coletado = 250.000 · 0,68 = 170.000 hab. População com esgoto tratado = 170.000 · 0,85 = 144.500 habitantes (ou 250.000 · 0,68 · 0,85 = 144.500).",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 335,
    "topic": "Porcentagem, Variação Percentual e Lucro/Prejuízo",
    "statement": "Uma empresa comprou um drone com câmera multiespectral para mapeamento florestal por R$ 18.000,00 e o revendeu com um LUCRO de 35% SOBRE O PREÇO DE CUSTO. O valor de venda do drone foi de:",
    "options": [
      {
        "id": "A",
        "text": "R$ 24.300,00."
      },
      {
        "id": "B",
        "text": "R$ 22.800,00."
      },
      {
        "id": "C",
        "text": "R$ 23.500,00."
      },
      {
        "id": "D",
        "text": "R$ 24.000,00."
      },
      {
        "id": "E",
        "text": "R$ 25.000,00."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Venda = Custo · (1 + Lucro) = 18.000 · 1,35 = R$ 24.300,00.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 336,
    "topic": "Porcentagem, Variação Percentual e Lucro/Prejuízo",
    "statement": "Em um lote de 1.200 mudas de espécies nativas para recuperação de mata ciliar, 15% das mudas não sobreviveram após o transplantio. Quantas mudas SOBREVIVERAM e se desenvolveram com sucesso?",
    "options": [
      {
        "id": "A",
        "text": "1.050 mudas."
      },
      {
        "id": "B",
        "text": "1.020 mudas."
      },
      {
        "id": "C",
        "text": "980 mudas."
      },
      {
        "id": "D",
        "text": "180 mudas."
      },
      {
        "id": "E",
        "text": "1.100 mudas."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Mudas sobreviventes = 85% de 1.200 = 1.200 · 0,85 = 1.020 mudas (ou 1.200 - 180 = 1.020).",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 337,
    "topic": "Porcentagem, Variação Percentual e Lucro/Prejuízo",
    "statement": "A área de preservação permanente de uma fazenda media 120 hectares. Após uma ação de restauração florestal, essa área protegida passou a medir 156 hectares. O aumento PERCENTUAL na área de APP foi de:",
    "options": [
      {
        "id": "A",
        "text": "30%."
      },
      {
        "id": "B",
        "text": "25%."
      },
      {
        "id": "C",
        "text": "36%."
      },
      {
        "id": "D",
        "text": "28%."
      },
      {
        "id": "E",
        "text": "20%."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Variação = (156 - 120) / 120 = 36 / 120 = 0,30 = 30%.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 338,
    "topic": "Porcentagem, Variação Percentual e Lucro/Prejuízo",
    "statement": "Um analisador portátil de gases foi vendido por R$ 8.400,00, gerando um prejuízo de 20% sobre o seu preço de custo original. O preço de CUSTO original desse analisador era de:",
    "options": [
      {
        "id": "A",
        "text": "R$ 10.500,00."
      },
      {
        "id": "B",
        "text": "R$ 10.000,00."
      },
      {
        "id": "C",
        "text": "R$ 11.200,00."
      },
      {
        "id": "D",
        "text": "R$ 9.800,00."
      },
      {
        "id": "E",
        "text": "R$ 10.080,00."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Venda = Custo · (1 - Prejuízo) -> 8.400 = Custo · 0,80 -> Custo = 8.400 / 0,80 = R$ 10.500,00.",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 339,
    "topic": "Porcentagem, Variação Percentual e Lucro/Prejuízo",
    "statement": "Em uma represa, o volume útil de água armazenada caiu de 45 milhões de m³ para 36 milhões de m³. A REDUÇÃO percentual do volume armazenado foi de:",
    "options": [
      {
        "id": "A",
        "text": "25%."
      },
      {
        "id": "B",
        "text": "9%."
      },
      {
        "id": "C",
        "text": "18%."
      },
      {
        "id": "D",
        "text": "20%."
      },
      {
        "id": "E",
        "text": "15%."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Redução = (45 - 36) / 45 = 9 / 45 = 1/5 = 0,20 = 20%.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 340,
    "topic": "Porcentagem, Variação Percentual e Lucro/Prejuízo",
    "statement": "Se o consumo de energia elétrica de uma ETE aumentar 10% no primeiro mês e diminuir 10% no segundo mês sobre o valor do primeiro mês, o consumo final em relação ao consumo inicial:",
    "options": [
      {
        "id": "A",
        "text": "Diminuiu 2%."
      },
      {
        "id": "B",
        "text": "Aumentou 0,5%."
      },
      {
        "id": "C",
        "text": "Permaneceu exatamente igual."
      },
      {
        "id": "D",
        "text": "Diminuiu 1%."
      },
      {
        "id": "E",
        "text": "Aumentou 1%."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Fator final = 1,10 · 0,90 = 0,99 -> Redução de 1% em relação ao valor inicial de 1,00.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 341,
    "topic": "Porcentagem, Variação Percentual e Lucro/Prejuízo",
    "statement": "Uma amostra de resíduo sólido úmido pesava exatamente 200 gramas. Após secagem completa em estufa a 105 ºC durante 24 horas, sua massa constante passou a ser de 130 gramas. O teor de UMIDADE percentual do resíduo na base úmida é de:",
    "options": [
      {
        "id": "A",
        "text": "35%."
      },
      {
        "id": "B",
        "text": "40%."
      },
      {
        "id": "C",
        "text": "70%."
      },
      {
        "id": "D",
        "text": "53,8%."
      },
      {
        "id": "E",
        "text": "65%."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Massa de água evaporada = 200 g - 130 g = 70 g. Teor de umidade = (Massa de água / Massa total úmida) · 100% = (70 / 200) · 100% = 35%.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 342,
    "topic": "Porcentagem, Variação Percentual e Lucro/Prejuízo",
    "statement": "Em um concurso com 4.000 inscritos para a área ambiental, 35% dos candidatos não compareceram à prova objetiva (abstenção). Dos que compareceram, 25% atingiram a pontuação mínima para aprovação. O número total de candidatos APROVADOS foi de:",
    "options": [
      {
        "id": "A",
        "text": "1.000 candidatos."
      },
      {
        "id": "B",
        "text": "850 candidatos."
      },
      {
        "id": "C",
        "text": "700 candidatos."
      },
      {
        "id": "D",
        "text": "650 candidatos."
      },
      {
        "id": "E",
        "text": "520 candidatos."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Presentes = 4.000 · (1 - 0,35) = 4.000 · 0,65 = 2.600 candidatos. Aprovados = 2.600 · 0,25 = 650 candidatos.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 343,
    "topic": "Porcentagem, Variação Percentual e Lucro/Prejuízo",
    "statement": "Um produto químico coagulante sofreu três aumentos sucessivos de 10%, 10% e 10% ao longo do ano. O aumento acumulado total foi de aproximadamente:",
    "options": [
      {
        "id": "A",
        "text": "33,1%."
      },
      {
        "id": "B",
        "text": "34,2%."
      },
      {
        "id": "C",
        "text": "35,0%."
      },
      {
        "id": "D",
        "text": "31,5%."
      },
      {
        "id": "E",
        "text": "30,0%."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Fator acumulado = (1,10)³ = 1,331 -> aumento acumulado de 33,1%.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 344,
    "topic": "Porcentagem, Variação Percentual e Lucro/Prejuízo",
    "statement": "Se 40% de um número N é igual a 180, então 65% desse mesmo número N é igual a:",
    "options": [
      {
        "id": "A",
        "text": "260,0."
      },
      {
        "id": "B",
        "text": "292,5."
      },
      {
        "id": "C",
        "text": "325,0."
      },
      {
        "id": "D",
        "text": "315,0."
      },
      {
        "id": "E",
        "text": "270,0."
      }
    ],
    "correctAnswer": "B",
    "explanation": "0,40 · N = 180 -> N = 180 / 0,4 = 450. Então, 65% de 450 = 450 · 0,65 = 292,5.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 345,
    "topic": "Porcentagem, Variação Percentual e Lucro/Prejuízo",
    "statement": "Em um município, o volume diário de resíduos sólidos recolhidos é composto por 55% de matéria orgânica, 25% de materiais recicláveis secos (papel, plástico, vidro, metal) e 20% de rejeitos. Se o município gera 400 toneladas diárias de resíduos, a quantidade diária de MATÉRIA ORGÂNICA gerada é de:",
    "options": [
      {
        "id": "A",
        "text": "180 toneladas."
      },
      {
        "id": "B",
        "text": "200 toneladas."
      },
      {
        "id": "C",
        "text": "240 toneladas."
      },
      {
        "id": "D",
        "text": "160 toneladas."
      },
      {
        "id": "E",
        "text": "220 toneladas."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Matéria orgânica = 400 · 0,55 = 220 toneladas diárias.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 346,
    "topic": "Juros Simples e Compostos",
    "statement": "Um capital de R$ 40.000,00 foi aplicado no regime de JUROS SIMPLES à taxa de 1,5% ao mês durante 8 meses. O valor total dos JUROS auferidos no período foi de:",
    "options": [
      {
        "id": "A",
        "text": "R$ 5.200,00."
      },
      {
        "id": "B",
        "text": "R$ 4.500,00."
      },
      {
        "id": "C",
        "text": "R$ 6.000,00."
      },
      {
        "id": "D",
        "text": "R$ 3.600,00."
      },
      {
        "id": "E",
        "text": "R$ 4.800,00."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Juros simples: J = C · i · t = 40.000 · 0,015 · 8 = R$ 4.800,00.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 347,
    "topic": "Juros Simples e Compostos",
    "statement": "Qual o MONTANTE final obtido pela aplicação de um capital de R$ 25.000,00 a juros simples, à taxa de 12% ao ano, durante 2 anos e 6 meses (30 meses)?",
    "options": [
      {
        "id": "A",
        "text": "R$ 35.000,00."
      },
      {
        "id": "B",
        "text": "R$ 32.500,00."
      },
      {
        "id": "C",
        "text": "R$ 30.000,00."
      },
      {
        "id": "D",
        "text": "R$ 31.000,00."
      },
      {
        "id": "E",
        "text": "R$ 33.000,00."
      }
    ],
    "correctAnswer": "B",
    "explanation": "t = 2,5 anos. Taxa i = 12% a.a. = 0,12. J = 25.000 · 0,12 · 2,5 = R$ 7.500,00. Montante M = C + J = 25.000 + 7.500 = R$ 32.500,00.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 348,
    "topic": "Juros Simples e Compostos",
    "statement": "Um capital de R$ 10.000,00 foi aplicado a JUROS COMPOSTOS à taxa de 10% ao ano durante 3 anos. O MONTANTE acumulado ao final do período foi de:",
    "options": [
      {
        "id": "A",
        "text": "R$ 13.000,00."
      },
      {
        "id": "B",
        "text": "R$ 13.310,00."
      },
      {
        "id": "C",
        "text": "R$ 12.100,00."
      },
      {
        "id": "D",
        "text": "R$ 13.500,00."
      },
      {
        "id": "E",
        "text": "R$ 14.000,00."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Juros compostos: M = C · (1 + i)^t = 10.000 · (1,10)³ = 10.000 · 1,331 = R$ 13.310,00.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 349,
    "topic": "Juros Simples e Compostos",
    "statement": "Durante quanto tempo (em meses) um capital de R$ 15.000,00 deve ficar aplicado a juros simples, à taxa de 2% ao mês, para render R$ 3.600,00 de juros?",
    "options": [
      {
        "id": "A",
        "text": "12 meses."
      },
      {
        "id": "B",
        "text": "10 meses."
      },
      {
        "id": "C",
        "text": "8 meses."
      },
      {
        "id": "D",
        "text": "15 meses."
      },
      {
        "id": "E",
        "text": "18 meses."
      }
    ],
    "correctAnswer": "A",
    "explanation": "J = C · i · t -> 3.600 = 15.000 · 0,02 · t -> 3.600 = 300 · t -> t = 3.600 / 300 = 12 meses.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 350,
    "topic": "Juros Simples e Compostos",
    "statement": "A taxa anual de juros simples proporcional à taxa mensal de 2,5% ao mês é de:",
    "options": [
      {
        "id": "A",
        "text": "25% ao ano."
      },
      {
        "id": "B",
        "text": "34,5% ao ano."
      },
      {
        "id": "C",
        "text": "30% ao ano."
      },
      {
        "id": "D",
        "text": "32% ao ano."
      },
      {
        "id": "E",
        "text": "28% ao ano."
      }
    ],
    "correctAnswer": "C",
    "explanation": "No regime de juros simples, as taxas proporcionais são obtidas por multiplicação direta: 2,5% · 12 = 30% ao ano.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 351,
    "topic": "Juros Simples e Compostos",
    "statement": "Um investimento de R$ 20.000,00 a juros compostos à taxa de 20% ao ano gerou um montante de R$ 28.800,00. O tempo dessa aplicação foi de:",
    "options": [
      {
        "id": "A",
        "text": "2 anos."
      },
      {
        "id": "B",
        "text": "2 anos e meio."
      },
      {
        "id": "C",
        "text": "1 ano e meio."
      },
      {
        "id": "D",
        "text": "3 anos."
      },
      {
        "id": "E",
        "text": "4 anos."
      }
    ],
    "correctAnswer": "A",
    "explanation": "M = C(1+i)^t -> 28.800 = 20.000 · (1,20)^t -> (1,20)^t = 28.800 / 20.000 = 1,44. Como (1,20)² = 1,44, temos t = 2 anos.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 352,
    "topic": "Juros Simples e Compostos",
    "statement": "Em um financiamento a juros simples, um empréstimo de R$ 8.000,00 foi quitado em parcela única de R$ 10.400,00 após 10 meses. A taxa mensal de juros simples cobrada foi de:",
    "options": [
      {
        "id": "A",
        "text": "2% ao mês."
      },
      {
        "id": "B",
        "text": "4% ao mês."
      },
      {
        "id": "C",
        "text": "2,5% ao mês."
      },
      {
        "id": "D",
        "text": "3% ao mês."
      },
      {
        "id": "E",
        "text": "3,5% ao mês."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Juros J = 10.400 - 8.000 = R$ 2.400,00. J = C · i · t -> 2.400 = 8.000 · i · 10 -> 2.400 = 80.000 · i -> i = 2.400 / 80.000 = 0,03 = 3% ao mês.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 353,
    "topic": "Juros Simples e Compostos",
    "statement": "Para dobrar um capital aplicado no regime de JUROS SIMPLES à taxa de 5% ao mês, são necessários exatamente:",
    "options": [
      {
        "id": "A",
        "text": "24 meses."
      },
      {
        "id": "B",
        "text": "18 meses."
      },
      {
        "id": "C",
        "text": "12 meses."
      },
      {
        "id": "D",
        "text": "15 meses."
      },
      {
        "id": "E",
        "text": "20 meses."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Dobrar o capital significa J = C. Assim: C = C · 0,05 · t -> 1 = 0,05 · t -> t = 1 / 0,05 = 20 meses.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 354,
    "topic": "Juros Simples e Compostos",
    "statement": "A diferença entre o montante gerado por um capital de R$ 10.000,00 a juros compostos de 10% ao ano e a juros simples de 10% ao ano, após 2 anos, é de:",
    "options": [
      {
        "id": "A",
        "text": "R$ 150,00."
      },
      {
        "id": "B",
        "text": "R$ 100,00."
      },
      {
        "id": "C",
        "text": "R$ 200,00."
      },
      {
        "id": "D",
        "text": "R$ 0,00 (são iguais)."
      },
      {
        "id": "E",
        "text": "R$ 50,00."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Juros simples: M = 10.000 + 10.000 · 0,10 · 2 = R$ 12.000,00. Juros compostos: M = 10.000 · (1,10)² = 10.000 · 1,21 = R$ 12.100,00. Diferença = 12.100 - 12.000 = R$ 100,00.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 355,
    "topic": "Juros Simples e Compostos",
    "statement": "Um capital C aplicado a juros compostos à taxa de 5% ao mês durante 2 meses gerou R$ 1.025,00 de juros. O valor do capital C aplicado foi de:",
    "options": [
      {
        "id": "A",
        "text": "R$ 10.000,00."
      },
      {
        "id": "B",
        "text": "R$ 12.000,00."
      },
      {
        "id": "C",
        "text": "R$ 10.250,00."
      },
      {
        "id": "D",
        "text": "R$ 9.500,00."
      },
      {
        "id": "E",
        "text": "R$ 8.000,00."
      }
    ],
    "correctAnswer": "A",
    "explanation": "M = C · (1,05)² = C · 1,1025. Juros J = M - C = C · 0,1025. Como J = 1.025 -> C · 0,1025 = 1.025 -> C = 1.025 / 0,1025 = R$ 10.000,00.",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 356,
    "topic": "Juros Simples e Compostos",
    "statement": "O valor atual (valor presente) de um título com valor nominal de R$ 12.000,00, resgatado 4 meses antes do vencimento a uma taxa de desconto simples comercial (bancário) de 2% ao mês, é de:",
    "options": [
      {
        "id": "A",
        "text": "R$ 10.960,00."
      },
      {
        "id": "B",
        "text": "R$ 11.040,00."
      },
      {
        "id": "C",
        "text": "R$ 10.800,00."
      },
      {
        "id": "D",
        "text": "R$ 11.500,00."
      },
      {
        "id": "E",
        "text": "R$ 11.200,00."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Desconto comercial D = N · d · t = 12.000 · 0,02 · 4 = R$ 960,00. Valor atual comercial A = N - D = 12.000 - 960 = R$ 11.040,00.",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 357,
    "topic": "Juros Simples e Compostos",
    "statement": "Dois capitais foram aplicados a juros simples: o primeiro de R$ 6.000,00 a 2% ao mês e o segundo de R$ 4.000,00 a 3% ao mês. Ao final de quantos meses os dois capitais renderão exatamente o MESMO valor de juros?",
    "options": [
      {
        "id": "A",
        "text": "Nunca renderão valores iguais."
      },
      {
        "id": "B",
        "text": "Apenas no 10º mês."
      },
      {
        "id": "C",
        "text": "Renderão sempre o mesmo valor em qualquer mês t (pois 6000 · 0,02 = 4000 · 0,03 = R$ 120,00/mês)."
      },
      {
        "id": "D",
        "text": "Apenas no 12º mês."
      },
      {
        "id": "E",
        "text": "Apenas no 6º mês."
      }
    ],
    "correctAnswer": "C",
    "explanation": "J1 = 6.000 · 0,02 · t = 120 t. J2 = 4.000 · 0,03 · t = 120 t. Como a taxa mensal de rendimento é idêntica (R$ 120/mês), os juros acumulados serão sempre iguais em qualquer tempo t >= 1.",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 358,
    "topic": "Juros Simples e Compostos",
    "statement": "Um investidor aplicou R$ 50.000,00 em um fundo que rende juros simples de 1% ao mês. Se ele retirar os juros mensalmente durante 1 ano e meio (18 meses), o valor total de juros sacado será:",
    "options": [
      {
        "id": "A",
        "text": "R$ 9.600,00."
      },
      {
        "id": "B",
        "text": "R$ 7.500,00."
      },
      {
        "id": "C",
        "text": "R$ 9.000,00."
      },
      {
        "id": "D",
        "text": "R$ 10.000,00."
      },
      {
        "id": "E",
        "text": "R$ 8.500,00."
      }
    ],
    "correctAnswer": "C",
    "explanation": "J = 50.000 · 0,01 · 18 = R$ 9.000,00.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 359,
    "topic": "Juros Simples e Compostos",
    "statement": "No regime de juros compostos, a taxa trimestral equivalente à taxa nominal de 12% ao ano capitalizada trimestralmente é de:",
    "options": [
      {
        "id": "A",
        "text": "3% ao trimestre."
      },
      {
        "id": "B",
        "text": "1% ao trimestre."
      },
      {
        "id": "C",
        "text": "4% ao trimestre."
      },
      {
        "id": "D",
        "text": "2,5% ao trimestre."
      },
      {
        "id": "E",
        "text": "6% ao trimestre."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Taxa proporcional por período de capitalização: como 1 ano tem 4 trimestres, i_trim = 12% / 4 = 3% ao trimestre.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 360,
    "topic": "Juros Simples e Compostos",
    "statement": "Um município contraiu um empréstimo internacional para obras de macrodrenagem no valor de 2 milhões de reais a juros compostos de 5% ao ano. Ao final de 3 anos, o montante a ser pago é de:",
    "options": [
      {
        "id": "A",
        "text": "R$ 2.300.000,00."
      },
      {
        "id": "B",
        "text": "R$ 2.250.000,00."
      },
      {
        "id": "C",
        "text": "R$ 2.315.250,00."
      },
      {
        "id": "D",
        "text": "R$ 2.400.000,00."
      },
      {
        "id": "E",
        "text": "R$ 2.350.000,00."
      }
    ],
    "correctAnswer": "C",
    "explanation": "M = 2.000.000 · (1,05)³ = 2.000.000 · 1,157625 = R$ 2.315.250,00.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 361,
    "topic": "Razão, Proporção e Regra de Três",
    "statement": "Em uma Estação de Tratamento de Água (ETA), 4 bombas hidráulicas idênticas operando simultaneamente enchem um reservatório de 600 m³ em 6 horas. Quantas HORAS serão necessárias para 6 bombas iguais encherem o mesmo reservatório?",
    "options": [
      {
        "id": "A",
        "text": "5 horas."
      },
      {
        "id": "B",
        "text": "3,5 horas."
      },
      {
        "id": "C",
        "text": "4 horas."
      },
      {
        "id": "D",
        "text": "4,5 horas."
      },
      {
        "id": "E",
        "text": "3 horas."
      }
    ],
    "correctAnswer": "C",
    "explanation": "Grandezas inversamente proporcionais (mais bombas -> menos tempo): 4 bombas · 6 horas = 6 bombas · x horas -> 24 = 6x -> x = 4 horas.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 362,
    "topic": "Razão, Proporção e Regra de Três",
    "statement": "Para desinfetar 50.000 litros de água bruta em uma ETA, são consumidos 200 gramas de cloro gasoso. Quantos QUILOGRAMAS de cloro serão necessários para desinfetar 1.500.000 litros de água sob a mesma dosagem?",
    "options": [
      {
        "id": "A",
        "text": "7,5 kg."
      },
      {
        "id": "B",
        "text": "8,0 kg."
      },
      {
        "id": "C",
        "text": "4,5 kg."
      },
      {
        "id": "D",
        "text": "6,0 kg."
      },
      {
        "id": "E",
        "text": "5,0 kg."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Regra de três direta: 50.000 L -> 200 g; 1.500.000 L -> x. x = (1.500.000 · 200) / 50.000 = 30 · 200 = 6.000 g = 6,0 kg.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 363,
    "topic": "Razão, Proporção e Regra de Três",
    "statement": "Uma equipe de 12 operários, trabalhando 8 horas por dia, realiza a dragagem de 480 metros de canal em 10 dias. Quantos METROS de canal 15 operários, trabalhando 6 horas por dia com a mesma produtividade, conseguirão dragar em 16 dias?",
    "options": [
      {
        "id": "A",
        "text": "750 metros."
      },
      {
        "id": "B",
        "text": "800 metros."
      },
      {
        "id": "C",
        "text": "720 metros."
      },
      {
        "id": "D",
        "text": "600 metros."
      },
      {
        "id": "E",
        "text": "640 metros."
      }
    ],
    "correctAnswer": "C",
    "explanation": "Regra de três composta: Metros (M), Operários (Op), Horas/dia (H), Dias (D). M é diretamente proporcional a Op, H e D. M1 / (Op1·H1·D1) = M2 / (Op2·H2·D2) -> 480 / (12 · 8 · 10) = M2 / (15 · 6 · 16) -> 480 / 960 = M2 / 1440 -> 0,5 = M2 / 1440 -> M2 = 720 metros.",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 364,
    "topic": "Razão, Proporção e Regra de Três",
    "statement": "Dois analistas ambientais, Carlos e Mariana, dividiram entre si a análise de 150 processos de licenciamento em partes DIRETAMENTE PROPORCIONAIS aos seus respectivos anos de experiência no órgão: Carlos tem 2 anos e Mariana tem 3 anos. Quantos processos Mariana analisou?",
    "options": [
      {
        "id": "A",
        "text": "75 processos."
      },
      {
        "id": "B",
        "text": "80 processos."
      },
      {
        "id": "C",
        "text": "60 processos."
      },
      {
        "id": "D",
        "text": "100 processos."
      },
      {
        "id": "E",
        "text": "90 processos."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Soma das partes = 2 + 3 = 5 partes. Valor de cada parte = 150 / 5 = 30 processos. Carlos = 2 · 30 = 60 processos; Mariana = 3 · 30 = 90 processos.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 365,
    "topic": "Razão, Proporção e Regra de Três",
    "statement": "Uma verba de R$ 72.000,00 foi dividida entre dois municípios em partes INVERSAMENTE PROPORCIONAIS ao índice de poluição de suas águas: o município A tem índice 2 e o município B tem índice 4. O valor recebido pelo município A foi de:",
    "options": [
      {
        "id": "A",
        "text": "R$ 36.000,00."
      },
      {
        "id": "B",
        "text": "R$ 48.000,00."
      },
      {
        "id": "C",
        "text": "R$ 24.000,00."
      },
      {
        "id": "D",
        "text": "R$ 50.000,00."
      },
      {
        "id": "E",
        "text": "R$ 54.000,00."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Inversamente proporcional a 2 e 4 equivale a diretamente proporcional a 1/2 e 1/4 (multiplicando por 4 -> 2 e 1). Soma das partes = 2 + 1 = 3 partes. Cada parte = 72.000 / 3 = 24.000. Município A = 2 · 24.000 = R$ 48.000,00; Município B = 1 · 24.000 = R$ 24.000,00.",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 366,
    "topic": "Razão, Proporção e Regra de Três",
    "statement": "A razão entre o número de fiscais homens e o número de fiscais mulheres em uma agência ambiental é de 3 para 5. Se o total de fiscais na agência é de 64 servidores, o número de MULHERES é:",
    "options": [
      {
        "id": "A",
        "text": "40."
      },
      {
        "id": "B",
        "text": "30."
      },
      {
        "id": "C",
        "text": "35."
      },
      {
        "id": "D",
        "text": "45."
      },
      {
        "id": "E",
        "text": "24."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Partes = 3 + 5 = 8 partes. Cada parte = 64 / 8 = 8. Mulheres = 5 · 8 = 40 (Homens = 3 · 8 = 24).",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 367,
    "topic": "Razão, Proporção e Regra de Três",
    "statement": "Um veículo de fiscalização percorre 360 km consumindo 30 litros de etanol. Mantendo a mesma média de consumo, quantos LITROS de etanol serão necessários para percorrer 840 km?",
    "options": [
      {
        "id": "A",
        "text": "75 litros."
      },
      {
        "id": "B",
        "text": "60 litros."
      },
      {
        "id": "C",
        "text": "70 litros."
      },
      {
        "id": "D",
        "text": "80 litros."
      },
      {
        "id": "E",
        "text": "65 litros."
      }
    ],
    "correctAnswer": "C",
    "explanation": "Consumo = 360 / 30 = 12 km/litro. Litros necessários = 840 / 12 = 70 litros.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 368,
    "topic": "Razão, Proporção e Regra de Três",
    "statement": "Três máquinas de trituração de podas urbanas, operando 8 horas por dia, trituram 72 toneladas de galhos em 4 dias. Quantas MÁQUINAS iguais serão necessárias para triturar 180 toneladas de galhos em 5 dias, trabalhando 6 horas por dia?",
    "options": [
      {
        "id": "A",
        "text": "7 máquinas."
      },
      {
        "id": "B",
        "text": "10 máquinas."
      },
      {
        "id": "C",
        "text": "9 máquinas."
      },
      {
        "id": "D",
        "text": "8 máquinas."
      },
      {
        "id": "E",
        "text": "6 máquinas."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Produção = 72 t em (3 maq · 8 h · 4 d = 96 maq·h). Produtividade unitária = 72 / 96 = 0,75 t/(maq·h). Para 180 t em 5 d a 6 h/d: Horas totais = 5 · 6 = 30 h por máquina. Capacidade de 1 máquina = 30 · 0,75 = 22,5 t. Número de máquinas = 180 / 22,5 = 8 máquinas.",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 369,
    "topic": "Razão, Proporção e Regra de Três",
    "statement": "Se a velocidade média de uma van de transporte de mudas passar de 60 km/h para 80 km/h, o tempo de viagem entre o viveiro e a área de plantio, que antes era de 4 horas, passará a ser de:",
    "options": [
      {
        "id": "A",
        "text": "3,5 horas."
      },
      {
        "id": "B",
        "text": "3,2 horas."
      },
      {
        "id": "C",
        "text": "2,5 horas."
      },
      {
        "id": "D",
        "text": "2,8 horas."
      },
      {
        "id": "E",
        "text": "3 horas."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Distância = 60 km/h · 4 h = 240 km. Novo tempo = 240 km / 80 km/h = 3 horas.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 370,
    "topic": "Razão, Proporção e Regra de Três",
    "statement": "Uma torneira com vazão de 15 litros por minuto enche uma caixa d'água em 40 minutos. Se a vazão for aumentada para 25 litros por minuto, a mesma caixa d'água será enchida em:",
    "options": [
      {
        "id": "A",
        "text": "30 minutos."
      },
      {
        "id": "B",
        "text": "28 minutos."
      },
      {
        "id": "C",
        "text": "20 minutos."
      },
      {
        "id": "D",
        "text": "18 minutos."
      },
      {
        "id": "E",
        "text": "24 minutos."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Volume total = 15 · 40 = 600 litros. Novo tempo = 600 / 25 = 24 minutos.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 371,
    "topic": "Razão, Proporção e Regra de Três",
    "statement": "Se 8 caminhões-pipa de 10.000 litros cada abastecem uma comunidade em 6 viagens cada um, quantos caminhões-pipa maiores, com capacidade de 15.000 litros, seriam necessários para fornecer o mesmo volume total de água realizando 4 viagens cada?",
    "options": [
      {
        "id": "A",
        "text": "5 caminhões."
      },
      {
        "id": "B",
        "text": "8 caminhões."
      },
      {
        "id": "C",
        "text": "12 caminhões."
      },
      {
        "id": "D",
        "text": "6 caminhões."
      },
      {
        "id": "E",
        "text": "10 caminhões."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Volume total = 8 · 10.000 · 6 = 480.000 litros. Volume por novo caminhão em 4 viagens = 15.000 · 4 = 60.000 litros. Número de caminhões = 480.000 / 60.000 = 8 caminhões.",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 372,
    "topic": "Razão, Proporção e Regra de Três",
    "statement": "Em um mapa cartográfico na escala 1:25.000, o comprimento de uma tubulação adutora projetada é representado por um segmento de 16 centímetros. A extensão REAL da adutora em quilômetros é:",
    "options": [
      {
        "id": "A",
        "text": "40 km."
      },
      {
        "id": "B",
        "text": "2,5 km."
      },
      {
        "id": "C",
        "text": "6,4 km."
      },
      {
        "id": "D",
        "text": "4,0 km."
      },
      {
        "id": "E",
        "text": "1,6 km."
      }
    ],
    "correctAnswer": "D",
    "explanation": "D = 16 cm · 25.000 = 400.000 cm = 4.000 metros = 4,0 km.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 373,
    "topic": "Razão, Proporção e Regra de Três",
    "statement": "A razão entre a área degradada e a área recuperada de uma bacia hidrográfica é de 7 para 3. Sabendo que a área degradada possui 2.800 hectares, a área RECUPERADA totaliza:",
    "options": [
      {
        "id": "A",
        "text": "1.000 hectares."
      },
      {
        "id": "B",
        "text": "1.400 hectares."
      },
      {
        "id": "C",
        "text": "1.200 hectares."
      },
      {
        "id": "D",
        "text": "1.500 hectares."
      },
      {
        "id": "E",
        "text": "800 hectares."
      }
    ],
    "correctAnswer": "C",
    "explanation": "7/3 = 2.800 / x -> 7x = 3 · 2.800 = 8.400 -> x = 8.400 / 7 = 1.200 hectares.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 374,
    "topic": "Razão, Proporção e Regra de Três",
    "statement": "Três sócios investiram em uma consultoria ambiental os seguintes capitais: André R$ 20.000, Bruna R$ 30.000 e Camila R$ 50.000. Ao final do ano, a empresa obteve um lucro líquido de R$ 120.000,00 dividido proporcionalmente aos capitais investidos. O lucro recebido por Camila foi de:",
    "options": [
      {
        "id": "A",
        "text": "R$ 70.000,00."
      },
      {
        "id": "B",
        "text": "R$ 50.000,00."
      },
      {
        "id": "C",
        "text": "R$ 55.000,00."
      },
      {
        "id": "D",
        "text": "R$ 40.000,00."
      },
      {
        "id": "E",
        "text": "R$ 60.000,00."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Capital total = 20.000 + 30.000 + 50.000 = R$ 100.000. Fração de Camila = 50.000 / 100.000 = 50% = 1/2. Lucro de Camila = 120.000 · 0,50 = R$ 60.000,00.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 375,
    "topic": "Razão, Proporção e Regra de Três",
    "statement": "Para pintar as instalações de uma estação de tratamento, 6 pintores gastam 8 dias. Se contratarmos mais 2 pintores com o mesmo ritmo de trabalho (totalizando 8 pintores), a pintura será concluída em:",
    "options": [
      {
        "id": "A",
        "text": "5,5 dias."
      },
      {
        "id": "B",
        "text": "4 dias."
      },
      {
        "id": "C",
        "text": "7 dias."
      },
      {
        "id": "D",
        "text": "5 dias."
      },
      {
        "id": "E",
        "text": "6 dias."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Inversamente proporcional: 6 · 8 = 8 · x -> 48 = 8x -> x = 6 dias.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 376,
    "topic": "Teoria dos Conjuntos e Diagramas de Venn",
    "statement": "Em um grupo de 100 engenheiros ambientais, 65 dominam o software QGIS, 50 dominam o software AutoCAD e 25 dominam AMBOS os softwares. Quantos engenheiros desse grupo NÃO dominam nenhum dos dois softwares?",
    "options": [
      {
        "id": "A",
        "text": "15."
      },
      {
        "id": "B",
        "text": "10."
      },
      {
        "id": "C",
        "text": "25."
      },
      {
        "id": "D",
        "text": "5."
      },
      {
        "id": "E",
        "text": "20."
      }
    ],
    "correctAnswer": "B",
    "explanation": "União n(A ∪ B) = n(A) + n(B) - n(A ∩ B) = 65 + 50 - 25 = 90. Nenhum = Total - União = 100 - 90 = 10 engenheiros.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 377,
    "topic": "Teoria dos Conjuntos e Diagramas de Venn",
    "statement": "Em uma vistoria em 80 indústrias, constatou-se que 45 emitiam efluentes fora dos padrões, 35 tinham irregularidades na gestão de resíduos sólidos e 15 apresentavam AMBAS as irregularidades. Quantas indústrias apresentavam APENAS irregularidades no lançamento de efluentes (sem problemas em resíduos)?",
    "options": [
      {
        "id": "A",
        "text": "30 indústrias."
      },
      {
        "id": "B",
        "text": "35 indústrias."
      },
      {
        "id": "C",
        "text": "45 indústrias."
      },
      {
        "id": "D",
        "text": "15 indústrias."
      },
      {
        "id": "E",
        "text": "20 indústrias."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Apenas efluentes = n(Efluentes) - n(Ambos) = 45 - 15 = 30 indústrias.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 378,
    "topic": "Teoria dos Conjuntos e Diagramas de Venn",
    "statement": "Se o conjunto A possui 5 elementos distintos, o número total de SUBCONJUNTOS possíveis de A (conjunto das partes P(A)) é igual a:",
    "options": [
      {
        "id": "A",
        "text": "16."
      },
      {
        "id": "B",
        "text": "10."
      },
      {
        "id": "C",
        "text": "64."
      },
      {
        "id": "D",
        "text": "25."
      },
      {
        "id": "E",
        "text": "32."
      }
    ],
    "correctAnswer": "E",
    "explanation": "O número de subconjuntos de um conjunto de n elementos é 2^n. Para n = 5: 2⁵ = 32 subconjuntos (incluindo o conjunto vazio e o próprio conjunto A).",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 379,
    "topic": "Teoria dos Conjuntos e Diagramas de Venn",
    "statement": "Dados os conjuntos A = {1, 2, 3, 4, 5} e B = {3, 4, 5, 6, 7}, o conjunto DIFERENÇA \"A - B\" (elementos que pertencem exclusivamente a A e não pertencem a B) é:",
    "options": [
      {
        "id": "A",
        "text": "{6, 7}."
      },
      {
        "id": "B",
        "text": "{3, 4, 5}."
      },
      {
        "id": "C",
        "text": "{1, 2, 3, 4, 5, 6, 7}."
      },
      {
        "id": "D",
        "text": "Conjunto vazio ∅."
      },
      {
        "id": "E",
        "text": "{1, 2}."
      }
    ],
    "correctAnswer": "E",
    "explanation": "A - B = {x ∈ A | x ∉ B} = {1, 2}.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 380,
    "topic": "Teoria dos Conjuntos e Diagramas de Venn",
    "statement": "Em uma pesquisa com 200 moradores de uma bacia sobre problemas ambientais: 110 reclamaram da falta de esgotamento sanitário, 90 da falta de coleta de lixo, 70 da poluição sonora, 40 de esgoto e lixo, 30 de esgoto e ruído, 20 de lixo e ruído e 10 reclamaram dos três problemas. Quantos moradores NÃO reclamaram de nenhum dos três problemas?",
    "options": [
      {
        "id": "A",
        "text": "15 moradores."
      },
      {
        "id": "B",
        "text": "5 moradores."
      },
      {
        "id": "C",
        "text": "30 moradores."
      },
      {
        "id": "D",
        "text": "10 moradores."
      },
      {
        "id": "E",
        "text": "20 moradores."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Princípio da Inclusão-Exclusão para 3 conjuntos: n(A∪B∪C) = (110 + 90 + 70) - (40 + 30 + 20) + 10 = 270 - 90 + 10 = 190. Nenhum = 200 - 190 = 10 moradores.",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 381,
    "topic": "Teoria dos Conjuntos e Diagramas de Venn",
    "statement": "Se A ⊂ B (A está estritamente contido em B), então a INTERSEÇÃO A ∩ B é igual a:",
    "options": [
      {
        "id": "A",
        "text": "A."
      },
      {
        "id": "B",
        "text": "B - A."
      },
      {
        "id": "C",
        "text": "Conjunto vazio ∅."
      },
      {
        "id": "D",
        "text": "A ∪ B."
      },
      {
        "id": "E",
        "text": "B."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Se todo elemento de A pertence a B (A ⊂ B), então a interseção entre eles é o próprio conjunto A (A ∩ B = A). A união seria B (A ∪ B = B).",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 382,
    "topic": "Teoria dos Conjuntos e Diagramas de Venn",
    "statement": "Dois conjuntos A e B são denominados DISJUNTOS quando:",
    "options": [
      {
        "id": "A",
        "text": "A união entre eles é infinita."
      },
      {
        "id": "B",
        "text": "A está contido em B."
      },
      {
        "id": "C",
        "text": "São formados apenas por números primos."
      },
      {
        "id": "D",
        "text": "Possuem exatamente o mesmo número de elementos."
      },
      {
        "id": "E",
        "text": "A interseção entre eles é o conjunto vazio (A ∩ B = ∅ / não possuem elementos em comum)."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Conjuntos disjuntos (ou mutuamente exclusivos) são aqueles cuja interseção é nula/vazia.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 383,
    "topic": "Teoria dos Conjuntos e Diagramas de Venn",
    "statement": "Em um departamento ambiental com 50 servidores: 32 possuem especialização em Recursos Hídricos e 28 possuem especialização em Licenciamento. Sabendo que todos possuem pelo menos uma das duas especializações, quantos servidores possuem AMBAS as especializações?",
    "options": [
      {
        "id": "A",
        "text": "6 servidores."
      },
      {
        "id": "B",
        "text": "8 servidores."
      },
      {
        "id": "C",
        "text": "10 servidores."
      },
      {
        "id": "D",
        "text": "12 servidores."
      },
      {
        "id": "E",
        "text": "15 servidores."
      }
    ],
    "correctAnswer": "C",
    "explanation": "n(A ∩ B) = n(A) + n(B) - n(A ∪ B) = 32 + 28 - 50 = 60 - 50 = 10 servidores.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 384,
    "topic": "Teoria dos Conjuntos e Diagramas de Venn",
    "statement": "Se o conjunto universo U possui 120 elementos e o conjunto A possui 45 elementos, o número de elementos do COMPLEMENTAR de A em relação a U (A^c ou C_U A) é:",
    "options": [
      {
        "id": "A",
        "text": "65."
      },
      {
        "id": "B",
        "text": "90."
      },
      {
        "id": "C",
        "text": "85."
      },
      {
        "id": "D",
        "text": "80."
      },
      {
        "id": "E",
        "text": "75."
      }
    ],
    "correctAnswer": "E",
    "explanation": "n(A^c) = n(U) - n(A) = 120 - 45 = 75 elementos.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 385,
    "topic": "Teoria dos Conjuntos e Diagramas de Venn",
    "statement": "Em um laboratório, 60 amostras foram analisadas: 38 deram positivo para coliformes, 26 para metais pesados e 12 deram negativo para ambos. O número de amostras que deram positivo para AMBOS os parâmetros é:",
    "options": [
      {
        "id": "A",
        "text": "14 amostras."
      },
      {
        "id": "B",
        "text": "20 amostras."
      },
      {
        "id": "C",
        "text": "16 amostras."
      },
      {
        "id": "D",
        "text": "18 amostras."
      },
      {
        "id": "E",
        "text": "12 amostras."
      }
    ],
    "correctAnswer": "C",
    "explanation": "Amostras com pelo menos 1 positivo = 60 - 12 = 48. n(A ∩ B) = 38 + 26 - 48 = 64 - 48 = 16 amostras.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 386,
    "topic": "Teoria dos Conjuntos e Diagramas de Venn",
    "statement": "Se n(A) = 15, n(B) = 20 e n(A ∩ B) = 8, então o número de elementos da UNIÃO n(A ∪ B) é:",
    "options": [
      {
        "id": "A",
        "text": "35."
      },
      {
        "id": "B",
        "text": "28."
      },
      {
        "id": "C",
        "text": "27."
      },
      {
        "id": "D",
        "text": "25."
      },
      {
        "id": "E",
        "text": "30."
      }
    ],
    "correctAnswer": "C",
    "explanation": "n(A ∪ B) = n(A) + n(B) - n(A ∩ B) = 15 + 20 - 8 = 27.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 387,
    "topic": "Teoria dos Conjuntos e Diagramas de Venn",
    "statement": "O conjunto dos números NATURAIS (N) é um subconjunto próprio do conjunto dos números:",
    "options": [
      {
        "id": "A",
        "text": "Irracionais exclusivamente."
      },
      {
        "id": "B",
        "text": "Imaginários puros."
      },
      {
        "id": "C",
        "text": "Fracionários não periódicos."
      },
      {
        "id": "D",
        "text": "INTEIROS (Z), RACIONAIS (Q) e REAIS (R)."
      },
      {
        "id": "E",
        "text": "Primos negativos."
      }
    ],
    "correctAnswer": "D",
    "explanation": "N ⊂ Z ⊂ Q ⊂ R ⊂ C. Os naturais {0, 1, 2, 3...} estão contidos nos inteiros, racionais e reais.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 388,
    "topic": "Teoria dos Conjuntos e Diagramas de Venn",
    "statement": "Em um grupo de 40 fiscais, 25 dirigem caminhonete 4x4, 20 pilotam barco a motor e 5 não fazem nenhuma dessas duas atividades. Quantos fiscais realizam APENAS UMA dessas duas atividades?",
    "options": [
      {
        "id": "A",
        "text": "25 fiscais."
      },
      {
        "id": "B",
        "text": "15 fiscais."
      },
      {
        "id": "C",
        "text": "30 fiscais."
      },
      {
        "id": "D",
        "text": "20 fiscais."
      },
      {
        "id": "E",
        "text": "10 fiscais."
      }
    ],
    "correctAnswer": "A",
    "explanation": "União = 40 - 5 = 35. Ambos = 25 + 20 - 35 = 10. Apenas 4x4 = 25 - 10 = 15. Apenas barco = 20 - 10 = 10. Apenas uma atividade = 15 + 10 = 25 fiscais.",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 389,
    "topic": "Teoria dos Conjuntos e Diagramas de Venn",
    "statement": "O número de subconjuntos NÃO VAZIOS de um conjunto com 4 elementos é:",
    "options": [
      {
        "id": "A",
        "text": "12."
      },
      {
        "id": "B",
        "text": "14."
      },
      {
        "id": "C",
        "text": "16."
      },
      {
        "id": "D",
        "text": "15."
      },
      {
        "id": "E",
        "text": "8."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Total de subconjuntos = 2⁴ = 16. Subconjuntos não vazios = 16 - 1 (excluindo o ∅) = 15.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 390,
    "topic": "Teoria dos Conjuntos e Diagramas de Venn",
    "statement": "Se A = {x ∈ N | 2 < x <= 7}, a representação de A por extensão de seus elementos é:",
    "options": [
      {
        "id": "A",
        "text": "{2, 3, 4, 5, 6}."
      },
      {
        "id": "B",
        "text": "{4, 5, 6, 7}."
      },
      {
        "id": "C",
        "text": "{3, 4, 5, 6, 7}."
      },
      {
        "id": "D",
        "text": "{3, 4, 5, 6}."
      },
      {
        "id": "E",
        "text": "{2, 3, 4, 5, 6, 7}."
      }
    ],
    "correctAnswer": "C",
    "explanation": "Maior que 2 (estritamente) e menor ou igual a 7: {3, 4, 5, 6, 7}.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 391,
    "topic": "Análise Combinatória e Contagem",
    "statement": "Uma equipe de fiscalização ambiental será formada por 3 engenheiros e 2 biólogos. Sabendo que o órgão dispõe de 6 engenheiros e 5 biólogos disponíveis, o número total de equipes DISTINTAS que podem ser formadas é:",
    "options": [
      {
        "id": "A",
        "text": "200 equipes."
      },
      {
        "id": "B",
        "text": "240 equipes."
      },
      {
        "id": "C",
        "text": "120 equipes."
      },
      {
        "id": "D",
        "text": "150 equipes."
      },
      {
        "id": "E",
        "text": "100 equipes."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Combinação de 6 tomados 3 a 3: C(6,3) = (6·5·4)/(3·2·1) = 20. Combinação de 5 tomados 2 a 2: C(5,2) = (5·4)/(2·1) = 10. Pelo PFC: 20 · 10 = 200 equipes.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 392,
    "topic": "Análise Combinatória e Contagem",
    "statement": "De quantas maneiras distintas 5 peritos ambientais podem se sentar em uma mesa redonda para deliberar sobre um laudo pericial (Permutação Circular)?",
    "options": [
      {
        "id": "A",
        "text": "12 maneiras."
      },
      {
        "id": "B",
        "text": "20 maneiras."
      },
      {
        "id": "C",
        "text": "60 maneiras."
      },
      {
        "id": "D",
        "text": "120 maneiras."
      },
      {
        "id": "E",
        "text": "24 maneiras."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Permutação circular: PC(n) = (n - 1)!. Para n = 5: PC(5) = (5 - 1)! = 4! = 4 · 3 · 2 · 1 = 24 maneiras.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 393,
    "topic": "Análise Combinatória e Contagem",
    "statement": "Quantos ANAGRAMAS distintos podem ser formados com as letras da palavra \"CLIMA\"?",
    "options": [
      {
        "id": "A",
        "text": "720."
      },
      {
        "id": "B",
        "text": "24."
      },
      {
        "id": "C",
        "text": "120."
      },
      {
        "id": "D",
        "text": "100."
      },
      {
        "id": "E",
        "text": "60."
      }
    ],
    "correctAnswer": "C",
    "explanation": "A palavra CLIMA possui 5 letras distintas. P(5) = 5! = 5 · 4 · 3 · 2 · 1 = 120 anagramas.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 394,
    "topic": "Análise Combinatória e Contagem",
    "statement": "Quantos anagramas distintos possui a palavra \"AGUA\" (considerando a repetição da letra A sem acento)?",
    "options": [
      {
        "id": "A",
        "text": "18."
      },
      {
        "id": "B",
        "text": "12."
      },
      {
        "id": "C",
        "text": "24."
      },
      {
        "id": "D",
        "text": "8."
      },
      {
        "id": "E",
        "text": "6."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Permutação com repetição: 4 letras no total com a letra 'A' repetida 2 vezes. P(4, 2) = 4! / 2! = 24 / 2 = 12 anagramas.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 395,
    "topic": "Análise Combinatória e Contagem",
    "statement": "Para criar senhas de acesso ao sistema de cadastro do CAR compostas por 4 dígitos numéricos distintos (escolhidos entre 0 e 9), o número de senhas possíveis é:",
    "options": [
      {
        "id": "A",
        "text": "3.024 senhas."
      },
      {
        "id": "B",
        "text": "10.000 senhas."
      },
      {
        "id": "C",
        "text": "4.536 senhas."
      },
      {
        "id": "D",
        "text": "5.040 senhas."
      },
      {
        "id": "E",
        "text": "6.480 senhas."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Arranjo de 10 tomados 4 a 4: A(10,4) = 10 · 9 · 8 · 7 = 5.040 senhas.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 396,
    "topic": "Análise Combinatória e Contagem",
    "statement": "Em um campeonato com 8 projetos de sustentabilidade concorrendo aos prêmios de 1º, 2º e 3º lugar (sem empates), de quantas maneiras distintas esses 3 primeiros lugares podem ser ocupados?",
    "options": [
      {
        "id": "A",
        "text": "512 maneiras."
      },
      {
        "id": "B",
        "text": "56 maneiras."
      },
      {
        "id": "C",
        "text": "240 maneiras."
      },
      {
        "id": "D",
        "text": "336 maneiras."
      },
      {
        "id": "E",
        "text": "120 maneiras."
      }
    ],
    "correctAnswer": "D",
    "explanation": "A ordem importa (1º, 2º e 3º): Arranjo A(8,3) = 8 · 7 · 6 = 336 maneiras.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 397,
    "topic": "Análise Combinatória e Contagem",
    "statement": "Quantas COMISSÕES de 4 membros podem ser formadas a partir de um grupo de 10 analistas ambientais?",
    "options": [
      {
        "id": "A",
        "text": "5.040 comissões."
      },
      {
        "id": "B",
        "text": "120 comissões."
      },
      {
        "id": "C",
        "text": "180 comissões."
      },
      {
        "id": "D",
        "text": "240 comissões."
      },
      {
        "id": "E",
        "text": "210 comissões."
      }
    ],
    "correctAnswer": "E",
    "explanation": "A ordem dos membros não importa: Combinação C(10,4) = (10 · 9 · 8 · 7) / (4 · 3 · 2 · 1) = 5.040 / 24 = 210 comissões.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 398,
    "topic": "Análise Combinatória e Contagem",
    "statement": "Em um restaurante universitário, um candidato pode escolher 1 tipo de salada (entre 3 opções), 1 prato principal (entre 4 opções) e 1 sobremesa (entre 3 opções). O número total de refeições completas distintas que podem ser montadas é:",
    "options": [
      {
        "id": "A",
        "text": "10."
      },
      {
        "id": "B",
        "text": "48."
      },
      {
        "id": "C",
        "text": "12."
      },
      {
        "id": "D",
        "text": "24."
      },
      {
        "id": "E",
        "text": "36."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Princípio Fundamental da Contagem: 3 · 4 · 3 = 36 opções.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 399,
    "topic": "Análise Combinatória e Contagem",
    "statement": "Quantos números pares de 3 algarismos distintos podem ser formados utilizando os dígitos {1, 2, 3, 4, 5, 6}?",
    "options": [
      {
        "id": "A",
        "text": "60 números."
      },
      {
        "id": "B",
        "text": "48 números."
      },
      {
        "id": "C",
        "text": "36 números."
      },
      {
        "id": "D",
        "text": "120 números."
      },
      {
        "id": "E",
        "text": "72 números."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Para ser par, o último dígito deve ser 2, 4 ou 6 (3 opções). Restam 5 dígitos para a primeira posição e 4 dígitos para a segunda: 5 · 4 · 3 = 60 números.",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 400,
    "topic": "Análise Combinatória e Contagem",
    "statement": "De quantas maneiras 6 pessoas podem se posicionar em uma fila indiana para entrar em um auditório?",
    "options": [
      {
        "id": "A",
        "text": "120."
      },
      {
        "id": "B",
        "text": "720."
      },
      {
        "id": "C",
        "text": "36."
      },
      {
        "id": "D",
        "text": "64."
      },
      {
        "id": "E",
        "text": "5.040."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Permutação simples: P(6) = 6! = 6 · 5 · 4 · 3 · 2 · 1 = 720 maneiras.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 401,
    "topic": "Análise Combinatória e Contagem",
    "statement": "Em uma diretoria de 7 membros, de quantas maneiras podemos escolher um Presidente, um Vice-Presidente e um Secretário (cargos distintos)?",
    "options": [
      {
        "id": "A",
        "text": "120 maneiras."
      },
      {
        "id": "B",
        "text": "210 maneiras."
      },
      {
        "id": "C",
        "text": "35 maneiras."
      },
      {
        "id": "D",
        "text": "42 maneiras."
      },
      {
        "id": "E",
        "text": "70 maneiras."
      }
    ],
    "correctAnswer": "B",
    "explanation": "A ordem importa: 7 opções para Presidente, 6 para Vice e 5 para Secretário -> 7 · 6 · 5 = 210 maneiras.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 402,
    "topic": "Análise Combinatória e Contagem",
    "statement": "O valor numérico da expressão combinatória (8! / 6!) + (5! / 4!) é igual a:",
    "options": [
      {
        "id": "A",
        "text": "61."
      },
      {
        "id": "B",
        "text": "72."
      },
      {
        "id": "C",
        "text": "56."
      },
      {
        "id": "D",
        "text": "65."
      },
      {
        "id": "E",
        "text": "48."
      }
    ],
    "correctAnswer": "A",
    "explanation": "8! / 6! = 8 · 7 = 56. 5! / 4! = 5. Soma = 56 + 5 = 61.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 403,
    "topic": "Análise Combinatória e Contagem",
    "statement": "Quantos subconjuntos de exatamente 3 elementos podem ser formados a partir de um conjunto com 7 elementos?",
    "options": [
      {
        "id": "A",
        "text": "210."
      },
      {
        "id": "B",
        "text": "42."
      },
      {
        "id": "C",
        "text": "35."
      },
      {
        "id": "D",
        "text": "128."
      },
      {
        "id": "E",
        "text": "21."
      }
    ],
    "correctAnswer": "C",
    "explanation": "C(7,3) = (7 · 6 · 5) / (3 · 2 · 1) = 210 / 6 = 35 subconjuntos.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 404,
    "topic": "Análise Combinatória e Contagem",
    "statement": "Uma prova contém 10 questões do tipo \"Verdadeiro ou Falso\". De quantas maneiras distintas um candidato pode preencher todo o gabarito dessa prova?",
    "options": [
      {
        "id": "A",
        "text": "100 maneiras."
      },
      {
        "id": "B",
        "text": "512 maneiras."
      },
      {
        "id": "C",
        "text": "20 maneiras."
      },
      {
        "id": "D",
        "text": "2.048 maneiras."
      },
      {
        "id": "E",
        "text": "1.024 maneiras."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Cada questão tem 2 opções (V ou F). Para 10 questões: 2^10 = 1.024 maneiras.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 405,
    "topic": "Análise Combinatória e Contagem",
    "statement": "Em uma sala com 8 engenheiros, todos se cumprimentam mutuamente com um aperto de mão uma única vez ao início da reunião. O número total de apertos de mão trocados é:",
    "options": [
      {
        "id": "A",
        "text": "24 apertos de mão."
      },
      {
        "id": "B",
        "text": "32 apertos de mão."
      },
      {
        "id": "C",
        "text": "64 apertos de mão."
      },
      {
        "id": "D",
        "text": "56 apertos de mão."
      },
      {
        "id": "E",
        "text": "28 apertos de mão."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Cada aperto de mão envolve 2 pessoas: C(8,2) = (8 · 7) / 2 = 28 apertos de mão.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 406,
    "topic": "Probabilidade Clássica e Condicional",
    "statement": "Ao lançar um dado comum honesto de 6 faces numeradas de 1 a 6, qual é a PROBABILIDADE de se obter um número PRIMO?",
    "options": [
      {
        "id": "A",
        "text": "1/3."
      },
      {
        "id": "B",
        "text": "1/6."
      },
      {
        "id": "C",
        "text": "2/3."
      },
      {
        "id": "D",
        "text": "1/2 (50%)."
      },
      {
        "id": "E",
        "text": "5/6."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Números primos entre 1 e 6: {2, 3, 5} (3 casos favoráveis). Espaço amostral: 6 casos. Probabilidade = 3/6 = 1/2 = 50%. (Lembrando que 1 não é primo).",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 407,
    "topic": "Probabilidade Clássica e Condicional",
    "statement": "Em uma urna há 12 bolas azuis, 8 bolas verdes e 10 bolas vermelhas idênticas. Retirando-se ao acaso uma única bola dessa urna, a probabilidade de ela ser VERDE é:",
    "options": [
      {
        "id": "A",
        "text": "4/15 (aproximadamente 26,7%)."
      },
      {
        "id": "B",
        "text": "1/3."
      },
      {
        "id": "C",
        "text": "1/4."
      },
      {
        "id": "D",
        "text": "8/20."
      },
      {
        "id": "E",
        "text": "2/5."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Total de bolas = 12 + 8 + 10 = 30 bolas. Bolas verdes = 8. P = 8 / 30 = 4 / 15.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 408,
    "topic": "Probabilidade Clássica e Condicional",
    "statement": "Ao lançar dois dados perfeitos simultaneamente, qual é a probabilidade de a SOMA dos números obtidos ser igual a 7?",
    "options": [
      {
        "id": "A",
        "text": "7/36."
      },
      {
        "id": "B",
        "text": "1/4."
      },
      {
        "id": "C",
        "text": "1/12."
      },
      {
        "id": "D",
        "text": "1/6 (aproximadamente 16,7%)."
      },
      {
        "id": "E",
        "text": "5/36."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Espaço amostral = 6 · 6 = 36 pares. Casos cuja soma é 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6 pares favoráveis. P = 6 / 36 = 1/6.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 409,
    "topic": "Probabilidade Clássica e Condicional",
    "statement": "Em um lote de 100 sensores ambientais, sabe-se que 6 são defeituosos. Retirando-se aleatoriamente 2 sensores sucessivamente SEM REPOSIÇÃO, a probabilidade de AMBOS serem defeituosos é:",
    "options": [
      {
        "id": "A",
        "text": "(6/100) · (5/99) = 1/330."
      },
      {
        "id": "B",
        "text": "(6/100) · (6/100) = 9/2500."
      },
      {
        "id": "C",
        "text": "5/99."
      },
      {
        "id": "D",
        "text": "12/100."
      },
      {
        "id": "E",
        "text": "6/100."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Probabilidade condicional sem reposição: 1º defeituoso = 6/100; 2º defeituoso = 5/99. P = (6 · 5) / (100 · 99) = 30 / 9.900 = 1 / 330.",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 410,
    "topic": "Probabilidade Clássica e Condicional",
    "statement": "Dois eventos independentes A e B possuem probabilidades P(A) = 0,40 e P(B) = 0,50. A probabilidade da INTERSEÇÃO P(A ∩ B) (ambos ocorrerem simultaneamente) é:",
    "options": [
      {
        "id": "A",
        "text": "0,05."
      },
      {
        "id": "B",
        "text": "0,10."
      },
      {
        "id": "C",
        "text": "0,20 (20%)."
      },
      {
        "id": "D",
        "text": "0,90."
      },
      {
        "id": "E",
        "text": "0,45."
      }
    ],
    "correctAnswer": "C",
    "explanation": "Para eventos independentes: P(A ∩ B) = P(A) · P(B) = 0,40 · 0,50 = 0,20 = 20%.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 411,
    "topic": "Probabilidade Clássica e Condicional",
    "statement": "Se P(A) = 0,60, P(B) = 0,50 e P(A ∩ B) = 0,30, a probabilidade da UNIÃO P(A ∪ B) (ocorrer A ou B) é:",
    "options": [
      {
        "id": "A",
        "text": "0,65."
      },
      {
        "id": "B",
        "text": "0,80 (80%)."
      },
      {
        "id": "C",
        "text": "0,90."
      },
      {
        "id": "D",
        "text": "1,10."
      },
      {
        "id": "E",
        "text": "0,70."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Regra da adição: P(A ∪ B) = P(A) + P(B) - P(A ∩ B) = 0,60 + 0,50 - 0,30 = 0,80 = 80%.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 412,
    "topic": "Probabilidade Clássica e Condicional",
    "statement": "Ao retirar uma carta aleatória de um baralho tradicional completo de 52 cartas, qual é a probabilidade de a carta ser um ÁS ou uma carta de COPAS?",
    "options": [
      {
        "id": "A",
        "text": "4/52 = 1/13."
      },
      {
        "id": "B",
        "text": "1/52."
      },
      {
        "id": "C",
        "text": "16/52 = 4/13."
      },
      {
        "id": "D",
        "text": "13/52 = 1/4."
      },
      {
        "id": "E",
        "text": "17/52."
      }
    ],
    "correctAnswer": "C",
    "explanation": "Há 4 ases e 13 cartas de copas, sendo 1 ás de copas comum a ambos. P = (4 + 13 - 1) / 52 = 16 / 52 = 4 / 13.",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 413,
    "topic": "Probabilidade Clássica e Condicional",
    "statement": "Um casal planeja ter exatamente 3 filhos. Considerando que a probabilidade de nascer menino ou menina é de 50% para cada gestação, qual é a probabilidade de o casal ter EXATAMENTE 2 MENINAS e 1 MENINO?",
    "options": [
      {
        "id": "A",
        "text": "3/8 (37,5%)."
      },
      {
        "id": "B",
        "text": "1/2 (50%)."
      },
      {
        "id": "C",
        "text": "5/8 (62,5%)."
      },
      {
        "id": "D",
        "text": "1/8 (12,5%)."
      },
      {
        "id": "E",
        "text": "1/4 (25%)."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Espaço amostral = 2³ = 8 sequências. Casos favoráveis com 2 meninas (M, M, H): (M,M,H), (M,H,M), (H,M,M) = 3 casos. P = 3/8 = 37,5%.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 414,
    "topic": "Probabilidade Clássica e Condicional",
    "statement": "A probabilidade de um candidato ser aprovado na prova objetiva é de 70% (0,70) e a de ser aprovado na prova de títulos é de 80% (0,80). Se essas etapas são independentes, qual a probabilidade de ele ser aprovado em AMBAS as etapas?",
    "options": [
      {
        "id": "A",
        "text": "50%."
      },
      {
        "id": "B",
        "text": "65%."
      },
      {
        "id": "C",
        "text": "60%."
      },
      {
        "id": "D",
        "text": "56% (0,56)."
      },
      {
        "id": "E",
        "text": "75%."
      }
    ],
    "correctAnswer": "D",
    "explanation": "P(A e B) = 0,70 · 0,80 = 0,56 = 56%.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 415,
    "topic": "Probabilidade Clássica e Condicional",
    "statement": "Ao lançar uma moeda honesta 4 vezes consecutivas, a probabilidade de se obter \"COROA\" em TODOS os 4 lançamentos é de:",
    "options": [
      {
        "id": "A",
        "text": "1/4."
      },
      {
        "id": "B",
        "text": "1/8."
      },
      {
        "id": "C",
        "text": "1/16 (6,25%)."
      },
      {
        "id": "D",
        "text": "1/2."
      },
      {
        "id": "E",
        "text": "1/32."
      }
    ],
    "correctAnswer": "C",
    "explanation": "P = (1/2) · (1/2) · (1/2) · (1/2) = (1/2)⁴ = 1/16 = 6,25%.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 416,
    "topic": "Probabilidade Clássica e Condicional",
    "statement": "A probabilidade de NÃO chover em um determinado dia é de 35%. A probabilidade de CHOVER nesse dia (evento complementar) é de:",
    "options": [
      {
        "id": "A",
        "text": "65%."
      },
      {
        "id": "B",
        "text": "70%."
      },
      {
        "id": "C",
        "text": "80%."
      },
      {
        "id": "D",
        "text": "50%."
      },
      {
        "id": "E",
        "text": "35%."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Eventos complementares somam 100%: P(Chuva) = 100% - 35% = 65%.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 417,
    "topic": "Probabilidade Clássica e Condicional",
    "statement": "Em um grupo de 50 animais resgatados, 30 são mamíferos e 20 são aves. Sabe-se que 12 dos mamíferos e 8 das aves são fêmeas. Escolhendo-se um animal ao acaso e sabendo previamente que ele é MAMÍFERO, qual a probabilidade condicional de ser FÊMEA?",
    "options": [
      {
        "id": "A",
        "text": "20/50 = 40%."
      },
      {
        "id": "B",
        "text": "12/30 = 2/5 (40%)."
      },
      {
        "id": "C",
        "text": "12/20 = 60%."
      },
      {
        "id": "D",
        "text": "12/50 = 24%."
      },
      {
        "id": "E",
        "text": "8/20 = 40%."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Probabilidade condicional P(Fêmea | Mamífero) = Fêmeas mamíferas / Total de mamíferos = 12 / 30 = 2/5 = 40%.",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 418,
    "topic": "Probabilidade Clássica e Condicional",
    "statement": "Se retirarmos simultaneamente 2 cartas de um baralho de 52 cartas, o número total de combinações possíveis de pares de cartas no espaço amostral é:",
    "options": [
      {
        "id": "A",
        "text": "104."
      },
      {
        "id": "B",
        "text": "52 · 51 = 2.652."
      },
      {
        "id": "C",
        "text": "676."
      },
      {
        "id": "D",
        "text": "C(52,2) = 1.326."
      },
      {
        "id": "E",
        "text": "52 · 52 = 2.704."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Combinação de 52 cartas 2 a 2: C(52,2) = (52 · 51) / 2 = 1.326 pares possíveis.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 419,
    "topic": "Probabilidade Clássica e Condicional",
    "statement": "Um teste rápido de campo para detecção de coliformes fecais tem sensibilidade de 95% (detecta a contaminação quando ela existe) e especificidade de 90% (dá negativo quando a água está limpa). Se uma amostra contaminada for testada, a probabilidade de o teste falhar e dar um resultado FALSO NEGATIVO é de:",
    "options": [
      {
        "id": "A",
        "text": "0%."
      },
      {
        "id": "B",
        "text": "95%."
      },
      {
        "id": "C",
        "text": "10% (0,10)."
      },
      {
        "id": "D",
        "text": "5% (0,05)."
      },
      {
        "id": "E",
        "text": "2,5%."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Falso Negativo é o complementar da Sensibilidade: 100% - 95% = 5%. (Falso Positivo é o complementar da Especificidade: 100% - 90% = 10%).",
    "difficulty": "Médio",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 420,
    "topic": "Probabilidade Clássica e Condicional",
    "statement": "Ao girar uma roleta dividida em 8 setores circulares iguais numerados de 1 a 8, qual a probabilidade de o ponteiro parar em um número MAIOR QUE 5?",
    "options": [
      {
        "id": "A",
        "text": "1/8."
      },
      {
        "id": "B",
        "text": "3/8 (37,5%)."
      },
      {
        "id": "C",
        "text": "2/8 = 1/4."
      },
      {
        "id": "D",
        "text": "5/8."
      },
      {
        "id": "E",
        "text": "4/8 = 1/2."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Números maiores que 5: {6, 7, 8} (3 casos favoráveis). Espaço amostral = 8. P = 3/8 = 37,5%.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 421,
    "topic": "Estatística Descritiva (Média, Mediana e Moda)",
    "statement": "Em cinco coletas consecutivas em um rio, os valores de turbidez medidos (em uT) foram: 12, 15, 18, 15 e 20. A MÉDIA ARITMÉTICA e a MODA desse conjunto de dados são, respectivamente:",
    "options": [
      {
        "id": "A",
        "text": "Média = 15 uT e Moda = 18 uT."
      },
      {
        "id": "B",
        "text": "Média = 16 uT e Moda = 15 uT."
      },
      {
        "id": "C",
        "text": "Média = 16 uT e Moda = 20 uT."
      },
      {
        "id": "D",
        "text": "Média = 15,5 uT e Moda = 12 uT."
      },
      {
        "id": "E",
        "text": "Média = 18 uT e Moda = 15 uT."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Média = (12 + 15 + 18 + 15 + 20) / 5 = 80 / 5 = 16 uT. Moda = valor mais frequente = 15 uT.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 422,
    "topic": "Estatística Descritiva (Média, Mediana e Moda)",
    "statement": "Os teores de oxigênio dissolvido (OD em mg/L) registrados em sete pontos foram: 4,2; 5,0; 5,8; 6,1; 6,5; 7,0; 7,4. A MEDIANA desse conjunto ordenado de dados é:",
    "options": [
      {
        "id": "A",
        "text": "7,0 mg/L."
      },
      {
        "id": "B",
        "text": "5,8 mg/L."
      },
      {
        "id": "C",
        "text": "6,5 mg/L."
      },
      {
        "id": "D",
        "text": "6,1 mg/L."
      },
      {
        "id": "E",
        "text": "6,0 mg/L."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Para 7 elementos em ordem crescente, a mediana é o termo central (4º termo): 6,1 mg/L.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 423,
    "topic": "Estatística Descritiva (Média, Mediana e Moda)",
    "statement": "Considere as seis medições de pH de um efluente: 6,0; 6,4; 6,8; 7,2; 7,6; 8,0. A MEDIANA dessa amostra com número par de observações é dada pela média aritmética dos dois valores centrais, resultando em:",
    "options": [
      {
        "id": "A",
        "text": "7,1."
      },
      {
        "id": "B",
        "text": "6,8."
      },
      {
        "id": "C",
        "text": "7,0."
      },
      {
        "id": "D",
        "text": "7,2."
      },
      {
        "id": "E",
        "text": "6,9."
      }
    ],
    "correctAnswer": "C",
    "explanation": "Valores centrais (3º e 4º termos): 6,8 e 7,2. Mediana = (6,8 + 7,2) / 2 = 14,0 / 2 = 7,0.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 424,
    "topic": "Estatística Descritiva (Média, Mediana e Moda)",
    "statement": "A nota final de um candidato é calculada pela média ponderada de três provas: Prova 1 (peso 2, nota 7,0), Prova 2 (peso 3, nota 8,0) e Prova 3 (peso 5, nota 9,0). A média ponderada final do candidato foi de:",
    "options": [
      {
        "id": "A",
        "text": "8,0."
      },
      {
        "id": "B",
        "text": "8,7."
      },
      {
        "id": "C",
        "text": "8,1."
      },
      {
        "id": "D",
        "text": "8,3."
      },
      {
        "id": "E",
        "text": "8,5."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Média ponderada = (7,0 · 2 + 8,0 · 3 + 9,0 · 5) / (2 + 3 + 5) = (14 + 24 + 45) / 10 = 83 / 10 = 8,3.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 425,
    "topic": "Estatística Descritiva (Média, Mediana e Moda)",
    "statement": "O DESVIO PADRÃO de um conjunto de dados estatísticos mede:",
    "options": [
      {
        "id": "A",
        "text": "O valor mais frequente na distribuição amostral."
      },
      {
        "id": "B",
        "text": "A soma de todos os números dividida por dois."
      },
      {
        "id": "C",
        "text": "O grau de dispersão ou variabilidade dos valores em torno da média aritmética (raiz quadrada da variância)."
      },
      {
        "id": "D",
        "text": "A probabilidade de ocorrência do evento nulo."
      },
      {
        "id": "E",
        "text": "O valor máximo menos o valor mínimo exclusivamente."
      }
    ],
    "correctAnswer": "C",
    "explanation": "O desvio padrão (σ ou s) é a raiz quadrada da variância e indica o quanto os dados estão dispersos em torno da média.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 426,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "Um reservatório de água de formato CILÍNDRICO circular reto possui raio da base igual a 3 metros e altura igual a 4 metros. Adotando π = 3,14, o VOLUME desse reservatório em METROS CÚBICOS e em LITROS é de:",
    "options": [
      {
        "id": "A",
        "text": "226,08 m³ (226.080 litros)."
      },
      {
        "id": "B",
        "text": "75,36 m³ (75.360 litros)."
      },
      {
        "id": "C",
        "text": "113,04 m³ (113.040 litros)."
      },
      {
        "id": "D",
        "text": "37,68 m³ (37.680 litros)."
      },
      {
        "id": "E",
        "text": "150,72 m³ (150.720 litros)."
      }
    ],
    "correctAnswer": "C",
    "explanation": "Volume do cilindro: V = π · r² · h = 3,14 · (3)² · 4 = 3,14 · 9 · 4 = 3,14 · 36 = 113,04 m³. Como 1 m³ = 1.000 L -> 113.040 litros.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 427,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "Uma lagoa de estabilização retangular possui comprimento de 100 metros, largura de 40 metros e profundidade útil de 2,5 metros. O volume total de efluente armazenado nessa lagoa é de:",
    "options": [
      {
        "id": "A",
        "text": "10.000 m³."
      },
      {
        "id": "B",
        "text": "8.000 m³."
      },
      {
        "id": "C",
        "text": "12.500 m³."
      },
      {
        "id": "D",
        "text": "4.000 m³."
      },
      {
        "id": "E",
        "text": "25.000 m³."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Volume do paralelepípedo: V = Comprimento · Largura · Profundidade = 100 · 40 · 2,5 = 4.000 · 2,5 = 10.000 m³.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 428,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "Um canal de drenagem possui seção transversal em formato de TRAPÉZIO ISÓSCELES com base maior B = 6 metros, base menor b = 4 metros e altura h = 2 metros. A ÁREA da seção transversal desse canal é de:",
    "options": [
      {
        "id": "A",
        "text": "16 m²."
      },
      {
        "id": "B",
        "text": "20 m²."
      },
      {
        "id": "C",
        "text": "10 m²."
      },
      {
        "id": "D",
        "text": "12 m²."
      },
      {
        "id": "E",
        "text": "8 m²."
      }
    ],
    "correctAnswer": "C",
    "explanation": "Área do trapézio = [(B + b) · h] / 2 = [(6 + 4) · 2] / 2 = (10 · 2) / 2 = 10 m².",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 429,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "Uma vazão contínua de 50 litros por segundo (50 L/s) equivale, em METROS CÚBICOS POR HORA (m³/h), a:",
    "options": [
      {
        "id": "A",
        "text": "120 m³/h."
      },
      {
        "id": "B",
        "text": "180 m³/h."
      },
      {
        "id": "C",
        "text": "300 m³/h."
      },
      {
        "id": "D",
        "text": "50 m³/h."
      },
      {
        "id": "E",
        "text": "3.000 m³/h."
      }
    ],
    "correctAnswer": "B",
    "explanation": "1 hora = 3.600 segundos. Em 1 hora: 50 L/s · 3.600 s = 180.000 litros/h. Como 1.000 L = 1 m³ -> 180.000 / 1.000 = 180 m³/h.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 430,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "Um terreno retangular destinado à construção de uma estação elevatória mede 50 metros de comprimento por 30 metros de largura. Deseja-se cercar todo o perímetro desse terreno com 4 voltas de arame farpado. Quantos METROS de arame serão necessários?",
    "options": [
      {
        "id": "A",
        "text": "600 metros."
      },
      {
        "id": "B",
        "text": "320 metros."
      },
      {
        "id": "C",
        "text": "160 metros."
      },
      {
        "id": "D",
        "text": "640 metros."
      },
      {
        "id": "E",
        "text": "480 metros."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Perímetro = 2 · (50 + 30) = 2 · 80 = 160 metros. Com 4 voltas de arame: 160 · 4 = 640 metros.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 431,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "A área de um terreno circular com raio R = 20 metros (adotando π = 3,14) é de:",
    "options": [
      {
        "id": "A",
        "text": "400 m²."
      },
      {
        "id": "B",
        "text": "1.256 m²."
      },
      {
        "id": "C",
        "text": "628 m²."
      },
      {
        "id": "D",
        "text": "314 m²."
      },
      {
        "id": "E",
        "text": "2.512 m²."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Área do círculo: A = π · r² = 3,14 · (20)² = 3,14 · 400 = 1.256 m².",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 432,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "Em um triângulo retângulo, os catetos medem 9 metros e 12 metros. Pelo Teorema de Pitágoras, o comprimento da HIPOTENUSA é de:",
    "options": [
      {
        "id": "A",
        "text": "16 metros."
      },
      {
        "id": "B",
        "text": "14 metros."
      },
      {
        "id": "C",
        "text": "15 metros."
      },
      {
        "id": "D",
        "text": "21 metros."
      },
      {
        "id": "E",
        "text": "18 metros."
      }
    ],
    "correctAnswer": "C",
    "explanation": "a² = b² + c² = 9² + 12² = 81 + 144 = 225 -> a = √225 = 15 metros.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 433,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "Uma área de 2,5 HECTARES (ha) equivale, em METROS QUADRADOS (m²), a:",
    "options": [
      {
        "id": "A",
        "text": "2.500 m²."
      },
      {
        "id": "B",
        "text": "250 m²."
      },
      {
        "id": "C",
        "text": "250.000 m²."
      },
      {
        "id": "D",
        "text": "25.000 m²."
      },
      {
        "id": "E",
        "text": "50.000 m²."
      }
    ],
    "correctAnswer": "D",
    "explanation": "1 hectare (ha) = 10.000 m². Logo, 2,5 ha = 2,5 · 10.000 = 25.000 m².",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 434,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "A concentração de um poluente na água é de 15 ppm (partes por milhão). Considerando a densidade da água igual a 1,0 g/cm³, essa concentração expressa em MILIGRAMAS POR LITRO (mg/L) equivale a:",
    "options": [
      {
        "id": "A",
        "text": "150 mg/L."
      },
      {
        "id": "B",
        "text": "1.500 mg/L."
      },
      {
        "id": "C",
        "text": "1,5 mg/L."
      },
      {
        "id": "D",
        "text": "0,15 mg/L."
      },
      {
        "id": "E",
        "text": "15 mg/L."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Em soluções aquosas diluídas (onde 1 L de água tem massa aproximada de 1 kg = 1.000.000 mg), 1 ppm = 1 mg/L. Logo, 15 ppm = 15 mg/L.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 435,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "O primeiro termo de uma Progressão Aritmética (P.A.) é a1 = 4 e a razão é r = 3. O DÉCIMO TERMO (a10) dessa progressão é:",
    "options": [
      {
        "id": "A",
        "text": "30."
      },
      {
        "id": "B",
        "text": "31."
      },
      {
        "id": "C",
        "text": "28."
      },
      {
        "id": "D",
        "text": "33."
      },
      {
        "id": "E",
        "text": "34."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Fórmula do termo geral da P.A.: an = a1 + (n - 1) · r -> a10 = 4 + (10 - 1) · 3 = 4 + 9 · 3 = 4 + 27 = 31.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 436,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "A soma dos 10 primeiros termos da Progressão Aritmética (2, 5, 8, 11, ...), onde a1 = 2, r = 3 e a10 = 29, é igual a:",
    "options": [
      {
        "id": "A",
        "text": "165."
      },
      {
        "id": "B",
        "text": "155."
      },
      {
        "id": "C",
        "text": "160."
      },
      {
        "id": "D",
        "text": "145."
      },
      {
        "id": "E",
        "text": "150."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Soma da P.A.: Sn = [(a1 + an) · n] / 2 = [(2 + 29) · 10] / 2 = (31 · 10) / 2 = 310 / 2 = 155.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 437,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "O primeiro termo de uma Progressão Geométrica (P.G.) é a1 = 3 e a razão é q = 2. O QUINTO TERMO (a5) dessa progressão é:",
    "options": [
      {
        "id": "A",
        "text": "96."
      },
      {
        "id": "B",
        "text": "24."
      },
      {
        "id": "C",
        "text": "64."
      },
      {
        "id": "D",
        "text": "48."
      },
      {
        "id": "E",
        "text": "32."
      }
    ],
    "correctAnswer": "D",
    "explanation": "Termo geral da P.G.: an = a1 · q^(n-1) -> a5 = 3 · 2^(5-1) = 3 · 2⁴ = 3 · 16 = 48.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 438,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "As raízes da equação do segundo grau x² - 7x + 12 = 0 são:",
    "options": [
      {
        "id": "A",
        "text": "x1 = 3 e x2 = 4."
      },
      {
        "id": "B",
        "text": "x1 = -3 e x2 = -4."
      },
      {
        "id": "C",
        "text": "x1 = -2 e x2 = -6."
      },
      {
        "id": "D",
        "text": "x1 = 1 e x2 = 12."
      },
      {
        "id": "E",
        "text": "x1 = 2 e x2 = 6."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Soma = 7 e Produto = 12 -> raízes 3 e 4 (pois 3 + 4 = 7 e 3 · 4 = 12). Pela fórmula de Bhaskara: Δ = 49 - 48 = 1 -> x = (7 ± 1) / 2 -> x = 4 ou x = 3.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 439,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "O vértice da parábola correspondente à função quadrática f(x) = x² - 6x + 5 possui coordenadas (Xv, Yv) iguais a:",
    "options": [
      {
        "id": "A",
        "text": "(6, 5)."
      },
      {
        "id": "B",
        "text": "(-3, -4)."
      },
      {
        "id": "C",
        "text": "(3, -4)."
      },
      {
        "id": "D",
        "text": "(2, -3)."
      },
      {
        "id": "E",
        "text": "(3, 4)."
      }
    ],
    "correctAnswer": "C",
    "explanation": "Xv = -b / (2a) = 6 / 2 = 3. Yv = f(3) = 3² - 6(3) + 5 = 9 - 18 + 5 = -4. Vértice = (3, -4).",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 440,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "A velocidade de um veículo em uma rodovia é de 90 km/h. Essa velocidade convertida para METROS POR SEGUNDO (m/s) é de:",
    "options": [
      {
        "id": "A",
        "text": "25 m/s."
      },
      {
        "id": "B",
        "text": "30 m/s."
      },
      {
        "id": "C",
        "text": "15 m/s."
      },
      {
        "id": "D",
        "text": "32,4 m/s."
      },
      {
        "id": "E",
        "text": "20 m/s."
      }
    ],
    "correctAnswer": "A",
    "explanation": "Para converter de km/h para m/s, divide-se por 3,6: 90 / 3,6 = 25 m/s.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 441,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "Um reservatório cúbico de concreto possui aresta interna medindo 2 metros. A capacidade TOTAL de armazenamento desse reservatório em LITROS é de:",
    "options": [
      {
        "id": "A",
        "text": "6.000 litros."
      },
      {
        "id": "B",
        "text": "4.000 litros."
      },
      {
        "id": "C",
        "text": "16.000 litros."
      },
      {
        "id": "D",
        "text": "2.000 litros."
      },
      {
        "id": "E",
        "text": "8.000 litros."
      }
    ],
    "correctAnswer": "E",
    "explanation": "Volume do cubo = a³ = 2³ = 8 m³. Como 1 m³ = 1.000 L -> 8 · 1.000 = 8.000 litros.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 442,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "A densidade de um corpo que possui massa de 450 gramas e ocupa um volume de 300 cm³ é igual a:",
    "options": [
      {
        "id": "A",
        "text": "2,0 g/cm³."
      },
      {
        "id": "B",
        "text": "1,5 g/cm³."
      },
      {
        "id": "C",
        "text": "0,67 g/cm³."
      },
      {
        "id": "D",
        "text": "1,2 g/cm³."
      },
      {
        "id": "E",
        "text": "1,35 g/cm³."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Densidade d = massa / volume = 450 / 300 = 1,5 g/cm³.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 443,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "Resolvendo o sistema de equações lineares de primeiro grau: { 2x + y = 14 ; x - y = 1 }, os valores de x e y são, respectivamente:",
    "options": [
      {
        "id": "A",
        "text": "x = 4 e y = 6."
      },
      {
        "id": "B",
        "text": "x = 5 e y = 4."
      },
      {
        "id": "C",
        "text": "x = 6 e y = 2."
      },
      {
        "id": "D",
        "text": "x = 7 e y = 0."
      },
      {
        "id": "E",
        "text": "x = 5 e y = 3."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Somando as duas equações: (2x + y) + (x - y) = 14 + 1 -> 3x = 15 -> x = 5. Substituindo: 5 - y = 1 -> y = 4.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 444,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "O valor numérico de Logaritmo de 1.000 na base 10 (log10 1000) é igual a:",
    "options": [
      {
        "id": "A",
        "text": "3."
      },
      {
        "id": "B",
        "text": "2."
      },
      {
        "id": "C",
        "text": "100."
      },
      {
        "id": "D",
        "text": "10."
      },
      {
        "id": "E",
        "text": "4."
      }
    ],
    "correctAnswer": "A",
    "explanation": "log10 (1000) = x -> 10^x = 1000 = 10³ -> x = 3.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 445,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "Em um triângulo equilátero com lados medindo 6 cm, a sua ALTURA h é dada por (L√3)/2, resultando em:",
    "options": [
      {
        "id": "A",
        "text": "3 cm."
      },
      {
        "id": "B",
        "text": "3√3 cm (aproximadamente 5,2 cm)."
      },
      {
        "id": "C",
        "text": "4,5 cm."
      },
      {
        "id": "D",
        "text": "6√3 cm."
      },
      {
        "id": "E",
        "text": "2√3 cm."
      }
    ],
    "correctAnswer": "B",
    "explanation": "h = (6 · √3) / 2 = 3√3 cm.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 446,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "Um prisma reto de base triangular possui área da base Ab = 15 m² e altura h = 8 metros. O volume desse prisma é de:",
    "options": [
      {
        "id": "A",
        "text": "80 m³."
      },
      {
        "id": "B",
        "text": "120 m³."
      },
      {
        "id": "C",
        "text": "60 m³."
      },
      {
        "id": "D",
        "text": "40 m³."
      },
      {
        "id": "E",
        "text": "240 m³."
      }
    ],
    "correctAnswer": "B",
    "explanation": "Volume do prisma = Área da base · Altura = 15 · 8 = 120 m³.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 447,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "O valor da hipotenusa de um triângulo retângulo isósceles cujos catetos medem 4 cm cada um é:",
    "options": [
      {
        "id": "A",
        "text": "4 cm."
      },
      {
        "id": "B",
        "text": "6 cm."
      },
      {
        "id": "C",
        "text": "8 cm."
      },
      {
        "id": "D",
        "text": "4√2 cm (aproximadamente 5,65 cm)."
      },
      {
        "id": "E",
        "text": "2√2 cm."
      }
    ],
    "correctAnswer": "D",
    "explanation": "h² = 4² + 4² = 16 + 16 = 32 -> h = √32 = √(16 · 2) = 4√2 cm.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 448,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "A conversão de uma pressão manométrica de 3 atmosferas (atm) para bar (sabendo que 1 atm ≈ 1,013 bar) resulta em aproximadamente:",
    "options": [
      {
        "id": "A",
        "text": "3,000 bar."
      },
      {
        "id": "B",
        "text": "3,039 bar."
      },
      {
        "id": "C",
        "text": "0,3039 bar."
      },
      {
        "id": "D",
        "text": "30,39 bar."
      },
      {
        "id": "E",
        "text": "1,500 bar."
      }
    ],
    "correctAnswer": "B",
    "explanation": "3 · 1,01325 = 3,03975 ≈ 3,039 bar.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 449,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "A soma dos ângulos internos de qualquer TRIÂNGULO plano no espaço euclidiano é sempre igual a:",
    "options": [
      {
        "id": "A",
        "text": "360 graus."
      },
      {
        "id": "B",
        "text": "90 graus."
      },
      {
        "id": "C",
        "text": "540 graus."
      },
      {
        "id": "D",
        "text": "180 graus."
      },
      {
        "id": "E",
        "text": "270 graus."
      }
    ],
    "correctAnswer": "D",
    "explanation": "A soma dos ângulos internos de um triângulo é constante e igual a 180º (ou π radianos).",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  },
  {
    "id": 450,
    "topic": "Geometria Plana, Espacial e Conversão de Unidades",
    "statement": "A diagonal d de um quadrado de lado L = 10 metros é dada por L√2, totalizando aproximadamente:",
    "options": [
      {
        "id": "A",
        "text": "15,50 metros."
      },
      {
        "id": "B",
        "text": "10,00 metros."
      },
      {
        "id": "C",
        "text": "14,14 metros."
      },
      {
        "id": "D",
        "text": "12,25 metros."
      },
      {
        "id": "E",
        "text": "20,00 metros."
      }
    ],
    "correctAnswer": "C",
    "explanation": "d = L√2 = 10 · 1,4142 = 14,14 metros.",
    "difficulty": "Fácil",
    "year": 2024,
    "subject": "matematica",
    "banca": "FAFIPA / Concurso Público"
  }
];
