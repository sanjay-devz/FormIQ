import { SAMPLE_DRAFTS, TONE_META } from "./editor-data.js";

const STORAGE_KEY_SETTINGS = "tracewise.settings.v1";
const STORAGE_KEY_HISTORY = "tracewise.history.v1";

const DEFAULT_SETTINGS = {
  defaultTone: "professional",
  voiceLevel: "balanced",
  spelling: "us",
  compareMode: "highlighted",
  simulateError: false
};

function computeWordDiff(beforeText, afterText) {
  const tokenize = (value) => value.trim().split(/\s+/).filter(Boolean);
  const before = tokenize(beforeText);
  const after = tokenize(afterText);
  const rows = before.length + 1;
  const columns = after.length + 1;

  if (before.length * after.length > 90_000) {
    return [
      { type: "del", text: beforeText.trim() },
      { type: "add", text: afterText.trim() }
    ];
  }

  const lengths = Array.from({ length: rows }, () => new Uint16Array(columns));
  for (let i = before.length - 1; i >= 0; i -= 1) {
    for (let j = after.length - 1; j >= 0; j -= 1) {
      lengths[i][j] = before[i] === after[j]
        ? lengths[i + 1][j + 1] + 1
        : Math.max(lengths[i + 1][j], lengths[i][j + 1]);
    }
  }

  const tokens = [];
  let i = 0;
  let j = 0;
  while (i < before.length && j < after.length) {
    if (before[i] === after[j]) {
      tokens.push({ type: "same", text: after[j] });
      i += 1;
      j += 1;
    } else if (lengths[i + 1][j] >= lengths[i][j + 1]) {
      tokens.push({ type: "del", text: before[i++] });
    } else {
      tokens.push({ type: "add", text: after[j++] });
    }
  }
  while (i < before.length) tokens.push({ type: "del", text: before[i++] });
  while (j < after.length) tokens.push({ type: "add", text: after[j++] });

  return tokens.reduce((merged, token) => {
    const previous = merged[merged.length - 1];
    if (previous?.type === token.type) previous.text += ` ${token.text}`;
    else merged.push({ ...token });
    return merged;
  }, []);
}

function createAIResult({ text, polished, tone = "professional", variation = 0 }) {
  const original = text.trim();
  const cleanPolished = polished.trim();
  const originalWords = original.split(/\s+/).filter(Boolean).length;
  const polishedWords = cleanPolished.split(/\s+/).filter(Boolean).length;
  const diffPct = originalWords > 0
    ? Math.round(((originalWords - polishedWords) / originalWords) * 100)
    : 0;
  const suggestions = [
    {
      category: "Clarity",
      title: diffPct >= 8 ? "Trimmed extra filler" : "Sharpened structure",
      detail: diffPct >= 8
        ? `Reduced wordiness by ${diffPct}% so your core message lands faster.`
        : "Brought your main point forward so readers understand the takeaway immediately."
    },
    {
      category: "Grammar",
      title: "Refined grammar & punctuation",
      detail: "Corrected grammar and punctuation while preserving the original meaning."
    },
    {
      category: "Tone",
      title: `${TONE_META[tone].label} balance`,
      detail: `Adjusted phrasing to match a ${TONE_META[tone].label.toLowerCase()} tone.`
    }
  ];
  if (originalWords > 26) {
    suggestions.push({
      category: "Flow",
      title: "Easier reading rhythm",
      detail: "Improved sentence flow while keeping the original message intact."
    });
  }

  return {
    original,
    polished: cleanPolished,
    tone,
    variation,
    diffTokens: computeWordDiff(original, cleanPolished),
    suggestions: suggestions.slice(0, 4),
    originalWords,
    polishedWords
  };
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors
  }
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_HISTORY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((entry) => !String(entry?.id || "").startsWith("seed-"))
      : [];
  } catch {
    return [];
  }
}

function saveHistory(history) {
  try {
    localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history.slice(0, 30)));
  } catch {
    // Ignore storage quota errors
  }
}

const state = {
  view: "editor",
  settings: loadSettings(),
  history: loadHistory(),
  selectedTone: "professional",
  compareMode: "highlighted",
  variation: 0,
  currentResult: null,
  requestId: 0,
  isLoading: false,
  loadingTimer: null,
  toastTimer: null,
  copyTimer: null
};

state.selectedTone = state.settings.defaultTone;
state.compareMode = state.settings.compareMode;

