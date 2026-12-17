// Currículo oficial de Lengua Castellana y Literatura - Comunidad de Madrid (LOMLOE)
// Decreto 65/2022 (ESO) y Decreto 64/2022 (Bachillerato) - Competencia Específica 9 (Reflexión sobre la lengua)

export const MADRID_LEVELS = [
  {
    id: '1eso',
    shortLabel: '1.º ESO',
    label: '1.º de ESO',
    stage: 'ESO',
    decree: 'Decreto 65/2022 (Comunidad de Madrid)',
    competency: 'CE 9 · Reflexión sobre la lengua',
    competencyText:
      'Movilizar el conocimiento sobre la estructura de la lengua y sus usos y reflexionar de manera progresivamente autónoma sobre las elecciones lingüísticas y discursivas, con la terminología adecuada.',
    criteria: [
      {
        code: '9.1',
        text: 'Revisar los textos propios de manera guiada y hacer propuestas de mejora argumentando los cambios a partir de la reflexión metalingüística.'
      },
      {
        code: '9.2',
        text: 'Identificar y distinguir las categorías gramaticales (variables e invariables) y los grupos sintácticos básicos, utilizando la terminología de la NGLE.'
      },
      {
        code: '9.3',
        text: 'Reconocer la estructura de la oración simple básica (sujeto expreso y tácito, predicado nominal y verbal, CD y CC) mediante pruebas de concordancia y sustitución.'
      }
    ],
    saberes: [
      'Categorías gramaticales: sustantivo, adjetivo, determinante, pronombre, verbo, adverbio, preposición y conjunción.',
      'Grupos sintácticos: Grupo Nominal (GN), Grupo Adjetival (GAdj), Grupo Adverbial (GAdv), Grupo Preposicional (GPrep) y Grupo Verbal (GV).',
      'Sujeto expreso y sujeto tácito u omitido (SO). Prueba de la concordancia.',
      'Predicado nominal (verbo copulativo + Atributo) y predicado verbal.',
      'Complemento Directo (CD) y Complementos Circunstanciales (CCT, CCL, CCM, CCCant).'
    ],
    focusTags: ['Oración simple', 'Sujeto y Predicado', 'Atributo', 'CD', 'CC']
  },
  {
    id: '2eso',
    shortLabel: '2.º ESO',
    label: '2.º de ESO',
    stage: 'ESO',
    decree: 'Decreto 65/2022 (Comunidad de Madrid)',
    competency: 'CE 9 · Reflexión sobre la lengua',
    competencyText:
      'Movilizar el conocimiento sobre la estructura de la lengua y sus usos, identificando funciones sintácticas en la oración simple y aplicando pruebas gramaticales.',
    criteria: [
      {
        code: '9.1',
        text: 'Revisar y mejorar enunciados propios y ajenos corrigiendo errores de concordancia, leísmo, laísmo y loísmo desde el análisis sintáctico.'
      },
      {
        code: '9.2',
        text: 'Distinguir oraciones personales (con sujeto expreso o tácito) de oraciones impersonales (fenómenos atmosféricos, haber, hacer, ser).'
      },
      {
        code: '9.3',
        text: 'Analizar morfosintácticamente oraciones simples reconociendo CD, CI, Atributo, CC y Complemento Agente en pasiva perifrástica.'
      }
    ],
    saberes: [
      'Oraciones impersonales frente a oraciones con sujeto tácito.',
      'Complemento Directo (CD) con preposición «a» de persona y Complemento Indirecto (CI).',
      'Pronombres átonos y pruebas de pronominalización (lo/la/los/las frente a le/les).',
      'Oraciones pasivas perifrásticas y Complemento Agente (CAg).',
      'Modalidad oracional: enunciativa, interrogativa, exclamativa, imperativa, dubitativa y desiderativa.'
    ],
    focusTags: ['Impersonales', 'CD y CI', 'Pasiva perifrástica', 'CAg', 'Modalidad']
  },
  {
    id: '3eso',
    shortLabel: '3.º ESO',
    label: '3.º de ESO',
    stage: 'ESO',
    decree: 'Decreto 65/2022 (Comunidad de Madrid)',
    competency: 'CE 9 · Reflexión sobre la lengua',
    competencyText:
      'Consolidar el análisis de la oración simple completa según la NGLE, distinguiendo complementos argumentales y adjuntos e iniciándose en la coordinación.',
    criteria: [
      {
        code: '9.1',
        text: 'Argumentar la función sintáctica de los constituyentes mediante pruebas formales (conmutación, concordancia, pasivización y eliminación).'
      },
      {
        code: '9.2',
        text: 'Distinguir complementos argumentales (sujeto, CD, CRég) de adjuntos (CC), así como diferenciar el Complemento Predicativo del Atributo y del CCM.'
      },
      {
        code: '9.3',
        text: 'Reconocer los valores básicos del pronombre «se» (reflexivo, recíproco, pasiva refleja e impersonal refleja) y las oraciones coordinadas y yuxtapuestas.'
      }
    ],
    saberes: [
      'Complemento de Régimen (CRég) seleccionado por el verbo frente a Complementos Circunstanciales.',
      'Complemento Predicativo (CPvo) subjetivo y objetivo frente a Atributo y CCM.',
      'Noción de argumento (exigido por el predicado) y adjunto (opcional) según la NGLE.',
      'Valores fundamentales de «se»: reflexivo, recíproco, variante de «le», pasiva refleja e impersonal refleja.',
      'Introducción a la oración compuesta: yuxtaposición y coordinación (copulativa, disyuntiva, adversativa).'
    ],
    focusTags: ['CRég', 'CPvo', 'Argumentos vs Adjuntos', 'Valores de se', 'Coordinación']
  },
  {
    id: '4eso',
    shortLabel: '4.º ESO',
    label: '4.º de ESO',
    stage: 'ESO',
    decree: 'Decreto 65/2022 (Comunidad de Madrid)',
    competency: 'CE 9 · Reflexión sobre la lengua',
    competencyText:
      'Analizar la estructura de la oración compuesta con la terminología actualizada de la NGLE y el GTG, integrando la reflexión sintáctica en la comprensión y producción textual.',
    criteria: [
      {
        code: '9.1',
        text: 'Analizar y transformar oraciones compuestas por coordinación, yuxtaposición y subordinación para mejorar la cohesión de los textos propios.'
      },
      {
        code: '9.2',
        text: 'Identificar oraciones subordinadas sustantivas (con conjunción, interrogativas indirectas y de infinitivo) y precisar su función dentro de la oración principal.'
      },
      {
        code: '9.3',
        text: 'Reconocer oraciones subordinadas de relativo con antecedente expreso (especificativas y explicativas) y la función del nexo relativo dentro de su cláusula, así como construcciones causales, finales y condicionales.'
      }
    ],
    saberes: [
      'Coordinación (copulativa, disyuntiva, adversativa) y yuxtaposición.',
      'Oraciones subordinadas sustantivas: declarativas (que), interrogativas indirectas (si, qué, quién...) y de infinitivo.',
      'Oraciones subordinadas de relativo con antecedente expreso (doble papel del relativo: nexo + función sintáctica).',
      'Primeras construcciones no sustantivas ni de relativo (NGLE): causales, finales, condicionales y temporales.',
      'Perífrasis verbales frecuentes y locuciones verbales.'
    ],
    focusTags: ['Sub. Sustantiva', 'Sub. de Relativo', 'Coordinadas', 'Construcciones']
  },
  {
    id: '1bach',
    shortLabel: '1.º Bach.',
    label: '1.º de Bachillerato',
    stage: 'Bachillerato',
    decree: 'Decreto 64/2022 (Comunidad de Madrid)',
    competency: 'CE 9 · Reflexión sobre la lengua',
    competencyText:
      'Consolidar y profundizar en el conocimiento explícito y sistemático sobre la estructura de la lengua según la NGLE, formulando hipótesis y contrastando pares mínimos.',
    criteria: [
      {
        code: '9.1',
        text: 'Revisar textos propios y ajenos con rigor metalingüístico, resolviendo ambigüedades sintácticas, anacolutos y errores de régimen preposicional.'
      },
      {
        code: '9.2',
        text: 'Analizar oraciones subordinadas de relativo con antecedente, libres (quien, donde, cuando, como) y semilibres (el que), precisando el papel sintáctico del relativo.'
      },
      {
        code: '9.3',
        text: 'Clasificar y analizar construcciones causales, finales, ilativas, condicionales, concesivas, consecutivas y comparativas, así como argumentos locativos y de medida (CLA, CMA) y todos los valores de «se».'
      }
    ],
    saberes: [
      'Complemento Locativo Argumental (CLA) y Complemento de Medida Argumental (CMA).',
      'Clasificación completa de los valores de «se» (incluidos dativo aspectual, voz media y pronominal inherente).',
      'Subordinadas de relativo libres (donde, cuando, como, quien, cuanto) y semilibres (el que, la que) según la NGLE.',
      'Construcciones causales, finales, ilativas, condicionales, concesivas, consecutivas, comparativas y superlativas.',
      'Pares mínimos y reflexión gramatical guiada.'
    ],
    focusTags: ['Relativas libres/semilibres', 'Construcciones NGLE', 'CLA/CMA', 'Valores de se']
  },
  {
    id: '2bach',
    shortLabel: '2.º Bach. (PAU)',
    label: '2.º de Bachillerato · PAU Madrid',
    stage: 'Bachillerato',
    decree: 'Decreto 64/2022 (Comunidad de Madrid)',
    competency: 'CE 9 · Reflexión sobre la lengua',
    competencyText:
      'Dominar el análisis morfosintáctico integral de oraciones complejas multinivel con terminología NGLE/GTG y justificar razonadamente la estructura de enunciados propios de la PAU de Madrid.',
    criteria: [
      {
        code: '9.1',
        text: 'Analizar con precisión oraciones compuestas de alta complejidad con subordinación incrustada y encadenada, siguiendo las convenciones de la NGLE y el GTG.'
      },
      {
        code: '9.2',
        text: 'Identificar complementos periféricos o modificadores oracionales (tópico, adjuntos de enunciado y enunciación), construcciones absolutas y perífrasis verbales complejas.'
      },
      {
        code: '9.3',
        text: 'Elaborar conclusiones razonadas sobre el funcionamiento sintáctico mediante análisis inverso, pares mínimos y resolución de ambigüedades estructurales.'
      }
    ],
    saberes: [
      'Oración compuesta multinivel: subordinadas dentro de subordinadas (sustantivas término de GPrep, relativas dentro de sustantivas, etc.).',
      'Modificadores oracionales / complementos periféricos (adjuntos externos del enunciado y de la enunciación, tópicos).',
      'Construcciones absolutas de participio y gerundio.',
      'Pasivas reflejas con subordinada sustantiva sujeto, impersonales reflejas y verbos pronominales.',
      'Pares mínimos y justificación metalingüística orientada a la PAU de Madrid.'
    ],
    focusTags: ['Compleja multinivel', 'Modificador oracional', 'Construcción absoluta', 'PAU Madrid']
  }
];

export function getLevelById(id) {
  return MADRID_LEVELS.find((l) => l.id === id) || MADRID_LEVELS[0];
}
