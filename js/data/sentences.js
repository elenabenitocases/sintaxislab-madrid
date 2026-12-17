// Banco curado de oraciones analizadas según la NGLE y el GTG (RAE - ASALE)
// Organizado por niveles del currículo LOMLOE de la Comunidad de Madrid (1.º ESO a 2.º Bachillerato PAU)

export const CURATED_SENTENCES = [
  // ======================== 1.º ESO ========================
  {
    id: '1eso-01',
    level: '1eso',
    criteria: ['CE 9.2', 'CE 9.3'],
    type: 'simple',
    subtype: 'Enunciativa afirmativa · Predicativa activa transitiva',
    focus: ['Sujeto', 'CD', 'CCT'],
    sentence: 'Los estudiantes leyeron una novela ayer.',
    summary:
      'Oración simple predicativa transitiva con sujeto expreso (GN), complemento directo argumental (GN) y complemento circunstancial de tiempo adjunto (GAdv).',
    omittedSubject: null,
    isImpersonal: false,
    verbs: ['leyeron'],
    subjectText: 'Los estudiantes',
    predicateType: 'Predicado Verbal (PV)',
    practiceSteps: [
      {
        fragment: 'Los estudiantes',
        expectedCategory: 'GN',
        expectedFunction: 'Sujeto',
        hints: [
          'Fíjate en qué grupo concuerda en número y persona con el verbo «leyeron».',
          'Prueba de concordancia: si cambias «Los estudiantes» por «El estudiante», el verbo debe pasar a «leyó».',
          'Su núcleo es el sustantivo «estudiantes» precedido del determinante «Los».'
        ],
        explanation:
          '«Los estudiantes» es un Grupo Nominal (GN) que desempeña la función de Sujeto (concuerda en 3.ª pers. pl. con «leyeron»).'
      },
      {
        fragment: 'una novela',
        expectedCategory: 'GN',
        expectedFunction: 'CD',
        hints: [
          'El verbo «leer» exige un argumento que indique qué se lee.',
          'Prueba de sustitución: puedes reemplazarlo por el pronombre átono «la» («Los estudiantes LA leyeron ayer»).',
          'En pasiva pasa a sujeto paciente: «Una novela fue leída por los estudiantes».'
        ],
        explanation:
          '«una novela» es un GN con función de Complemento Directo (CD), argumento seleccionado por el verbo transitivo «leyeron».'
      },
      {
        fragment: 'ayer',
        expectedCategory: 'GAdv',
        expectedFunction: 'CC',
        hints: [
          'Aporta una circunstancia opcional que puedes eliminar sin que la oración sea agramatical.',
          'Indica el tiempo en que ocurre la acción y su núcleo es una palabra invariable.',
          'Es un adverbio de tiempo que forma un Grupo Adverbial (GAdv).'
        ],
        explanation:
          '«ayer» es un Grupo Adverbial (GAdv) que funciona como Complemento Circunstancial de Tiempo (CCT), un adjunto no exigido por el verbo.'
      }
    ],
    tree: {
      role: 'Oración Simple',
      category: 'O · Enunciativa · Predicativa transitiva',
      traditional: 'Oración simple predicativa activa transitiva',
      ngleNote: 'El verbo «leer» selecciona dos argumentos (Sujeto y CD) y admite un adjunto temporal («ayer»).',
      children: [
        {
          role: 'Sujeto (Arg.)',
          category: 'GN',
          traditional: 'SN',
          ngleNote: 'Prueba de concordancia: «El estudiante leyó una novela ayer».',
          children: [
            { word: 'Los', morph: 'Det. art. masc. pl.', role: 'Det', category: 'Det' },
            { word: 'estudiantes', morph: 'Sust. común pl.', role: 'N', category: 'Sust' }
          ]
        },
        {
          role: 'Predicado Verbal (PV)',
          category: 'GV',
          traditional: 'SV',
          children: [
            { word: 'leyeron', morph: 'V · 3.ª pl. pret. perf. simple ind.', role: 'N', category: 'V' },
            {
              role: 'CD (Arg.)',
              category: 'GN',
              traditional: 'SN',
              ngleNote: 'Pronominalización: «La leyeron ayer». Pasiva: «Una novela fue leída».',
              children: [
                { word: 'una', morph: 'Det. indef. fem. sg.', role: 'Det', category: 'Det' },
                { word: 'novela', morph: 'Sust. fem. sg.', role: 'N', category: 'Sust' }
              ]
            },
            {
              role: 'CCT (Adj.)',
              category: 'GAdv',
              traditional: 'SAdv',
              ngleNote: 'Adjunto temporal móvil y suprimible.',
              children: [{ word: 'ayer', morph: 'Adv. de tiempo', role: 'N', category: 'Adv' }]
            }
          ]
        }
      ]
    }
  },

  {
    id: '1eso-02',
    level: '1eso',
    criteria: ['CE 9.2', 'CE 9.3'],
    type: 'simple',
    subtype: 'Enunciativa afirmativa · Copulativa (Atributiva)',
    focus: ['Atributo', 'CN', 'Predicado Nominal'],
    sentence: 'La hermana de Lucía parece muy contenta.',
    summary:
      'Oración simple copulativa con predicado nominal: verbo copulativo «parece» y atributo (GAdj) sustituible por «lo». Incluye un GPrep como CN dentro del sujeto.',
    omittedSubject: null,
    isImpersonal: false,
    verbs: ['parece'],
    subjectText: 'La hermana de Lucía',
    predicateType: 'Predicado Nominal (PN)',
    practiceSteps: [
      {
        fragment: 'de Lucía',
        expectedCategory: 'GPrep',
        expectedFunction: 'CN',
        hints: [
          'Observa a qué palabra acompaña directamente este grupo encabezado por la preposición «de».',
          'Forma parte del sujeto y restringe el significado del sustantivo «hermana».',
          'Todo grupo encabezado por preposición es un GPrep; al complementar a un sustantivo cumple función de CN.'
        ],
        explanation:
          '«de Lucía» es un Grupo Preposicional (GPrep) que funciona como Complemento del Nombre (CN) del sustantivo «hermana».'
      },
      {
        fragment: 'muy contenta',
        expectedCategory: 'GAdj',
        expectedFunction: 'Atributo',
        hints: [
          'Fíjate primero en el tipo de verbo: «parece» es un verbo copulativo (ser, estar, parecer).',
          'Prueba de sustitución: puedes sustituir el grupo por el pronombre neutro «lo» («La hermana de Lucía LO parece»).',
          'Su núcleo es el adjetivo «contenta» modificado por el adverbio cuantificador «muy».'
        ],
        explanation:
          '«muy contenta» es un GAdj en función de Atributo (con verbo copulativo, concuerda con el sujeto y se conmuta por «lo»).'
      }
    ],
    tree: {
      role: 'Oración Simple',
      category: 'O · Enunciativa · Copulativa',
      traditional: 'Oración simple copulativa / atributiva',
      ngleNote: 'El verbo copulativo «parecer» enlaza el Sujeto con el Atributo.',
      children: [
        {
          role: 'Sujeto (Arg.)',
          category: 'GN',
          traditional: 'SN',
          ngleNote: 'Concordancia: «Las hermanas de Lucía parecen muy contentas».',
          children: [
            { word: 'La', morph: 'Det. art. fem. sg.', role: 'Det', category: 'Det' },
            { word: 'hermana', morph: 'Sust. fem. sg.', role: 'N', category: 'Sust' },
            {
              role: 'CN',
              category: 'GPrep',
              traditional: 'SPrep',
              ngleNote: 'En la NGLE, la preposición funciona como núcleo/enlace del GPrep y exige un Término.',
              children: [
                { word: 'de', morph: 'Preposición', role: 'E (Prep)', category: 'Prep' },
                {
                  role: 'Término',
                  category: 'GN',
                  traditional: 'SN',
                  children: [{ word: 'Lucía', morph: 'Sust. propio fem.', role: 'N', category: 'Sust' }]
                }
              ]
            }
          ]
        },
        {
          role: 'Predicado Nominal (PN)',
          category: 'GV',
          traditional: 'SV (PN)',
          children: [
            { word: 'parece', morph: 'V cop. · 3.ª sg. pres. ind.', role: 'N (V. cop.)', category: 'V' },
            {
              role: 'Atributo (Arg.)',
              category: 'GAdj',
              traditional: 'SAdj',
              ngleNote: 'Prueba: «La hermana de Lucía lo parece». Concuerda con el sujeto.',
              children: [
                { word: 'muy', morph: 'Adv. de cantidad (cuantificador)', role: 'Mod', category: 'Adv' },
                { word: 'contenta', morph: 'Adj. calif. fem. sg.', role: 'N', category: 'Adj' }
              ]
            }
          ]
        }
      ]
    }
  },

  {
    id: '1eso-03',
    level: '1eso',
    criteria: ['CE 9.2', 'CE 9.3'],
    type: 'simple',
    subtype: 'Enunciativa afirmativa · Sujeto tácito (SO)',
    focus: ['Sujeto Tácito', 'CD', 'CCL'],
    sentence: 'Compramos fruta fresca en el mercado.',
    summary:
      'Oración simple con sujeto tácito u omitido (1.ª pers. pl. «nosotros/as»), CD y CCL adjunto.',
    omittedSubject: '1.ª pers. pl. (Nosotros/as)',
    isImpersonal: false,
    verbs: ['Compramos'],
    subjectText: 'Sujeto tácito (SO): 1.ª pers. pl.',
    predicateType: 'Predicado Verbal (PV)',
    practiceSteps: [
      {
        fragment: 'fruta fresca',
        expectedCategory: 'GN',
        expectedFunction: 'CD',
        hints: [
          'Pregunta qué se compra y comprueba si admite pronominalización por «lo/la/los/las».',
          'Prueba: «LA compramos en el mercado».',
          'Núcleo sustantivo «fruta» acompañado del adjetivo «fresca» (CN).'
        ],
        explanation: '«fruta fresca» es un GN con función de CD («La compramos en el mercado»).'
      },
      {
        fragment: 'en el mercado',
        expectedCategory: 'GPrep',
        expectedFunction: 'CC',
        hints: [
          'Empieza por la preposición «en» y señala el lugar opcional donde se realiza la compra.',
          'Puedes suprimirlo («Compramos fruta fresca») sin alterar la gramaticalidad: es un adjunto.',
          'Categoría: Grupo Preposicional (GPrep) formado por Enlace + Término (GN).'
        ],
        explanation:
          '«en el mercado» es un GPrep que funciona como Complemento Circunstancial de Lugar (CCL · Adjunto).'
      }
    ],
    tree: {
      role: 'Oración Simple',
      category: 'O · Sujeto tácito (1.ª pl.) · Predicativa transitiva',
      omittedSubject: 'SO: 1.ª pers. pl. (Nosotros/as)',
      ngleNote: 'La desinencia verbal «-mos» permite recuperar el sujeto tácito (1.ª persona del plural).',
      children: [
        {
          role: 'Predicado Verbal (PV)',
          category: 'GV',
          traditional: 'SV',
          children: [
            { word: 'Compramos', morph: 'V · 1.ª pl. pret. perf. simple / pres. ind.', role: 'N', category: 'V' },
            {
              role: 'CD (Arg.)',
              category: 'GN',
              traditional: 'SN',
              ngleNote: 'Prueba: «La compramos en el mercado».',
              children: [
                { word: 'fruta', morph: 'Sust. fem. sg.', role: 'N', category: 'Sust' },
                {
                  role: 'CN',
                  category: 'GAdj',
                  traditional: 'SAdj',
                  children: [{ word: 'fresca', morph: 'Adj. calif. fem. sg.', role: 'N', category: 'Adj' }]
                }
              ]
            },
            {
              role: 'CCL (Adj.)',
              category: 'GPrep',
              traditional: 'SPrep',
              ngleNote: 'Adjunto de lugar: no exigido por el verbo «comprar».',
              children: [
                { word: 'en', morph: 'Preposición', role: 'E (Prep)', category: 'Prep' },
                {
                  role: 'Término',
                  category: 'GN',
                  traditional: 'SN',
                  children: [
                    { word: 'el', morph: 'Det. art. masc. sg.', role: 'Det', category: 'Det' },
                    { word: 'mercado', morph: 'Sust. masc. sg.', role: 'N', category: 'Sust' }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  },

  // ======================== 2.º ESO ========================
  {
    id: '2eso-01',
    level: '2eso',
    criteria: ['CE 9.1', 'CE 9.3'],
    type: 'simple',
    subtype: 'Enunciativa afirmativa · Predicativa transitiva con CD y CI',
    focus: ['CD', 'CI', 'Pronominalización'],
    sentence: 'El jurado entregó el primer premio a la escritora.',
    summary:
      'Oración simple con verbo ditransitivo que selecciona Sujeto, CD y CI (destinatario introducido por «a», sustituible por «le»).',
    omittedSubject: null,
    isImpersonal: false,
    verbs: ['entregó'],
    subjectText: 'El jurado',
    predicateType: 'Predicado Verbal (PV)',
    practiceSteps: [
      {
        fragment: 'el primer premio',
        expectedCategory: 'GN',
        expectedFunction: 'CD',
        hints: [
          'Prueba a sustituirlo por «lo/la/los/las» y a pasarlo a sujeto paciente en voz pasiva.',
          '«El jurado LO entregó a la escritora» / «El primer premio fue entregado...».',
          'Su núcleo es el sustantivo «premio».'
        ],
        explanation: '«el primer premio» es un GN con función de CD (argumento).'
      },
      {
        fragment: 'a la escritora',
        expectedCategory: 'GPrep',
        expectedFunction: 'CI',
        hints: [
          'Designa a la destinataria de la entrega y va encabezado por la preposición «a».',
          'Prueba de pronominalización: «El jurado LE entregó el primer premio» (y si sustituyes ambos: «SE lo entregó»).',
          'Al pasar la oración a pasiva no se convierte en sujeto paciente.'
        ],
        explanation:
          '«a la escritora» es un GPrep con función de Complemento Indirecto (CI): se sustituye por «le» y mantiene su función en voz pasiva.'
      }
    ],
    tree: {
      role: 'Oración Simple',
      category: 'O · Predicativa activa transitiva',
      ngleNote: 'El verbo «entregar» selecciona tres argumentos: Sujeto (agente), CD (tema) y CI (destinatario).',
      children: [
        {
          role: 'Sujeto (Arg.)',
          category: 'GN',
          traditional: 'SN',
          children: [
            { word: 'El', morph: 'Det. art. masc. sg.', role: 'Det', category: 'Det' },
            { word: 'jurado', morph: 'Sust. masc. sg.', role: 'N', category: 'Sust' }
          ]
        },
        {
          role: 'Predicado Verbal (PV)',
          category: 'GV',
          traditional: 'SV',
          children: [
            { word: 'entregó', morph: 'V · 3.ª sg. pret. perf. simple ind.', role: 'N', category: 'V' },
            {
              role: 'CD (Arg.)',
              category: 'GN',
              traditional: 'SN',
              ngleNote: 'Se sustituye por «lo»: «El jurado se lo entregó».',
              children: [
                { word: 'el', morph: 'Det. art. masc. sg.', role: 'Det', category: 'Det' },
                {
                  role: 'CN (Mod)',
                  category: 'GAdj',
                  traditional: 'SAdj',
                  children: [{ word: 'primer', morph: 'Adj. numeral ordinal masc. sg.', role: 'N', category: 'Adj' }]
                },
                { word: 'premio', morph: 'Sust. masc. sg.', role: 'N', category: 'Sust' }
              ]
            },
            {
              role: 'CI (Arg.)',
              category: 'GPrep',
              traditional: 'SPrep',
              ngleNote: 'Prueba: «El jurado le entregó el primer premio».',
              children: [
                { word: 'a', morph: 'Preposición', role: 'E (Prep)', category: 'Prep' },
                {
                  role: 'Término',
                  category: 'GN',
                  traditional: 'SN',
                  children: [
                    { word: 'la', morph: 'Det. art. fem. sg.', role: 'Det', category: 'Det' },
                    { word: 'escritora', morph: 'Sust. fem. sg.', role: 'N', category: 'Sust' }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  },

  {
    id: '2eso-02',
    level: '2eso',
    criteria: ['CE 9.2', 'CE 9.3'],
    type: 'simple',
    subtype: 'Enunciativa afirmativa · Impersonal gramaticalizada',
    focus: ['Impersonal', 'CD', 'CCL'],
    sentence: 'Hubo muchos espectadores en el teatro.',
    summary:
      'Oración impersonal con el verbo «haber» (inmovilizado en 3.ª pers. sg.). Atención al error frecuente: «muchos espectadores» NO es sujeto, sino CD.',
    omittedSubject: null,
    isImpersonal: true,
    verbs: ['Hubo'],
    subjectText: 'Oración impersonal (sin sujeto)',
    predicateType: 'Predicado Verbal (PV)',
    practiceSteps: [
      {
        fragment: 'muchos espectadores',
        expectedCategory: 'GN',
        expectedFunction: 'CD',
        hints: [
          '¡Cuidado con la trampa clásica! Observa que «muchos espectadores» está en plural, pero el verbo «Hubo» permanece en singular.',
          'El verbo existencial «haber» es impersonal: nunca lleva sujeto y exige un CD (sustituible por «los»: «LOS hubo en el teatro»).',
          'Decir «*Hubieron muchos espectadores» es incorrecto precisamente porque este grupo no es sujeto.'
        ],
        explanation:
          '«muchos espectadores» es un GN en función de CD (argumento). No concuerda con «Hubo» (verbo impersonal) y se pronominaliza por «los» («Los hubo»).'
      },
      {
        fragment: 'en el teatro',
        expectedCategory: 'GPrep',
        expectedFunction: 'CC',
        hints: [
          'Grupo encabezado por la preposición «en» que expresa ubicación.',
          'Puedes suprimirlo («Hubo muchos espectadores») manteniendo una oración gramatical.'
        ],
        explanation: '«en el teatro» es un GPrep con función de CCL (Adjunto).'
      }
    ],
    tree: {
      role: 'Oración Simple Impersonal',
      category: 'O · Impersonal (haber) · Predicativa transitiva',
      ngleNote: 'El verbo «haber» existencial carece de sujeto; se inmoviliza en 3.ª pers. sg. y lleva CD.',
      children: [
        {
          role: 'Predicado Verbal (PV)',
          category: 'GV',
          traditional: 'SV',
          children: [
            { word: 'Hubo', morph: 'V impers. · 3.ª sg. pret. perf. simple ind.', role: 'N', category: 'V' },
            {
              role: 'CD (Arg.)',
              category: 'GN',
              traditional: 'SN',
              ngleNote: 'Prueba: «Los hubo en el teatro». Nunca concuerda con «haber» (evitar «*hubieron»).',
              children: [
                { word: 'muchos', morph: 'Det. cuantificador indef. masc. pl.', role: 'Det', category: 'Det' },
                { word: 'espectadores', morph: 'Sust. masc. pl.', role: 'N', category: 'Sust' }
              ]
            },
            {
              role: 'CCL (Adj.)',
              category: 'GPrep',
              traditional: 'SPrep',
              children: [
                { word: 'en', morph: 'Preposición', role: 'E (Prep)', category: 'Prep' },
                {
                  role: 'Término',
                  category: 'GN',
                  traditional: 'SN',
                  children: [
                    { word: 'el', morph: 'Det. art. masc. sg.', role: 'Det', category: 'Det' },
                    { word: 'teatro', morph: 'Sust. masc. sg.', role: 'N', category: 'Sust' }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  },

  {
    id: '2eso-03',
    level: '2eso',
    criteria: ['CE 9.3'],
    type: 'simple',
    subtype: 'Enunciativa afirmativa · Pasiva perifrástica',
    focus: ['Pasiva perifrástica', 'Sujeto Paciente', 'CAg'],
    sentence: 'El antiguo puente fue restaurado por los ingenieros.',
    summary:
      'Oración simple en voz pasiva perifrástica (ser + participio) con Sujeto Paciente y Complemento Agente encabezado por «por».',
    omittedSubject: null,
    isImpersonal: false,
    verbs: ['fue restaurado'],
    subjectText: 'El antiguo puente',
    predicateType: 'Predicado Verbal (PV)',
    practiceSteps: [
      {
        fragment: 'El antiguo puente',
        expectedCategory: 'GN',
        expectedFunction: 'Sujeto',
        hints: [
          'Concuerda en género y número con el núcleo verbal pasivo «fue restaurado».',
          'Prueba: «Los antiguos puentes FUERON RESTAURADOS por los ingenieros».',
          'Al recibir la acción en voz pasiva, se precisa como Sujeto Paciente.'
        ],
        explanation: '«El antiguo puente» es un GN con función de Sujeto (Paciente).'
      },
      {
        fragment: 'por los ingenieros',
        expectedCategory: 'GPrep',
        expectedFunction: 'CAg',
        hints: [
          'Va encabezado por la preposición «por» en una oración pasiva perifrástica.',
          'Indica quién realiza realmente la acción de restaurar.',
          'Si transformas la oración a activa, pasa a ser el sujeto: «Los ingenieros restauraron el antiguo puente».'
        ],
        explanation:
          '«por los ingenieros» es un GPrep que desempeña la función de Complemento Agente (CAg).'
      }
    ],
    tree: {
      role: 'Oración Simple',
      category: 'O · Predicativa pasiva perifrástica',
      ngleNote: 'Voz pasiva perifrástica: «ser» conjugado + participio concordado con el Sujeto Paciente.',
      children: [
        {
          role: 'Sujeto Paciente (Arg.)',
          category: 'GN',
          traditional: 'SN',
          ngleNote: 'Concuerda con «fue restaurado» («Los antiguos puentes fueron restaurados»).',
          children: [
            { word: 'El', morph: 'Det. art. masc. sg.', role: 'Det', category: 'Det' },
            {
              role: 'CN',
              category: 'GAdj',
              traditional: 'SAdj',
              children: [{ word: 'antiguo', morph: 'Adj. calif. masc. sg.', role: 'N', category: 'Adj' }]
            },
            { word: 'puente', morph: 'Sust. masc. sg.', role: 'N', category: 'Sust' }
          ]
        },
        {
          role: 'Predicado Verbal (PV)',
          category: 'GV',
          traditional: 'SV',
          children: [
            { word: 'fue restaurado', morph: 'V pasivo · 3.ª sg. pret. perf. simple ind.', role: 'N (V. pasivo)', category: 'V' },
            {
              role: 'CAg (Adj.)',
              category: 'GPrep',
              traditional: 'SPrep',
              ngleNote: 'En voz activa pasa a Sujeto: «Los ingenieros restauraron el antiguo puente».',
              children: [
                { word: 'por', morph: 'Preposición', role: 'E (Prep)', category: 'Prep' },
                {
                  role: 'Término',
                  category: 'GN',
                  traditional: 'SN',
                  children: [
                    { word: 'los', morph: 'Det. art. masc. pl.', role: 'Det', category: 'Det' },
                    { word: 'ingenieros', morph: 'Sust. masc. pl.', role: 'N', category: 'Sust' }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  },

  // ======================== 3.º ESO ========================
  {
    id: '3eso-01',
    level: '3eso',
    criteria: ['CE 9.1', 'CE 9.2'],
    type: 'simple',
    subtype: 'Enunciativa afirmativa · Predicativa intransitiva con CRég',
    focus: ['CRég', 'Argumentos vs Adjuntos'],
    sentence: 'Todos confiamos plenamente en tu palabra.',
    summary:
      'Oración simple con Complemento de Régimen (CRég) argumental exigido por «confiar en» y un CCM adjunto («plenamente»).',
    omittedSubject: null,
    isImpersonal: false,
    verbs: ['confiamos'],
    subjectText: 'Todos',
    predicateType: 'Predicado Verbal (PV)',
    practiceSteps: [
      {
        fragment: 'plenamente',
        expectedCategory: 'GAdv',
        expectedFunction: 'CC',
        hints: [
          'Es una palabra invariable terminada en «-mente» que indica el modo o grado.',
          'Puedes suprimirla sin que el verbo pierda un argumento obligatorio.'
        ],
        explanation: '«plenamente» es un GAdv en función de CCM (adjunto).'
      },
      {
        fragment: 'en tu palabra',
        expectedCategory: 'GPrep',
        expectedFunction: 'CRég',
        hints: [
          'Fíjate en la preposición «en»: ¿es una elección libre o viene exigida por el verbo «confiar»?',
          'Prueba de sustitución NGLE: al sustituir el término por un pronombre tónico, la preposición se mantiene («Todos confiamos EN ELLO»).',
          'No es un lugar físico (no responde a «¿dónde?»), sino un argumento regido por el verbo.'
        ],
        explanation:
          '«en tu palabra» es un GPrep en función de Complemento de Régimen (CRég · Argumento), porque el verbo «confiar» selecciona obligatoriamente la preposición «en» («confiamos en ello»).'
      }
    ],
    tree: {
      role: 'Oración Simple',
      category: 'O · Predicativa activa intransitiva',
      ngleNote: 'Contraste NGLE entre adjunto opcional («plenamente») y argumento preposicional («en tu palabra»).',
      children: [
        {
          role: 'Sujeto (Arg.)',
          category: 'GN',
          traditional: 'SN',
          children: [{ word: 'Todos', morph: 'Pron. indef. masc. pl.', role: 'N', category: 'Pron' }]
        },
        {
          role: 'Predicado Verbal (PV)',
          category: 'GV',
          traditional: 'SV',
          children: [
            { word: 'confiamos', morph: 'V · 1.ª pl. pres. / pret. perf. simple ind.', role: 'N', category: 'V' },
            {
              role: 'CCM (Adj.)',
              category: 'GAdv',
              traditional: 'SAdv',
              ngleNote: 'Adjunto modal suprimible.',
              children: [{ word: 'plenamente', morph: 'Adv. de modo', role: 'N', category: 'Adv' }]
            },
            {
              role: 'CRég (Arg.)',
              category: 'GPrep',
              traditional: 'SPrep (CRV)',
              ngleNote: 'Verbo «confiar en» rige la preposición. Prueba: «confiamos en ello».',
              children: [
                { word: 'en', morph: 'Preposición regida', role: 'E (Prep)', category: 'Prep' },
                {
                  role: 'Término',
                  category: 'GN',
                  traditional: 'SN',
                  children: [
                    { word: 'tu', morph: 'Det. posesivo sg.', role: 'Det', category: 'Det' },
                    { word: 'palabra', morph: 'Sust. fem. sg.', role: 'N', category: 'Sust' }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  },

  {
    id: '3eso-02',
    level: '3eso',
    criteria: ['CE 9.1', 'CE 9.2'],
    type: 'simple',
    subtype: 'Enunciativa afirmativa · Predicativa con CPvo subjetivo',
    focus: ['CPvo', 'Concordancia', 'Distinción CPvo vs CCM/Atrib'],
    sentence: 'Las atletas llegaron agotadas a la meta.',
    summary:
      'Oración simple con verbo predicativo pleno («llegaron») y Complemento Predicativo subjetivo («agotadas») que concuerda con el sujeto.',
    omittedSubject: null,
    isImpersonal: false,
    verbs: ['llegaron'],
    subjectText: 'Las atletas',
    predicateType: 'Predicado Verbal (PV)',
    practiceSteps: [
      {
        fragment: 'agotadas',
        expectedCategory: 'GAdj',
        expectedFunction: 'CPvo',
        hints: [
          'Comprueba dos cosas: ¿el verbo «llegar» es copulativo o predicativo pleno? ¿Puedes decir «*Las atletas lo llegaron»?',
          'Haz la prueba de concordancia: si cambias el sujeto a «El atleta», «agotadas» cambia a «agotado». Por tanto, NO es un adverbio ni un CCM.',
          'Es un adjetivo que complementa a la vez al verbo predicativo y al sujeto.'
        ],
        explanation:
          '«agotadas» es un GAdj en función de Complemento Predicativo (CPvo) subjetivo: va con verbo predicativo, no se conmuta por «lo» y concuerda en género y número con «Las atletas».'
      },
      {
        fragment: 'a la meta',
        expectedCategory: 'GPrep',
        expectedFunction: 'CC',
        hints: [
          'Grupo encabezado por la preposición «a» que expresa el destino espacial del desplazamiento.',
          'En 3.º ESO se analiza habitualmente como CCL (en Bachillerato NGLE puede precisarse como argumento de destino/CLA).'
        ],
        explanation: '«a la meta» es un GPrep que expresa el lugar de destino (CCL / destino).'
      }
    ],
    tree: {
      role: 'Oración Simple',
      category: 'O · Predicativa activa intransitiva',
      ngleNote: 'Doble predicación: «agotadas» modifica al verbo y predica una cualidad del sujeto «Las atletas».',
      children: [
        {
          role: 'Sujeto (Arg.)',
          category: 'GN',
          traditional: 'SN',
          children: [
            { word: 'Las', morph: 'Det. art. fem. pl.', role: 'Det', category: 'Det' },
            { word: 'atletas', morph: 'Sust. fem. pl.', role: 'N', category: 'Sust' }
          ]
        },
        {
          role: 'Predicado Verbal (PV)',
          category: 'GV',
          traditional: 'SV',
          children: [
            { word: 'llegaron', morph: 'V · 3.ª pl. pret. perf. simple ind.', role: 'N', category: 'V' },
            {
              role: 'CPvo (Subjetivo)',
              category: 'GAdj',
              traditional: 'SAdj',
              ngleNote: 'Concuerda con «Las atletas» («El atleta llegó agotado»). No conmuta por «lo».',
              children: [{ word: 'agotadas', morph: 'Adj. / part. fem. pl.', role: 'N', category: 'Adj' }]
            },
            {
              role: 'CCL (Destino)',
              category: 'GPrep',
              traditional: 'SPrep',
              children: [
                { word: 'a', morph: 'Preposición', role: 'E (Prep)', category: 'Prep' },
                {
                  role: 'Término',
                  category: 'GN',
                  traditional: 'SN',
                  children: [
                    { word: 'la', morph: 'Det. art. fem. sg.', role: 'Det', category: 'Det' },
                    { word: 'meta', morph: 'Sust. fem. sg.', role: 'N', category: 'Sust' }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  },

  {
    id: '3eso-03',
    level: '3eso',
    criteria: ['CE 9.3'],
    type: 'simple',
    subtype: 'Enunciativa afirmativa · Pasiva refleja (valor de «se»)',
    focus: ['Valores de se', 'Pasiva refleja', 'Sujeto Paciente'],
    sentence: 'En el instituto se convocaron varias becas.',
    summary:
      'Oración pasiva refleja: «se» actúa como marca de pasiva refleja (sin función sintáctica) y «varias becas» es Sujeto Paciente porque concuerda con el verbo.',
    omittedSubject: null,
    isImpersonal: false,
    verbs: ['se convocaron'],
    subjectText: 'varias becas',
    predicateType: 'Predicado Verbal (PV)',
    practiceSteps: [
      {
        fragment: 'varias becas',
        expectedCategory: 'GN',
        expectedFunction: 'Sujeto',
        hints: [
          'Haz la prueba de concordancia: sustituye «varias becas» por «una beca».',
          'Observa cómo el verbo cambia obligatoriamente: «En el instituto se CONVOCÓ una beca».',
          'Además equivale a la pasiva perifrástica: «Varias becas fueron convocadas en el instituto».'
        ],
        explanation:
          '«varias becas» es un GN con función de Sujeto Paciente en una oración pasiva refleja («se» es marca de pasiva refleja, sin función de CD/CI).'
      },
      {
        fragment: 'En el instituto',
        expectedCategory: 'GPrep',
        expectedFunction: 'CC',
        hints: [
          'Indica el lugar en el que se produce la convocatoria y es un adjunto suprimible.',
          'Está encabezado por la preposición «En».'
        ],
        explanation: '«En el instituto» es un GPrep en función de CCL (adjunto).'
      }
    ],
    tree: {
      role: 'Oración Simple',
      category: 'O · Pasiva refleja',
      ngleNote: '«Se» es marca de pasiva refleja (no tiene función sintáctica). Sujeto pospuesto concordado.',
      children: [
        {
          role: 'Predicado Verbal (PV)',
          category: 'GV',
          traditional: 'SV',
          children: [
            {
              role: 'CCL (Adj.)',
              category: 'GPrep',
              traditional: 'SPrep',
              children: [
                { word: 'En', morph: 'Preposición', role: 'E (Prep)', category: 'Prep' },
                {
                  role: 'Término',
                  category: 'GN',
                  traditional: 'SN',
                  children: [
                    { word: 'el', morph: 'Det. art. masc. sg.', role: 'Det', category: 'Det' },
                    { word: 'instituto', morph: 'Sust. masc. sg.', role: 'N', category: 'Sust' }
                  ]
                }
              ]
            },
            { word: 'se', morph: 'Marca de pasiva refleja', role: 'MPR', category: 'Pron (MPR)' },
            { word: 'convocaron', morph: 'V · 3.ª pl. pret. perf. simple ind.', role: 'N', category: 'V' }
          ]
        },
        {
          role: 'Sujeto Paciente (Arg.)',
          category: 'GN',
          traditional: 'SN',
          ngleNote: 'Concuerda con «convocaron»: «En el instituto se convocó una beca».',
          children: [
            { word: 'varias', morph: 'Det. indef. fem. pl.', role: 'Det', category: 'Det' },
            { word: 'becas', morph: 'Sust. fem. pl.', role: 'N', category: 'Sust' }
          ]
        }
      ]
    }
  },

  // ======================== 4.º ESO ========================
  {
    id: '4eso-01',
    level: '4eso',
    criteria: ['CE 9.1', 'CE 9.2'],
    type: 'compuesta',
    subtype: 'Oración compuesta por subordinación sustantiva (CD)',
    focus: ['Sub. Sustantiva', 'CD', 'Nexo conjunción'],
    sentence: 'La directora anunció que el centro abrirá mañana.',
    summary:
      'Oración compuesta con una oración subordinada sustantiva declarativa introducida por la conjunción «que» en función de Complemento Directo.',
    omittedSubject: null,
    isImpersonal: false,
    verbs: ['anunció', 'abrirá'],
    subjectText: 'La directora',
    predicateType: 'Predicado Verbal (PV) con Sub. Sustantiva (CD)',
    practiceSteps: [
      {
        fragment: 'que el centro abrirá mañana',
        expectedCategory: 'Sub. Sustantiva',
        expectedFunction: 'CD',
        hints: [
          'Comprueba si puedes sustituir toda la oración introducida por «que» por el pronombre neutro «eso».',
          '«La directora anunció ESO» → «La directora LO anunció».',
          'La conjunción «que» funciona solo como Nexo (no tiene función interna porque no tiene antecedente).'
        ],
        explanation:
          '«que el centro abrirá mañana» es una Oración Subordinada Sustantiva en función de CD («La directora lo anunció»).'
      },
      {
        fragment: 'el centro',
        expectedCategory: 'GN',
        expectedFunction: 'Sujeto',
        hints: [
          'Analiza ahora dentro de la subordinada: ¿con qué grupo concuerda el verbo «abrirá»?',
          'Si lo cambias a plural («los centros»), el verbo cambia a «abrirán».'
        ],
        explanation: 'Dentro de la subordinada sustantiva, «el centro» es el Sujeto (GN) de «abrirá».'
      }
    ],
    tree: {
      role: 'Oración Compuesta',
      category: 'O · Subordinación sustantiva',
      ngleNote: 'Oración principal transitiva cuyo CD es una oración subordinada sustantiva declarativa.',
      children: [
        {
          role: 'Sujeto (Arg.)',
          category: 'GN',
          traditional: 'SN',
          children: [
            { word: 'La', morph: 'Det. art. fem. sg.', role: 'Det', category: 'Det' },
            { word: 'directora', morph: 'Sust. fem. sg.', role: 'N', category: 'Sust' }
          ]
        },
        {
          role: 'Predicado Verbal (PV)',
          category: 'GV',
          traditional: 'SV',
          children: [
            { word: 'anunció', morph: 'V · 3.ª sg. pret. perf. simple ind.', role: 'N', category: 'V' },
            {
              role: 'CD (Arg.)',
              category: 'Sub. Sustantiva',
              traditional: 'Or. Sub. Sustantiva de CD',
              ngleNote: 'Prueba: «La directora anunció eso» / «La directora lo anunció».',
              children: [
                { word: 'que', morph: 'Conj. subordinante completiva', role: 'Nexo', category: 'Conj' },
                {
                  role: 'Sujeto',
                  category: 'GN',
                  traditional: 'SN',
                  children: [
                    { word: 'el', morph: 'Det. art. masc. sg.', role: 'Det', category: 'Det' },
                    { word: 'centro', morph: 'Sust. masc. sg.', role: 'N', category: 'Sust' }
                  ]
                },
                {
                  role: 'Predicado Verbal (PV)',
                  category: 'GV',
                  traditional: 'SV',
                  children: [
                    { word: 'abrirá', morph: 'V · 3.ª sg. fut. simple ind.', role: 'N', category: 'V' },
                    {
                      role: 'CCT (Adj.)',
                      category: 'GAdv',
                      traditional: 'SAdv',
                      children: [{ word: 'mañana', morph: 'Adv. de tiempo', role: 'N', category: 'Adv' }]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  },

  {
    id: '4eso-02',
    level: '4eso',
    criteria: ['CE 9.3'],
    type: 'compuesta',
    subtype: 'Oración compuesta con subordinada de relativo con antecedente expreso',
    focus: ['Sub. Relativo', 'CN', 'Función del relativo'],
    sentence: 'El libro que recomendó el profesor resultó fascinante.',
    summary:
      'Oración compuesta con subordinada de relativo especificativa (CN del antecedente «libro»). El pronombre relativo «que» actúa como nexo y como CD dentro de su cláusula.',
    omittedSubject: null,
    isImpersonal: false,
    verbs: ['recomendó', 'resultó'],
    subjectText: 'El libro que recomendó el profesor',
    predicateType: 'Predicado Nominal / Semicopulativo con Atributo',
    practiceSteps: [
      {
        fragment: 'que recomendó el profesor',
        expectedCategory: 'Sub. Relativo',
        expectedFunction: 'CN',
        hints: [
          '¿Puedes sustituir «que recomendó el profesor» por «eso», o más bien modifica al sustantivo «libro»?',
          'Observa que «que» equivale a «el cual» y retoma el antecedente «libro».',
          'En la NGLE es una Oración Subordinada de Relativo con antecedente expreso (especificativa), en función de CN.'
        ],
        explanation:
          '«que recomendó el profesor» es una Sub. de Relativo con antecedente («libro») en función de CN. Dentro de ella, «que» desempeña función de CD («el profesor recomendó el libro»).'
      },
      {
        fragment: 'fascinante',
        expectedCategory: 'GAdj',
        expectedFunction: 'Atributo',
        hints: [
          'Fíjate en el verbo «resultó»: funciona como verbo semicopulativo (equivale a «fue»).',
          'Concuerda con el sujeto «El libro» («Los libros resultaron fascinantes»).'
        ],
        explanation:
          '«fascinante» es un GAdj en función de Atributo del verbo semicopulativo «resultó» (según NGLE, los verbos semicopulativos seleccionan Atributo).'
      }
    ],
    tree: {
      role: 'Oración Compuesta',
      category: 'O · Subordinación de relativo (con antecedente)',
      ngleNote: 'El relativo «que» cumple doble función: nexo subordinante y CD de «recomendó».',
      children: [
        {
          role: 'Sujeto (Arg.)',
          category: 'GN',
          traditional: 'SN',
          children: [
            { word: 'El', morph: 'Det. art. masc. sg.', role: 'Det', category: 'Det' },
            { word: 'libro', morph: 'Sust. masc. sg. (antecedente)', role: 'N', category: 'Sust' },
            {
              role: 'CN (Especificativa)',
              category: 'Sub. Relativo',
              traditional: 'Or. Sub. Adjetiva especificativa',
              ngleNote: 'Antecedente: «libro». Prueba: «el cual recomendó el profesor».',
              children: [
                {
                  role: 'Predicado Verbal (PV)',
                  category: 'GV',
                  traditional: 'SV',
                  children: [
                    { word: 'que', morph: 'Pron. relativo', role: 'Nexo / CD', category: 'Pron. rel.' },
                    { word: 'recomendó', morph: 'V · 3.ª sg. pret. perf. simple ind.', role: 'N', category: 'V' }
                  ]
                },
                {
                  role: 'Sujeto',
                  category: 'GN',
                  traditional: 'SN',
                  children: [
                    { word: 'el', morph: 'Det. art. masc. sg.', role: 'Det', category: 'Det' },
                    { word: 'profesor', morph: 'Sust. masc. sg.', role: 'N', category: 'Sust' }
                  ]
                }
              ]
            }
          ]
        },
        {
          role: 'Predicado Nominal (semicop.)',
          category: 'GV',
          traditional: 'SV (Pred. con verbo semicopulativo)',
          children: [
            { word: 'resultó', morph: 'V semicop. · 3.ª sg. pret. perf. simple ind.', role: 'N (V. semicop.)', category: 'V' },
            {
              role: 'Atributo (Arg.)',
              category: 'GAdj',
              traditional: 'SAdj',
              ngleNote: 'Con verbos semicopulativos (resultar, volverse, quedarse) la NGLE analiza este complemento como Atributo.',
              children: [{ word: 'fascinante', morph: 'Adj. calif. sg.', role: 'N', category: 'Adj' }]
            }
          ]
        }
      ]
    }
  },

  {
    id: '4eso-03',
    level: '4eso',
    criteria: ['CE 9.1'],
    type: 'compuesta',
    subtype: 'Oración compuesta por coordinación adversativa',
    focus: ['Coordinación adversativa', 'Sujeto tácito', 'CD'],
    sentence: 'Estudiamos mucho, pero el ejercicio tenía una trampa.',
    summary:
      'Oración compuesta por coordinación adversativa (nexo «pero») que enlaza dos oraciones independientes en el mismo nivel jerárquico.',
    omittedSubject: null,
    isImpersonal: false,
    verbs: ['Estudiamos', 'tenía'],
    subjectText: 'O1: SO (Nosotros/as) · O2: el ejercicio',
    predicateType: 'Oración compuesta coordinada adversativa',
    practiceSteps: [
      {
        fragment: 'mucho',
        expectedCategory: 'GAdv',
        expectedFunction: 'CC',
        hints: [
          'En la primera oración («Estudiamos mucho»), ¿es variable o invariable?',
          'Expresa cantidad o intensidad de la acción de estudiar (adjunto).'
        ],
        explanation: '«mucho» es un GAdv (adverbio cuantificador) en función de CCCant (Adjunto).'
      },
      {
        fragment: 'una trampa',
        expectedCategory: 'GN',
        expectedFunction: 'CD',
        hints: [
          'En la segunda coordinada («el ejercicio tenía una trampa»), sustitúyelo por «la».',
          '«El ejercicio LA tenía».'
        ],
        explanation: '«una trampa» es un GN en función de CD del verbo «tenía».'
      }
    ],
    tree: {
      role: 'Oración Compuesta Coordinada Adversativa',
      category: 'O. Coord. Adversativa',
      ngleNote: 'La conjunción coordinante «pero» une dos oraciones sintácticamente independientes (O1 y O2).',
      children: [
        {
          role: 'Oración Coordinada 1 (O1)',
          category: 'O · Sujeto tácito (1.ª pl.)',
          omittedSubject: 'SO: 1.ª pers. pl.',
          children: [
            {
              role: 'Predicado Verbal (PV)',
              category: 'GV',
              children: [
                { word: 'Estudiamos', morph: 'V · 1.ª pl. pret. perf. simple ind.', role: 'N', category: 'V' },
                {
                  role: 'CCCant (Adj.)',
                  category: 'GAdv',
                  children: [{ word: 'mucho,', morph: 'Adv. de cantidad', role: 'N', category: 'Adv' }]
                }
              ]
            }
          ]
        },
        { word: 'pero', morph: 'Conj. coordinante adversativa', role: 'Nexo coord.', category: 'Conj' },
        {
          role: 'Oración Coordinada 2 (O2)',
          category: 'O · Predicativa transitiva',
          children: [
            {
              role: 'Sujeto (Arg.)',
              category: 'GN',
              children: [
                { word: 'el', morph: 'Det. art. masc. sg.', role: 'Det', category: 'Det' },
                { word: 'ejercicio', morph: 'Sust. masc. sg.', role: 'N', category: 'Sust' }
              ]
            },
            {
              role: 'Predicado Verbal (PV)',
              category: 'GV',
              children: [
                { word: 'tenía', morph: 'V · 3.ª sg. pret. imperf. ind.', role: 'N', category: 'V' },
                {
                  role: 'CD (Arg.)',
                  category: 'GN',
                  ngleNote: 'Prueba: «El ejercicio la tenía».',
                  children: [
                    { word: 'una', morph: 'Det. indef. fem. sg.', role: 'Det', category: 'Det' },
                    { word: 'trampa', morph: 'Sust. fem. sg.', role: 'N', category: 'Sust' }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  },

  // ======================== 1.º BACHILLERATO ========================
  {
    id: '1bach-01',
    level: '1bach',
    criteria: ['CE 9.2', 'CE 9.3'],
    type: 'compuesta',
    subtype: 'Oración compuesta con subordinada de relativo libre (NGLE)',
    focus: ['Relativa libre', 'CCL', 'NGLE vs Tradicional'],
    sentence: 'Nos encontraremos donde acordamos ayer.',
    summary:
      'Oración compuesta clave de la NGLE: «donde acordamos ayer» deja de llamarse «adverbial propia de lugar» y se analiza como Oración Subordinada de Relativo Libre (sin antecedente expreso) en función de CCL.',
    omittedSubject: '1.ª pers. pl. (Nosotros/as)',
    isImpersonal: false,
    verbs: ['encontraremos', 'acordamos'],
    subjectText: 'Sujeto tácito (SO): 1.ª pers. pl.',
    predicateType: 'Predicado Verbal (PV) con Relativa Libre (CCL)',
    practiceSteps: [
      {
        fragment: 'donde acordamos ayer',
        expectedCategory: 'Sub. Relativo Libre',
        expectedFunction: 'CC',
        hints: [
          'En la gramática tradicional se llamaba «subordinada adverbial de lugar», pero ¿cómo la clasifica la NGLE?',
          '«donde» es un adverbio relativo sin antecedente expreso (= «en el lugar en el que»).',
          'Según la NGLE es una Oración Subordinada de Relativo Libre que funciona como CCL (Adjunto) de la principal.'
        ],
        explanation:
          '«donde acordamos ayer» es una Sub. de Relativo Libre (encabezada por el adverbio relativo «donde» sin antecedente expreso) en función de CCL. Además, «donde» funciona como CCL dentro de su propia cláusula.'
      },
      {
        fragment: 'ayer',
        expectedCategory: 'GAdv',
        expectedFunction: 'CC',
        hints: [
          'Dentro de la relativa libre, complementa temporalmente al verbo «acordamos».',
          'Es un adverbio de tiempo (adjunto).'
        ],
        explanation: '«ayer» es un GAdv en función de CCT dentro de la relativa libre.'
      }
    ],
    tree: {
      role: 'Oración Compuesta',
      category: 'O · Con Sub. de Relativo Libre (NGLE)',
      traditional: 'Oración compuesta con subordinada adverbial propia de lugar',
      omittedSubject: 'SO: 1.ª pers. pl. (Nosotros/as)',
      ngleNote: 'La NGLE analiza «donde / cuando / como» sin antecedente como relativas libres.',
      children: [
        {
          role: 'Predicado Verbal (PV)',
          category: 'GV',
          children: [
            { word: 'Nos', morph: 'Pron. recíproco / pronominal · 1.ª pl.', role: 'CD (Recíproco)', category: 'Pron' },
            { word: 'encontraremos', morph: 'V · 1.ª pl. fut. simple ind.', role: 'N', category: 'V' },
            {
              role: 'CCL (Adj.)',
              category: 'Sub. Relativo Libre',
              traditional: 'Or. Sub. Adverbial de lugar',
              ngleNote: 'Relativa libre encabezada por el adverbio relativo «donde» (= «en el lugar en que»).',
              omittedSubject: 'SO: 1.ª pers. pl.',
              children: [
                {
                  role: 'Predicado Verbal (PV)',
                  category: 'GV',
                  children: [
                    { word: 'donde', morph: 'Adv. relativo', role: 'Nexo / CCL', category: 'Adv. rel.' },
                    { word: 'acordamos', morph: 'V · 1.ª pl. pret. perf. simple ind.', role: 'N', category: 'V' },
                    {
                      role: 'CCT (Adj.)',
                      category: 'GAdv',
                      children: [{ word: 'ayer', morph: 'Adv. de tiempo', role: 'N', category: 'Adv' }]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  },

  {
    id: '1bach-02',
    level: '1bach',
    criteria: ['CE 9.3'],
    type: 'compuesta',
    subtype: 'Construcción concesiva (NGLE)',
    focus: ['Construcción concesiva', 'CRég', 'NGLE'],
    sentence: 'Aunque insistieron bastante, Elena no renunció a su proyecto.',
    summary:
      'Oración compuesta con construcción concesiva periférica (NGLE) encabezada por «aunque» y oración principal con CRég argumental («a su proyecto»).',
    omittedSubject: null,
    isImpersonal: false,
    verbs: ['insistieron', 'renunció'],
    subjectText: 'O. principal: Elena · Concesiva: SO (3.ª pl.)',
    predicateType: 'Construcción Concesiva + Oración Principal',
    practiceSteps: [
      {
        fragment: 'Aunque insistieron bastante',
        expectedCategory: 'Construcción',
        expectedFunction: 'Adjunto Oracional',
        hints: [
          'Expresa un obstáculo que no impide el cumplimiento de la acción principal.',
          '¿Cómo denomina la NGLE a las antiguas «subordinadas adverbiales impropias» (concesivas, condicionales, causales...)?',
          'Es una Construcción concesiva (adjunto oracional/periférico).'
        ],
        explanation:
          '«Aunque insistieron bastante» es una Construcción Concesiva (NGLE), que funciona como adjunto externo/oracional de la oración principal.'
      },
      {
        fragment: 'a su proyecto',
        expectedCategory: 'GPrep',
        expectedFunction: 'CRég',
        hints: [
          'Fíjate en el verbo «renunciar»: ¿qué preposición exige obligatoriamente?',
          'Prueba: «Elena no renunció A ELLO». No se sustituye por «le» ni por «lo».'
        ],
        explanation:
          '«a su proyecto» es un GPrep en función de CRég (argumento), pues «renunciar» rige la preposición «a» («renunciar a ello»).'
      }
    ],
    tree: {
      role: 'Oración Compuesta',
      category: 'O · Construcción concesiva (NGLE)',
      traditional: 'Oración compuesta subordinada adverbial concesiva',
      ngleNote: 'La construcción concesiva actúa como adjunto periférico/oracional separado por coma.',
      children: [
        {
          role: 'Adjunto Oracional (Concesiva)',
          category: 'Construcción Concesiva',
          traditional: 'Or. Sub. Adverbial Concesiva',
          omittedSubject: 'SO: 3.ª pers. pl.',
          ngleNote: 'Expresa un obstáculo ineficaz para el cumplimiento de la apódosis.',
          children: [
            { word: 'Aunque', morph: 'Conj. subordinante concesiva', role: 'Nexo', category: 'Conj' },
            {
              role: 'Predicado Verbal (PV)',
              category: 'GV',
              children: [
                { word: 'insistieron', morph: 'V · 3.ª pl. pret. perf. simple ind.', role: 'N', category: 'V' },
                {
                  role: 'CCCant (Adj.)',
                  category: 'GAdv',
                  children: [{ word: 'bastante,', morph: 'Adv. de cantidad', role: 'N', category: 'Adv' }]
                }
              ]
            }
          ]
        },
        {
          role: 'Oración Principal (Apódosis)',
          category: 'O · Predicativa intransitiva',
          children: [
            {
              role: 'Sujeto (Arg.)',
              category: 'GN',
              children: [{ word: 'Elena', morph: 'Sust. propio fem.', role: 'N', category: 'Sust' }]
            },
            {
              role: 'Predicado Verbal (PV)',
              category: 'GV',
              children: [
                { word: 'no', morph: 'Adv. de negación', role: 'Mod. neg.', category: 'Adv' },
                { word: 'renunció', morph: 'V · 3.ª sg. pret. perf. simple ind.', role: 'N', category: 'V' },
                {
                  role: 'CRég (Arg.)',
                  category: 'GPrep',
                  ngleNote: 'Verbo «renunciar a». Prueba: «no renunció a ello».',
                  children: [
                    { word: 'a', morph: 'Preposición regida', role: 'E (Prep)', category: 'Prep' },
                    {
                      role: 'Término',
                      category: 'GN',
                      children: [
                        { word: 'su', morph: 'Det. posesivo sg.', role: 'Det', category: 'Det' },
                        { word: 'proyecto', morph: 'Sust. masc. sg.', role: 'N', category: 'Sust' }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  },

  {
    id: '1bach-03',
    level: '1bach',
    criteria: ['CE 9.3'],
    type: 'simple',
    subtype: 'Oración simple con Complemento Locativo Argumental (CLA)',
    focus: ['CLA', 'Argumentos vs Adjuntos', 'NGLE'],
    sentence: 'Mis abuelos residen en un pueblo tranquilo desde mayo.',
    summary:
      'Ejemplo paradigmático de la NGLE: contraste entre el Complemento Locativo Argumental («en un pueblo tranquilo», exigido por «residir») y el CCT adjunto («desde mayo»).',
    omittedSubject: null,
    isImpersonal: false,
    verbs: ['residen'],
    subjectText: 'Mis abuelos',
    predicateType: 'Predicado Verbal (PV)',
    practiceSteps: [
      {
        fragment: 'en un pueblo tranquilo',
        expectedCategory: 'GPrep',
        expectedFunction: 'CLA',
        hints: [
          'Intenta eliminar «en un pueblo tranquilo»: ¿suena completa la oración «?Mis abuelos residen desde mayo»?',
          'El verbo «residir» exige léxicamente una ubicación espacial; por eso la NGLE lo distingue de un CCL adjunto.',
          'Recibe el nombre específico de Complemento Locativo Argumental (CLA).'
        ],
        explanation:
          '«en un pueblo tranquilo» es un GPrep en función de Complemento Locativo Argumental (CLA), exigido por el significado del verbo «residir».'
      },
      {
        fragment: 'desde mayo',
        expectedCategory: 'GPrep',
        expectedFunction: 'CC',
        hints: [
          '¿Puedes suprimir «desde mayo» sin que la oración pierda sentido completo?',
          'Es un adjunto temporal opcional (CCT).'
        ],
        explanation: '«desde mayo» es un GPrep en función de CCT (Adjunto).'
      }
    ],
    tree: {
      role: 'Oración Simple',
      category: 'O · Predicativa intransitiva con CLA (NGLE)',
      ngleNote: 'Contraste NGLE: «residir» selecciona un lugar argumental (CLA), mientras que «desde mayo» es adjunto.',
      children: [
        {
          role: 'Sujeto (Arg.)',
          category: 'GN',
          children: [
            { word: 'Mis', morph: 'Det. posesivo pl.', role: 'Det', category: 'Det' },
            { word: 'abuelos', morph: 'Sust. masc. pl.', role: 'N', category: 'Sust' }
          ]
        },
        {
          role: 'Predicado Verbal (PV)',
          category: 'GV',
          children: [
            { word: 'residen', morph: 'V · 3.ª pl. pres. ind.', role: 'N', category: 'V' },
            {
              role: 'CLA (Arg.)',
              category: 'GPrep',
              traditional: 'SPrep (CCL)',
              ngleNote: 'Argumento locativo exigido por «residir» (no suprimible sin extrañeza).',
              children: [
                { word: 'en', morph: 'Preposición', role: 'E (Prep)', category: 'Prep' },
                {
                  role: 'Término',
                  category: 'GN',
                  children: [
                    { word: 'un', morph: 'Det. indef. masc. sg.', role: 'Det', category: 'Det' },
                    { word: 'pueblo', morph: 'Sust. masc. sg.', role: 'N', category: 'Sust' },
                    {
                      role: 'CN',
                      category: 'GAdj',
                      children: [{ word: 'tranquilo', morph: 'Adj. calif. masc. sg.', role: 'N', category: 'Adj' }]
                    }
                  ]
                }
              ]
            },
            {
              role: 'CCT (Adj.)',
              category: 'GPrep',
              children: [
                { word: 'desde', morph: 'Preposición', role: 'E (Prep)', category: 'Prep' },
                {
                  role: 'Término',
                  category: 'GN',
                  children: [{ word: 'mayo', morph: 'Sust. masc. sg.', role: 'N', category: 'Sust' }]
                }
              ]
            }
          ]
        }
      ]
    }
  },

  // ======================== 2.º BACHILLERATO (PAU MADRID) ========================
  {
    id: '2bach-01',
    level: '2bach',
    criteria: ['CE 9.1', 'CE 9.2'],
    type: 'compuesta',
    subtype: 'Oración compleja multinivel con Modificador Oracional y Sub. Sustantiva (Término de CRég)',
    focus: ['Modificador Oracional', 'Sub. Sustantiva término de GPrep', 'CRég', 'PAU Madrid'],
    sentence: 'Sinceramente, dudo de que aprueben quienes no repasen el temario.',
    summary:
      'Oración típica de PAU Madrid: Modificador Oracional periférico («Sinceramente»), CRég cuyo término es una Sub. Sustantiva, y dentro de esta una Sub. de Relativo Libre en función de Sujeto.',
    omittedSubject: '1.ª pers. sg. (Yo)',
    isImpersonal: false,
    verbs: ['dudo', 'aprueben', 'repasen'],
    subjectText: 'Sujeto tácito (SO): 1.ª pers. sg. (Yo)',
    predicateType: 'Modificador Oracional + Predicado Verbal con subordinación incrustada',
    practiceSteps: [
      {
        fragment: 'Sinceramente',
        expectedCategory: 'GAdv',
        expectedFunction: 'Modificador Oracional',
        hints: [
          'Fíjate en la coma y en su significado: ¿indica cómo «dudo» o expresa la actitud del hablante al enunciar la oración?',
          'Equivale a «Te hablo sinceramente cuando te digo que...». Queda fuera del predicado.',
          'Es un complemento periférico o Modificador Oracional (adjunto de enunciación).'
        ],
        explanation:
          '«Sinceramente» es un GAdv en función de Modificador Oracional (complemento periférico de la enunciación), externo al GV.'
      },
      {
        fragment: 'de que aprueben quienes no repasen el temario',
        expectedCategory: 'GPrep',
        expectedFunction: 'CRég',
        hints: [
          'El verbo «dudar» selecciona la preposición «de» («dudar de algo»).',
          'Sustituye toda la subordinada por «eso»: «dudo DE ESO».',
          'En la NGLE, el grupo completo es un GPrep (CRég) cuyo Término es una Subordinada Sustantiva.'
        ],
        explanation:
          '«de que aprueben quienes no repasen el temario» es un GPrep (CRég) compuesto por Enlace («de») + Término (Sub. Sustantiva).'
      },
      {
        fragment: 'quienes no repasen el temario',
        expectedCategory: 'Sub. Relativo Libre',
        expectedFunction: 'Sujeto',
        hints: [
          'Analiza dentro de «aprueben quienes no repasen el temario»: ¿qué concuerda en 3.ª persona del plural con «aprueben»?',
          'Está encabezada por el pronombre relativo «quienes» sin antecedente expreso.',
          'Prueba de concordancia: «...de que apruebe quien no repase el temario».'
        ],
        explanation:
          '«quienes no repasen el temario» es una Sub. de Relativo Libre en función de Sujeto de «aprueben». Dentro de ella, «quienes» funciona además como sujeto de «repasen».'
      }
    ],
    tree: {
      role: 'Oración Compuesta (Nivel PAU)',
      category: 'O · Subordinación incrustada multinivel',
      omittedSubject: 'SO: 1.ª pers. sg. (Yo)',
      ngleNote: 'Combina complemento periférico (enunciación), CRég con subordinada sustantiva de término y relativa libre sujeto.',
      children: [
        {
          role: 'Modificador Oracional (Periférico)',
          category: 'GAdv',
          traditional: 'Complemento oracional / de enunciación',
          ngleNote: 'Adjunto externo de la enunciación (= «Hablando sinceramente»).',
          children: [{ word: 'Sinceramente,', morph: 'Adv. de modo (enunciación)', role: 'N', category: 'Adv' }]
        },
        {
          role: 'Predicado Verbal (PV)',
          category: 'GV',
          children: [
            { word: 'dudo', morph: 'V · 1.ª sg. pres. ind.', role: 'N', category: 'V' },
            {
              role: 'CRég (Arg.)',
              category: 'GPrep',
              ngleNote: '«dudar de» rige la preposición «de» («dudo de ello»).',
              children: [
                { word: 'de', morph: 'Preposición regida', role: 'E (Prep)', category: 'Prep' },
                {
                  role: 'Término',
                  category: 'Sub. Sustantiva',
                  ngleNote: 'Equivale a «eso»: «dudo de eso».',
                  children: [
                    { word: 'que', morph: 'Conj. subordinante completiva', role: 'Nexo', category: 'Conj' },
                    {
                      role: 'Predicado Verbal (PV)',
                      category: 'GV',
                      children: [{ word: 'aprueben', morph: 'V · 3.ª pl. pres. subj.', role: 'N', category: 'V' }]
                    },
                    {
                      role: 'Sujeto (Arg.)',
                      category: 'Sub. Relativo Libre',
                      traditional: 'Or. Sub. Adjetiva sustantivada',
                      ngleNote: 'Relativa libre con «quienes» (sin antecedente). Concuerda con «aprueben».',
                      children: [
                        { word: 'quienes', morph: 'Pron. relativo pl.', role: 'Nexo / Sujeto', category: 'Pron. rel.' },
                        {
                          role: 'Predicado Verbal (PV)',
                          category: 'GV',
                          children: [
                            { word: 'no', morph: 'Adv. de negación', role: 'Mod. neg.', category: 'Adv' },
                            { word: 'repasen', morph: 'V · 3.ª pl. pres. subj.', role: 'N', category: 'V' },
                            {
                              role: 'CD (Arg.)',
                              category: 'GN',
                              children: [
                                { word: 'el', morph: 'Det. art. masc. sg.', role: 'Det', category: 'Det' },
                                { word: 'temario', morph: 'Sust. masc. sg.', role: 'N', category: 'Sust' }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  },

  {
    id: '2bach-02',
    level: '2bach',
    criteria: ['CE 9.1', 'CE 9.3'],
    type: 'compuesta',
    subtype: 'Pasiva refleja con Subordinada Sustantiva Sujeto y Subordinada de Infinitivo',
    focus: ['Pasiva refleja', 'Sub. Sustantiva de Sujeto', 'Perífrasis / Infinitivo', 'PAU Madrid'],
    sentence: 'Se teme que la reforma perjudique a los pequeños comercios.',
    summary:
      'Oración pasiva refleja cuya función de Sujeto Paciente es desempeñada por una Oración Subordinada Sustantiva («Se teme eso» / «Se temen esas cosas»).',
    omittedSubject: null,
    isImpersonal: false,
    verbs: ['Se teme', 'perjudique'],
    subjectText: 'que la reforma perjudique a los pequeños comercios',
    predicateType: 'Pasiva refleja con Sub. Sustantiva Sujeto',
    practiceSteps: [
      {
        fragment: 'que la reforma perjudique a los pequeños comercios',
        expectedCategory: 'Sub. Sustantiva',
        expectedFunction: 'Sujeto',
        hints: [
          'Sustituye toda la subordinada por «eso» y luego pásalo a plural («esas cosas»).',
          'Observa la concordancia: «Se teme ESO» → «Se TEMEN esas cosas».',
          'Por concordar con el verbo con «se», la oración es pasiva refleja y la subordinada sustantiva es su Sujeto Paciente.'
        ],
        explanation:
          '«que la reforma perjudique a los pequeños comercios» es una Sub. Sustantiva en función de Sujeto (Paciente) de «Se teme» («Se temen esas cosas»).'
      },
      {
        fragment: 'a los pequeños comercios',
        expectedCategory: 'GPrep',
        expectedFunction: 'CI',
        hints: [
          'En la NGLE, ¿qué complemento selecciona habitualmente el verbo «perjudicar» (al igual que «beneficiar» o «afectar»)?',
          'Comprueba la pronominalización: «La reforma LES perjudique» (aunque en ciertos contextos admite también CD, la NGLE analiza el destinatario/afectado con «a» como CI/CD según pasivización; aquí «Les perjudique» destaca el CI).'
        ],
        explanation:
          '«a los pequeños comercios» funciona como CI (o CD de persona/entidad según el uso; la NGLE señala la alternancia en «perjudicar» y la pronominalización preferente en dativo «les» cuando el sujeto es inanimado como «la reforma»).'
      }
    ],
    tree: {
      role: 'Oración Compuesta (Nivel PAU)',
      category: 'O · Pasiva refleja con Sub. Sustantiva Sujeto',
      ngleNote: '«Se» es marca de pasiva refleja: prueba «Se teme eso» / «Se temen esas cosas».',
      children: [
        {
          role: 'Predicado Verbal (PV)',
          category: 'GV',
          children: [
            { word: 'Se', morph: 'Marca de pasiva refleja', role: 'MPR', category: 'Pron (MPR)' },
            { word: 'teme', morph: 'V · 3.ª sg. pres. ind.', role: 'N', category: 'V' }
          ]
        },
        {
          role: 'Sujeto Paciente (Arg.)',
          category: 'Sub. Sustantiva',
          ngleNote: 'Concuerda con el verbo al sustituirse por un GN plural: «Se temen esas consecuencias».',
          children: [
            { word: 'que', morph: 'Conj. subordinante completiva', role: 'Nexo', category: 'Conj' },
            {
              role: 'Sujeto (Arg.)',
              category: 'GN',
              children: [
                { word: 'la', morph: 'Det. art. fem. sg.', role: 'Det', category: 'Det' },
                { word: 'reforma', morph: 'Sust. fem. sg.', role: 'N', category: 'Sust' }
              ]
            },
            {
              role: 'Predicado Verbal (PV)',
              category: 'GV',
              children: [
                { word: 'perjudique', morph: 'V · 3.ª sg. pres. subj.', role: 'N', category: 'V' },
                {
                  role: 'CI / CD (Arg.)',
                  category: 'GPrep',
                  ngleNote: 'Con sujeto inanimado («la reforma»), la NGLE señala la preferencia por dativo (CI: «les perjudique»).',
                  children: [
                    { word: 'a', morph: 'Preposición', role: 'E (Prep)', category: 'Prep' },
                    {
                      role: 'Término',
                      category: 'GN',
                      children: [
                        { word: 'los', morph: 'Det. art. masc. pl.', role: 'Det', category: 'Det' },
                        {
                          role: 'CN',
                          category: 'GAdj',
                          children: [{ word: 'pequeños', morph: 'Adj. calif. masc. pl.', role: 'N', category: 'Adj' }]
                        },
                        { word: 'comercios', morph: 'Sust. masc. pl.', role: 'N', category: 'Sust' }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  },

  {
    id: '2bach-03',
    level: '2bach',
    criteria: ['CE 9.2', 'CE 9.3'],
    type: 'compuesta',
    subtype: 'Construcción absoluta de participio + Subordinada Sustantiva de infinitivo',
    focus: ['Construcción absoluta', 'Sub. Sustantiva de infinitivo', 'PAU Madrid'],
    sentence: 'Concluida la reunión, el comité decidió aplazar la votación.',
    summary:
      'Oración compuesta de nivel PAU Madrid: construcción absoluta de participio con sujeto propio («la reunión») y subordinada sustantiva de infinitivo en función de CD.',
    omittedSubject: null,
    isImpersonal: false,
    verbs: ['Concluida', 'decidió', 'aplazar'],
    subjectText: 'O. principal: el comité · Constr. absoluta: la reunión',
    predicateType: 'Construcción Absoluta + Predicado Verbal con Sub. Sustantiva de Infinitivo',
    practiceSteps: [
      {
        fragment: 'Concluida la reunión',
        expectedCategory: 'Construcción',
        expectedFunction: 'Adjunto Oracional',
        hints: [
          'Observa la forma no personal inicial («Concluida», participio femenino singular) concordando con «la reunión».',
          'Tiene valor temporal/perfectivo (= «Una vez que concluyó la reunión») y va separada por coma.',
          'En la NGLE recibe el nombre de Construcción Absoluta de participio.'
        ],
        explanation:
          '«Concluida la reunión» es una Construcción Absoluta de participio (adjunto oracional temporal) con predicado («Concluida») y sujeto propio («la reunión»).'
      },
      {
        fragment: 'aplazar la votación',
        expectedCategory: 'Sub. Sustantiva',
        expectedFunction: 'CD',
        hints: [
          'Comprueba si «decidió aplazar» es perífrasis verbal o si «aplazar la votación» se puede sustituir por «eso / lo».',
          'Prueba: «El comité decidió ESO» → «El comité LO decidió». Por tanto, NO es perífrasis.',
          'Es una Oración Subordinada Sustantiva de infinitivo en función de CD.'
        ],
        explanation:
          '«aplazar la votación» es una Sub. Sustantiva de infinitivo en función de CD («El comité lo decidió»). «decidir» conserva su significado léxico pleno.'
      }
    ],
    tree: {
      role: 'Oración Compuesta (Nivel PAU)',
      category: 'O · Construcción absoluta + Sub. Sustantiva de infinitivo',
      ngleNote: 'Nótese que «decidió aplazar» NO es perífrasis verbal porque «aplazar la votación» conmuta por «lo».',
      children: [
        {
          role: 'Adjunto Oracional (Temporal)',
          category: 'Construcción Absoluta',
          traditional: 'Cláusula absoluta de participio',
          ngleNote: 'El participio «Concluida» actúa como predicado y concuerda con su sujeto «la reunión».',
          children: [
            {
              role: 'Predicado (Participio)',
              category: 'GV (Part.)',
              children: [{ word: 'Concluida', morph: 'V · participio fem. sg.', role: 'N (Part.)', category: 'V (Part.)' }]
            },
            {
              role: 'Sujeto (de la constr.)',
              category: 'GN',
              children: [
                { word: 'la', morph: 'Det. art. fem. sg.', role: 'Det', category: 'Det' },
                { word: 'reunión,', morph: 'Sust. fem. sg.', role: 'N', category: 'Sust' }
              ]
            }
          ]
        },
        {
          role: 'Oración Principal',
          category: 'O · Predicativa transitiva',
          children: [
            {
              role: 'Sujeto (Arg.)',
              category: 'GN',
              children: [
                { word: 'el', morph: 'Det. art. masc. sg.', role: 'Det', category: 'Det' },
                { word: 'comité', morph: 'Sust. masc. sg.', role: 'N', category: 'Sust' }
              ]
            },
            {
              role: 'Predicado Verbal (PV)',
              category: 'GV',
              children: [
                { word: 'decidió', morph: 'V · 3.ª sg. pret. perf. simple ind.', role: 'N', category: 'V' },
                {
                  role: 'CD (Arg.)',
                  category: 'Sub. Sustantiva (Infinitivo)',
                  ngleNote: 'Prueba: «El comité lo decidió». Sujeto tácito correferencial con «el comité».',
                  children: [
                    {
                      role: 'Predicado Verbal (PV)',
                      category: 'GV',
                      children: [
                        { word: 'aplazar', morph: 'V · infinitivo simple', role: 'N', category: 'V (Inf.)' },
                        {
                          role: 'CD (Arg.)',
                          category: 'GN',
                          children: [
                            { word: 'la', morph: 'Det. art. fem. sg.', role: 'Det', category: 'Det' },
                            { word: 'votación', morph: 'Sust. fem. sg.', role: 'N', category: 'Sust' }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  }
];