// DOM Elements
const els = {
  navButtons: document.querySelectorAll("[data-nav]"),
  views: {
    editor: document.getElementById("view-editor"),
    history: document.getElementById("view-history"),
    settings: document.getElementById("view-settings")
  },
  historyCountBadge: document.getElementById("historyCountBadge"),

  // Editor
  draftInput: document.getElementById("draftInput"),
  draftStats: document.getElementById("draftStats"),
  clearDraftBtn: document.getElementById("clearDraftBtn"),
  sampleChips: document.querySelectorAll("[data-sample]"),
  toneButtons: document.querySelectorAll("[data-tone]"),
  activeToneHint: document.getElementById("activeToneHint"),
  improveBtn: document.getElementById("improveBtn"),

  // Output
  outputToneBadge: document.getElementById("outputToneBadge"),
  outputSubtitle: document.getElementById("outputSubtitle"),
  outputHeaderActions: document.getElementById("outputHeaderActions"),
  tryAgainBtn: document.getElementById("tryAgainBtn"),
  copyBtn: document.getElementById("copyBtn"),
  copyBtnLabel: document.getElementById("copyBtnLabel"),
  outputReadyState: document.getElementById("outputReadyState"),
  outputLoadingState: document.getElementById("outputLoadingState"),
  outputEmptyState: document.getElementById("outputEmptyState"),
  outputErrorState: document.getElementById("outputErrorState"),
  polishedText: document.getElementById("polishedText"),
  outputMeta: document.getElementById("outputMeta"),
  useAsDraftBtn: document.getElementById("useAsDraftBtn"),
  emptyLoadSampleBtn: document.getElementById("emptyLoadSampleBtn"),
  errorTitle: document.getElementById("errorTitle"),
  errorDescription: document.getElementById("errorDescription"),
  errorActionBtn: document.getElementById("errorActionBtn"),

  // Insights (Comparison + Suggestions)
  insightsGrid: document.getElementById("insightsGrid"),
  comparisonSummary: document.getElementById("comparisonSummary"),
  compareTabBtns: document.querySelectorAll("[data-compare-mode]"),
  comparisonHighlighted: document.getElementById("comparisonHighlighted"),
  comparisonSideBySide: document.getElementById("comparisonSideBySide"),
  compareBeforeText: document.getElementById("compareBeforeText"),
  compareAfterText: document.getElementById("compareAfterText"),
  suggestionsList: document.getElementById("suggestionsList"),

  // History
  historyFilter: document.getElementById("historyFilter"),
  clearHistoryBtn: document.getElementById("clearHistoryBtn"),
  historyList: document.getElementById("historyList"),
  historyEmptyState: document.getElementById("historyEmptyState"),

  // Settings
  settingDefaultTone: document.getElementById("settingDefaultTone"),
  settingVoiceLevel: document.getElementById("settingVoiceLevel"),
  settingSpelling: document.getElementById("settingSpelling"),
  settingCompareDefault: document.getElementById("settingCompareDefault"),
  simulateErrorToggle: document.getElementById("simulateErrorToggle"),
  resetSettingsBtn: document.getElementById("resetSettingsBtn"),

  // Toast
  toast: document.getElementById("toast")
};

function countWords(text) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  return words.length;
}

function showToast(message) {
  clearTimeout(state.toastTimer);
  els.toast.textContent = message;
  els.toast.hidden = false;
  state.toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2400);
}

function updateDraftStats() {
  const words = countWords(els.draftInput.value);
  const chars = els.draftInput.value.trim().length;
  if (words === 0) {
    els.draftStats.textContent = "0 words";
  } else {
    els.draftStats.textContent = `${words} ${words === 1 ? "word" : "words"} · ${chars} characters`;
  }
}

function switchView(viewName) {
  state.view = viewName;
  Object.entries(els.views).forEach(([name, el]) => {
    const active = name === viewName;
    el.hidden = !active;
    el.classList.toggle("is-active", active);
  });

  document.querySelectorAll(".nav-circle-btn[data-nav]").forEach((btn) => {
    const active = btn.dataset.nav === viewName;
    btn.classList.toggle("is-active", active);
    if (active) {
      btn.setAttribute("aria-current", "page");
    } else {
      btn.removeAttribute("aria-current");
    }
  });

  if (viewName === "history") {
    renderHistory();
  }
  if (viewName === "settings") {
    syncSettingsUI();
  }
}

