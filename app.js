(() => {
  'use strict';

  const STORAGE_KEY = 'casita_ahorro_v1';

  const THEMES = [
    { id: 'theme-classic', name: 'Clásico', color: '#111111' },
    { id: 'theme-rose', name: 'Rosa', color: '#e11d48' },
    { id: 'theme-ocean', name: 'Océano', color: '#0284c7' },
    { id: 'theme-gold', name: 'Dorado', color: '#d97706' },
    { id: 'theme-lavender', name: 'Lavanda', color: '#9333ea' },
  ];

  const ILLUSTRATIONS = [
    {
      id: 'puppies',
      label: 'Perritos',
      icon: '🐾',
      svg: `<svg viewBox="0 0 140 120" fill="none" stroke="var(--house-stroke)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
        <!-- Heart -->
        <path d="M70 30 C70 22, 58 20, 58 29 C58 37, 70 43, 70 43 C70 43, 82 37, 82 29 C82 20, 70 22, 70 30 Z" fill="#fff"/>
        <!-- Left cute puppy -->
        <ellipse cx="42" cy="60" rx="18" ry="15" fill="#fff"/>
        <path d="M27 52 C20 55, 19 72, 26 75 C31 76, 32 65, 31 58" fill="var(--house-stroke)"/>
        <path d="M35 44 C32 37, 41 35, 43 43 C47 36, 54 40, 49 46" fill="#fff"/>
        <circle cx="48" cy="57" r="2.2" fill="var(--house-stroke)"/>
        <circle cx="59" cy="59" r="3" fill="var(--house-stroke)"/>
        <path d="M36 74 L33 102 C33 107, 49 107, 50 102 L48 75" fill="#fff"/>
        <path d="M34 104 L48 104" stroke-width="3.5"/>
        <!-- Right cute puppy -->
        <ellipse cx="96" cy="61" rx="17" ry="14" fill="#fff"/>
        <path d="M111 54 C118 57, 118 74, 111 76 C106 77, 105 66, 107 59" fill="var(--house-stroke)"/>
        <circle cx="91" cy="58" r="2.2" fill="var(--house-stroke)"/>
        <circle cx="79" cy="60" r="3" fill="var(--house-stroke)"/>
        <path d="M90 74 L89 102 C89 107, 105 107, 106 102 L103 75" fill="#fff"/>
        <path d="M90 104 L105 104" stroke-width="3.5"/>
      </svg>`,
    },
    {
      id: 'piggy',
      label: 'Alcancía',
      icon: '🐷',
      svg: `<svg viewBox="0 0 120 110" fill="none" stroke="var(--house-stroke)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="60" cy="24" r="10" fill="#fff"/>
        <text x="60" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="var(--house-stroke)" stroke="none">$</text>
        <ellipse cx="60" cy="66" rx="34" ry="25" fill="#fff"/>
        <path d="M48 45 L72 45" stroke-width="4"/>
        <path d="M92 60 C100 60, 103 65, 101 71 C99 75, 93 74, 91 72" fill="#fff"/>
        <circle cx="80" cy="59" r="2.5" fill="var(--house-stroke)"/>
        <path d="M26 64 C18 62, 16 54, 22 52" />
        <path d="M40 88 L38 100 M50 90 L50 100 M72 90 L72 100 M82 88 L84 100" />
      </svg>`,
    },
    {
      id: 'house',
      label: 'Hogar',
      icon: '🏠',
      svg: `<svg viewBox="0 0 120 110" fill="none" stroke="var(--house-stroke)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 54 L60 20 L102 54" />
        <path d="M28 48 V96 H92 V48" fill="#fff"/>
        <rect x="49" y="64" width="22" height="32" rx="2" />
        <circle cx="66" cy="80" r="2" fill="var(--house-stroke)"/>
        <path d="M60 36 C60 32, 54 31, 54 36 C54 40, 60 44, 60 44 C60 44, 66 40, 66 36 C66 31, 60 32, 60 36 Z" fill="#fff"/>
      </svg>`,
    },
    {
      id: 'plane',
      label: 'Viaje',
      icon: '✈️',
      svg: `<svg viewBox="0 0 120 110" fill="none" stroke="var(--house-stroke)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="60" cy="58" r="34" fill="#fff" stroke-dasharray="6 5"/>
        <path d="M30 62 L92 38 L74 72 L60 62 L46 76 L48 61 Z" fill="#fff"/>
        <path d="M60 62 L92 38" />
      </svg>`,
    },
    {
      id: 'heart',
      label: 'Sueño',
      icon: '❤️',
      svg: `<svg viewBox="0 0 120 110" fill="none" stroke="var(--house-stroke)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M60 92 C60 92, 22 68, 22 44 C22 29, 34 20, 46 20 C53 20, 58 24, 60 29 C62 24, 67 20, 74 20 C86 20, 98 29, 98 44 C98 68, 60 92, 60 92 Z" fill="#fff"/>
        <path d="M36 42 C36 35, 42 32, 47 32" />
      </svg>`,
    },
    {
      id: 'star',
      label: 'Meta',
      icon: '⭐',
      svg: `<svg viewBox="0 0 120 110" fill="none" stroke="var(--house-stroke)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="60,16 72,42 100,45 79,64 85,92 60,78 35,92 41,64 20,45 48,42" fill="#fff"/>
      </svg>`,
    },
    {
      id: 'grad',
      label: 'Estudios',
      icon: '🎓',
      svg: `<svg viewBox="0 0 120 110" fill="none" stroke="var(--house-stroke)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="60,26 104,48 60,70 16,48" fill="#fff"/>
        <path d="M34 58 V80 C34 86, 86 86, 86 80 V58" fill="#fff"/>
        <path d="M96 52 V78" />
        <circle cx="96" cy="82" r="4" fill="var(--house-stroke)"/>
      </svg>`,
    },
    {
      id: 'none',
      label: 'Sin dibujo',
      icon: '∅',
      svg: '',
    },
  ];

  // App State
  let state = {
    activeGoalId: null,
    goals: [],
  };

  let currentFilter = 'all';
  let highlightedIds = new Set();
  let previewCells = [];
  let pendingNoteTarget = null; // { type: 'single'|'batch'|'edit', cellIds: [], historyId?: string }

  // DOM References
  const el = {
    sidebar: document.querySelector('.sidebar'),
    sidebarBackdrop: document.getElementById('sidebar-backdrop'),
    btnToggleSidebar: document.getElementById('btn-toggle-sidebar'),
    goalsList: document.getElementById('goals-list'),
    btnNewGoal: document.getElementById('btn-new-goal'),
    btnNewGoalTop: document.getElementById('btn-new-goal-top'),
    btnEditGoal: document.getElementById('btn-edit-goal'),
    btnPrint: document.getElementById('btn-print'),
    btnExport: document.getElementById('btn-export'),
    btnImport: document.getElementById('btn-import'),
    importFileInput: document.getElementById('import-file-input'),

    topbarGoalName: document.getElementById('topbar-goal-name'),
    topbarGoalObjective: document.getElementById('topbar-goal-objective'),
    statSaved: document.getElementById('stat-saved'),
    statSavedSub: document.getElementById('stat-saved-sub'),
    statRemaining: document.getElementById('stat-remaining'),
    statRemainingSub: document.getElementById('stat-remaining-sub'),
    statPercent: document.getElementById('stat-percent'),
    progressFill: document.getElementById('progress-fill'),
    statGoalTotal: document.getElementById('stat-goal-total'),

    quickAmountInput: document.getElementById('quick-amount-input'),
    btnFindCells: document.getElementById('btn-find-cells'),
    btnClearHighlight: document.getElementById('btn-clear-highlight'),
    quickFinderResult: document.getElementById('quick-finder-result'),

    houseCard: document.getElementById('house-card'),
    houseIllustration: document.getElementById('house-illustration'),
    houseName: document.getElementById('house-name'),
    houseObjective: document.getElementById('house-objective'),
    houseTotal: document.getElementById('house-total'),
    savingsGrid: document.getElementById('savings-grid'),
    houseFooterSummary: document.getElementById('house-footer-summary'),

    denomSummary: document.getElementById('denomination-summary'),
    historyCount: document.getElementById('history-count'),
    historyList: document.getElementById('history-list'),

    goalModal: document.getElementById('goal-modal'),
    modalTitle: document.getElementById('modal-title'),
    btnCloseModal: document.getElementById('btn-close-modal'),
    btnCancelModal: document.getElementById('btn-cancel-modal'),
    btnDeleteGoal: document.getElementById('btn-delete-goal'),
    goalForm: document.getElementById('goal-form'),
    formGoalId: document.getElementById('form-goal-id'),
    formName: document.getElementById('form-name'),
    formCurrencyPreset: document.getElementById('form-currency-preset'),
    customCurrencyRow: document.getElementById('custom-currency-row'),
    formCurrencySymbol: document.getElementById('form-currency-symbol'),
    formCurrencyLabel: document.getElementById('form-currency-label'),
    formObjective: document.getElementById('form-objective'),
    gridConfigSection: document.getElementById('grid-config-section'),
    formTarget: document.getElementById('form-target'),
    formDenomPreset: document.getElementById('form-denom-preset'),
    customDenomsGroup: document.getElementById('custom-denoms-group'),
    formCustomDenoms: document.getElementById('form-custom-denoms'),
    previewText: document.getElementById('preview-text'),
    btnRegeneratePreview: document.getElementById('btn-regenerate-preview'),
    illustrationPicker: document.getElementById('illustration-picker'),
    themePicker: document.getElementById('theme-picker'),

    noteModal: document.getElementById('note-modal'),
    noteModalTitle: document.getElementById('note-modal-title'),
    noteModalDesc: document.getElementById('note-modal-desc'),
    noteForm: document.getElementById('note-form'),
    noteInput: document.getElementById('note-input'),
    btnCloseNote: document.getElementById('btn-close-note'),
    btnCancelNote: document.getElementById('btn-cancel-note'),

    toastContainer: document.getElementById('toast-container'),
    confettiCanvas: document.getElementById('confetti-canvas'),
  };

  // Helpers
  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function formatNumber(num) {
    return Number(num).toLocaleString('es-PE', {
      maximumFractionDigits: 2,
    });
  }

  function formatCurrency(num, symbol) {
    return `${symbol} ${formatNumber(num)}`;
  }

  function formatDateTime(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString('es-PE', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function showToast(msg) {
    const div = document.createElement('div');
    div.className = 'toast';
    div.textContent = msg;
    el.toastContainer.appendChild(div);
    setTimeout(() => {
      div.style.opacity = '0';
      div.style.transition = 'opacity 0.25s ease';
      setTimeout(() => div.remove(), 260);
    }, 2800);
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /**
   * Generates a randomized list of cell amounts that sum EXACTLY to `target`.
   */
  function generateExactAmounts(target, rawDenoms) {
    const total = Math.round(Number(target));
    if (!total || total <= 0) return [];

    let denoms = rawDenoms
      .map((n) => Math.round(Number(n)))
      .filter((n) => Number.isFinite(n) && n > 0 && n <= total);

    denoms = Array.from(new Set(denoms)).sort((a, b) => a - b);
    if (denoms.length === 0) {
      return [total];
    }

    const amounts = [];
    let remaining = total;

    // Give balanced weights: slightly prefer middle/lower denominations so the grid feels rich and varied
    const weights = denoms.map((_, idx) => {
      const pos = denoms.length === 1 ? 0.5 : idx / (denoms.length - 1);
      // Bell-ish weight favoring lower-mid values
      return 1.6 - Math.abs(pos - 0.35);
    });

    const pickWeighted = (allowed) => {
      const allowedWeights = allowed.map((val) => weights[denoms.indexOf(val)]);
      const sumW = allowedWeights.reduce((a, b) => a + b, 0);
      let r = Math.random() * sumW;
      for (let i = 0; i < allowed.length; i++) {
        r -= allowedWeights[i];
        if (r <= 0) return allowed[i];
      }
      return allowed[allowed.length - 1];
    };

    // Cap maximum cells to keep UI snappy even for huge targets
    const MAX_CELLS = 400;
    let safety = 0;

    while (remaining > 0 && safety < 5000) {
      safety++;
      const minD = denoms[0];
      const maxD = denoms[denoms.length - 1];

      if (amounts.length >= MAX_CELLS - 1) {
        amounts.push(remaining);
        remaining = 0;
        break;
      }

      if (remaining < minD) {
        // Remaining smaller than smallest denomination -> add exact remainder cell
        amounts.push(remaining);
        remaining = 0;
        break;
      }

      // If remaining is getting close, prefer largest fitting denominations to close cleanly
      const fitting = denoms.filter((d) => d <= remaining);
      if (fitting.length === 0) {
        amounts.push(remaining);
        remaining = 0;
        break;
      }

      // If remaining matches one of the denominations directly and we are near the end
      if (remaining <= maxD * 2 && fitting.includes(remaining) && Math.random() < 0.6) {
        amounts.push(remaining);
        remaining = 0;
        break;
      }

      const chosen = pickWeighted(fitting);
      amounts.push(chosen);
      remaining -= chosen;
    }

    return shuffleArray(amounts);
  }

  function createGoalObject({ name, objective, currencySymbol, currencyLabel, target, denoms, illustration, theme, presetAmounts }) {
    const amounts = presetAmounts && presetAmounts.length
      ? presetAmounts
      : generateExactAmounts(target, denoms);
    const exactTotal = amounts.reduce((s, v) => s + v, 0);

    return {
      id: uid(),
      name: name.trim() || 'Mi Meta',
      objective: objective.trim(),
      currencySymbol: currencySymbol || 'S/',
      currencyLabel: (currencyLabel || 'SOLES').toUpperCase(),
      target: exactTotal,
      denoms,
      illustration: illustration || 'puppies',
      theme: theme || 'theme-classic',
      createdAt: new Date().toISOString(),
      cells: amounts.map((amount, index) => ({
        id: `c_${index}_${uid()}`,
        amount,
        checked: false,
        checkedAt: null,
      })),
      history: [],
    };
  }

  function createDefaultGoal() {
    // Default 15,000 Soles goal inspired by the user's reference image
    // Exact mathematical sum = 15,000
    const presetDenoms = [50, 100, 150, 200, 250, 300];
    const amounts = generateExactAmounts(15000, presetDenoms);
    return createGoalObject({
      name: 'Meylin',
      objective: 'CON LA BENDICIÓN DE DIOS',
      currencySymbol: 'S/',
      currencyLabel: 'SOLES',
      target: 15000,
      denoms: presetDenoms,
      illustration: 'puppies',
      theme: 'theme-classic',
      presetAmounts: amounts,
    });
  }

  // Persistence
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Error guardando en localStorage:', e);
      showToast('No se pudo guardar automáticamente en el navegador.');
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.goals) && parsed.goals.length > 0) {
          state = parsed;
          if (!state.goals.some((g) => g.id === state.activeGoalId)) {
            state.activeGoalId = state.goals[0].id;
          }
          return;
        }
      }
    } catch (e) {
      console.warn('Error cargando estado previo, creando meta inicial:', e);
    }

    const defaultGoal = createDefaultGoal();
    state = {
      activeGoalId: defaultGoal.id,
      goals: [defaultGoal],
    };
    saveState();
  }

  function getActiveGoal() {
    return state.goals.find((g) => g.id === state.activeGoalId) || state.goals[0];
  }

  function computeGoalStats(goal) {
    let saved = 0;
    let total = 0;
    let checkedCount = 0;

    for (const c of goal.cells) {
      total += c.amount;
      if (c.checked) {
        saved += c.amount;
        checkedCount++;
      }
    }

    const remaining = Math.max(0, total - saved);
    const totalCount = goal.cells.length;
    const percent = total > 0 ? (saved / total) * 100 : 0;

    return { saved, total, remaining, checkedCount, totalCount, percent };
  }

  // Rendering
  function renderAll() {
    renderSidebarGoals();
    renderActiveGoal();
  }

  function renderSidebarGoals() {
    el.goalsList.innerHTML = '';
    for (const goal of state.goals) {
      const stats = computeGoalStats(goal);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `goal-item ${goal.id === state.activeGoalId ? 'active' : ''}`;
      btn.innerHTML = `
        <div class="goal-item-top">
          <span class="goal-item-name">${escapeHtml(goal.name)}</span>
          <span class="goal-item-pct">${Math.round(stats.percent)}%</span>
        </div>
        <div class="goal-item-amounts">
          ${formatCurrency(stats.saved, goal.currencySymbol)} / ${formatCurrency(stats.total, goal.currencySymbol)}
        </div>
        <div class="goal-item-bar">
          <div class="goal-item-bar-fill" style="width: ${Math.min(100, stats.percent)}%"></div>
        </div>
      `;
      btn.addEventListener('click', () => {
        state.activeGoalId = goal.id;
        clearQuickHighlight();
        saveState();
        renderAll();
        closeSidebar();
      });
      el.goalsList.appendChild(btn);
    }
  }

  function renderActiveGoal() {
    const goal = getActiveGoal();
    if (!goal) return;

    const stats = computeGoalStats(goal);

    // Topbar
    el.topbarGoalName.textContent = goal.name;
    el.topbarGoalObjective.textContent = goal.objective
      ? `Objetivo: ${goal.objective}`
      : `Meta total: ${formatCurrency(stats.total, goal.currencySymbol)}`;

    // Stats cards
    el.statSaved.textContent = formatCurrency(stats.saved, goal.currencySymbol);
    el.statSavedSub.textContent = `${stats.checkedCount} de ${stats.totalCount} casillas marcadas`;
    el.statRemaining.textContent = formatCurrency(stats.remaining, goal.currencySymbol);
    el.statRemainingSub.textContent = `${stats.totalCount - stats.checkedCount} casillas pendientes`;
    el.statPercent.textContent = `${stats.percent.toFixed(1)}%`;
    el.progressFill.style.width = `${Math.min(100, stats.percent)}%`;
    el.statGoalTotal.textContent = `Meta: ${formatCurrency(stats.total, goal.currencySymbol)}`;

    // House Card Theme & Header
    el.houseCard.className = `house-card ${goal.theme || 'theme-classic'}`;
    const illusObj = ILLUSTRATIONS.find((i) => i.id === goal.illustration) || ILLUSTRATIONS[0];
    if (illusObj.svg) {
      el.houseIllustration.innerHTML = illusObj.svg;
      el.houseIllustration.style.display = 'flex';
    } else {
      el.houseIllustration.innerHTML = '';
      el.houseIllustration.style.display = 'none';
    }

    el.houseName.textContent = goal.name;
    el.houseObjective.textContent = goal.objective ? `OBJETIVO: ${goal.objective}` : '';
    el.houseObjective.style.display = goal.objective ? 'block' : 'none';
    el.houseTotal.textContent = `TOTAL: ${formatNumber(stats.total)} ${goal.currencyLabel}`;
    el.houseFooterSummary.textContent = `Ahorrado: ${formatCurrency(stats.saved, goal.currencySymbol)} (${stats.percent.toFixed(1)}%) — Pendiente: ${formatCurrency(stats.remaining, goal.currencySymbol)}`;

    // Grid
    renderGrid(goal);
    renderDenominationSummary(goal);
    renderHistory(goal);
  }

  function renderGrid(goal) {
    el.savingsGrid.innerHTML = '';
    const fragment = document.createDocumentFragment();

    for (const cell of goal.cells) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'grid-cell';
      if (cell.checked) btn.classList.add('checked');
      if (highlightedIds.has(cell.id)) btn.classList.add('highlighted');

      if (currentFilter === 'pending' && cell.checked) btn.classList.add('dimmed');
      if (currentFilter === 'checked' && !cell.checked) btn.classList.add('dimmed');

      btn.setAttribute('aria-pressed', String(cell.checked));
      btn.title = cell.checked
        ? `Ahorrado (${formatCurrency(cell.amount, goal.currencySymbol)}) — Clic para desmarcar`
        : `Clic para marcar ${formatCurrency(cell.amount, goal.currencySymbol)}`;

      btn.innerHTML = `<span class="cell-amount">${formatNumber(cell.amount)}</span>`;
      btn.addEventListener('click', () => handleCellClick(cell.id));
      fragment.appendChild(btn);
    }

    el.savingsGrid.appendChild(fragment);
  }

  function renderDenominationSummary(goal) {
    const map = new Map();
    for (const c of goal.cells) {
      const entry = map.get(c.amount) || { amount: c.amount, total: 0, checked: 0 };
      entry.total++;
      if (c.checked) entry.checked++;
      map.set(c.amount, entry);
    }

    const sorted = Array.from(map.values()).sort((a, b) => a.amount - b.amount);
    el.denomSummary.innerHTML = '';

    for (const item of sorted) {
      const pct = item.total > 0 ? (item.checked / item.total) * 100 : 0;
      const row = document.createElement('div');
      row.className = 'denom-row';
      row.innerHTML = `
        <span class="denom-tag">${formatCurrency(item.amount, goal.currencySymbol)}</span>
        <div class="denom-bar"><div class="denom-bar-fill" style="width:${pct}%"></div></div>
        <span class="denom-count">${item.checked}/${item.total}</span>
      `;
      el.denomSummary.appendChild(row);
    }
  }

  function renderHistory(goal) {
    el.historyCount.textContent = goal.history.length;
    el.historyList.innerHTML = '';

    if (goal.history.length === 0) {
      el.historyList.innerHTML = `<p class="empty-state">Aún no has marcado ninguna casilla. ¡Empieza hoy haciendo clic en un monto!</p>`;
      return;
    }

    const fragment = document.createDocumentFragment();
    for (const entry of goal.history.slice(0, 60)) {
      const div = document.createElement('div');
      div.className = 'history-item';
      div.innerHTML = `
        <div>
          <div class="history-amount">+ ${formatCurrency(entry.amount, goal.currencySymbol)}</div>
          <div class="history-meta">${formatDateTime(entry.date)}</div>
          ${entry.note ? `<div class="history-note">${escapeHtml(entry.note)}</div>` : ''}
        </div>
        <button type="button" class="btn btn-ghost btn-sm" data-edit-note="${entry.id}" title="Agregar o editar nota">✎</button>
      `;
      div.querySelector('[data-edit-note]').addEventListener('click', () => {
        openNoteModal({
          type: 'edit',
          historyId: entry.id,
          amount: entry.amount,
          existingNote: entry.note || '',
        });
      });
      fragment.appendChild(div);
    }

    el.historyList.appendChild(fragment);
  }

  // Cell Toggle Logic
  function handleCellClick(cellId) {
    const goal = getActiveGoal();
    const cell = goal.cells.find((c) => c.id === cellId);
    if (!cell) return;

    const prevStats = computeGoalStats(goal);

    if (!cell.checked) {
      cell.checked = true;
      cell.checkedAt = new Date().toISOString();
      goal.history.unshift({
        id: uid(),
        cellIds: [cell.id],
        amount: cell.amount,
        date: cell.checkedAt,
        note: '',
      });
      highlightedIds.delete(cell.id);
      saveState();
      renderAll();

      const nextStats = computeGoalStats(goal);
      checkMilestoneCelebration(prevStats.percent, nextStats.percent, goal);
      showToast(`¡Ahorraste ${formatCurrency(cell.amount, goal.currencySymbol)}!`);
    } else {
      cell.checked = false;
      cell.checkedAt = null;
      // Remove corresponding single history entry if present
      const histIdx = goal.history.findIndex(
        (h) => Array.isArray(h.cellIds) && h.cellIds.length === 1 && h.cellIds[0] === cell.id
      );
      if (histIdx !== -1) {
        goal.history.splice(histIdx, 1);
      }
      saveState();
      renderAll();
      showToast(`Casilla de ${formatCurrency(cell.amount, goal.currencySymbol)} desmarcada.`);
    }
  }

  function markBatchCells(cellIds, noteText) {
    const goal = getActiveGoal();
    const prevStats = computeGoalStats(goal);
    const now = new Date().toISOString();
    let totalAdded = 0;
    const marked = [];

    for (const id of cellIds) {
      const cell = goal.cells.find((c) => c.id === id);
      if (cell && !cell.checked) {
        cell.checked = true;
        cell.checkedAt = now;
        totalAdded += cell.amount;
        marked.push(cell.id);
      }
    }

    if (marked.length > 0) {
      goal.history.unshift({
        id: uid(),
        cellIds: marked,
        amount: totalAdded,
        date: now,
        note: noteText || `${marked.length} casillas marcadas juntas`,
      });
      clearQuickHighlight();
      saveState();
      renderAll();

      const nextStats = computeGoalStats(goal);
      checkMilestoneCelebration(prevStats.percent, nextStats.percent, goal);
      showToast(`¡Excelente! Se marcaron ${marked.length} casillas (${formatCurrency(totalAdded, goal.currencySymbol)}).`);
    }
  }

  function checkMilestoneCelebration(prevPct, nextPct, goal) {
    if (prevPct < 100 && nextPct >= 100) {
      launchConfetti(140);
      showToast(`🎉 ¡META CUMPLIDA! Completaste ${goal.name}!`);
    } else if (
      (prevPct < 25 && nextPct >= 25) ||
      (prevPct < 50 && nextPct >= 50) ||
      (prevPct < 75 && nextPct >= 75)
    ) {
      launchConfetti(70);
    }
  }

  // Smart Quick Finder ("¿Cuánto vas a ahorrar hoy?")
  function findCellsForAmount(goal, targetAmount) {
    const pending = goal.cells.filter((c) => !c.checked);
    if (pending.length === 0) return { exact: false, cells: [], sum: 0 };

    // 1. Exact single cell
    const exactOne = pending.find((c) => c.amount === targetAmount);
    if (exactOne) return { exact: true, cells: [exactOne], sum: exactOne.amount };

    // 2. Exact pair
    const mapByAmount = new Map();
    for (const c of pending) {
      const need = targetAmount - c.amount;
      if (mapByAmount.has(need)) {
        const pair = [mapByAmount.get(need), c];
        return { exact: true, cells: pair, sum: targetAmount };
      }
      if (!mapByAmount.has(c.amount)) {
        mapByAmount.set(c.amount, c);
      }
    }

    // 3. Exact subset up to 5 cells (backtracking on sorted unique-ish descending)
    const sorted = pending.slice().sort((a, b) => b.amount - a.amount);
    let exactResult = null;

    function backtrack(start, current, currentSum, maxLen) {
      if (exactResult) return;
      if (currentSum === targetAmount) {
        exactResult = current.slice();
        return;
      }
      if (current.length >= maxLen || currentSum > targetAmount) return;

      let lastTried = -1;
      for (let i = start; i < sorted.length; i++) {
        const val = sorted[i].amount;
        if (val === lastTried) continue;
        if (currentSum + val > targetAmount) continue;
        lastTried = val;
        current.push(sorted[i]);
        backtrack(i + 1, current, currentSum + val, maxLen);
        current.pop();
        if (exactResult) return;
      }
    }

    for (let len = 3; len <= 5; len++) {
      backtrack(0, [], 0, len);
      if (exactResult) {
        return { exact: true, cells: exactResult, sum: targetAmount };
      }
    }

    // 4. Greedy closest under target
    const greedy = [];
    let sum = 0;
    for (const c of sorted) {
      if (sum + c.amount <= targetAmount) {
        greedy.push(c);
        sum += c.amount;
      }
      if (greedy.length >= 6) break;
    }

    return { exact: sum === targetAmount, cells: greedy, sum };
  }

  function handleQuickFind() {
    const goal = getActiveGoal();
    const raw = Number(el.quickAmountInput.value);
    if (!raw || raw <= 0) {
      showToast('Ingresa un monto válido para buscar casillas.');
      return;
    }

    const result = findCellsForAmount(goal, raw);
    highlightedIds = new Set(result.cells.map((c) => c.id));
    renderGrid(goal);
    el.btnClearHighlight.hidden = false;
    el.quickFinderResult.hidden = false;

    if (result.cells.length === 0) {
      el.quickFinderResult.innerHTML = `<span>No hay casillas pendientes menores o iguales a <strong>${formatCurrency(raw, goal.currencySymbol)}</strong>.</span>`;
      return;
    }

    const breakdown = result.cells.map((c) => formatNumber(c.amount)).join(' + ');
    const diff = raw - result.sum;
    const msg = result.exact
      ? `¡Exacto! Puedes marcar <strong>${result.cells.length} casilla(s)</strong>: <strong>${breakdown}</strong> = ${formatCurrency(result.sum, goal.currencySymbol)}.`
      : `Lo más cercano es <strong>${breakdown}</strong> = <strong>${formatCurrency(result.sum, goal.currencySymbol)}</strong> (te sobran ${formatCurrency(diff, goal.currencySymbol)}).`;

    el.quickFinderResult.innerHTML = `
      <span>${msg}</span>
      <button type="button" id="btn-mark-suggested" class="btn btn-primary btn-sm">Marcar estas casillas</button>
    `;

    document.getElementById('btn-mark-suggested').addEventListener('click', () => {
      openNoteModal({
        type: 'batch',
        cellIds: result.cells.map((c) => c.id),
        amount: result.sum,
      });
    });
  }

  function clearQuickHighlight() {
    highlightedIds.clear();
    el.quickAmountInput.value = '';
    el.quickFinderResult.hidden = true;
    el.btnClearHighlight.hidden = true;
    const goal = getActiveGoal();
    if (goal) renderGrid(goal);
  }

  // Note Modal
  function openNoteModal(config) {
    pendingNoteTarget = config;
    const goal = getActiveGoal();
    if (config.type === 'edit') {
      el.noteModalTitle.textContent = 'Editar nota del ahorro';
      el.noteModalDesc.textContent = `Depósito de ${formatCurrency(config.amount, goal.currencySymbol)}`;
      el.noteInput.value = config.existingNote || '';
    } else {
      el.noteModalTitle.textContent = 'Confirmar ahorro';
      el.noteModalDesc.textContent = `Vas a marcar ${config.cellIds.length} casilla(s) por un total de ${formatCurrency(config.amount, goal.currencySymbol)}.`;
      el.noteInput.value = '';
    }
    el.noteModal.hidden = false;
    setTimeout(() => el.noteInput.focus(), 40);
  }

  function closeNoteModal() {
    el.noteModal.hidden = true;
    pendingNoteTarget = null;
  }

  // Goal Create / Edit Modal
  let selectedIllustration = 'puppies';
  let selectedTheme = 'theme-classic';

  function renderPickers() {
    el.illustrationPicker.innerHTML = '';
    for (const item of ILLUSTRATIONS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `picker-btn ${selectedIllustration === item.id ? 'active' : ''}`;
      btn.title = item.label;
      btn.textContent = item.icon;
      btn.addEventListener('click', () => {
        selectedIllustration = item.id;
        renderPickers();
      });
      el.illustrationPicker.appendChild(btn);
    }

    el.themePicker.innerHTML = '';
    for (const theme of THEMES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `theme-dot ${selectedTheme === theme.id ? 'active' : ''}`;
      btn.style.backgroundColor = theme.color;
      btn.title = theme.name;
      btn.addEventListener('click', () => {
        selectedTheme = theme.id;
        renderPickers();
      });
      el.themePicker.appendChild(btn);
    }
  }

  function parseSelectedDenoms() {
    const preset = el.formDenomPreset.value;
    const raw = preset === 'CUSTOM' ? el.formCustomDenoms.value : preset;
    return raw
      .split(/[,\s;]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n) && n > 0);
  }

  function updateGridPreview() {
    const target = Number(el.formTarget.value);
    const denoms = parseSelectedDenoms();
    if (!target || target < 10) {
      previewCells = [];
      el.previewText.textContent = 'Ingresa un monto objetivo válido (mínimo 10).';
      return;
    }
    if (denoms.length === 0) {
      previewCells = [];
      el.previewText.textContent = 'Ingresa al menos un valor de casilla (ej. 50, 100, 200).';
      return;
    }
    previewCells = generateExactAmounts(target, denoms);
    const sum = previewCells.reduce((a, b) => a + b, 0);
    el.previewText.textContent = `${previewCells.length} casillas que suman exactamente ${formatNumber(sum)}.`;
  }

  function openGoalModal(editingGoal = null) {
    if (editingGoal) {
      el.modalTitle.textContent = 'Editar meta de ahorro';
      el.formGoalId.value = editingGoal.id;
      el.formName.value = editingGoal.name;
      el.formObjective.value = editingGoal.objective || '';

      const presetVal = `${editingGoal.currencySymbol}|${editingGoal.currencyLabel}`;
      const matchOption = Array.from(el.formCurrencyPreset.options).some((o) => o.value === presetVal);
      if (matchOption) {
        el.formCurrencyPreset.value = presetVal;
        el.customCurrencyRow.hidden = true;
      } else {
        el.formCurrencyPreset.value = 'CUSTOM';
        el.customCurrencyRow.hidden = false;
        el.formCurrencySymbol.value = editingGoal.currencySymbol;
        el.formCurrencyLabel.value = editingGoal.currencyLabel;
      }

      // Hide grid regeneration when editing an existing goal to preserve progress
      el.gridConfigSection.hidden = true;
      el.btnDeleteGoal.hidden = state.goals.length <= 1;

      selectedIllustration = editingGoal.illustration || 'puppies';
      selectedTheme = editingGoal.theme || 'theme-classic';
    } else {
      el.modalTitle.textContent = 'Nueva meta de ahorro';
      el.formGoalId.value = '';
      el.formName.value = '';
      el.formObjective.value = '';
      el.formCurrencyPreset.value = 'S/|SOLES';
      el.customCurrencyRow.hidden = true;
      el.formTarget.value = 5000;
      el.formDenomPreset.value = '50,100,150,200,250,300';
      el.customDenomsGroup.hidden = true;
      el.gridConfigSection.hidden = false;
      el.btnDeleteGoal.hidden = true;

      selectedIllustration = 'puppies';
      selectedTheme = 'theme-classic';
      updateGridPreview();
    }

    renderPickers();
    el.goalModal.hidden = false;
    setTimeout(() => el.formName.focus(), 40);
  }

  function closeGoalModal() {
    el.goalModal.hidden = true;
  }

  function handleGoalFormSubmit(e) {
    e.preventDefault();
    const goalId = el.formGoalId.value;
    const name = el.formName.value.trim();
    const objective = el.formObjective.value.trim();

    let currencySymbol = 'S/';
    let currencyLabel = 'SOLES';
    if (el.formCurrencyPreset.value === 'CUSTOM') {
      currencySymbol = el.formCurrencySymbol.value.trim() || '$';
      currencyLabel = (el.formCurrencyLabel.value.trim() || 'MONEDA').toUpperCase();
    } else {
      [currencySymbol, currencyLabel] = el.formCurrencyPreset.value.split('|');
    }

    if (goalId) {
      const existing = state.goals.find((g) => g.id === goalId);
      if (existing) {
        existing.name = name || existing.name;
        existing.objective = objective;
        existing.currencySymbol = currencySymbol;
        existing.currencyLabel = currencyLabel;
        existing.illustration = selectedIllustration;
        existing.theme = selectedTheme;
        saveState();
        renderAll();
        closeGoalModal();
        showToast('Meta actualizada.');
      }
      return;
    }

    const target = Number(el.formTarget.value);
    const denoms = parseSelectedDenoms();
    if (!target || target < 10 || denoms.length === 0) {
      showToast('Revisa el monto objetivo y los valores de las casillas.');
      return;
    }

    const newGoal = createGoalObject({
      name,
      objective,
      currencySymbol,
      currencyLabel,
      target,
      denoms,
      illustration: selectedIllustration,
      theme: selectedTheme,
      presetAmounts: previewCells.length ? previewCells : null,
    });

    state.goals.push(newGoal);
    state.activeGoalId = newGoal.id;
    clearQuickHighlight();
    saveState();
    renderAll();
    closeGoalModal();
    showToast(`¡Meta "${newGoal.name}" creada con ${newGoal.cells.length} casillas!`);
  }

  // Backup Export / Import
  function handleExportBackup() {
    const payload = {
      app: 'casita-ahorro',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: state,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `casita-ahorro-respaldo-${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Respaldo descargado correctamente.');
  }

  function handleImportFile(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const importedState = parsed.data && Array.isArray(parsed.data.goals)
          ? parsed.data
          : Array.isArray(parsed.goals)
          ? parsed
          : null;

        if (!importedState || importedState.goals.length === 0) {
          throw new Error('Formato inválido');
        }

        const ok = confirm(
          `Se encontraron ${importedState.goals.length} meta(s) en el respaldo. ¿Deseas restaurarlas? Esto reemplazará los datos actuales.`
        );
        if (!ok) return;

        state = importedState;
        if (!state.goals.some((g) => g.id === state.activeGoalId)) {
          state.activeGoalId = state.goals[0].id;
        }
        clearQuickHighlight();
        saveState();
        renderAll();
        showToast('¡Respaldo restaurado con éxito!');
      } catch (err) {
        console.error(err);
        showToast('El archivo seleccionado no es un respaldo válido.');
      } finally {
        el.importFileInput.value = '';
      }
    };
    reader.readAsText(file);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Lightweight Confetti
  function launchConfetti(count = 80) {
    const canvas = el.confettiCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#16a34a', '#22c55e', '#facc15', '#3b82f6', '#ec4899', '#f97316'];
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 80,
      vx: (Math.random() - 0.5) * 5,
      vy: 2.5 + Math.random() * 4.5,
      size: 6 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.rot += p.vrot;
        if (p.y < canvas.height + 20) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
      frame++;
      if (alive && frame < 200) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  function openSidebar() {
    el.sidebar.classList.add('open');
    if (el.sidebarBackdrop) el.sidebarBackdrop.hidden = false;
  }

  function closeSidebar() {
    el.sidebar.classList.remove('open');
    if (el.sidebarBackdrop) el.sidebarBackdrop.hidden = true;
  }

  // Event Bindings
  function bindEvents() {
    el.btnToggleSidebar.addEventListener('click', () => {
      if (el.sidebar.classList.contains('open')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });

    if (el.sidebarBackdrop) {
      el.sidebarBackdrop.addEventListener('click', closeSidebar);
    }

    el.btnNewGoal.addEventListener('click', () => openGoalModal(null));
    el.btnNewGoalTop.addEventListener('click', () => openGoalModal(null));
    el.btnEditGoal.addEventListener('click', () => openGoalModal(getActiveGoal()));
    el.btnPrint.addEventListener('click', () => window.print());

    el.btnExport.addEventListener('click', handleExportBackup);
    el.btnImport.addEventListener('click', () => el.importFileInput.click());
    el.importFileInput.addEventListener('change', handleImportFile);

    // Quick finder
    el.btnFindCells.addEventListener('click', handleQuickFind);
    el.quickAmountInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleQuickFind();
      }
    });
    el.btnClearHighlight.addEventListener('click', clearQuickHighlight);

    // Grid filter pills
    document.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderGrid(getActiveGoal());
      });
    });

    // Goal Modal
    el.btnCloseModal.addEventListener('click', closeGoalModal);
    el.btnCancelModal.addEventListener('click', closeGoalModal);
    el.goalModal.addEventListener('click', (e) => {
      if (e.target === el.goalModal) closeGoalModal();
    });

    el.formCurrencyPreset.addEventListener('change', () => {
      el.customCurrencyRow.hidden = el.formCurrencyPreset.value !== 'CUSTOM';
    });

    el.formDenomPreset.addEventListener('change', () => {
      el.customDenomsGroup.hidden = el.formDenomPreset.value !== 'CUSTOM';
      updateGridPreview();
    });

    el.formTarget.addEventListener('input', updateGridPreview);
    el.formCustomDenoms.addEventListener('input', updateGridPreview);
    el.btnRegeneratePreview.addEventListener('click', updateGridPreview);
    el.goalForm.addEventListener('submit', handleGoalFormSubmit);

    el.btnDeleteGoal.addEventListener('click', () => {
      const id = el.formGoalId.value;
      const goal = state.goals.find((g) => g.id === id);
      if (!goal || state.goals.length <= 1) return;
      if (confirm(`¿Seguro que deseas eliminar la meta "${goal.name}"? Esta acción no se puede deshacer.`)) {
        state.goals = state.goals.filter((g) => g.id !== id);
        state.activeGoalId = state.goals[0].id;
        saveState();
        renderAll();
        closeGoalModal();
        showToast('Meta eliminada.');
      }
    });

    // Note Modal
    el.btnCloseNote.addEventListener('click', closeNoteModal);
    el.btnCancelNote.addEventListener('click', closeNoteModal);
    el.noteModal.addEventListener('click', (e) => {
      if (e.target === el.noteModal) closeNoteModal();
    });
    el.noteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!pendingNoteTarget) return;
      const noteText = el.noteInput.value.trim();

      if (pendingNoteTarget.type === 'batch') {
        markBatchCells(pendingNoteTarget.cellIds, noteText);
      } else if (pendingNoteTarget.type === 'edit') {
        const goal = getActiveGoal();
        const entry = goal.history.find((h) => h.id === pendingNoteTarget.historyId);
        if (entry) {
          entry.note = noteText;
          saveState();
          renderHistory(goal);
          showToast('Nota actualizada.');
        }
      }
      closeNoteModal();
    });
  }

  // Register PWA Service Worker when served over http/https
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Init
  loadState();
  bindEvents();
  renderAll();
})();
