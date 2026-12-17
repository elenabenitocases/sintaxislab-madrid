// Controlador principal de SintaxisLab NGLE · Comunidad de Madrid (ESO y Bachillerato)

import { MADRID_LEVELS, getLevelById } from './data/curriculum.js';
import { CURATED_SENTENCES } from './data/sentences.js';
import { NGLE_GLOSSARY_SECTIONS } from './data/ngleTheory.js';
import { renderSyntaxBoxes } from './components/syntaxBoxes.js';
import { mountGuidedPractice } from './components/guidedPractice.js';
import {
  analyzeFreeSentence,
  checkServerProxyStatus,
  resetProxyCache
} from './services/analyzerService.js';
import {
  getStoredApiKey,
  saveApiKey,
  getStoredModel,
  saveModel,
  getCustomTheoryNotes,
  addCustomTheoryNote,
  deleteCustomTheoryNote,
  getStudentProgress,
  DEFAULT_MODEL
} from './services/theoryStore.js';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Leer parámetros URL para integración en EducaMadrid Moodle (?nivel=2bach&modo=practica&embed=1)
const urlParams = new URLSearchParams(window.location.search);
const VALID_TABS = new Set(['practica', 'ejemplos', 'analizador', 'teoria']);
const VALID_LEVELS = new Set(MADRID_LEVELS.map((l) => l.id));

const appState = {
  embedMode: urlParams.get('embed') === '1' || urlParams.get('moodle') === '1',
  activeTab: VALID_TABS.has(urlParams.get('modo')) ? urlParams.get('modo') : 'practica',
  activeLevel: VALID_LEVELS.has(urlParams.get('nivel')) ? urlParams.get('nivel') : '1eso',

  // Práctica
  practiceSentenceId: null,

  // Ejemplos
  exampleTypeFilter: 'all', // 'all' | 'simple' | 'compuesta'
  selectedExampleId: null,

  // Analizador libre
  freeInput: '',
  freeMode: 'tutor', // 'tutor' | 'directo'
  freeLoading: false,
  freeError: null,
  freeResult: null, // { analysis, source, sourceLabel }

  // Teoría y ajustes
  activeTheorySubtab: 'ngle', // 'ngle' | 'apuntes' | 'curriculo' | 'moodle'
  proxyActive: false,
  embedGenLevel: '1eso',
  embedGenTab: 'practica',
  embedGenHeight: '860',
  embedGenCompact: true
};

// Inicializar selección de oraciones
function ensureSentenceSelections() {
  const levelItems = CURATED_SENTENCES.filter((s) => s.level === appState.activeLevel);
  if (!levelItems.some((s) => s.id === appState.practiceSentenceId)) {
    appState.practiceSentenceId = levelItems[0]?.id || CURATED_SENTENCES[0]?.id;
  }
  if (!CURATED_SENTENCES.some((s) => s.id === appState.selectedExampleId)) {
    appState.selectedExampleId = levelItems[0]?.id || CURATED_SENTENCES[0]?.id;
  }
}

function getAiStatusInfo() {
  if (appState.proxyActive) {
    return {
      ok: true,
      label: 'IA NGLE conectada (servidor)',
      cls: 'status-ok'
    };
  }
  if (getStoredApiKey()) {
    return {
      ok: true,
      label: 'IA NGLE conectada (clave local)',
      cls: 'status-ok'
    };
  }
  return {
    ok: false,
    label: 'Modo banco local (IA opcional)',
    cls: 'status-warn'
  };
}

function renderApp() {
  ensureSentenceSelections();
  if (appState.embedMode) {
    document.body.classList.add('is-embed-mode');
  }

  const root = document.getElementById('app-root');
  const aiStatus = getAiStatusInfo();
  const progress = getStudentProgress();

  root.innerHTML = `
    <header class="app-header">
      <div class="header-inner">
        <div class="brand">
          <div class="brand-crest" aria-hidden="true">NGLE</div>
          <div>
            <h1 class="brand-title">SintaxisLab <span class="brand-accent">Madrid</span></h1>
            ${
              appState.embedMode
                ? ''
                : '<p class="brand-subtitle">Morfosintaxis ESO y Bachillerato · NGLE / GTG (RAE) · Currículo LOMLOE Comunidad de Madrid</p>'
            }
          </div>
        </div>

        <div class="header-meta">
          <span class="status-pill ${aiStatus.cls}" title="Estado del motor de IA para oraciones libres">
            <span class="status-dot"></span>${escapeHtml(aiStatus.label)}
          </span>
          <span class="progress-chip" title="Oraciones completadas en práctica guiada">
            ✓ ${progress.completedIds.length}/${CURATED_SENTENCES.length} completadas
          </span>
        </div>
      </div>

      <nav class="main-nav" role="tablist" aria-label="Modos de la aplicación">
        <button type="button" class="nav-tab ${appState.activeTab === 'practica' ? 'is-active' : ''}" data-tab="practica" role="tab">
          🎯 Práctica guiada
        </button>
        <button type="button" class="nav-tab ${appState.activeTab === 'ejemplos' ? 'is-active' : ''}" data-tab="ejemplos" role="tab">
          📚 Ejemplos NGLE
        </button>
        <button type="button" class="nav-tab ${appState.activeTab === 'analizador' ? 'is-active' : ''}" data-tab="analizador" role="tab">
          ✍️ Analizador libre
        </button>
        <button type="button" class="nav-tab ${appState.activeTab === 'teoria' ? 'is-active' : ''}" data-tab="teoria" role="tab">
          📖 Teoría, Apuntes y Moodle
        </button>
      </nav>
    </header>

    <main class="app-main">
      ${appState.activeTab === 'practica' ? renderPracticeTab() : ''}
      ${appState.activeTab === 'ejemplos' ? renderExamplesTab() : ''}
      ${appState.activeTab === 'analizador' ? renderAnalyzerTab() : ''}
      ${appState.activeTab === 'teoria' ? renderTheoryTab() : ''}
    </main>

    ${
      appState.embedMode
        ? ''
        : `<footer class="app-footer">
             <div class="footer-inner">
               <span>Basado en la <em>Nueva gramática de la lengua española</em> (NGLE) y el <em>Glosario de términos gramaticales</em> (RAE - ASALE).</span>
               <span>Alineado con Decreto 65/2022 (ESO) y Decreto 64/2022 (Bachillerato) · Comunidad de Madrid.</span>
             </div>
           </footer>`
    }
  `;

  bindGlobalEvents();
  mountActiveTabWidgets();
  notifyParentHeight();
}