function setToneUI(tone) {
  state.selectedTone = tone;
  els.toneButtons.forEach((btn) => {
    const selected = btn.dataset.tone === tone;
    btn.classList.toggle("is-selected", selected);
    btn.setAttribute("aria-checked", String(selected));
  });
  els.activeToneHint.textContent = TONE_META[tone].hint;
  els.outputToneBadge.textContent = TONE_META[tone].label;
}

function setCompareModeUI(mode) {
  state.compareMode = mode;
  els.compareTabBtns.forEach((btn) => {
    const active = btn.dataset.compareMode === mode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  els.comparisonHighlighted.hidden = mode !== "highlighted";
  els.comparisonSideBySide.hidden = mode !== "side-by-side";
}

function setOutputMode(mode, errorInfo = null) {
  els.outputReadyState.hidden = mode !== "ready";
  els.outputLoadingState.hidden = mode !== "loading";
  els.outputEmptyState.hidden = mode !== "empty";
  els.outputErrorState.hidden = mode !== "error";

  const actionDisabled = mode !== "ready";
  els.tryAgainBtn.disabled = actionDisabled;
  els.copyBtn.disabled = actionDisabled;
  els.improveBtn.disabled = mode === "loading";

  if (mode === "ready") {
    els.insightsGrid.hidden = false;
    els.outputSubtitle.textContent = "Ready to review and copy.";
  } else {
    els.insightsGrid.hidden = true;
    if (mode === "loading") {
      els.outputSubtitle.textContent = "Refining clarity and tone...";
    } else if (mode === "empty") {
      els.outputSubtitle.textContent = "Waiting for your draft.";
    } else if (mode === "error") {
      els.outputSubtitle.textContent = "Needs a quick check.";
    }
  }

  if (mode === "error" && errorInfo) {
    els.errorTitle.textContent = errorInfo.title;
    els.errorDescription.textContent = errorInfo.description;
    els.errorActionBtn.textContent = errorInfo.actionLabel;
    els.errorActionBtn.dataset.errorAction = errorInfo.actionType;
  }
}

function renderResult(result) {
  state.currentResult = result;
  els.polishedText.textContent = result.polished;
  const variationLabel = result.variation > 0 ? ` · Version ${(result.variation % 3) + 1}` : "";
  els.outputMeta.textContent = `Voice preserved · ${result.polishedWords} ${result.polishedWords === 1 ? "word" : "words"
    }${variationLabel}`;

  // Comparison summary
  const diffWords = result.originalWords - result.polishedWords;
  if (diffWords > 1) {
    els.comparisonSummary.textContent = `${diffWords} fewer words while keeping your original meaning.`;
  } else if (diffWords < -1) {
    els.comparisonSummary.textContent = "Added helpful context while preserving your natural voice.";
  } else {
    els.comparisonSummary.textContent = "Refined phrasing and punctuation with your meaning intact.";
  }

  // Highlighted word-level diff
  els.comparisonHighlighted.innerHTML = "";
  result.diffTokens.forEach((tok, idx) => {
    if (idx > 0) {
      els.comparisonHighlighted.appendChild(document.createTextNode(" "));
    }
    if (tok.type === "same") {
      els.comparisonHighlighted.appendChild(document.createTextNode(tok.text));
    } else {
      const span = document.createElement("span");
      span.className = tok.type === "del" ? "diff-del" : "diff-add";
      span.textContent = tok.text;
      els.comparisonHighlighted.appendChild(span);
    }
  });

  // Side-by-side comparison
  els.compareBeforeText.textContent = result.original;
  els.compareAfterText.textContent = result.polished;

  // Suggestions
  els.suggestionsList.innerHTML = "";
  result.suggestions.forEach((item) => {
    const li = document.createElement("li");
    li.className = "suggestion-item";

    const badge = document.createElement("span");
    badge.className = `suggestion-badge is-${item.category.toLowerCase()}`;
    badge.textContent = item.category;

    const copy = document.createElement("div");
    copy.className = "suggestion-copy";
    const title = document.createElement("strong");
    title.textContent = item.title;
    const detail = document.createTextNode(item.detail);
    copy.append(title, detail);

    li.append(badge, copy);
    els.suggestionsList.appendChild(li);
  });

  setCompareModeUI(state.compareMode);
  setOutputMode("ready");
}

function addHistoryEntry(result) {
  const latest = state.history[0];
  if (
    latest &&
    latest.original === result.original &&
    latest.polished === result.polished &&
    latest.tone === result.tone
  ) {
    return;
  }

  state.history.unshift({
    id: `rev-${Date.now()}`,
    tone: result.tone,
    original: result.original,
    polished: result.polished,
    timestamp: Date.now()
  });

  state.history = state.history.slice(0, 30);
  saveHistory(state.history);
  updateHistoryBadge();
}

function updateHistoryBadge() {
  const count = state.history.length;
  els.historyCountBadge.textContent = String(count);
  els.historyCountBadge.hidden = count === 0;
}

async function runImprove({ recordHistory = true, delayMs = 460 } = {}) {
  clearTimeout(state.loadingTimer);
  const requestId = ++state.requestId;
  const rawText = els.draftInput.value.trim();
  const wordCount = countWords(rawText);

  if (!rawText || wordCount < 3) {
    setOutputMode("error", {
      title: rawText ? "Add a few more words first" : "Your draft is empty",
      description:
        "Write or paste at least a short phrase (3+ words) so Tracewise can understand what you want to say.",
      actionLabel: "Insert sample text",
      actionType: "sample"
    });
    return;
  }

  if (state.settings.simulateError) {
    setOutputMode("loading");
    state.loadingTimer = setTimeout(() => {
      setOutputMode("error", {
        title: "Couldn't finish polishing just now",
        description:
          "A simulated connection hiccup interrupted this pass. Your rough draft is still right where you left it.",
        actionLabel: "Turn off simulation & retry",
        actionType: "retry"
      });
    }, 400);
    return;
  }

  if (delayMs > 0) {
    await new Promise((resolve) => {
      state.loadingTimer = setTimeout(resolve, delayMs);
    });
    if (requestId !== state.requestId) return;
  }

  setOutputMode("loading");
  const requestTone = state.selectedTone;
  const requestVoiceLevel = state.settings.voiceLevel;
  const requestSpelling = state.settings.spelling;
  const requestVariation = state.variation;
  try {
    const response = await fetch("/api/improve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: rawText,
        tone: requestTone,
        voiceLevel: requestVoiceLevel,
        spelling: requestSpelling,
        variation: requestVariation
      })
    });
    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.error || "The writing service could not complete this request.");
    }
    if (requestId !== state.requestId) return;
    const result = createAIResult({
      text: rawText,
      polished: payload.polished,
      tone: requestTone,
      variation: requestVariation
    });
    renderResult(result);
    if (recordHistory) addHistoryEntry(result);
  } catch (error) {
    if (requestId !== state.requestId) return;
    setOutputMode("error", {
      title: "Couldn't finish polishing just now",
      description: error.message || "The writing service is temporarily unavailable. Please try again.",
      actionLabel: "Try again",
      actionType: "retry"
    });
  }
}

