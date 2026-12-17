// Servicio híbrido de análisis morfosintáctico NGLE/GTG y retroalimentación socrática
// 1) Coincidencia exacta en banco curado -> instantáneo y 100% verificado
// 2) Proxy serverless (/api/gemini en Vercel/Netlify) o API directa Gemini con clave local
// 3) Respaldo offline heurístico básico cuando no hay IA conectada

import { CURATED_SENTENCES } from '../data/sentences.js';
import { getLevelById } from '../data/curriculum.js';
import {
  getStoredApiKey,
  getStoredModel,
  getCustomTheoryPromptContext,
  getCustomTheoryAttachments
} from './theoryStore.js';

let serverProxyAvailable = null;

export async function checkServerProxyStatus() {
  if (serverProxyAvailable !== null) return serverProxyAvailable;
  try {
    const res = await fetch('/api/gemini', { method: 'GET' });
    if (res.ok) {
      const data = await res.json();
      serverProxyAvailable = Boolean(data && data.configured);
      return serverProxyAvailable;
    }
  } catch {
    // Running statically (python http.server, GitHub Pages, file://)
  }
  serverProxyAvailable = false;
  return false;
}

export function resetProxyCache() {
  serverProxyAvailable = null;
}

function normalizeSentence(s = '') {
  return s
    .trim()
    .toLowerCase()
    .replace(/[¿¡.,;:!?]/g, '')
    .replace(/\s+/g, ' ');
}

