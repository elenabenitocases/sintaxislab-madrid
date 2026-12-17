// Motor de Práctica Guiada con Retroalimentación Formativa ANTES de mostrar la solución
// Funciona tanto para el banco curado como para cualquier oración libre analizada con IA

import {
  CATEGORY_OPTIONS,
  FUNCTION_OPTIONS,
  getDiagnosticFeedback,
  normalizeTag
} from '../data/ngleTheory.js';
import { getLevelById } from '../data/curriculum.js';
import { renderSyntaxBoxes } from './syntaxBoxes.js';
import { askSocraticTutor } from '../services/analyzerService.js';
import { recordPracticeCompletion } from '../services/theoryStore.js';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function highlightFragmentInSentence(sentence, fragment) {
  if (!fragment) return escapeHtml(sentence);
  const idx = sentence.toLowerCase().indexOf(fragment.toLowerCase());
  if (idx === -1) return escapeHtml(sentence);
  const before = sentence.slice(0, idx);
  const match = sentence.slice(idx, idx + fragment.length);
  const after = sentence.slice(idx + fragment.length);
  return `${escapeHtml(before)}<mark class="practice-highlight">${escapeHtml(match)}</mark>${escapeHtml(after)}`;
}

function detectExpectedSubjectKind(item) {
  if (item.isImpersonal) return 'impersonal';
  if (item.omittedSubject && !item.subjectText?.toLowerCase().includes('o1:')) return 'tacito';
  const st = (item.subjectText || '').toLowerCase();
  if (st.includes('impersonal')) return 'impersonal';
  if (st.startsWith('sujeto tácito') || st.startsWith('so')) return 'tacito';
  return 'expreso';
}

