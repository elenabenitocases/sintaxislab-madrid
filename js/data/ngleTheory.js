// Base teórica y matriz de diagnóstico pedagógico según la NGLE y el GTG (RAE - ASALE)

export const NGLE_GLOSSARY_SECTIONS = [
  {
    id: 'grupos',
    title: 'Grupos sintácticos (Sintagmas)',
    subtitle: 'La NGLE prefiere «grupo sintáctico» (GN, GV, GAdj, GAdv, GPrep), equivalente a «sintagma».',
    items: [
      {
        term: 'Grupo Nominal (GN)',
        traditional: 'Sintagma Nominal (SN)',
        definition: 'Grupo cuyo núcleo es un sustantivo o pronombre. Puede llevar determinantes (Det), modificadores o complementos del nombre (CN) y aposiciones.',
        example: '[Los [jóvenes] [estudiantes de Filología]]'
      },
      {
        term: 'Grupo Verbal (GV)',
        traditional: 'Sintagma Verbal (SV)',
        definition: 'Grupo cuyo núcleo es un verbo (simple, compuesto o perífrasis verbal). Constituye el Predicado (Nominal o Verbal) y acoge argumentos y adjuntos.',
        example: '[entregaron el informe ayer con puntualidad]'
      },
      {
        term: 'Grupo Adjetival (GAdj)',
        traditional: 'Sintagma Adjetival (SAdj)',
        definition: 'Grupo cuyo núcleo es un adjetivo. Puede llevar cuantificadores/modificadores adverbiales y Complemento del Adjetivo (CAdj).',
        example: '[muy orgulloso de su equipo]'
      },
      {
        term: 'Grupo Adverbial (GAdv)',
        traditional: 'Sintagma Adverbial (SAdv)',
        definition: 'Grupo cuyo núcleo es un adverbio. Puede llevar modificadores cuantificativos y Complemento del Adverbio (CAdv).',
        example: '[bastante lejos de la estación]'
      },
      {
        term: 'Grupo Preposicional (GPrep)',
        traditional: 'Sintagma Preposicional (SPrep)',
        definition: 'En la NGLE, la preposición es el núcleo (o enlace) que exige un Término (GN, GAdv, GAdj u oración subordinada sustantiva).',
        example: '[de [la biblioteca municipal]]'
      }
    ]
  },
  {
    id: 'funciones',
    title: 'Funciones sintácticas: Argumentos y Adjuntos',
    subtitle: 'Distinción clave de la NGLE: los argumentos son exigidos por el significado del verbo; los adjuntos aportan información opcional.',
    items: [
      {
        term: 'Sujeto (Suj) · Argumento',
        traditional: 'Sujeto',
        definition: 'Concuerda obligatoriamente en número y persona con el verbo. Nunca va introducido por preposición (salvo casos excepcionales como «entre»). Puede ser expreso o tácito (SO).',
        example: 'Me gustan [las novelas históricas] → Me gusta [la novela histórica].'
      },
      {
        term: 'Complemento Directo (CD) · Argumento',
        traditional: 'CD',
        definition: 'Argumento de los verbos transitivos. Se sustituye por lo/la/los/las y pasa a sujeto paciente en pasiva perifrástica. Lleva «a» cuando se refiere a persona o ser animado determinado.',
        example: 'Vimos [a tu hermana] → [La] vimos.'
      },
      {
        term: 'Complemento Indirecto (CI) · Argumento / Adjunto',
        traditional: 'CI',
        definition: 'Designa al destinatario, experimentante o beneficiario. Siempre es GPrep con «a» o pronombre átono (le/les, me/te/se/nos/os). Admite duplicación.',
        example: 'Entregaron el premio [a la ganadora] → [Le] entregaron el premio.'
      },
      {
        term: 'Complemento de Régimen (CRég) · Argumento',
        traditional: 'CRV / Suplemento',
        definition: 'GPrep cuya preposición viene exigida léxicamente por el verbo (confiar en, acordarse de, depender de, insistir en). Al pronominalizar conserva la preposición: «confío en ello».',
        example: 'Todos confiamos [en tu criterio] → Confiamos [en ello].'
      },
      {
        term: 'Atributo (Atrib) · Argumento',
        traditional: 'Atributo',
        definition: 'Complemento exigido por verbos copulativos (ser, estar, parecer) o semicopulativos (volverse, quedarse, resultar). Con copulativos se sustituye por el pronombre neutro «lo».',
        example: 'Tu propuesta parece [muy razonable] → Tu propuesta [lo] parece.'
      },
      {
        term: 'Complemento Predicativo (CPvo)',
        traditional: 'C. Predicativo',
        definition: 'Atribuye una propiedad al sujeto o al CD a través de un verbo predicativo (no copulativo). Concuerda en género y número con el sujeto o CD y NO se sustituye por «lo».',
        example: 'Los corredores llegaron [exhaustos] (concuerda con «corredores»).'
      },
      {
        term: 'Complemento Locativo Argumental (CLA) y de Medida (CMA)',
        traditional: 'Antes considerados CC de lugar o cantidad',
        definition: 'En la NGLE, complementos de lugar o medida exigidos por verbos como residir, vivir, poner, caber, pesar, medir o costar.',
        example: 'Reside [en Alcalá] (CLA) · La maleta pesa [diez kilos] (CMA).'
      },
      {
        term: 'Complemento Circunstancial (CC) · Adjunto',
        traditional: 'CC (Tiempo, Lugar, Modo, Causa, Instrumento, Compañía, Cantidad, Finalidad)',
        definition: 'Adjunto no exigido por el verbo. Puede eliminarse sin que la oración resulte agramatical y goza de gran movilidad.',
        example: 'Estudiaron el tema [en la biblioteca] [durante toda la tarde].'
      },
      {
        term: 'Complemento Agente (CAg) · Adjunto',
        traditional: 'C. Agente',
        definition: 'GPrep encabezado por «por» en oraciones pasivas perifrásticas que designa al agente de la acción verbal. Corresponde al sujeto en la voz activa.',
        example: 'La novela fue traducida [por una especialista].'
      },
      {
        term: 'Modificador Oracional (MO) / Complemento Periférico',
        traditional: 'Atributo oracional / Complemento oracional',
        definition: 'Queda fuera del predicado (a menudo separado por pausas/comas). Expresa la actitud del hablante, el marco o el tópico.',
        example: '[Afortunadamente], el tren llegó a su hora.'
      }
    ]
  },
  {
    id: 'compuesta',
    title: 'Oración compuesta en la NGLE (cambios clave respecto a la tradición)',
    subtitle: 'La NGLE simplifica y hace más coherente la subordinación: sustantivas, de relativo (con antecedente, libres y semilibres) y construcciones.',
    items: [
      {
        term: 'Coordinadas y Yuxtapuestas',
        traditional: 'Coordinadas (copulativas, disyuntivas, adversativas) y yuxtapuestas',
        definition: 'En la NGLE desaparecen las «explicativas» y «distributivas» como clases independientes (se reanalizan como disyuntivas o yuxtapuestas). Las tres clases principales son copulativas, disyuntivas y adversativas.',
        example: '[Estudió toda la semana], pero [el examen le pareció difícil].'
      },
      {
        term: 'Subordinadas Sustantivas',
        traditional: 'Subordinadas Sustantivas',
        definition: 'Desempeñan funciones propias de un GN (Sujeto, CD, Término de GPrep en CRég/CN/CAdj/CAdv/CI). Se sustituyen por «eso / esas cosas». Incluyen declarativas (que), interrogativas indirectas (si, qué, quién...) y de infinitivo.',
        example: 'Me preocupa [que no lleguen a tiempo] (= Me preocupa eso).'
      },
      {
        term: 'Subordinadas de Relativo con antecedente expreso',
        traditional: 'Subordinadas Adjetivas',
        definition: 'Modifican a un sustantivo antecedente funcionando como CN (especificativas o explicativas). El relativo (que, cual, quien, cuyo, donde, cuando, como) desempeña siempre una función sintáctica dentro de la subordinada.',
        example: 'El libro [que recomendó la profesora] está agotado.'
      },
      {
        term: 'Subordinadas de Relativo Libres y Semilibres',
        traditional: 'Adjetivas sustantivadas y adverbiales propias de lugar/tiempo/modo',
        definition: 'Gran novedad de la NGLE: las encabezadas por quien, cuanto, donde, cuando, como sin antecedente son RELATIVAS LIBRES; las introducidas por el que, la que, los que son RELATIVAS SEMILIBRES (con núcleo nominal tácito).',
        example: 'Nos veremos [donde quedamos ayer] (Rel. libre · CCL) · [Quien estudia] aprueba (Rel. libre · Suj).'
      },
      {
        term: 'Construcciones (antes «adverbiales impropias»)',
        traditional: 'Subordinadas adverbiales impropias',
        definition: 'La NGLE abandona la etiqueta «adverbial impropia» y habla de construcciones: causales, finales, ilativas (luego, así que, conque), condicionales, concesivas, consecutivas (tan... que) y comparativas.',
        example: '[Aunque llovía intensamente], salieron a caminar (Construcción concesiva).'
      }
    ]
  },
  {
    id: 'se',
    title: 'Valores de «se» según la NGLE',
    subtitle: 'Imprescindible desde 3.º ESO hasta la PAU de Madrid.',
    items: [
      {
        term: 'Con función sintáctica (CD o CI)',
        traditional: 'Variante de le, reflexivo, recíproco, dativo',
        definition: '1) Variante de le/les ante lo/la/los/las (Se lo dije -> CI). 2) Reflexivo (Se lava las manos -> CI; Se peina -> CD). 3) Recíproco (Se escriben cartas -> CI). 4) Dativo aspectual (Se leyó el libro entero -> CI/Dativo).',
        example: 'Ana [se] (CI) compró un diccionario.'
      },
      {
        term: 'Sin función sintáctica (marca gramatical)',
        traditional: 'Pasiva refleja, impersonal refleja, pronominal/voz media',
        definition: '1) Marca de pasiva refleja: verbo en 3.ª pers. concordando con sujeto paciente (Se venden pisos). 2) Marca de impersonal refleja: verbo en 3.ª pers. sg. sin sujeto posible (Se vive bien aquí). 3) Parte del verbo pronominal o voz media (arrepentirse, quejarse, romperse).',
        example: '[Se] alquilan habitaciones (Pasiva refleja) · [Se] trabaja mejor en silencio (Impersonal refleja).'
      }
    ]
  }
];