function buildAnalysisSystemPrompt(levelId, customTheoryText) {
  const level = getLevelById(levelId);
  return `Eres un catedrático especialista en Lengua Castellana y Literatura de la Comunidad de Madrid y experto en la Nueva gramática de la lengua española (NGLE) y el Glosario de términos gramaticales (GTG) de la RAE-ASALE.

NIVEL CURRICULAR DEL ALUMNO:
- Curso: ${level.label} (${level.decree})
- Competencia: ${level.competency}
- Saberes esperados: ${level.saberes.join(' | ')}

REGLAS ESTRICTAS DE TERMINOLOGÍA NGLE / GTG:
1. Usa «Grupo» (GN, GV, GAdj, GAdv, GPrep) e indica en el campo "traditional" la equivalencia tradicional (SN, SV, SAdj, SAdv, SPrep) cuando sea útil.
2. En el GPrep, analiza siempre Enlace (Preposición) + Término.
3. Distingue Argumentos (Arg.) de Adjuntos (Adj.) cuando corresponda al nivel (especialmente desde 3.º ESO).
4. En oración compuesta (NGLE):
   - Coordinadas: copulativas, disyuntivas, adversativas (NO uses «distributivas» ni «explicativas» como clases independientes).
   - Subordinadas sustantivas (declarativas con «que», interrogativas indirectas, de infinitivo).
   - Subordinadas de relativo: con antecedente expreso (CN), libres («quien, donde, cuando, como, cuanto» sin antecedente) y semilibres («el que, la que...»). NUNCA llames «subordinada adverbial propia de lugar/tiempo/modo» a «donde/cuando/como» sin antecedente: son relativas libres.
   - Construcciones (causales, finales, ilativas, condicionales, concesivas, consecutivas, comparativas, absolutas): NO las llames «adverbiales impropias».
5. REGLA CRÍTICA DE ORDEN LINEAL EN EL ÁRBOL JSON:
   Las hojas ("word") del objeto "tree", leídas en recorrido izquierda-a-derecha, DEBEN reproducir EXACTAMENTE todas las palabras de la oración original en el MISMO orden lineal, sin omitir ni reordenar ninguna palabra. Si hay sujeto tácito (SO), indícalo en la propiedad "omittedSubject" del nodo de la oración, nunca inventando una hoja extra.
6. Adapta el rigor y las explicaciones al nivel ${level.shortLabel}.
7. Incluye SIEMPRE "practiceSteps" con 2 a 4 constituyentes clave de la oración y 3 pistas progresivas (de observación -> prueba sintáctica NGLE -> acotación) que ayuden al alumno SIN desvelar la respuesta en las pistas 1 y 2.
${customTheoryText ? `\nAPUNTES Y CRITERIOS PROPIOS DEL DOCENTE (PRIORITARIOS):\n${customTheoryText}\n` : ''}
DEVUELVE ÚNICAMENTE UN OBJETO JSON VÁLIDO (sin bloques markdown ni texto fuera del JSON) con esta estructura exacta:
{
  "sentence": "Oración original exacta",
  "level": "${level.id}",
  "criteria": ["CE 9.2", "CE 9.3"],
  "type": "simple" | "compuesta",
  "subtype": "Clasificación modal y estructural NGLE",
  "focus": ["Etiqueta 1", "Etiqueta 2"],
  "summary": "Resumen claro del análisis en 2 frases adaptado al nivel",
  "omittedSubject": null | "SO: persona y número",
  "isImpersonal": false,
  "verbs": ["verbo1"],
  "subjectText": "Texto del sujeto o Sujeto tácito (SO) o Oración impersonal",
  "predicateType": "Tipo de predicado / estructura",
  "practiceSteps": [
    {
      "fragment": "fragmento exacto de la oración",
      "expectedCategory": "GN | GPrep | GAdj | GAdv | GV | Sub. Sustantiva | Sub. Relativo | Sub. Relativo Libre | Construcción | Or. Coordinada",
      "expectedFunction": "Sujeto | CD | CI | Atributo | CRég | CPvo | CLA | CMA | CAg | CC | CN | CAdj | CAdv | Término | Modificador Oracional | Adjunto Oracional",
      "hints": ["Pista 1 (observación)", "Pista 2 (prueba sintáctica)", "Pista 3 (acotación)"],
      "explanation": "Justificación NGLE completa tras responder"
    }
  ],
  "tree": {
    "role": "Oración Simple / Oración Compuesta",
    "category": "Clasificación breve NGLE",
    "traditional": "Equivalencia tradicional si difiere",
    "omittedSubject": null,
    "ngleNote": "Nota sintáctica principal",
    "children": [
      {
        "role": "Función sintáctica",
        "category": "GN / GV / GPrep / Sub. Sustantiva...",
        "traditional": "Equivalente opcional",
        "ngleNote": "Prueba sintáctica o aclaración NGLE",
        "children": [
          { "word": "Palabra", "morph": "Categoría y rasgos morfológicos", "role": "Det / N / E / Nexo...", "category": "Det / Sust / V / Prep..." }
        ]
      }
    ]
  }
}`;
}

function buildTutorSystemPrompt(levelId, customTheoryText) {
  const level = getLevelById(levelId);
  return `Eres un tutor pedagógico de sintaxis española (NGLE / GTG de la RAE) para alumnos de ${level.label} en la Comunidad de Madrid (${level.decree}).
TU REGLA DE ORO: NUNCA des la solución definitiva directamente si el alumno acaba de equivocarse o pide ayuda inicial.
En su lugar:
1. Valora brevemente lo que sí ha observado bien.
2. Señala la contradicción o duda mediante una PRUEBA SINTÁCTICA concreta de la NGLE (concordancia, sustitución por lo/la/le/eso, pasivización, mantenimiento de preposición «en ello/de ello», variación de género/número, eliminación de adjunto).
3. Termina con una pregunta breve y guiada para que el propio alumno deduzca la función o categoría correcta.
Responde en español claro, cercano y riguroso, en máximo 4-5 líneas.
${customTheoryText ? `\nAPUNTES DEL DOCENTE:\n${customTheoryText}\n` : ''}`;
}