async function copyTextToClipboard(text, buttonEl, labelEl) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }

    if (buttonEl && labelEl) {
      clearTimeout(state.copyTimer);
      buttonEl.classList.add("is-copied");
      labelEl.textContent = "Copied";
      state.copyTimer = setTimeout(() => {
        buttonEl.classList.remove("is-copied");
        labelEl.textContent = "Copy";
      }, 1800);
    }
    showToast("Polished text copied to clipboard");
  } catch {
    showToast("Unable to copy automatically — please select and copy the text");
  }
}

function loadSampleDraft(sampleId, { autoImprove = true } = {}) {
  const sample = SAMPLE_DRAFTS[sampleId];
  if (!sample) return;

  els.sampleChips.forEach((chip) => {
    chip.classList.toggle("is-selected", chip.dataset.sample === sampleId);
  });

  els.draftInput.value = sample.text;
  state.variation = 0;
  updateDraftStats();

  if (autoImprove) {
    runImprove({ recordHistory: false, delayMs: 280 });
  }
}

function formatRelativeTime(timestamp) {
  const diffSec = Math.max(1, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSec < 60) return "Just now";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function renderHistory() {
  const filter = els.historyFilter.value;
  const items =
    filter === "all"
      ? state.history
      : state.history.filter((entry) => entry.tone === filter);

  els.historyList.innerHTML = "";
  const isEmpty = items.length === 0;
  els.historyEmptyState.hidden = !isEmpty;
  els.historyList.hidden = isEmpty;

  if (isEmpty) return;

  items.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "surface-card history-card";

    const top = document.createElement("div");
    top.className = "history-card-top";
    const toneBadge = document.createElement("span");
    toneBadge.className = "tone-badge";
    toneBadge.textContent = TONE_META[entry.tone]?.label || entry.tone;
    const time = document.createElement("span");
    time.className = "history-time";
    time.textContent = formatRelativeTime(entry.timestamp);
    top.append(toneBadge, time);

    const snippets = document.createElement("div");
    snippets.className = "history-snippets";

    const origBox = document.createElement("div");
    origBox.className = "history-snippet-box";
    origBox.innerHTML = `<span class="history-snippet-label">Original</span>`;
    const origP = document.createElement("p");
    origP.textContent = entry.original;
    origBox.appendChild(origP);

    const polBox = document.createElement("div");
    polBox.className = "history-snippet-box is-polished";
    polBox.innerHTML = `<span class="history-snippet-label">Polished</span>`;
    const polP = document.createElement("p");
    polP.textContent = entry.polished;
    polBox.appendChild(polP);

    snippets.append(origBox, polBox);

    const actions = document.createElement("div");
    actions.className = "history-card-actions";

    const copyItemBtn = document.createElement("button");
    copyItemBtn.type = "button";
    copyItemBtn.className = "soft-pill-btn";
    copyItemBtn.textContent = "Copy";
    copyItemBtn.addEventListener("click", () => {
      copyTextToClipboard(entry.polished);
    });

    const reopenBtn = document.createElement("button");
    reopenBtn.type = "button";
    reopenBtn.className = "accent-pill-btn";
    reopenBtn.textContent = "Open in Editor";
    reopenBtn.addEventListener("click", () => {
      els.draftInput.value = entry.original;
      els.sampleChips.forEach((c) => c.classList.remove("is-selected"));
      updateDraftStats();
      setToneUI(entry.tone);
      state.variation = 0;
      switchView("editor");
      runImprove({ recordHistory: false, delayMs: 0 });
    });

    actions.append(copyItemBtn, reopenBtn);
    card.append(top, snippets, actions);
    els.historyList.appendChild(card);
  });
}