// Etiquetas estándar disponibles para los selectores de práctica guiada
export const CATEGORY_OPTIONS = [
  { value: 'GN', label: 'GN (Grupo Nominal)' },
  { value: 'GPrep', label: 'GPrep (Grupo Preposicional)' },
  { value: 'GAdj', label: 'GAdj (Grupo Adjetival)' },
  { value: 'GAdv', label: 'GAdv (Grupo Adverbial)' },
  { value: 'GV', label: 'GV (Grupo Verbal)' },
  { value: 'Sub. Sustantiva', label: 'Or. Subordinada Sustantiva' },
  { value: 'Sub. Relativo', label: 'Or. Subordinada de Relativo (con antecedente)' },
  { value: 'Sub. Relativo Libre', label: 'Or. Subordinada de Relativo Libre / Semilibre' },
  { value: 'Construcción', label: 'Construcción (causal, final, condicional, concesiva, ilativa...)' },
  { value: 'Or. Coordinada', label: 'Oración Coordinada / Yuxtapuesta' }
];

export const FUNCTION_OPTIONS = [
  { value: 'Sujeto', label: 'Sujeto (Argumento)' },
  { value: 'CD', label: 'CD · Complemento Directo (Argumento)' },
  { value: 'CI', label: 'CI · Complemento Indirecto' },
  { value: 'Atributo', label: 'Atributo (con verbo copulativo/semicop.)' },
  { value: 'CRég', label: 'CRég · Complemento de Régimen (Argumento)' },
  { value: 'CPvo', label: 'CPvo · Complemento Predicativo' },
  { value: 'CLA', label: 'CLA · Complemento Locativo Argumental' },
  { value: 'CMA', label: 'CMA · Complemento de Medida Argumental' },
  { value: 'CAg', label: 'CAg · Complemento Agente (pasiva)' },
  { value: 'CC', label: 'CC · Complemento Circunstancial (Adjunto)' },
  { value: 'CN', label: 'CN · Complemento del Nombre' },
  { value: 'CAdj', label: 'CAdj · Complemento del Adjetivo' },
  { value: 'CAdv', label: 'CAdv · Complemento del Adverbio' },
  { value: 'Término', label: 'Término (dentro de GPrep)' },
  { value: 'Modificador Oracional', label: 'Modificador Oracional (Complemento periférico)' },
  { value: 'Adjunto Oracional', label: 'Adjunto / Construcción (causal, concesiva, condicional, final...)' }
];