async function callGemini({ systemPrompt, userPrompt, jsonMode = false, includeAttachments = true }) {
  const attachments = includeAttachments ? getCustomTheoryAttachments() : [];
  const model = getStoredModel();
  const hasProxy = await checkServerProxyStatus();

  if (hasProxy) {
    const res = await fetch('/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        systemPrompt,
        userPrompt,
        jsonMode,
        attachments
      })
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || `Error del servidor (${res.status})`);
    }
    return data.text;
  }

  const apiKey = getStoredApiKey();
  if (!apiKey) {
    throw new Error('NO_AI_CONFIGURED');
  }

  const parts = [];
  attachments.forEach((att) => {
    parts.push({ text: `[Documento de teoría NGLE adjunto por el docente: ${att.title}]` });
    parts.push({ inline_data: { mime_type: att.mimeType, data: att.data } });
  });
  parts.push({ text: userPrompt });

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const payload = {
    system_instruction: { parts: [{ text: systemPrompt }] },
    contents: [{ role: 'user', parts }],
    generationConfig: {
      temperature: jsonMode ? 0.15 : 0.4,
      ...(jsonMode ? { responseMimeType: 'application/json' } : {})
    }
  };

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (!res.ok) {
    const msg = data?.error?.message || `Error de Gemini API (${res.status})`;
    throw new Error(msg);
  }

  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
  if (!text) throw new Error('La IA no devolvió contenido.');
  return text;
}

function extractJsonObject(rawText) {
  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace === -1 || lastBrace === -1) {
    throw new Error('La respuesta no contiene un objeto JSON válido.');
  }
  return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
}

export async function analyzeFreeSentence(sentence, levelId) {
  const trimmed = sentence.trim();
  if (!trimmed) throw new Error('Escribe una oración para analizar.');

  // 1. Check curated bank for exact match
  const norm = normalizeSentence(trimmed);
  const curated = CURATED_SENTENCES.find((s) => normalizeSentence(s.sentence) === norm);
  if (curated) {
    return {
      analysis: { ...curated },
      source: 'curated',
      sourceLabel: 'Banco NGLE verificado'
    };
  }

  // 2. Try AI (serverless proxy or local Gemini API key)
  try {
    const customTheory = getCustomTheoryPromptContext();
    const systemPrompt = buildAnalysisSystemPrompt(levelId, customTheory);
    const userPrompt = `Analiza morfosintácticamente según la NGLE y el GTG de la RAE la siguiente oración para nivel ${getLevelById(levelId).label}:\n\n"${trimmed}"`;

    const raw = await callGemini({ systemPrompt, userPrompt, jsonMode: true, includeAttachments: true });
    const parsed = extractJsonObject(raw);
    if (!parsed.tree || !Array.isArray(parsed.tree.children)) {
      throw new Error('Estructura de análisis incompleta.');
    }
    return {
      analysis: {
        id: `ai-${Date.now()}`,
        level: parsed.level || levelId,
        criteria: parsed.criteria || ['CE 9.2', 'CE 9.3'],
        type: parsed.type || 'simple',
        subtype: parsed.subtype || 'Análisis NGLE generado con IA',
        focus: parsed.focus || ['Análisis libre NGLE'],
        sentence: parsed.sentence || trimmed,
        summary: parsed.summary || 'Análisis morfosintáctico generado siguiendo la NGLE (RAE-ASALE).',
        omittedSubject: parsed.omittedSubject || null,
        isImpersonal: Boolean(parsed.isImpersonal),
        verbs: parsed.verbs || [],
        subjectText: parsed.subjectText || 'Ver árbol sintáctico',
        predicateType: parsed.predicateType || 'Ver análisis',
        practiceSteps: Array.isArray(parsed.practiceSteps) ? parsed.practiceSteps : [],
        tree: parsed.tree
      },
      source: 'ai',
      sourceLabel: 'IA NGLE (Gemini)'
    };
  } catch (err) {
    if (err.message === 'NO_AI_CONFIGURED') {
      return {
        analysis: buildOfflineFallbackAnalysis(trimmed, levelId),
        source: 'offline',
        sourceLabel: 'Modo local básico (sin IA conectada)'
      };
    }
    throw err;
  }
}