function syncSettingsUI() {
  els.settingDefaultTone.querySelectorAll("[data-value]").forEach((btn) => {
    btn.classList.toggle("is-selected", btn.dataset.value === state.settings.defaultTone);
  });
  els.settingVoiceLevel.querySelectorAll("[data-value]").forEach((btn) => {
    btn.classList.toggle("is-selected", btn.dataset.value === state.settings.voiceLevel);
  });
  els.settingSpelling.querySelectorAll("[data-value]").forEach((btn) => {
    btn.classList.toggle("is-selected", btn.dataset.value === state.settings.spelling);
  });
  els.settingCompareDefault.querySelectorAll("[data-value]").forEach((btn) => {
    btn.classList.toggle("is-selected", btn.dataset.value === state.settings.compareMode);
  });
  els.simulateErrorToggle.checked = Boolean(state.settings.simulateError);
}

// Event Listeners
els.navButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const target = btn.dataset.nav;
    if (target && els.views[target]) {
      switchView(target);
    }
  });
});

els.sampleChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    loadSampleDraft(chip.dataset.sample, { autoImprove: true });
  });
});

els.draftInput.addEventListener("input", () => {
  state.requestId += 1;
  clearTimeout(state.loadingTimer);
  if (!els.outputLoadingState.hidden) setOutputMode("empty");
  updateDraftStats();
  els.sampleChips.forEach((chip) => {
    const sample = SAMPLE_DRAFTS[chip.dataset.sample];
    chip.classList.toggle("is-selected", sample && sample.text === els.draftInput.value.trim());
  });
  if (!els.draftInput.value.trim()) {
    setOutputMode("empty");
  }
});

els.draftInput.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
    e.preventDefault();
    state.variation = 0;
    runImprove();
  }
});

els.clearDraftBtn.addEventListener("click", () => {
  clearTimeout(state.loadingTimer);
  state.requestId += 1;
  els.draftInput.value = "";
  els.sampleChips.forEach((chip) => chip.classList.remove("is-selected"));
  updateDraftStats();
  setOutputMode("empty");
  els.draftInput.focus();
});