// Matriz inteligente de retroalimentación formativa ante confusiones frecuentes (NO revela la solución directamente)
export function getDiagnosticFeedback(chosenFn, expectedFn, chosenCat, expectedCat, fragmentText) {
  const hints = [];

  if (chosenCat && expectedCat && normalizeTag(chosenCat) !== normalizeTag(expectedCat)) {
    hints.push(buildCategoryHint(chosenCat, expectedCat, fragmentText));
  }

  if (chosenFn && expectedFn && normalizeTag(chosenFn) !== normalizeTag(expectedFn)) {
    hints.push(buildFunctionHint(chosenFn, expectedFn, fragmentText));
  }

  return hints.filter(Boolean);
}

export function normalizeTag(val = '') {
  const v = val.toLowerCase().trim();
  if (v.startsWith('cc')) return 'cc';
  if (v.includes('crég') || v.includes('creg') || v.includes('régimen')) return 'creg';
  if (v.includes('cpvo') || v.includes('predicativo')) return 'cpvo';
  if (v.includes('atrib')) return 'atributo';
  if (v.includes('suj')) return 'sujeto';
  if (v.includes('cd') || v.includes('directo')) return 'cd';
  if (v.includes('ci') || v.includes('indirecto')) return 'ci';
  if (v.includes('cag') || v.includes('agente')) return 'cag';
  if (v.includes('cla') || v.includes('locativo arg')) return 'cla';
  if (v.includes('cma') || v.includes('medida arg')) return 'cma';
  if (v.includes('modificador oracional') || v.includes('periférico')) return 'modificador oracional';
  if (v.includes('adjunto oracional') || v.includes('construcción')) return 'adjunto oracional';
  if (v.includes('relativo libre') || v.includes('semilibre')) return 'sub. relativo libre';
  if (v.includes('relativo')) return 'sub. relativo';
  if (v.includes('sustantiva')) return 'sub. sustantiva';
  if (v.includes('coordinada') || v.includes('yuxtapuesta')) return 'or. coordinada';
  if (v === 'cn' || v.includes('del nombre')) return 'cn';
  if (v === 'cadj' || v.includes('del adjetivo')) return 'cadj';
  if (v === 'cadv' || v.includes('del adverbio')) return 'cadv';
  if (v.includes('término')) return 'término';
  return v;
}