export async function askSocraticTutor({ sentence, levelId, studentInput, targetStep, analysisSummary }) {
  const customTheory = getCustomTheoryPromptContext();
  const systemPrompt = buildTutorSystemPrompt(levelId, customTheory);
  const userPrompt = `Oración: "${sentence}"
Resumen de referencia (NO revelar al alumno todavía): ${analysisSummary || 'Análisis NGLE'}
${
  targetStep
    ? `Fragmento en discusión: "${targetStep.fragment}" (Categoría esperada: ${targetStep.expectedCategory}, Función esperada: ${targetStep.expectedFunction}).`
    : ''
}
Duda o propuesta del alumno: "${studentInput}"

Responde dando retroalimentación formativa y una pista/prueba sintáctica NGLE SIN dar la solución final directamente.`;

  try {
    const reply = await callGemini({ systemPrompt, userPrompt, jsonMode: false, includeAttachments: false });
    return { text: reply.trim(), source: 'ai' };
  } catch (err) {
    if (err.message === 'NO_AI_CONFIGURED') {
      return {
        text: buildOfflineTutorTip(sentence, studentInput, targetStep),
        source: 'offline'
      };
    }
    throw err;
  }
}

function buildOfflineTutorTip(sentence, studentInput, targetStep) {
  if (targetStep && targetStep.hints && targetStep.hints.length) {
    return `Pista NGLE sin desvelar la solución: ${targetStep.hints[0]} ${
      targetStep.hints[1] ? 'Además: ' + targetStep.hints[1] : ''
    } (Conecta la clave de Gemini en «Teoría y Ajustes» para tutoría conversacional libre).`;
  }
  const lower = (studentInput || '').toLowerCase();
  if (lower.includes('sujeto')) {
    return 'Aplica la prueba de la concordancia: localiza el verbo conjugado y cambia su número (singular ↔ plural). El grupo que te obligue a cambiar también es el Sujeto. Recuerda que nunca empieza por preposición.';
  }
  if (lower.includes('cd') || lower.includes('directo') || lower.includes('ci')) {
    return 'Aplica la sustitución pronominal: si el grupo admite «lo/la/los/las» y pasa a sujeto paciente en pasiva, es CD; si se sustituye por «le/les» y permanece invariable en pasiva, es CI.';
  }
  if (lower.includes('régimen') || lower.includes('creg') || lower.includes('circunstancial')) {
    return 'Comprueba si la preposición viene exigida por el verbo (confiar en, depender de, acordarse de). Si al sustituir el término por «eso/ello» debes mantener la preposición, es CRég; si es una circunstancia opcional suprimible, es CC.';
  }
  return 'Empieza siempre por identificar el/los verbo(s) conjugado(s). Después aplica la prueba de concordancia para el Sujeto y distingue qué complementos exige el verbo (argumentos) y cuáles son opcionales (adjuntos).';
}