els.toneButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const tone = btn.dataset.tone;
    setToneUI(tone);
    state.variation = 0;
    if (countWords(els.draftInput.value) >= 3 && !state.settings.simulateError) {
      runImprove({ recordHistory: false, delayMs: 240 });
    }
  });
});

els.improveBtn.addEventListener("click", () => {
  state.variation = 0;
  runImprove({ recordHistory: true, delayMs: 460 });
});

els.tryAgainBtn.addEventListener("click", () => {
  state.variation += 1;
  runImprove({ recordHistory: true, delayMs: 380 });
});

els.copyBtn.addEventListener("click", () => {
  if (state.currentResult?.polished) {
    copyTextToClipboard(state.currentResult.polished, els.copyBtn, els.copyBtnLabel);
  }
});

els.useAsDraftBtn.addEventListener("click", () => {
  if (!state.currentResult?.polished) return;
  els.draftInput.value = state.currentResult.polished;
  els.sampleChips.forEach((c) => c.classList.remove("is-selected"));
  updateDraftStats();
  els.draftInput.focus();
  showToast("Moved polished version into editor");
});

els.emptyLoadSampleBtn.addEventListener("click", () => {
  loadSampleDraft("team-update", { autoImprove: true });
});

els.errorActionBtn.addEventListener("click", () => {
  const action = els.errorActionBtn.dataset.errorAction;
  if (action === "retry") {
    state.settings.simulateError = false;
    saveSettings(state.settings);
    syncSettingsUI();
    runImprove({ recordHistory: true, delayMs: 380 });
  } else {
    loadSampleDraft("team-update", { autoImprove: true });
  }
});

els.compareTabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    setCompareModeUI(btn.dataset.compareMode);
  });
});

// History events
els.historyFilter.addEventListener("change", renderHistory);
els.clearHistoryBtn.addEventListener("click", () => {
  state.history = [];
  saveHistory(state.history);
  updateHistoryBadge();
  renderHistory();
  showToast("History cleared");
});

// Settings events
els.settingDefaultTone.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-value]");
  if (!btn) return;
  state.settings.defaultTone = btn.dataset.value;
  saveSettings(state.settings);
  setToneUI(state.settings.defaultTone);
  syncSettingsUI();
  if (countWords(els.draftInput.value) >= 3) {
    runImprove({ recordHistory: false, delayMs: 0 });
  }
  showToast(`Default tone set to ${TONE_META[state.settings.defaultTone].label}`);
});

els.settingVoiceLevel.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-value]");
  if (!btn) return;
  state.settings.voiceLevel = btn.dataset.value;
  saveSettings(state.settings);
  syncSettingsUI();
  if (countWords(els.draftInput.value) >= 3) {
    runImprove({ recordHistory: false, delayMs: 0 });
  }
  showToast("Voice preservation updated");
});

els.settingSpelling.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-value]");
  if (!btn) return;
  state.settings.spelling = btn.dataset.value;
  saveSettings(state.settings);
  syncSettingsUI();
  if (countWords(els.draftInput.value) >= 3) {
    runImprove({ recordHistory: false, delayMs: 0 });
  }
  showToast(state.settings.spelling === "uk" ? "Switched to UK English" : "Switched to US English");
});

els.settingCompareDefault.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-value]");
  if (!btn) return;
  state.settings.compareMode = btn.dataset.value;
  saveSettings(state.settings);
  setCompareModeUI(state.settings.compareMode);
  syncSettingsUI();
});

els.simulateErrorToggle.addEventListener("change", (e) => {
  state.settings.simulateError = e.target.checked;
  saveSettings(state.settings);
});

els.resetSettingsBtn.addEventListener("click", () => {
  state.settings = { ...DEFAULT_SETTINGS };
  state.history = [];
  saveSettings(state.settings);
  saveHistory(state.history);
  setToneUI(state.settings.defaultTone);
  setCompareModeUI(state.settings.compareMode);
  updateHistoryBadge();
  syncSettingsUI();
  showToast("Workspace preferences reset");
});

// Initialize Workspace
function init() {
  setToneUI(state.selectedTone);
  setCompareModeUI(state.compareMode);
  updateHistoryBadge();
  syncSettingsUI();
  els.draftInput.value = "";
  els.sampleChips.forEach((chip) => chip.classList.remove("is-selected"));
  updateDraftStats();
  setOutputMode("empty");
}

init();