function buildCategoryHint(chosen, expected, fragment) {
  const c = normalizeTag(chosen);
  const e = normalizeTag(expected);

  if (e === 'gprep' && c !== 'gprep') {
    return `Revisa la categoría de «${fragment}»: ¿cuál es la primera palabra que encabeza el grupo? Cuando un grupo empieza por preposición, no puede ser ${chosen}.`;
  }
  if (e === 'gadj' && c === 'gadv') {
    return `Fíjate en la categoría de «${fragment}»: prueba a cambiarlo de género o número. ¿Permanece invariable (como un adverbio) o concuerda con un sustantivo (como un adjetivo)?`;
  }
  if (e === 'gadv' && c === 'gadj') {
    return `Revisa «${fragment}»: ¿admite variación de género y número? Si es una palabra invariable, no forma un Grupo Adjetival.`;
  }
  if (e === 'sub. sustantiva' && (c === 'sub. relativo' || c === 'sub. relativo libre')) {
    return `Atención a la categoría de «${fragment}»: ¿tiene el nexo un antecedente sustantivo al que sustituya, o puedes reemplazar TODA la oración por el pronombre «eso»?`;
  }
  if (e === 'sub. relativo' && c === 'sub. sustantiva') {
    return `Comprueba «${fragment}»: ¿puedes sustituir toda la oración por «eso», o más bien modifica a un sustantivo anterior y su nexo puede cambiarse por «el cual / la cual»?`;
  }
  if (e === 'sub. relativo libre' && (c === 'construcción' || c === 'adjunto oracional' || c === 'sub. sustantiva')) {
    return `Recuerda el enfoque de la NGLE para «${fragment}»: fíjate si está encabezada por un relativo sin antecedente expreso (como «donde», «cuando», «como», «quien», «cuanto» o «el que»).`;
  }
  if (e === 'construcción' && (c === 'sub. sustantiva' || c === 'sub. relativo')) {
    return `Observa el nexo de «${fragment}»: expresa una relación lógico-semántica (causa, finalidad, condición, concesión, consecuencia...) y no equivale a «eso» ni modifica a un antecedente.`;
  }
  return `La categoría elegida (${chosen}) no coincide con la estructura interna de «${fragment}». Identifica primero cuál es su núcleo o si contiene un verbo conjugado / no personal.`;
}

