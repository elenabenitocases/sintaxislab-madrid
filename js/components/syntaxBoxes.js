// Visor interactivo de Cajas Sintácticas (estilo ESO/Bachillerato y PAU Madrid · NGLE)

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function classifyBoxTheme(node, depth) {
  if (depth === 0) return 'box-root';
  const r = (node.role || '').toLowerCase();
  const c = (node.category || '').toLowerCase();

  if (
    c.includes('sub.') ||
    c.includes('construcción') ||
    c.includes('coord') ||
    r.includes('oración coordinada') ||
    r.includes('oración principal')
  ) {
    return 'box-clause';
  }
  if (r.includes('sujeto')) return 'box-subject';
  if (r.includes('predicado')) return 'box-predicate';
  if (
    r.startsWith('cd') ||
    r.startsWith('ci') ||
    r.includes('crég') ||
    r.includes('atributo') ||
    r.includes('cpvo') ||
    r.includes('cla') ||
    r.includes('cma')
  ) {
    return 'box-arg';
  }
  if (
    r.startsWith('cc') ||
    r.includes('cag') ||
    r.includes('modificador oracional') ||
    r.includes('adjunto')
  ) {
    return 'box-adjunct';
  }
  return 'box-inner';
}

function collectSpanText(node) {
  if (!node) return '';
  if (typeof node.word === 'string') return node.word;
  if (Array.isArray(node.children)) {
    return node.children.map(collectSpanText).join(' ').replace(/\s+([,.;:?!])/g, '$1');
  }
  return '';
}