// Analizador heurístico offline básico para que la app siempre responda algo útil aun sin API Key
const PREPS = new Set(['a', 'ante', 'bajo', 'con', 'contra', 'de', 'desde', 'durante', 'en', 'entre', 'hacia', 'hasta', 'mediante', 'para', 'por', 'según', 'sin', 'sobre', 'tras']);
const DETS = new Set(['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'mi', 'mis', 'tu', 'tus', 'su', 'sus', 'nuestro', 'nuestra', 'nuestros', 'nuestras', 'este', 'esta', 'estos', 'estas', 'ese', 'esa', 'esos', 'esas', 'aquel', 'aquella', 'mucho', 'mucha', 'muchos', 'muchas', 'todo', 'toda', 'todos', 'todas', 'algún', 'alguna', 'varios', 'varias', 'ningún']);
const CONJ_COORD = new Set(['y', 'e', 'ni', 'o', 'u', 'pero', 'mas', 'sino']);
const CONJ_SUB = new Set(['que', 'si', 'porque', 'aunque', 'cuando', 'donde', 'como', 'mientras', 'pues', 'quien', 'quienes', 'cuyo', 'cuya']);
const COP_VERBS = new Set(['es', 'son', 'era', 'eran', 'fue', 'fueron', 'será', 'serán', 'está', 'están', 'estaba', 'estuvo', 'parece', 'parecen', 'parecía', 'pareció', 'resulta', 'resultó', 'soy', 'eres', 'somos', 'estoy', 'estamos']);
const ADVS = new Set(['no', 'sí', 'ayer', 'hoy', 'mañana', 'aquí', 'allí', 'allá', 'cerca', 'lejos', 'muy', 'mucho', 'poco', 'bastante', 'siempre', 'nunca', 'jamás', 'también', 'tampoco', 'bien', 'mal', 'pronto', 'tarde', 'ya', 'aún', 'todavía', 'quizá', 'quizás', 'afortunadamente', 'sinceramente']);
const PRONS = new Set(['yo', 'tú', 'él', 'ella', 'nosotros', 'nosotras', 'vosotros', 'vosotras', 'ellos', 'ellas', 'me', 'te', 'se', 'nos', 'os', 'lo', 'la', 'los', 'las', 'le', 'les', 'nadie', 'alguien', 'algo', 'nada', 'eso', 'esto']);

function guessVerb(wordLower) {
  if (COP_VERBS.has(wordLower)) return true;
  if (wordLower.length < 4) return false;
  return /(amos|emos|imos|aron|ieron|aban|ían|ará|erá|irá|arán|erán|irán|ando|iendo|ó|ía|an|en)$/.test(wordLower) && !DETS.has(wordLower) && !ADVS.has(wordLower);
}

function classifyTokenOffline(rawWord) {
  const clean = rawWord.replace(/[¿¡.,;:!?()"]/g, '').toLowerCase();
  if (PREPS.has(clean)) return { category: 'Prep', role: 'E (Prep)', morph: 'Preposición' };
  if (DETS.has(clean)) return { category: 'Det', role: 'Det', morph: 'Determinante' };
  if (CONJ_COORD.has(clean)) return { category: 'Conj', role: 'Nexo coord.', morph: 'Conjunción coordinante' };
  if (CONJ_SUB.has(clean)) return { category: 'Conj / Rel.', role: 'Nexo sub.', morph: 'Nexo subordinante / relativo' };
  if (COP_VERBS.has(clean)) return { category: 'V', role: 'N (V. cop.)', morph: 'Verbo copulativo (orientativo)' };
  if (ADVS.has(clean) || /mente$/.test(clean)) return { category: 'Adv', role: 'N (Adv)', morph: 'Adverbio' };
  if (PRONS.has(clean)) return { category: 'Pron', role: 'N (Pron)', morph: 'Pronombre' };
  if (guessVerb(clean)) return { category: 'V', role: 'N (V)', morph: 'Verbo conjugado (orientativo)' };
  return { category: 'Sust / Adj', role: 'N', morph: 'Categoría léxica (conecta Gemini IA para desambiguación completa)' };
}

function buildOfflineFallbackAnalysis(sentence, levelId) {
  const rawTokens = sentence.trim().split(/\s+/).filter(Boolean);
  const tagged = rawTokens.map((w) => ({ word: w, ...classifyTokenOffline(w) }));
  const verbIndices = tagged.map((t, i) => (t.category === 'V' ? i : -1)).filter((i) => i !== -1);
  const hasSubOrCoord = tagged.some((t) => t.category === 'Conj' || t.category === 'Conj / Rel.');
  const isCompound = verbIndices.length > 1 || (verbIndices.length >= 1 && hasSubOrCoord);

  // Build simple left-to-right phrase chunks (GPrep and GN)
  const nodes = [];
  let i = 0;
  while (i < tagged.length) {
    const cur = tagged[i];
    if (cur.category === 'Prep' && i + 1 < tagged.length) {
      const termChildren = [];
      let j = i + 1;
      if (tagged[j] && tagged[j].category === 'Det') {
        termChildren.push(tagged[j]);
        j++;
      }
      if (tagged[j] && !['V', 'Prep', 'Conj', 'Conj / Rel.'].includes(tagged[j].category)) {
        termChildren.push(tagged[j]);
        j++;
      }
      if (termChildren.length > 0) {
        nodes.push({
          role: 'Complemento (revisar: CC / CRég / CI / CN)',
          category: 'GPrep',
          ngleNote: 'Modo local básico: conecta la IA Gemini para precisar si es CRég, CI, CLA, CAg, CN o CC.',
          children: [
            cur,
            {
              role: 'Término',
              category: 'GN',
              children: termChildren
            }
          ]
        });
        i = j;
        continue;
      }
    }
    if (cur.category === 'Det' && i + 1 < tagged.length && !['V', 'Prep'].includes(tagged[i + 1].category)) {
      const gnChildren = [cur, tagged[i + 1]];
      nodes.push({
        role: verbIndices.length && i < verbIndices[0] ? 'Posible Sujeto' : 'Posible CD / Atrib',
        category: 'GN',
        ngleNote: 'Aplica la prueba de concordancia con el verbo para confirmar si es Sujeto o CD.',
        children: gnChildren
      });
      i += 2;
      continue;
    }
    nodes.push(cur);
    i++;
  }

  const firstVerbIdx = verbIndices.length ? verbIndices[0] : -1;
  const firstVerbWord = firstVerbIdx >= 0 ? tagged[firstVerbIdx].word : 'No detectado con certeza';

  return {
    id: `offline-${Date.now()}`,
    level: levelId,
    criteria: ['CE 9.2', 'CE 9.3'],
    type: isCompound ? 'compuesta' : 'simple',
    subtype: isCompound
      ? 'Posible Oración Compuesta (análisis local orientativo)'
      : 'Posible Oración Simple (análisis local orientativo)',
    focus: ['Modo local sin IA', 'Conectar Gemini para análisis completo'],
    sentence,
    summary:
      'Este es un esbozo morfosintáctico local generado sin conexión a IA. Para analizar cualquier oración simple o compuesta compleja con rigor NGLE/PAU y tutoría socrática personalizada, configura tu clave de Gemini en «Teoría y Ajustes» o despliega en Vercel/Netlify con GEMINI_API_KEY.',
    omittedSubject: null,
    isImpersonal: false,
    verbs: verbIndices.map((idx) => tagged[idx].word),
    subjectText: 'Comprueba mediante prueba de concordancia con «' + firstVerbWord + '»',
    predicateType: isCompound ? 'Estructura compuesta (requiere IA para desglose completo)' : 'Predicado (análisis orientativo)',
    practiceSteps: [
      {
        fragment: rawTokens.slice(0, Math.min(2, rawTokens.length)).join(' '),
        expectedCategory: tagged[0]?.category === 'Prep' ? 'GPrep' : 'GN',
        expectedFunction: tagged[0]?.category === 'Prep' ? 'CC' : 'Sujeto',
        hints: [
          'En modo local sin IA las comprobaciones son orientativas.',
          'Aplica la prueba de concordancia con el verbo principal para verificar el sujeto.',
          'Configura Gemini API en Ajustes para desbloquear el tutor socrático completo sobre cualquier oración.'
        ],
        explanation: 'Análisis orientativo en modo local. Conecta Gemini API para evaluación sintáctica profunda.'
      }
    ],
    tree: {
      role: isCompound ? 'Oración Compuesta (Esbozo local)' : 'Oración Simple (Esbozo local)',
      category: 'Análisis orientativo sin IA',
      ngleNote: 'Conecta Gemini API (gratuito en Google AI Studio) para obtener el desglose completo en cajas NGLE.',
      children: nodes
    }
  };
}