export function mountGuidedPractice(container, analysis, options = {}) {
  if (!container || !analysis) return;

  const steps = Array.isArray(analysis.practiceSteps) ? analysis.practiceSteps : [];
  const levelInfo = getLevelById(analysis.level || '1eso');
  const expectedSubjectKind = detectExpectedSubjectKind(analysis);

  const state = {
    phase: 'diagnostico', // 'diagnostico' | 'constituyentes' | 'solucion'
    diagTypeChoice: '',
    diagSubjectChoice: '',
    diagAttempts: 0,
    diagFeedback: null,
    diagSuccess: false,

    stepIndex: 0,
    chosenCategory: '',
    chosenFunction: '',
    stepAttempts: 0,
    revealedHints: 0,
    stepFeedback: null,
    stepSolved: false,
    anyMistake: false,

    tutorInput: '',
    tutorReply: null,
    tutorLoading: false
  };

  function render() {
    const totalSteps = 1 + steps.length;
    const completedCount =
      state.phase === 'diagnostico'
        ? 0
        : state.phase === 'solucion'
        ? totalSteps
        : 1 + state.stepIndex + (state.stepSolved ? 1 : 0);
    const pct = Math.round((completedCount / Math.max(totalSteps, 1)) * 100);

    const activeStep = state.phase === 'constituyentes' ? steps[state.stepIndex] : null;
    const highlightedSentence = activeStep
      ? highlightFragmentInSentence(analysis.sentence, activeStep.fragment)
      : escapeHtml(analysis.sentence);

    container.innerHTML = `
      <div class="practice-card">
        <div class="practice-header">
          <div class="practice-badges">
            <span class="badge badge-level">${escapeHtml(levelInfo.shortLabel)}</span>
            ${(analysis.criteria || []).map((c) => `<span class="badge badge-criteria">${escapeHtml(c)}</span>`).join('')}
            ${options.sourceLabel ? `<span class="badge badge-source">${escapeHtml(options.sourceLabel)}</span>` : ''}
          </div>
          <div class="practice-progress-wrap">
            <span class="practice-progress-label">Progreso guiado: ${pct}%</span>
            <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          </div>
        </div>

        <div class="practice-sentence-box">
          <div class="practice-sentence-eyebrow">
            ${
              state.phase === 'diagnostico'
                ? 'Paso 1 · Observa la oración completa antes de analizar constituyentes'
                : state.phase === 'constituyentes'
                ? `Paso ${state.stepIndex + 2} de ${totalSteps} · Analiza el fragmento resaltado`
                : '¡Análisis completado! Solución visual en cajas sintácticas NGLE'
            }
          </div>
          <p class="practice-sentence-text">${highlightedSentence}</p>
        </div>

        ${state.phase === 'diagnostico' ? renderDiagnosticoPhase() : ''}
        ${state.phase === 'constituyentes' && activeStep ? renderConstituentPhase(activeStep) : ''}
        ${state.phase === 'solucion' ? renderSolutionPhase() : ''}
      </div>
    `;

    bindEvents(activeStep);

    if (state.phase === 'solucion') {
      const boxesHost = container.querySelector('#practice-solution-boxes');
      if (boxesHost) {
        renderSyntaxBoxes(boxesHost, analysis, { showMorph: true, showTraditional: false });
      }
    }
  }

  function renderDiagnosticoPhase() {
    return `
      <div class="practice-body">
        <div class="practice-instruction">
          <strong>Antes de ver la solución</strong>, comprueba la estructura global de la oración aplicando las pruebas de la NGLE:
        </div>

        <div class="diag-grid">
          <div class="diag-field">
            <label class="field-label">1. Según el número de predicados, esta oración es:</label>
            <div class="choice-pills">
              <button type="button" class="choice-pill ${state.diagTypeChoice === 'simple' ? 'is-selected' : ''}" data-diag-type="simple">
                Oración Simple
              </button>
              <button type="button" class="choice-pill ${state.diagTypeChoice === 'compuesta' ? 'is-selected' : ''}" data-diag-type="compuesta">
                Oración Compuesta
              </button>
            </div>
          </div>

          <div class="diag-field">
            <label class="field-label">2. ¿Cómo se manifiesta el Sujeto en la oración principal?</label>
            <div class="choice-pills">
              <button type="button" class="choice-pill ${state.diagSubjectChoice === 'expreso' ? 'is-selected' : ''}" data-diag-subj="expreso">
                Sujeto expreso
              </button>
              <button type="button" class="choice-pill ${state.diagSubjectChoice === 'tacito' ? 'is-selected' : ''}" data-diag-subj="tacito">
                Sujeto tácito (SO)
              </button>
              <button type="button" class="choice-pill ${state.diagSubjectChoice === 'impersonal' ? 'is-selected' : ''}" data-diag-subj="impersonal">
                Impersonal (sin sujeto)
              </button>
            </div>
          </div>
        </div>

        <div class="practice-actions">
          <button type="button" class="btn btn-primary" data-action="check-diag" ${
            !state.diagTypeChoice || !state.diagSubjectChoice ? 'disabled' : ''
          }>
            Comprobar estructura inicial
          </button>
          ${
            state.diagAttempts >= 2 && !state.diagSuccess
              ? `<button type="button" class="btn btn-ghost" data-action="skip-diag">Mostrar explicación y continuar</button>`
              : ''
          }
        </div>

        ${
          state.diagFeedback
            ? `<div class="feedback-panel ${state.diagFeedback.kind}">
                 <div class="feedback-title">${escapeHtml(state.diagFeedback.title)}</div>
                 <p>${escapeHtml(state.diagFeedback.message)}</p>
                 ${
                   state.diagSuccess
                     ? `<div class="feedback-next">
                          <button type="button" class="btn btn-primary" data-action="go-constituents">
                            ${steps.length ? 'Pasar al análisis de constituyentes →' : 'Ver cajas sintácticas →'}
                          </button>
                        </div>`
                     : ''
                 }
               </div>`
            : ''
        }
      </div>
    `;
  }

  function renderConstituentPhase(step) {
    const hints = step.hints || [];
    const shownHints = hints.slice(0, state.revealedHints);

    return `
      <div class="practice-body">
        <div class="target-fragment-banner">
          <span>Constituyente a analizar:</span>
          <strong>«${escapeHtml(step.fragment)}»</strong>
        </div>

        <div class="diag-grid">
          <div class="diag-field">
            <label class="field-label" for="sel-category">1. Categoría sintáctica (Grupo u Oración · NGLE):</label>
            <select id="sel-category" class="form-select" ${state.stepSolved ? 'disabled' : ''}>
              <option value="">— Selecciona una categoría —</option>
              ${CATEGORY_OPTIONS.map(
                (opt) =>
                  `<option value="${escapeHtml(opt.value)}" ${
                    state.chosenCategory === opt.value ? 'selected' : ''
                  }>${escapeHtml(opt.label)}</option>`
              ).join('')}
            </select>
          </div>

          <div class="diag-field">
            <label class="field-label" for="sel-function">2. Función sintáctica (NGLE):</label>
            <select id="sel-function" class="form-select" ${state.stepSolved ? 'disabled' : ''}>
              <option value="">— Selecciona una función —</option>
              ${FUNCTION_OPTIONS.map(
                (opt) =>
                  `<option value="${escapeHtml(opt.value)}" ${
                    state.chosenFunction === opt.value ? 'selected' : ''
                  }>${escapeHtml(opt.label)}</option>`
              ).join('')}
            </select>
          </div>
        </div>

        <div class="practice-actions">
          ${
            !state.stepSolved
              ? `<button type="button" class="btn btn-primary" data-action="check-step" ${
                  !state.chosenCategory || !state.chosenFunction ? 'disabled' : ''
                }>
                   Comprobar análisis
                 </button>
                 ${
                   state.revealedHints < hints.length
                     ? `<button type="button" class="btn btn-secondary" data-action="next-hint">
                          💡 Pedir pista (${state.revealedHints + 1}/${hints.length})
                        </button>`
                     : ''
                 }
                 ${
                   state.stepAttempts >= 2
                     ? `<button type="button" class="btn btn-ghost" data-action="reveal-step">
                          Ver explicación guiada de este paso
                        </button>`
                     : ''
                 }`
              : `<button type="button" class="btn btn-primary" data-action="next-step">
                   ${state.stepIndex + 1 < steps.length ? 'Siguiente constituyente →' : 'Desbloquear cajas sintácticas completas →'}
                 </button>`
          }
        </div>

        ${
          shownHints.length
            ? `<div class="hints-box">
                 <div class="hints-box-title">Pistas progresivas NGLE (sin desvelar la solución):</div>
                 <ol class="hints-list">
                   ${shownHints.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
                 </ol>
               </div>`
            : ''
        }

        ${
          state.stepFeedback
            ? `<div class="feedback-panel ${state.stepFeedback.kind}">
                 <div class="feedback-title">${escapeHtml(state.stepFeedback.title)}</div>
                 ${state.stepFeedback.messages.map((m) => `<p>${escapeHtml(m)}</p>`).join('')}
               </div>`
            : ''
        }

        <div class="socratic-box">
          <div class="socratic-box-head">
            <span>🎓 ¿Tienes dudas con este constituyente? Pregunta al tutor socrático</span>
            <small>Te ayudará con pruebas sintácticas sin adelantarte la respuesta.</small>
          </div>
          <div class="socratic-input-row">
            <input
              type="text"
              class="form-input"
              id="tutor-question-input"
              placeholder="Ej.: ¿Por qué no puede ser CC si empieza por preposición?"
              value="${escapeHtml(state.tutorInput)}"
            />
            <button type="button" class="btn btn-secondary" data-action="ask-tutor" ${state.tutorLoading ? 'disabled' : ''}>
              ${state.tutorLoading ? 'Pensando...' : 'Pedir orientación'}
            </button>
          </div>
          ${
            state.tutorReply
              ? `<div class="socratic-reply">
                   <strong>Tutor NGLE:</strong> ${escapeHtml(state.tutorReply)}
                 </div>`
              : ''
          }
        </div>
      </div>
    `;
  }

  function renderSolutionPhase() {
    return `
      <div class="practice-body">
        <div class="feedback-panel is-success">
          <div class="feedback-title">✓ Análisis completado y contrastado con la NGLE</div>
          <p><strong>Clasificación:</strong> ${escapeHtml(analysis.subtype || '')}</p>
          <p>${escapeHtml(analysis.summary || '')}</p>
        </div>

        <div id="practice-solution-boxes" class="solution-boxes-host"></div>

        ${
          steps.length
            ? `<div class="review-summary">
                 <h4>Resumen de pruebas sintácticas trabajadas</h4>
                 <div class="review-grid">
                   ${steps
                     .map(
                       (st) => `
                     <div class="review-item">
                       <div class="review-item-head">
                         <strong>«${escapeHtml(st.fragment)}»</strong>
                         <span class="badge badge-criteria">${escapeHtml(st.expectedFunction)} · ${escapeHtml(st.expectedCategory)}</span>
                       </div>
                       <p>${escapeHtml(st.explanation || '')}</p>
                     </div>`
                     )
                     .join('')}
                 </div>
               </div>`
            : ''
        }

        <div class="practice-actions">
          <button type="button" class="btn btn-secondary" data-action="retry-practice">Repetir práctica</button>
          ${
            options.onNextSentence
              ? `<button type="button" class="btn btn-primary" data-action="next-sentence">Siguiente oración del nivel →</button>`
              : ''
          }
        </div>
      </div>
    `;
  }

  function bindEvents(activeStep) {
    // Phase 1 selections
    container.querySelectorAll('[data-diag-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.diagTypeChoice = btn.getAttribute('data-diag-type');
        render();
      });
    });

    container.querySelectorAll('[data-diag-subj]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.diagSubjectChoice = btn.getAttribute('data-diag-subj');
        render();
      });
    });

    const checkDiagBtn = container.querySelector('[data-action="check-diag"]');
    if (checkDiagBtn) {
      checkDiagBtn.addEventListener('click', () => {
        state.diagAttempts += 1;
        const typeOk = state.diagTypeChoice === analysis.type;
        const subjOk = state.diagSubjectChoice === expectedSubjectKind;

        if (typeOk && subjOk) {
          state.diagSuccess = true;
          state.diagFeedback = {
            kind: 'is-success',
            title: '¡Muy bien! Diagnóstico estructural correcto',
            message: `Efectivamente, es una oración ${analysis.type} (${analysis.subtype}). Sujeto principal: ${analysis.subjectText}.`
          };
        } else {
          state.anyMistake = true;
          const clues = [];
          if (!typeOk) {
            clues.push(
              analysis.type === 'compuesta'
                ? 'Revisa los verbos de la oración: ¿hay más de un predicado (incluyendo subordinadas, coordinadas o formas no personales con estructura oracional)?'
                : 'Cuenta con cuidado los núcleos verbales: recuerda que las formas compuestas o la pasiva perifrástica («ser + participio») forman un único núcleo verbal.'
            );
          } else {
            clues.push(`Has acertado en que es una oración ${analysis.type}.`);
          }
          if (!subjOk) {
            if (expectedSubjectKind === 'impersonal') {
              clues.push(
                'Atención al sujeto: prueba a cambiar de número el grupo nominal que acompaña al verbo. ¿Concuerda con él o el verbo permanece inmovilizado en 3.ª persona del singular (impersonal)?'
              );
            } else if (expectedSubjectKind === 'tacito') {
              clues.push(
                'Busca un Grupo Nominal explícito que concuerde con el verbo principal. Si no aparece escrito pero puedes deducir quién realiza la acción por la desinencia verbal, ¿qué tipo de sujeto es?'
              );
            } else {
              clues.push(
                'Aplica la prueba de la concordancia: hay un constituyente explícito en la oración que cambia obligatoriamente de número si cambias el verbo principal.'
              );
            }
          }
          state.diagFeedback = {
            kind: 'is-warning',
            title: 'Aún no del todo — revisa estas pruebas antes de continuar',
            message: clues.join(' ')
          };
        }
        render();
      });
    }

    const skipDiagBtn = container.querySelector('[data-action="skip-diag"]');
    if (skipDiagBtn) {
      skipDiagBtn.addEventListener('click', () => {
        state.diagSuccess = true;
        state.diagFeedback = {
          kind: 'is-info',
          title: 'Orientación estructural',
          message: `Se trata de una oración ${analysis.type} (${analysis.subtype}). Verbos: ${(analysis.verbs || []).join(', ')}. Sujeto: ${analysis.subjectText}.`
        };
        render();
      });
    }

    const goConstBtn = container.querySelector('[data-action="go-constituents"]');
    if (goConstBtn) {
      goConstBtn.addEventListener('click', () => {
        if (steps.length > 0) {
          state.phase = 'constituyentes';
        } else {
          finishPractice();
        }
        render();
      });
    }

    // Phase 2 selects & actions
    const selCat = container.querySelector('#sel-category');
    if (selCat) {
      selCat.addEventListener('change', (e) => {
        state.chosenCategory = e.target.value;
        render();
      });
    }

    const selFn = container.querySelector('#sel-function');
    if (selFn) {
      selFn.addEventListener('change', (e) => {
        state.chosenFunction = e.target.value;
        render();
      });
    }

    const checkStepBtn = container.querySelector('[data-action="check-step"]');
    if (checkStepBtn && activeStep) {
      checkStepBtn.addEventListener('click', () => {
        state.stepAttempts += 1;
        const catOk = normalizeTag(state.chosenCategory) === normalizeTag(activeStep.expectedCategory);
        const fnOk = normalizeTag(state.chosenFunction) === normalizeTag(activeStep.expectedFunction);

        if (catOk && fnOk) {
          state.stepSolved = true;
          state.stepFeedback = {
            kind: 'is-success',
            title: '¡Excelente razonamiento NGLE!',
            messages: [activeStep.explanation || 'Categoría y función correctamente identificadas.']
          };
        } else {
          state.anyMistake = true;
          const msgs = [];
          if (catOk) {
            msgs.push(`✓ La categoría (${state.chosenCategory}) es correcta.`);
          }
          if (fnOk) {
            msgs.push(`✓ La función (${state.chosenFunction}) es correcta.`);
          }
          const diagHints = getDiagnosticFeedback(
            state.chosenFunction,
            activeStep.expectedFunction,
            state.chosenCategory,
            activeStep.expectedCategory,
            activeStep.fragment
          );
          msgs.push(...diagHints);
          if (state.revealedHints < (activeStep.hints || []).length) {
            state.revealedHints += 1;
          }
          state.stepFeedback = {
            kind: 'is-warning',
            title: 'Revisa tu propuesta con estas pruebas sintácticas',
            messages: msgs
          };
        }
        render();
      });
    }

    const nextHintBtn = container.querySelector('[data-action="next-hint"]');
    if (nextHintBtn && activeStep) {
      nextHintBtn.addEventListener('click', () => {
        if (state.revealedHints < (activeStep.hints || []).length) {
          state.revealedHints += 1;
        }
        render();
      });
    }

    const revealStepBtn = container.querySelector('[data-action="reveal-step"]');
    if (revealStepBtn && activeStep) {
      revealStepBtn.addEventListener('click', () => {
        state.stepSolved = true;
        state.chosenCategory = activeStep.expectedCategory;
        state.chosenFunction = activeStep.expectedFunction;
        state.stepFeedback = {
          kind: 'is-info',
          title: `Explicación guiada: ${activeStep.expectedFunction} (${activeStep.expectedCategory})`,
          messages: [activeStep.explanation || 'Observa cómo encaja este constituyente en el diagrama completo.']
        };
        render();
      });
    }

    const nextStepBtn = container.querySelector('[data-action="next-step"]');
    if (nextStepBtn) {
      nextStepBtn.addEventListener('click', () => {
        if (state.stepIndex + 1 < steps.length) {
          state.stepIndex += 1;
          state.chosenCategory = '';
          state.chosenFunction = '';
          state.stepAttempts = 0;
          state.revealedHints = 0;
          state.stepFeedback = null;
          state.stepSolved = false;
          state.tutorInput = '';
          state.tutorReply = null;
        } else {
          finishPractice();
        }
        render();
      });
    }

    // Socratic tutor
    const tutorInput = container.querySelector('#tutor-question-input');
    if (tutorInput) {
      tutorInput.addEventListener('input', (e) => {
        state.tutorInput = e.target.value;
      });
    }

    const askTutorBtn = container.querySelector('[data-action="ask-tutor"]');
    if (askTutorBtn && activeStep) {
      askTutorBtn.addEventListener('click', async () => {
        const question = (state.tutorInput || '').trim() || `No entiendo cómo identificar «${activeStep.fragment}»`;
        state.tutorLoading = true;
        render();
        try {
          const res = await askSocraticTutor({
            sentence: analysis.sentence,
            levelId: analysis.level || '1eso',
            studentInput: question,
            targetStep: activeStep,
            analysisSummary: analysis.summary
          });
          state.tutorReply = res.text;
        } catch (err) {
          state.tutorReply = `No se pudo consultar al tutor IA (${err.message}). Revisa las pistas progresivas de arriba.`;
        } finally {
          state.tutorLoading = false;
          render();
        }
      });
    }

    // Phase 3 actions
    const retryBtn = container.querySelector('[data-action="retry-practice"]');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        state.phase = 'diagnostico';
        state.diagTypeChoice = '';
        state.diagSubjectChoice = '';
        state.diagAttempts = 0;
        state.diagFeedback = null;
        state.diagSuccess = false;
        state.stepIndex = 0;
        state.chosenCategory = '';
        state.chosenFunction = '';
        state.stepAttempts = 0;
        state.revealedHints = 0;
        state.stepFeedback = null;
        state.stepSolved = false;
        state.tutorReply = null;
        render();
      });
    }

    const nextSentenceBtn = container.querySelector('[data-action="next-sentence"]');
    if (nextSentenceBtn && options.onNextSentence) {
      nextSentenceBtn.addEventListener('click', () => options.onNextSentence());
    }
  }

  function finishPractice() {
    state.phase = 'solucion';
    recordPracticeCompletion(analysis.id, analysis.criteria || [], !state.anyMistake);
    if (typeof options.onComplete === 'function') {
      options.onComplete(analysis);
    }
  }

  render();
}