export function renderSyntaxBoxes(container, analysis, options = {}) {
  if (!container || !analysis || !analysis.tree) return;

  const state = {
    showMorph: options.showMorph !== false,
    showTraditional: Boolean(options.showTraditional),
    selectedNodeId: null
  };

  const nodeRegistry = new Map();
  let counter = 0;

  function renderNode(node, depth = 0) {
    const nodeId = `sb-node-${++counter}`;
    const spanText = collectSpanText(node);
    nodeRegistry.set(nodeId, { node, spanText, depth });

    // Leaf node (word token)
    if (typeof node.word === 'string' && (!node.children || node.children.length === 0)) {
      const roleShort = node.role || '';
      const catShort = node.category || '';
      const leafLabel = roleShort && catShort && roleShort !== catShort ? `${roleShort} · ${catShort}` : roleShort || catShort;

      return `
        <div class="sb-leaf" data-node-id="${nodeId}" tabindex="0" role="button" aria-label="Palabra ${escapeHtml(node.word)}: ${escapeHtml(leafLabel)}">
          <div class="sb-word">${escapeHtml(node.word)}</div>
          ${
            state.showMorph
              ? `<div class="sb-morph" title="${escapeHtml(node.morph || '')}">${escapeHtml(node.category || '')}</div>`
              : ''
          }
          <div class="sb-leaf-spacer"></div>
          <div class="sb-leaf-role">${escapeHtml(roleShort)}</div>
        </div>
      `;
    }

    const theme = classifyBoxTheme(node, depth);
    const childrenHtml = (node.children || []).map((ch) => renderNode(ch, depth + 1)).join('');
    const omittedBadge = node.omittedSubject
      ? `<span class="sb-omitted-badge" title="Sujeto tácito u omitido recuperable por la desinencia verbal">${escapeHtml(node.omittedSubject)}</span>`
      : '';

    const tradHtml =
      state.showTraditional && node.traditional
        ? `<span class="sb-trad-tag">Trad.: ${escapeHtml(node.traditional)}</span>`
        : '';

    return `
      <div class="sb-box ${theme} depth-${Math.min(depth, 5)}" data-node-id="${nodeId}">
        <div class="sb-children">
          ${omittedBadge}
          ${childrenHtml}
        </div>
        <button type="button" class="sb-label-bar" data-select-node="${nodeId}">
          <span class="sb-role">${escapeHtml(node.role || '')}</span>
          ${node.category ? `<span class="sb-cat">${escapeHtml(node.category)}</span>` : ''}
          ${tradHtml}
        </button>
      </div>
    `;
  }

  function render() {
    nodeRegistry.clear();
    counter = 0;

    const diagramHtml = renderNode(analysis.tree, 0);
    const selected = state.selectedNodeId ? nodeRegistry.get(state.selectedNodeId) : null;

    container.innerHTML = `
      <div class="sb-wrapper">
        <div class="sb-toolbar">
          <div class="sb-toolbar-left">
            <span class="sb-legend-dot dot-subject"></span><span>Sujeto</span>
            <span class="sb-legend-dot dot-arg"></span><span>Argumentos / Atrib / CPvo</span>
            <span class="sb-legend-dot dot-adjunct"></span><span>Adjuntos / CC / Perif.</span>
            <span class="sb-legend-dot dot-clause"></span><span>Subordinadas / Constr.</span>
          </div>
          <div class="sb-toolbar-controls">
            <label class="sb-toggle">
              <input type="checkbox" data-action="toggle-morph" ${state.showMorph ? 'checked' : ''} />
              <span>Morfología</span>
            </label>
            <label class="sb-toggle">
              <input type="checkbox" data-action="toggle-trad" ${state.showTraditional ? 'checked' : ''} />
              <span>Equivalencia tradicional</span>
            </label>
          </div>
        </div>

        <div class="sb-scroll-area" role="region" aria-label="Diagrama de cajas sintácticas">
          <div class="sb-canvas">
            ${diagramHtml}
          </div>
        </div>

        <div class="sb-inspector ${selected ? 'is-active' : ''}">
          ${
            selected
              ? renderInspector(selected)
              : `<div class="sb-inspector-empty">
                   <span class="sb-inspector-icon">🔎</span>
                   <span>Haz clic en cualquier <strong>palabra o caja sintáctica</strong> para ver su análisis morfológico, pruebas sintácticas NGLE y su equivalencia tradicional.</span>
                 </div>`
          }
        </div>
      </div>
    `;

    bindEvents();
  }

  function renderInspector({ node, spanText }) {
    const isLeaf = typeof node.word === 'string' && (!node.children || node.children.length === 0);
    return `
      <div class="sb-inspector-content">
        <div class="sb-inspector-head">
          <span class="sb-inspector-span">«${escapeHtml(spanText)}»</span>
          <span class="sb-inspector-pill">${escapeHtml(node.role || 'Elemento')}</span>
          ${node.category ? `<span class="sb-inspector-pill pill-cat">${escapeHtml(node.category)}</span>` : ''}
        </div>
        <div class="sb-inspector-body">
          ${isLeaf && node.morph ? `<p><strong>Análisis morfológico:</strong> ${escapeHtml(node.morph)}</p>` : ''}
          ${node.ngleNote ? `<p><strong>Justificación NGLE / Prueba sintáctica:</strong> ${escapeHtml(node.ngleNote)}</p>` : ''}
          ${node.traditional ? `<p><strong>Terminología tradicional equivalente:</strong> ${escapeHtml(node.traditional)}</p>` : ''}
          ${
            !node.ngleNote && !node.morph && !node.traditional
              ? `<p>Constituyente analizado con la terminología del <em>Glosario de términos gramaticales</em> (RAE - ASALE).</p>`
              : ''
          }
        </div>
      </div>
    `;
  }

  function bindEvents() {
    const morphToggle = container.querySelector('[data-action="toggle-morph"]');
    if (morphToggle) {
      morphToggle.addEventListener('change', (e) => {
        state.showMorph = e.target.checked;
        render();
      });
    }

    const tradToggle = container.querySelector('[data-action="toggle-trad"]');
    if (tradToggle) {
      tradToggle.addEventListener('change', (e) => {
        state.showTraditional = e.target.checked;
        render();
      });
    }

    container.querySelectorAll('[data-select-node]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-select-node');
        state.selectedNodeId = state.selectedNodeId === id ? null : id;
        render();
        highlightSelected();
      });
    });

    container.querySelectorAll('.sb-leaf[data-node-id]').forEach((leaf) => {
      leaf.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = leaf.getAttribute('data-node-id');
        state.selectedNodeId = state.selectedNodeId === id ? null : id;
        render();
        highlightSelected();
      });
    });

    highlightSelected();
  }

  function highlightSelected() {
    if (!state.selectedNodeId) return;
    const el = container.querySelector(`[data-node-id="${state.selectedNodeId}"]`);
    if (el) el.classList.add('is-selected');
  }

  render();
}