function renderLevelSelectorBar() {
  const currentLevel = getLevelById(appState.activeLevel);
  return `
    <section class="level-strip" aria-label="Niveles educativos Comunidad de Madrid">
      <div class="level-pills">
        ${MADRID_LEVELS.map(
          (lvl) => `
          <button
            type="button"
            class="level-pill ${appState.activeLevel === lvl.id ? 'is-active' : ''}"
            data-select-level="${lvl.id}"
          >
            <span class="level-pill-stage">${escapeHtml(lvl.stage)}</span>
            <strong>${escapeHtml(lvl.shortLabel)}</strong>
          </button>`
        ).join('')}
      </div>
      <div class="level-curriculum-bar">
        <div>
          <strong>${escapeHtml(currentLevel.label)}</strong> · ${escapeHtml(currentLevel.decree)} ·
          <span class="curriculum-ce">${escapeHtml(currentLevel.competency)}</span>
        </div>
        <div class="level-focus-tags">
          ${currentLevel.focusTags.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderPracticeTab() {
  const levelItems = CURATED_SENTENCES.filter((s) => s.level === appState.activeLevel);
  const progress = getStudentProgress();

  return `
    ${renderLevelSelectorBar()}

    <section class="sentence-picker">
      <div class="section-label">Elige una oración de ${escapeHtml(getLevelById(appState.activeLevel).shortLabel)} para practicar con retroalimentación guiada:</div>
      <div class="sentence-cards-row">
        ${levelItems
          .map((item, idx) => {
            const done = progress.completedIds.includes(item.id);
            const active = item.id === appState.practiceSentenceId;
            return `
              <button type="button" class="sentence-mini-card ${active ? 'is-active' : ''} ${done ? 'is-done' : ''}" data-pick-practice="${item.id}">
                <div class="mini-card-top">
                  <span>Oración ${idx + 1} · ${item.type === 'compuesta' ? 'Compuesta' : 'Simple'}</span>
                  ${done ? '<span class="mini-done">✓</span>' : ''}
                </div>
                <div class="mini-card-text">«${escapeHtml(item.sentence)}»</div>
                <div class="mini-card-tags">${item.focus.slice(0, 2).join(' · ')}</div>
              </button>
            `;
          })
          .join('')}
      </div>
    </section>

    <div id="guided-practice-mount"></div>
  `;
}

function renderExamplesTab() {
  const levelItems = CURATED_SENTENCES.filter(
    (s) =>
      s.level === appState.activeLevel &&
      (appState.exampleTypeFilter === 'all' || s.type === appState.exampleTypeFilter)
  );
  const selected =
    levelItems.find((s) => s.id === appState.selectedExampleId) ||
    levelItems[0] ||
    CURATED_SENTENCES.find((s) => s.level === appState.activeLevel) ||
    CURATED_SENTENCES[0];

  appState.selectedExampleId = selected.id;

  return `
    ${renderLevelSelectorBar()}

    <div class="examples-layout">
      <aside class="examples-sidebar">
        <div class="filter-bar">
          <button type="button" class="filter-btn ${appState.exampleTypeFilter === 'all' ? 'is-active' : ''}" data-ex-filter="all">Todas</button>
          <button type="button" class="filter-btn ${appState.exampleTypeFilter === 'simple' ? 'is-active' : ''}" data-ex-filter="simple">Simples</button>
          <button type="button" class="filter-btn ${appState.exampleTypeFilter === 'compuesta' ? 'is-active' : ''}" data-ex-filter="compuesta">Compuestas</button>
        </div>

        <div class="examples-list">
          ${
            levelItems.length
              ? levelItems
                  .map(
                    (item) => `
                  <button type="button" class="example-list-item ${item.id === selected.id ? 'is-active' : ''}" data-select-example="${item.id}">
                    <div class="example-item-meta">
                      <span class="badge ${item.type === 'compuesta' ? 'badge-clause' : 'badge-simple'}">${item.type === 'compuesta' ? 'Compuesta' : 'Simple'}</span>
                      <span>${escapeHtml(item.criteria.join(', '))}</span>
                    </div>
                    <div class="example-item-sentence">${escapeHtml(item.sentence)}</div>
                    <div class="example-item-focus">${item.focus.map((f) => `<span>${escapeHtml(f)}</span>`).join('')}</div>
                  </button>`
                  )
                  .join('')
              : `<div class="empty-note">No hay oraciones de ese tipo en este nivel. Prueba con «Todas» o cambia de curso.</div>`
          }
        </div>
      </aside>

      <section class="example-detail-card">
        <div class="example-detail-head">
          <div>
            <div class="practice-badges">
              <span class="badge badge-level">${escapeHtml(getLevelById(selected.level).shortLabel)}</span>
              ${selected.criteria.map((c) => `<span class="badge badge-criteria">${escapeHtml(c)}</span>`).join('')}
              <span class="badge badge-source">${escapeHtml(selected.subtype)}</span>
            </div>
            <h2 class="example-sentence-heading">«${escapeHtml(selected.sentence)}»</h2>
          </div>
          <button type="button" class="btn btn-primary" data-practice-this="${selected.id}">
            🎯 Practicar esta oración
          </button>
        </div>

        <div class="example-facts-grid">
          <div class="fact-box">
            <span class="fact-label">Verbo(s)</span>
            <strong>${escapeHtml((selected.verbs || []).join(' · '))}</strong>
          </div>
          <div class="fact-box">
            <span class="fact-label">Sujeto</span>
            <strong>${escapeHtml(selected.subjectText)}</strong>
          </div>
          <div class="fact-box">
            <span class="fact-label">Predicado / Estructura</span>
            <strong>${escapeHtml(selected.predicateType)}</strong>
          </div>
        </div>

        <p class="example-summary">${escapeHtml(selected.summary)}</p>

        <div id="example-boxes-mount"></div>
      </section>
    </div>
  `;
}

function renderAnalyzerTab() {
  const aiStatus = getAiStatusInfo();
  const samplePrompts = [
    'El director informó a las familias de que las clases comenzarán el lunes.',
    'Me alegra mucho que hayáis terminado el proyecto a tiempo.',
    'Los alumnos salieron entusiasmados de la conferencia.',
    'Quien avisa no es traidor.',
    'A pesar de la lluvia, el partido se disputó sin incidentes.'
  ];

  return `
    ${renderLevelSelectorBar()}

    <section class="analyzer-card">
      <div class="analyzer-head">
        <div>
          <h2>Analizador Morfosintáctico Libre (NGLE · RAE)</h2>
          <p>Escribe cualquier oración simple o compuesta. En <strong>Modo Tutoría Guiada</strong> el alumnado recibe retroalimentación y pistas antes de ver las cajas sintácticas completas.</p>
        </div>
        ${
          !aiStatus.ok
            ? `<button type="button" class="btn btn-secondary btn-sm" data-goto-settings="moodle">
                 ⚙️ Activar IA Gemini
               </button>`
            : ''
        }
      </div>

      <div class="analyzer-form">
        <label class="field-label" for="free-sentence-input">Escribe la oración a analizar:</label>
        <textarea
          id="free-sentence-input"
          class="form-textarea"
          rows="2"
          placeholder="Ej.: Sinceramente, espero que el examen resulte asequible para todos."
        >${escapeHtml(appState.freeInput)}</textarea>

        <div class="sample-chips">
          <span class="sample-chips-label">Probar con:</span>
          ${samplePrompts
            .map(
              (s) =>
                `<button type="button" class="sample-chip" data-fill-sample="${escapeHtml(s)}">${escapeHtml(
                  s.length > 48 ? s.slice(0, 48) + '…' : s
                )}</button>`
            )
            .join('')}
        </div>

        <div class="analyzer-controls">
          <div class="mode-switch">
            <label class="radio-card ${appState.freeMode === 'tutor' ? 'is-selected' : ''}">
              <input type="radio" name="free-mode" value="tutor" ${appState.freeMode === 'tutor' ? 'checked' : ''} />
              <div>
                <strong>🎯 Modo Práctica con Retroalimentación</strong>
                <small>Pistas y pruebas sintácticas antes de revelar la solución</small>
              </div>
            </label>
            <label class="radio-card ${appState.freeMode === 'directo' ? 'is-selected' : ''}">
              <input type="radio" name="free-mode" value="directo" ${appState.freeMode === 'directo' ? 'checked' : ''} />
              <div>
                <strong>📐 Modo Solución Directa (Docente)</strong>
                <small>Muestra directamente las cajas sintácticas NGLE</small>
              </div>
            </label>
          </div>

          <button type="button" class="btn btn-primary btn-lg" data-action="run-free-analysis" ${appState.freeLoading ? 'disabled' : ''}>
            ${appState.freeLoading ? '⏳ Analizando según la NGLE...' : 'Analizar oración'}
          </button>
        </div>
      </div>

      ${
        appState.freeError
          ? `<div class="feedback-panel is-warning">
               <div class="feedback-title">No se pudo completar el análisis</div>
               <p>${escapeHtml(appState.freeError)}</p>
             </div>`
          : ''
      }
    </section>

    ${
      appState.freeResult
        ? `<div class="free-result-wrap">
             ${
               appState.freeResult.source === 'offline'
                 ? `<div class="feedback-panel is-info">
                      <div class="feedback-title">ℹ️ Estás viendo un esbozo local básico (sin IA conectada)</div>
                      <p>Para analizar con total precisión NGLE cualquier oración compuesta libre y activar el tutor socrático conversacional, añade tu clave gratuita de Google Gemini en <strong>Teoría, Apuntes y Moodle → Incrustar y Configurar IA</strong> (o configura <code>GEMINI_API_KEY</code> en Vercel/Netlify).</p>
                    </div>`
                 : ''
             }
             <div id="free-result-mount"></div>
           </div>`
        : ''
    }
  `;
}

function renderTheoryTab() {
  return `
    <div class="subtabs-bar">
      <button type="button" class="subtab-btn ${appState.activeTheorySubtab === 'ngle' ? 'is-active' : ''}" data-theory-subtab="ngle">
        📘 Guía NGLE / GTG (RAE)
      </button>
      <button type="button" class="subtab-btn ${appState.activeTheorySubtab === 'apuntes' ? 'is-active' : ''}" data-theory-subtab="apuntes">
        📄 Mis Apuntes Escaneados
      </button>
      <button type="button" class="subtab-btn ${appState.activeTheorySubtab === 'curriculo' ? 'is-active' : ''}" data-theory-subtab="curriculo">
        🏛️ Currículo LOMLOE Madrid
      </button>
      <button type="button" class="subtab-btn ${appState.activeTheorySubtab === 'moodle' ? 'is-active' : ''}" data-theory-subtab="moodle">
        🔗 EducaMadrid (Moodle) e IA
      </button>
    </div>

    ${appState.activeTheorySubtab === 'ngle' ? renderNgleGlossarySubtab() : ''}
    ${appState.activeTheorySubtab === 'apuntes' ? renderCustomNotesSubtab() : ''}
    ${appState.activeTheorySubtab === 'curriculo' ? renderCurriculumSubtab() : ''}
    ${appState.activeTheorySubtab === 'moodle' ? renderMoodleAndSettingsSubtab() : ''}
  `;
}

function renderNgleGlossarySubtab() {
  return `
    <div class="theory-stack">
      <div class="info-banner">
        <strong>Referencia gramatical:</strong> Basado en la <em>Nueva gramática de la lengua española</em> (NGLE) y el <em>Glosario de términos gramaticales</em> (GTG) de la RAE y ASALE, referencia oficial para ESO, Bachillerato y PAU en la Comunidad de Madrid.
      </div>
      ${NGLE_GLOSSARY_SECTIONS.map(
        (sec) => `
        <section class="theory-section-card">
          <h3>${escapeHtml(sec.title)}</h3>
          <p class="theory-sec-sub">${escapeHtml(sec.subtitle)}</p>
          <div class="glossary-grid">
            ${sec.items
              .map(
                (it) => `
              <article class="glossary-card">
                <div class="glossary-card-head">
                  <strong>${escapeHtml(it.term)}</strong>
                  <span class="glossary-trad">Trad.: ${escapeHtml(it.traditional)}</span>
                </div>
                <p>${escapeHtml(it.definition)}</p>
                <div class="glossary-example">Ej.: ${escapeHtml(it.example)}</div>
              </article>`
              )
              .join('')}
          </div>
        </section>`
      ).join('')}
    </div>
  `;
}

function renderCustomNotesSubtab() {
  const notes = getCustomTheoryNotes();
  return `
    <div class="theory-stack">
      <section class="theory-section-card">
        <h3>Sube tu teoría escaneada o apuntes del departamento (NGLE)</h3>
        <p class="theory-sec-sub">
          Todo el material que añadas aquí se inyecta automáticamente como <strong>criterio prioritario</strong> cuando la IA analiza oraciones libres o da pistas socráticas a tu alumnado. Puedes pegar texto o subir archivos escaneados (<strong>PDF, PNG, JPG</strong> o <strong>TXT/MD</strong>).
        </p>

        <div class="notes-form">
          <div class="diag-grid">
            <div class="diag-field">
              <label class="field-label" for="note-title">Título del documento o tema:</label>
              <input type="text" id="note-title" class="form-input" placeholder="Ej.: Criterios NGLE Departamento · Valores de se y relativas" />
            </div>
            <div class="diag-field">
              <label class="field-label" for="note-file">Subir archivo escaneado (PDF, imagen) o texto (.txt / .md):</label>
              <input type="file" id="note-file" class="form-input" accept=".txt,.md,.pdf,image/png,image/jpeg,image/webp" />
            </div>
          </div>

          <div class="diag-field" style="margin-top: 0.75rem;">
            <label class="field-label" for="note-content">O pega directamente tus esquemas / normas de corrección:</label>
            <textarea id="note-content" class="form-textarea" rows="4" placeholder="Ej.: En 4.º ESO analizaremos el GPrep como Enlace + Término. Las oraciones con «donde, cuando, como» sin antecedente se etiquetan siempre como Subordinada de Relativo Libre..."></textarea>
          </div>

          <div class="practice-actions">
            <button type="button" class="btn btn-primary" data-action="save-custom-note">Guardar apuntes en el motor NGLE</button>
          </div>
        </div>
      </section>

      <section class="theory-section-card">
        <h3>Material docente activo (${notes.length})</h3>
        ${
          notes.length
            ? `<div class="notes-list">
                 ${notes
                   .map(
                     (n) => `
                   <div class="note-item">
                     <div class="note-item-head">
                       <div>
                         <strong>${escapeHtml(n.title)}</strong>
                         <span class="badge badge-criteria">${escapeHtml(n.sourceType)}</span>
                       </div>
                       <button type="button" class="btn btn-ghost btn-sm" data-delete-note="${n.id}">Eliminar</button>
                     </div>
                     ${
                       n.content
                         ? `<p class="note-preview">${escapeHtml(n.content.slice(0, 320))}${n.content.length > 320 ? '…' : ''}</p>`
                         : `<p class="note-preview">Archivo adjunto multimodal (${escapeHtml(n.mimeType || 'documento')}) listo para enviar a Gemini al analizar oraciones.</p>`
                     }
                   </div>`
                   )
                   .join('')}
               </div>`
            : `<p class="empty-note">Todavía no has cargado apuntes propios. Actualmente la aplicación utiliza la base integrada de la NGLE y el GTG de la RAE.</p>`
        }
      </section>
    </div>
  `;
}

function renderCurriculumSubtab() {
  const progress = getStudentProgress();
  return `
    <div class="theory-stack">
      <div class="info-banner">
        <strong>Marco normativo Comunidad de Madrid (LOMLOE):</strong> Decreto 65/2022 (ESO) y Decreto 64/2022 (Bachillerato), materia <em>Lengua Castellana y Literatura</em> · Competencia Específica 9 (<em>Reflexión sobre la lengua</em>) y Bloque D de Saberes Básicos.
      </div>

      <div class="curriculum-grid">
        ${MADRID_LEVELS.map((lvl) => {
          const levelSentences = CURATED_SENTENCES.filter((s) => s.level === lvl.id);
          const doneCount = levelSentences.filter((s) => progress.completedIds.includes(s.id)).length;
          return `
            <article class="curriculum-card">
              <div class="curriculum-card-head">
                <div>
                  <span class="badge badge-level">${escapeHtml(lvl.shortLabel)}</span>
                  <h4>${escapeHtml(lvl.label)}</h4>
                  <small>${escapeHtml(lvl.decree)}</small>
                </div>
                <span class="progress-chip">${doneCount}/${levelSentences.length}</span>
              </div>
              <p class="curr-comp"><strong>${escapeHtml(lvl.competency)}:</strong> ${escapeHtml(lvl.competencyText)}</p>
              <h5>Criterios de evaluación</h5>
              <ul class="curr-list">
                ${lvl.criteria.map((c) => `<li><strong>CE ${escapeHtml(c.code)}:</strong> ${escapeHtml(c.text)}</li>`).join('')}
              </ul>
              <h5>Saberes básicos (NGLE)</h5>
              <ul class="curr-list">
                ${lvl.saberes.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
              </ul>
              <button type="button" class="btn btn-secondary btn-sm" data-jump-level-practice="${lvl.id}">
                Practicar ${escapeHtml(lvl.shortLabel)} →
              </button>
            </article>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderMoodleAndSettingsSubtab() {
  const baseUrl = window.location.origin === 'null' || window.location.protocol === 'file:'
    ? 'https://tu-dominio-sintaxislab.vercel.app'
    : `${window.location.origin}${window.location.pathname}`;

  const params = new URLSearchParams();
  params.set('nivel', appState.embedGenLevel);
  params.set('modo', appState.embedGenTab);
  if (appState.embedGenCompact) params.set('embed', '1');

  const directLink = `${baseUrl}?nivel=${appState.embedGenLevel}&modo=${appState.embedGenTab}`;
  const iframeSrc = `${baseUrl}?${params.toString()}`;
  const iframeCode = `<iframe src="${iframeSrc}" width="100%" height="${appState.embedGenHeight}" style="border:1px solid #d7d2c8;border-radius:12px;background:#faf8f4;" loading="lazy" allowfullscreen title="SintaxisLab NGLE · Comunidad de Madrid"></iframe>`;

  const storedKey = getStoredApiKey();
  const storedModel = getStoredModel();

  return `
    <div class="theory-stack">
      <section class="theory-section-card">
        <h3>🔗 Incrustar en el Aula Virtual Moodle de EducaMadrid y Enlace Web</h3>
        <p class="theory-sec-sub">
          Personaliza el curso y el modo inicial para cada grupo de ESO o Bachillerato. Así puedes incrustar directamente el nivel de <strong>3.º ESO</strong> en un curso de Moodle y el de <strong>2.º Bachillerato (PAU)</strong> en otro.
        </p>

        <div class="embed-controls-grid">
          <div class="diag-field">
            <label class="field-label" for="embed-lvl">Nivel inicial:</label>
            <select id="embed-lvl" class="form-select">
              ${MADRID_LEVELS.map(
                (l) => `<option value="${l.id}" ${appState.embedGenLevel === l.id ? 'selected' : ''}>${escapeHtml(l.label)}</option>`
              ).join('')}
            </select>
          </div>
          <div class="diag-field">
            <label class="field-label" for="embed-tab">Pestaña inicial:</label>
            <select id="embed-tab" class="form-select">
              <option value="practica" ${appState.embedGenTab === 'practica' ? 'selected' : ''}>Práctica guiada</option>
              <option value="ejemplos" ${appState.embedGenTab === 'ejemplos' ? 'selected' : ''}>Ejemplos NGLE</option>
              <option value="analizador" ${appState.embedGenTab === 'analizador' ? 'selected' : ''}>Analizador libre</option>
            </select>
          </div>
          <div class="diag-field">
            <label class="field-label" for="embed-height">Alto del iframe (px):</label>
            <input type="number" id="embed-height" class="form-input" value="${escapeHtml(appState.embedGenHeight)}" min="550" max="1400" step="20" />
          </div>
          <div class="diag-field" style="justify-content:flex-end;">
            <label class="sb-toggle" style="margin-top:1.4rem;">
              <input type="checkbox" id="embed-compact" ${appState.embedGenCompact ? 'checked' : ''} />
              <span>Modo compacto Moodle (<code>embed=1</code>)</span>
            </label>
          </div>
        </div>

        <div class="code-copy-block">
          <div class="code-copy-head">
            <strong>Enlace web directo (para recurso «URL» o compartir):</strong>
            <button type="button" class="btn btn-secondary btn-sm" data-copy-text="${escapeHtml(directLink)}">Copiar enlace</button>
          </div>
          <pre class="code-box">${escapeHtml(directLink)}</pre>
        </div>

        <div class="code-copy-block">
          <div class="code-copy-head">
            <strong>Código HTML <code>&lt;iframe&gt;</code> para EducaMadrid Moodle:</strong>
            <button type="button" class="btn btn-primary btn-sm" data-copy-text="${escapeHtml(iframeCode)}">Copiar código iframe</button>
          </div>
          <pre class="code-box">${escapeHtml(iframeCode)}</pre>
        </div>

        <div class="moodle-steps">
          <h4>Cómo pegarlo en EducaMadrid (Moodle) en 4 pasos:</h4>
          <ol>
            <li>Entra en tu curso de <strong>EducaMadrid</strong> y activa el <em>Modo de edición</em>.</li>
            <li>Pulsa <strong>Añadir una actividad o recurso</strong> → elige <strong>Página</strong> (recomendado) o <strong>Área de texto y medios</strong>.</li>
            <li>En el editor de contenido (Atto o TinyMCE), haz clic en el botón de <strong>código fuente HTML (<code>&lt;/&gt;</code>)</strong> y pega el código <code>&lt;iframe&gt;</code> de arriba.</li>
            <li>Guarda los cambios. Los encabezados <code>vercel.json</code> y <code>netlify.toml</code> del proyecto ya permiten la incrustación segura en <code>*.educa.madrid.org</code>.</li>
          </ol>
        </div>
      </section>

      <section class="theory-section-card">
        <h3>🤖 Configuración del Motor de IA (Gemini API)</h3>
        <p class="theory-sec-sub">
          ${
            appState.proxyActive
              ? '✅ <strong>Servidor proxy activo:</strong> esta instancia ya tiene configurada la variable segura <code>GEMINI_API_KEY</code> en el servidor. El alumnado puede usar el analizador libre y el tutor socrático sin introducir ninguna clave.'
              : 'Cuando despliegues esta carpeta en <strong>Vercel</strong> o <strong>Netlify</strong>, solo tienes que añadir la variable de entorno <code>GEMINI_API_KEY</code> para que funcione para todo tu alumnado sin exponer la clave. Para probar ahora en local, puedes introducir una clave de Google AI Studio (se guarda solo en tu navegador):'
          }
        </p>

        <div class="diag-grid">
          <div class="diag-field">
            <label class="field-label" for="gemini-key-input">Clave Gemini API (opcional para pruebas locales):</label>
            <input type="password" id="gemini-key-input" class="form-input" placeholder="AIzaSy..." value="${escapeHtml(storedKey)}" />
          </div>
          <div class="diag-field">
            <label class="field-label" for="gemini-model-input">Modelo Gemini:</label>
            <select id="gemini-model-input" class="form-select">
              <option value="gemini-2.5-flash" ${storedModel === 'gemini-2.5-flash' ? 'selected' : ''}>gemini-2.5-flash (Recomendado · rápido y preciso)</option>
              <option value="gemini-2.5-pro" ${storedModel === 'gemini-2.5-pro' ? 'selected' : ''}>gemini-2.5-pro (Máxima precisión en PAU complejas)</option>
              <option value="gemini-2.0-flash" ${storedModel === 'gemini-2.0-flash' ? 'selected' : ''}>gemini-2.0-flash</option>
            </select>
          </div>
        </div>

        <div class="practice-actions">
          <button type="button" class="btn btn-primary" data-action="save-ai-settings">Guardar configuración IA</button>
          ${storedKey ? `<button type="button" class="btn btn-ghost" data-action="clear-ai-key">Borrar clave local</button>` : ''}
        </div>
      </section>
    </div>
  `;
}

function mountActiveTabWidgets() {
  if (appState.activeTab === 'practica') {
    const mount = document.getElementById('guided-practice-mount');
    const levelItems = CURATED_SENTENCES.filter((s) => s.level === appState.activeLevel);
    const current = levelItems.find((s) => s.id === appState.practiceSentenceId) || levelItems[0];
    if (mount && current) {
      mountGuidedPractice(mount, current, {
        sourceLabel: 'Banco NGLE verificado',
        onComplete: () => {
          // Actualizar chip de progreso en la cabecera sin destruir el diagrama recién abierto
          const chip = document.querySelector('.progress-chip');
          if (chip) {
            const p = getStudentProgress();
            chip.textContent = `✓ ${p.completedIds.length}/${CURATED_SENTENCES.length} completadas`;
          }
        },
        onNextSentence: () => {
          const idx = levelItems.findIndex((s) => s.id === current.id);
          const next = levelItems[(idx + 1) % levelItems.length];
          if (next) {
            appState.practiceSentenceId = next.id;
            renderApp();
          }
        }
      });
    }
  }

  if (appState.activeTab === 'ejemplos') {
    const mount = document.getElementById('example-boxes-mount');
    const selected = CURATED_SENTENCES.find((s) => s.id === appState.selectedExampleId);
    if (mount && selected) {
      renderSyntaxBoxes(mount, selected, { showMorph: true, showTraditional: false });
    }
  }

  if (appState.activeTab === 'analizador' && appState.freeResult) {
    const mount = document.getElementById('free-result-mount');
    if (mount) {
      if (appState.freeMode === 'tutor') {
        mountGuidedPractice(mount, appState.freeResult.analysis, {
          sourceLabel: appState.freeResult.sourceLabel
        });
      } else {
        const a = appState.freeResult.analysis;
        mount.innerHTML = `
          <div class="example-detail-card">
            <div class="example-detail-head">
              <div>
                <div class="practice-badges">
                  <span class="badge badge-level">${escapeHtml(getLevelById(a.level || appState.activeLevel).shortLabel)}</span>
                  <span class="badge badge-source">${escapeHtml(appState.freeResult.sourceLabel)}</span>
                  <span class="badge badge-criteria">${escapeHtml(a.subtype || '')}</span>
                </div>
                <h3 class="example-sentence-heading">«${escapeHtml(a.sentence)}»</h3>
              </div>
              <button type="button" class="btn btn-secondary" data-switch-to-tutor="1">
                🎯 Practicar esta oración paso a paso
              </button>
            </div>
            <p class="example-summary">${escapeHtml(a.summary || '')}</p>
            <div id="free-direct-boxes"></div>
          </div>
        `;
        const boxHost = mount.querySelector('#free-direct-boxes');
        renderSyntaxBoxes(boxHost, a, { showMorph: true, showTraditional: false });
        const swBtn = mount.querySelector('[data-switch-to-tutor]');
        if (swBtn) {
          swBtn.addEventListener('click', () => {
            appState.freeMode = 'tutor';
            renderApp();
          });
        }
      }
    }
  }
}

function bindGlobalEvents() {
  // Main nav tabs
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.activeTab = btn.getAttribute('data-tab');
      renderApp();
    });
  });

  // Level selector pills
  document.querySelectorAll('[data-select-level]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.activeLevel = btn.getAttribute('data-select-level');
      const firstInLevel = CURATED_SENTENCES.find((s) => s.level === appState.activeLevel);
      if (firstInLevel) {
        appState.practiceSentenceId = firstInLevel.id;
        appState.selectedExampleId = firstInLevel.id;
      }
      renderApp();
    });
  });

  // Practice picker
  document.querySelectorAll('[data-pick-practice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.practiceSentenceId = btn.getAttribute('data-pick-practice');
      renderApp();
    });
  });

  // Examples filters & selection
  document.querySelectorAll('[data-ex-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.exampleTypeFilter = btn.getAttribute('data-ex-filter');
      renderApp();
    });
  });

  document.querySelectorAll('[data-select-example]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.selectedExampleId = btn.getAttribute('data-select-example');
      renderApp();
    });
  });

  document.querySelectorAll('[data-practice-this]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.practiceSentenceId = btn.getAttribute('data-practice-this');
      appState.activeTab = 'practica';
      renderApp();
    });
  });

  // Free analyzer events
  const freeInputEl = document.getElementById('free-sentence-input');
  if (freeInputEl) {
    freeInputEl.addEventListener('input', (e) => {
      appState.freeInput = e.target.value;
    });
  }

  document.querySelectorAll('[data-fill-sample]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.freeInput = btn.getAttribute('data-fill-sample');
      renderApp();
    });
  });

  document.querySelectorAll('input[name="free-mode"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      appState.freeMode = e.target.value;
      renderApp();
    });
  });

  const runFreeBtn = document.querySelector('[data-action="run-free-analysis"]');
  if (runFreeBtn) {
    runFreeBtn.addEventListener('click', async () => {
      const sentence = (appState.freeInput || '').trim();
      if (!sentence) {
        appState.freeError = 'Escribe primero una oración simple o compuesta.';
        renderApp();
        return;
      }
      appState.freeLoading = true;
      appState.freeError = null;
      renderApp();
      try {
        const res = await analyzeFreeSentence(sentence, appState.activeLevel);
        appState.freeResult = res;
      } catch (err) {
        appState.freeError = err.message || 'Error al analizar la oración.';
      } finally {
        appState.freeLoading = false;
        renderApp();
      }
    });
  }

  document.querySelectorAll('[data-goto-settings]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.activeTab = 'teoria';
      appState.activeTheorySubtab = btn.getAttribute('data-goto-settings');
      renderApp();
    });
  });

  // Theory subtabs
  document.querySelectorAll('[data-theory-subtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.activeTheorySubtab = btn.getAttribute('data-theory-subtab');
      renderApp();
    });
  });

  document.querySelectorAll('[data-jump-level-practice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.activeLevel = btn.getAttribute('data-jump-level-practice');
      appState.activeTab = 'practica';
      const first = CURATED_SENTENCES.find((s) => s.level === appState.activeLevel);
      if (first) appState.practiceSentenceId = first.id;
      renderApp();
    });
  });

  // Custom theory upload
  const saveNoteBtn = document.querySelector('[data-action="save-custom-note"]');
  if (saveNoteBtn) {
    saveNoteBtn.addEventListener('click', async () => {
      const titleInput = document.getElementById('note-title');
      const contentInput = document.getElementById('note-content');
      const fileInput = document.getElementById('note-file');
      const file = fileInput?.files?.[0];

      const title = titleInput?.value?.trim() || (file ? file.name : 'Apuntes NGLE propios');
      const pastedText = contentInput?.value?.trim() || '';

      if (!file && !pastedText) {
        alert('Introduce texto de teoría o selecciona un archivo escaneado (PDF, imagen o texto).');
        return;
      }

      if (file) {
        if (file.size > 3.5 * 1024 * 1024) {
          alert('El archivo supera los 3,5 MB. Comprímelo o divide las páginas escaneadas para enviarlo a la IA con rapidez.');
          return;
        }
        if (file.type.startsWith('text/') || file.name.endsWith('.md') || file.name.endsWith('.txt')) {
          const text = await file.text();
          addCustomTheoryNote({
            title,
            content: [pastedText, text].filter(Boolean).join('\n\n'),
            sourceType: 'Archivo texto'
          });
        } else {
          const base64 = await readFileAsBase64(file);
          addCustomTheoryNote({
            title,
            content: pastedText,
            sourceType: file.type === 'application/pdf' ? 'PDF escaneado' : 'Imagen escaneada',
            mimeType: file.type || 'application/octet-stream',
            base64Data: base64
          });
        }
      } else {
        addCustomTheoryNote({ title, content: pastedText, sourceType: 'Apuntes texto' });
      }

      renderApp();
    });
  }

  document.querySelectorAll('[data-delete-note]').forEach((btn) => {
    btn.addEventListener('click', () => {
      deleteCustomTheoryNote(btn.getAttribute('data-delete-note'));
      renderApp();
    });
  });

  // Moodle embed generator controls
  const embedLvl = document.getElementById('embed-lvl');
  if (embedLvl) {
    embedLvl.addEventListener('change', (e) => {
      appState.embedGenLevel = e.target.value;
      renderApp();
    });
  }
  const embedTab = document.getElementById('embed-tab');
  if (embedTab) {
    embedTab.addEventListener('change', (e) => {
      appState.embedGenTab = e.target.value;
      renderApp();
    });
  }
  const embedHeight = document.getElementById('embed-height');
  if (embedHeight) {
    embedHeight.addEventListener('change', (e) => {
      appState.embedGenHeight = e.target.value || '860';
      renderApp();
    });
  }
  const embedCompact = document.getElementById('embed-compact');
  if (embedCompact) {
    embedCompact.addEventListener('change', (e) => {
      appState.embedGenCompact = e.target.checked;
      renderApp();
    });
  }

  // Copy buttons
  document.querySelectorAll('[data-copy-text]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy-text');
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = '✓ ¡Copiado!';
        setTimeout(() => {
          btn.textContent = orig;
        }, 1800);
      } catch {
        prompt('Copia este código:', text);
      }
    });
  });

  // AI settings
  const saveAiBtn = document.querySelector('[data-action="save-ai-settings"]');
  if (saveAiBtn) {
    saveAiBtn.addEventListener('click', () => {
      const keyVal = document.getElementById('gemini-key-input')?.value || '';
      const modelVal = document.getElementById('gemini-model-input')?.value || DEFAULT_MODEL;
      saveApiKey(keyVal);
      saveModel(modelVal);
      resetProxyCache();
      renderApp();
    });
  }

  const clearAiBtn = document.querySelector('[data-action="clear-ai-key"]');
  if (clearAiBtn) {
    clearAiBtn.addEventListener('click', () => {
      saveApiKey('');
      renderApp();
    });
  }
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function notifyParentHeight() {
  if (!appState.embedMode || window.parent === window) return;
  requestAnimationFrame(() => {
    const height = document.documentElement.scrollHeight;
    try {
      window.parent.postMessage({ type: 'SINTAXISLAB_RESIZE', height }, '*');
    } catch {
      // Ignore cross-origin postMessage restrictions
    }
  });
}

// Bootstrap
async function init() {
  renderApp();
  appState.proxyActive = await checkServerProxyStatus();
  if (appState.proxyActive) {
    renderApp();
  }
}

init();
