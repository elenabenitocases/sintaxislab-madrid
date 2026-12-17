// Gestión de teoría propia del docente (apuntes escaneados / texto NGLE) y ajustes locales

const STORAGE_KEYS = {
  API_KEY: 'sintaxislab_gemini_api_key',
  MODEL: 'sintaxislab_gemini_model',
  CUSTOM_NOTES: 'sintaxislab_custom_theory_notes',
  PROGRESS: 'sintaxislab_student_progress'
};

export const DEFAULT_MODEL = 'gemini-2.5-flash';

export function getStoredApiKey() {
  try {
    return localStorage.getItem(STORAGE_KEYS.API_KEY) || '';
  } catch {
    return '';
  }
}

export function saveApiKey(key) {
  try {
    if (key && key.trim()) {
      localStorage.setItem(STORAGE_KEYS.API_KEY, key.trim());
    } else {
      localStorage.removeItem(STORAGE_KEYS.API_KEY);
    }
  } catch {
    // Ignore storage errors inside restricted iframes
  }
}

export function getStoredModel() {
  try {
    return localStorage.getItem(STORAGE_KEYS.MODEL) || DEFAULT_MODEL;
  } catch {
    return DEFAULT_MODEL;
  }
}

export function saveModel(model) {
  try {
    localStorage.setItem(STORAGE_KEYS.MODEL, model || DEFAULT_MODEL);
  } catch {
    // Ignore
  }
}

export function getCustomTheoryNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_NOTES);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomTheoryNotes(notes) {
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_NOTES, JSON.stringify(notes));
  } catch {
    // Ignore
  }
}

export function addCustomTheoryNote({ title, content, sourceType = 'texto', mimeType = null, base64Data = null }) {
  const notes = getCustomTheoryNotes();
  const note = {
    id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: title.trim() || 'Apuntes NGLE del departamento',
    content: (content || '').trim(),
    sourceType,
    mimeType,
    base64Data,
    createdAt: new Date().toISOString()
  };
  notes.unshift(note);
  saveCustomTheoryNotes(notes);
  return note;
}

export function deleteCustomTheoryNote(id) {
  const notes = getCustomTheoryNotes().filter((n) => n.id !== id);
  saveCustomTheoryNotes(notes);
  return notes;
}

export function getCustomTheoryPromptContext() {
  const notes = getCustomTheoryNotes();
  if (!notes.length) return '';
  const textParts = notes
    .filter((n) => n.content)
    .map((n) => `--- APUNTES DOCENTE: ${n.title} ---\n${n.content.slice(0, 6000)}`);
  return textParts.join('\n\n');
}

export function getCustomTheoryAttachments() {
  const notes = getCustomTheoryNotes();
  return notes
    .filter((n) => n.base64Data && n.mimeType)
    .slice(0, 2)
    .map((n) => ({
      title: n.title,
      mimeType: n.mimeType,
      data: n.base64Data
    }));
}

export function getStudentProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROGRESS);
    return raw ? JSON.parse(raw) : { completedIds: [], criteriaHits: {}, totalAttempts: 0, correctFirstTry: 0 };
  } catch {
    return { completedIds: [], criteriaHits: {}, totalAttempts: 0, correctFirstTry: 0 };
  }
}

export function recordPracticeCompletion(sentenceId, criteriaList = [], firstTrySuccess = false) {
  const p = getStudentProgress();
  if (sentenceId && !p.completedIds.includes(sentenceId)) {
    p.completedIds.push(sentenceId);
  }
  p.totalAttempts += 1;
  if (firstTrySuccess) p.correctFirstTry += 1;
  criteriaList.forEach((c) => {
    p.criteriaHits[c] = (p.criteriaHits[c] || 0) + 1;
  });
  try {
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(p));
  } catch {
    // Ignore
  }
  return p;
}