function buildFunctionHint(chosen, expected, fragment) {
  const c = normalizeTag(chosen);
  const e = normalizeTag(expected);

  if (c === 'cc' && e === 'creg') {
    return `Cuidado con una confusión muy habitual: «${fragment}» no es un adjunto opcional. ¿La preposición que lo introduce viene exigida por el propio verbo? Prueba a sustituir el término por «eso/ello» manteniendo la preposición.`;
  }
  if (c === 'creg' && e === 'cc') {
    return `Comprueba si el verbo realmente exige la preposición de «${fragment}» para completar su significado, o si se trata de una circunstancia opcional (adjunto) que podrías suprimir sin afectar a la gramaticalidad.`;
  }
  if (c === 'cc' && e === 'cpvo') {
    return `¡Buen intento, pero haz la prueba de concordancia! Si cambias de número o género el sujeto (o el CD), ¿cambia también «${fragment}»? Un CCM es invariable; esta función concuerda con el sustantivo al que se refiere.`;
  }
  if (c === 'atributo' && e === 'cpvo') {
    return `Fíjate en el verbo de la oración: ¿es un verbo copulativo (ser, estar, parecer) y puedes sustituir «${fragment}» por «lo», o se trata de un verbo predicativo pleno?`;
  }
  if (c === 'cpvo' && e === 'atributo') {
    return `Observa el tipo de verbo: es un verbo copulativo (o semicopulativo). Prueba a sustituir «${fragment}» por el pronombre neutro «lo».`;
  }
  if (c === 'cd' && e === 'sujeto') {
    return `¡Haz la prueba de la concordancia! Cambia «${fragment}» de singular a plural (o viceversa): si el verbo te obliga a cambiar de número también, entonces no es CD.`;
  }
  if (c === 'sujeto' && e === 'cd') {
    return `Comprueba la concordancia verbal con «${fragment}»: si cambias su número, ¿cambia el verbo? Además, prueba a sustituirlo por «lo / la / los / las».`;
  }
  if (c === 'cd' && e === 'ci') {
    return `Haz la prueba de pronominalización con «${fragment}» y comprueba si al pasar la oración a pasiva este grupo se convierte en sujeto paciente o permanece igual (sustituible por «le / les»).`;
  }
  if (c === 'ci' && e === 'cd') {
    return `¡Cuidado con el leísmo! Aunque «${fragment}» lleve la preposición «a» (por ser persona), prueba a pasarlo a pasiva o a cambiarlo a femenino («la / las») para verificar su función.`;
  }
  if (c === 'cc' && e === 'cla') {
    return `En gramática tradicional se llamaba CCL, pero según la NGLE fíjate en el verbo: ¿el verbo exige un lugar para tener sentido completo (argumento) o puedes eliminarlo sin problema?`;
  }
  if (c === 'cc' && e === 'cag') {
    return `Fíjate en la voz del verbo (ser + participio): «${fragment}» introducido por «por» señala quién realiza la acción. Si pasas la oración a activa, ¿qué función desempeñaría?`;
  }
  if (c === 'cc' && e === 'modificador oracional') {
    return `Observa la posición y la pausa (coma) de «${fragment}»: no modifica solo al verbo, sino a toda la oración expresando la valoración o el marco del hablante.`;
  }
  if (c === 'cd' && e === 'atributo') {
    return `Aunque «${fragment}» se puede sustituir por «lo», recuerda comprobar el tipo de verbo: los verbos copulativos nunca llevan Complemento Directo.`;
  }
  return `La función seleccionada (${chosen}) para «${fragment}» no supera las pruebas sintácticas de la NGLE. Comprueba si es un argumento exigido por el verbo o un adjunto, y aplica la prueba de sustitución o concordancia.`;
}
