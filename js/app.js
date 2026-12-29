/* ==========================================================================
   California DMV Class C Knowledge Test Simulator — Core Application Logic
   Copyright (c) 2026 bciuca
   SPDX-License-Identifier: CC-BY-NC-SA-4.0 OR LicenseRef-Commercial
   Dual-licensed: Non-commercial use under CC BY-NC-SA 4.0 (see LICENSE).
   Commercial/business use (including driving schools) requires a separate paid license.
   Supports:
   - Practice Touchscreen Mode (A/B/C, Confirm, 3 Skips, Early Pass/Fail, Audio)
   - Interactive & Printable CA DMV Paper Exam Mode (with optional Answer Key)
   - Persistent localStorage History & Missed Questions Study Deck
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "ca_dmv_permit_sim_v1";
  const ACTIVE_SESSION_KEY = "ca_dmv_active_session_v1";
  const CONTENT_REVISION = "2026-12-22-sample-style-4";
  const KIOSK_PROFILE_SIG = "ca-c46-m7k2";
  const LETTERS = ["A", "B", "C"];
  const MAX_SKIPS = 3;

  const EXAM_CONFIGS = {
    minor: {
      id: "minor",
      profileCode: "DL600-M46-719",
      title: "Minor Instruction Permit (Under 18)",
      shortTitle: "Minor Permit (46Q)",
      count: 46,
      passRequired: 38,
      maxWrong: 8
    },
    adult: {
      id: "adult",
      profileCode: "DL600-A36-408",
      title: "Adult Permit / License (18 & Older)",
      shortTitle: "Adult Permit (36Q)",
      count: 36,
      passRequired: 30,
      maxWrong: 6
    },
    signs: {
      id: "signs",
      profileCode: "DL600-S25-312",
      title: "Road Signs, Markings & Curbs Drill",
      shortTitle: "Road Signs Drill (25Q)",
      count: 25,
      passRequired: 21,
      maxWrong: 4
    },
    official_samples: {
      id: "official_samples",
      profileCode: "DL600-O32-2612",
      title: "DMV Public Sample Questions (Adapted)",
      shortTitle: "DMV Sample Practice (32Q)",
      count: 32,
      passRequired: 27,
      maxWrong: 5
    },
    all_questions: {
      id: "all_questions",
      profileCode: "DL600-ALL281",
      title: "All 281 Questions (Full Bank Practice)",
      shortTitle: "All 281 Questions",
      count: 0,
      passRequired: 0,
      maxWrong: 0,
      countsAsPassed: false
    },
    missed: {
      id: "missed",
      profileCode: "DL600-R00-104",
      title: "Missed Questions Review",
      shortTitle: "Missed Review",
      count: 0,
      passRequired: 0,
      maxWrong: 0
    }
  };

  // =========================================================================
  // STATE
  // =========================================================================
  let persisted = loadPersistedState();
  let currentView = "home";

  // Active exam session state
  let session = null;
  let bypassExitPrompt = false;
  let pendingStartOptions = null;
  let historyBaseCursor = 0;
  let historyMaxCursor = 0;

  const VIEW_HASHES = {
    home: "#home",
    kiosk: "#exam",
    paper: "#paper",
    results: "#results"
  };

  function loadPersistedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const replacements = window.DMV_QUESTION_REPLACEMENTS || {};
        const validIds = new Set((window.DMV_QUESTIONS || []).map((q) => q.id));
        const missedIds = Array.isArray(parsed.missedIds)
          ? parsed.missedIds.map((id) => replacements[id] || id).filter((id) => validIds.has(id))
          : [];
        return {
          history: Array.isArray(parsed.history) ? parsed.history : [],
          missedIds: Array.from(new Set(missedIds)),
          minorRotation: parsed.minorRotation || null,
          fontSize: parsed.fontSize || "normal"
        };
      }
    } catch (e) {
      // Fallback if storage is disabled
    }
    return { history: [], missedIds: [], minorRotation: null, fontSize: "normal" };
  }

  function savePersistedState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function sessionHasSubmittedAnswers(s) {
    if (!s || s.finished) return false;
    if (s.deliveryMode === "paper") {
      return Array.isArray(s.items) && s.items.some((it) => it.userChoice !== null);
    }
    return Array.isArray(s.answeredOrder) && s.answeredOrder.length > 0;
  }

  function saveActiveSession() {
    if (!session || session.finished) return;
    if (!sessionHasSubmittedAnswers(session)) return;
    try {
      localStorage.setItem(
        ACTIVE_SESSION_KEY,
        JSON.stringify({ savedAt: Date.now(), contentRevision: CONTENT_REVISION, session })
      );
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function loadActiveSession() {
    try {
      const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      const s = parsed && parsed.session;
      if (
        parsed.contentRevision !== CONTENT_REVISION ||
        !s ||
        s.finished ||
        !Array.isArray(s.items) ||
        s.items.length === 0 ||
        (s.deliveryMode !== "kiosk" && s.deliveryMode !== "paper") ||
        !sessionHasSubmittedAnswers(s)
      ) {
        return null;
      }
      return { savedAt: parsed.savedAt || Date.now(), session: s };
    } catch (e) {
      return null;
    }
  }

  function clearActiveSession() {
    try {
      localStorage.removeItem(ACTIVE_SESSION_KEY);
    } catch (e) {
      // Ignore storage errors
    }
  }

  // =========================================================================
  // DOM REFERENCES
  // =========================================================================
  const views = {
    home: document.getElementById("view-home"),
    kiosk: document.getElementById("view-kiosk"),
    paper: document.getElementById("view-paper"),
    results: document.getElementById("view-results")
  };

  const els = {
    brandHome: document.getElementById("btn-brand-home"),
    btnExitExam: document.getElementById("btn-exit-exam"),
    btnFontNormal: document.getElementById("btn-font-normal"),
    btnFontLarge: document.getElementById("btn-font-large"),
    btnFontXLarge: document.getElementById("btn-font-xlarge"),

    // Home stats & controls
    statAttempts: document.getElementById("stat-attempts"),
    statPassed: document.getElementById("stat-passed"),
    statBest: document.getElementById("stat-best"),
    statBankSize: document.getElementById("stat-bank-size"),
    statMissedCount: document.getElementById("stat-missed-count"),
    resumeExamBanner: document.getElementById("resume-exam-banner"),
    resumeExamTitle: document.getElementById("resume-exam-title"),
    resumeExamMeta: document.getElementById("resume-exam-meta"),
    btnResumeExam: document.getElementById("btn-resume-exam"),
    btnDiscardSaved: document.getElementById("btn-discard-saved"),
    missedDeckBadge: document.getElementById("missed-deck-badge"),
    optionMissedDeck: document.getElementById("option-missed-deck"),
    selectTopic: document.getElementById("select-topic"),
    kioskOptionsPanel: document.getElementById("kiosk-options-panel"),
    optEarlyStop: document.getElementById("opt-early-stop"),
    optImmediateFeedback: document.getElementById("opt-immediate-feedback"),
    btnStartExam: document.getElementById("btn-start-exam"),
    btnQuickPrintPaper: document.getElementById("btn-quick-print-paper"),
    btnResetHistory: document.getElementById("btn-reset-history"),
    homeHistoryCard: document.getElementById("home-history-card"),
    homeHistoryTbody: document.getElementById("home-history-tbody"),

    // Kiosk elements
    kioskExamTitle: document.getElementById("kiosk-exam-title"),
    kioskReviewPassBadge: document.getElementById("kiosk-review-pass-badge"),
    kioskQCounter: document.getElementById("kiosk-q-counter"),
    kioskCorrectCount: document.getElementById("kiosk-correct-count"),
    kioskWrongCount: document.getElementById("kiosk-wrong-count"),
    metricCorrectWrap: document.getElementById("metric-correct-wrap"),
    metricWrongWrap: document.getElementById("metric-wrong-wrap"),
    metricSkipsWrap: document.getElementById("metric-skips-wrap"),
    kioskSkipsLeft: document.getElementById("kiosk-skips-left"),
    kioskProgressBarWrap: document.getElementById("kiosk-progress-bar-wrap"),
    kioskProgressFill: document.getElementById("kiosk-progress-fill"),
    kioskCategoryTag: document.getElementById("kiosk-category-tag"),
    kioskQuestionLayout: document.getElementById("kiosk-question-layout"),
    kioskVisualPane: document.getElementById("kiosk-visual-pane"),
    kioskSignSvg: document.getElementById("kiosk-sign-svg"),
    kioskQuestionText: document.getElementById("kiosk-question-text"),
    kioskChoices: document.getElementById("kiosk-choices"),
    kioskFeedback: document.getElementById("kiosk-feedback"),
    feedbackIcon: document.getElementById("feedback-icon"),
    feedbackHeading: document.getElementById("feedback-heading"),
    feedbackExplanation: document.getElementById("feedback-explanation"),
    feedbackSource: document.getElementById("feedback-source"),
    btnSeeHandbookKiosk: document.getElementById("btn-see-handbook-kiosk"),
    btnKioskPrev: document.getElementById("btn-kiosk-prev"),
    btnKioskSkip: document.getElementById("btn-kiosk-skip"),
    btnSkipLabel: document.getElementById("btn-skip-label"),
    btnSkipCount: document.getElementById("btn-skip-count"),
    kioskKeyboardHint: document.getElementById("kiosk-keyboard-hint"),
    btnKioskConfirm: document.getElementById("btn-kiosk-confirm"),
    btnKioskNext: document.getElementById("btn-kiosk-next"),

    // Paper exam elements
    paperToolbarTitle: document.getElementById("paper-toolbar-title"),
    paperAnsweredCount: document.getElementById("paper-answered-count"),
    optPrintAnswerKey: document.getElementById("opt-print-answer-key"),
    btnPrintPaper: document.getElementById("btn-print-paper"),
    btnGradePaper: document.getElementById("btn-grade-paper"),
    btnGradePaperBottom: document.getElementById("btn-grade-paper-bottom"),
    paperSheetTitle: document.getElementById("paper-sheet-title"),
    paperSheetSubtitle: document.getElementById("paper-sheet-subtitle"),
    paperTotalBlank: document.getElementById("paper-total-blank"),
    paperQuestionsList: document.getElementById("paper-questions-list"),
    printAnswerKeyGrid: document.getElementById("print-answer-key-grid"),

    // Results elements
    resultBanner: document.getElementById("result-banner"),
    resultBadge: document.getElementById("result-badge"),
    resultTitle: document.getElementById("result-title"),
    resultSubtitle: document.getElementById("result-subtitle"),
    resCorrect: document.getElementById("res-correct"),
    resPassReq: document.getElementById("res-pass-req"),
    resWrong: document.getElementById("res-wrong"),
    resMaxWrong: document.getElementById("res-max-wrong"),
    resAnswered: document.getElementById("res-answered"),
    resStopNote: document.getElementById("res-stop-note"),
    resAccuracy: document.getElementById("res-accuracy"),
    resDuration: document.getElementById("res-duration"),
    btnRetakeMissed: document.getElementById("btn-retake-missed"),
    btnNewExam: document.getElementById("btn-new-exam"),
    btnPrintResults: document.getElementById("btn-print-results"),
    btnResultsHome: document.getElementById("btn-results-home"),
    resBreakdownList: document.getElementById("res-breakdown-list"),
    tabMissed: document.getElementById("tab-missed"),
    tabAll: document.getElementById("tab-all"),
    tabCorrect: document.getElementById("tab-correct"),
    resReviewList: document.getElementById("res-review-list"),

    // Exit & Overwrite modals
    modalExit: document.getElementById("modal-exit"),
    btnCancelExit: document.getElementById("btn-cancel-exit"),
    btnSaveExit: document.getElementById("btn-save-exit"),
    btnConfirmExit: document.getElementById("btn-confirm-exit"),
    modalOverwriteSaved: document.getElementById("modal-overwrite-saved"),
    modalOverwriteDesc: document.getElementById("modal-overwrite-desc"),
    btnConfirmOverwrite: document.getElementById("btn-confirm-overwrite"),
    btnCancelOverwrite: document.getElementById("btn-cancel-overwrite"),
    btnResumeFromOverwrite: document.getElementById("btn-resume-from-overwrite")
  };

  // =========================================================================
  // UTILITIES
  // =========================================================================
  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDuration(ms) {
    const totalSec = Math.max(1, Math.round(ms / 1000));
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return min > 0 ? `${min}m ${sec}s` : `${sec}s`;
  }

  function setFontSize(size) {
    const validSize = (size === "large" || size === "xlarge") ? size : "normal";
    document.documentElement.classList.remove("font-normal", "font-large", "font-xlarge");
    document.documentElement.classList.add(`font-${validSize}`);
    document.body.classList.remove("font-normal", "font-large", "font-xlarge");
    document.body.classList.add(`font-${validSize}`);
    els.btnFontNormal.setAttribute("aria-pressed", String(validSize === "normal"));
    els.btnFontLarge.setAttribute("aria-pressed", String(validSize === "large"));
    els.btnFontXLarge.setAttribute("aria-pressed", String(validSize === "xlarge"));
    persisted.fontSize = validSize;
    savePersistedState();
  }

  function allowsQuestionNav(s) {
    return Boolean(s && s.examType === "all_questions");
  }

  function hasActiveExamProgress() {
    if (!session || session.finished) return false;
    return sessionHasSubmittedAnswers(session);
  }

  function getCurrentHistoryEntryIndex() {
    const cur = window.history.state;
    return (cur && cur.dmvApp && typeof cur.entryIndex === "number") ? cur.entryIndex : 0;
  }

  function ensureSessionNavState(s) {
    if (!s) return s;
    if (typeof s.countsAsPassed !== "boolean") {
      s.countsAsPassed = s.examType !== "all_questions";
    }
    if (s.deliveryMode === "kiosk") {
      if (!Array.isArray(s.visitedIndices) || s.visitedIndices.length === 0) {
        const idx = typeof s.currentItemIndex === "number" ? s.currentItemIndex : 0;
        s.visitedIndices = [idx];
      }
      if (typeof s.viewCursor !== "number" || s.viewCursor < 0 || s.viewCursor >= s.visitedIndices.length) {
        s.viewCursor = s.visitedIndices.length - 1;
      }
      s.currentItemIndex = s.visitedIndices[s.viewCursor];
    }
    return s;
  }

  function syncHistoryForView(viewName, mode, extra) {
    const qPos = extra && typeof extra.qPos === "number" ? extra.qPos : null;
    const hash = (viewName === "kiosk" && qPos !== null)
      ? `#exam/q${qPos + 1}`
      : (VIEW_HASHES[viewName] || "#home");
    const cur = window.history.state;
    const curIdx = getCurrentHistoryEntryIndex();
    const nextIdx = (viewName === "home" && mode === "replace")
      ? 0
      : (mode === "push" ? curIdx + 1 : curIdx);
    const nextState = { dmvApp: true, view: viewName, entryIndex: nextIdx };
    if (qPos !== null) {
      nextState.qPos = qPos;
    }
    try {
      if (mode === "replace") {
        window.history.replaceState(nextState, "", hash);
      } else if (mode === "push") {
        const sameEntry = Boolean(
          cur &&
          cur.dmvApp &&
          cur.view === viewName &&
          !cur.modal &&
          (qPos === null || cur.qPos === qPos)
        );
        if (!sameEntry) {
          window.history.pushState(nextState, "", hash);
        }
      }
    } catch (e) {
      // Ignore history errors in restricted environments
    }
  }

  function switchView(viewName, opts) {
    const historyMode = (opts && opts.historyMode) || "push";
    const qPos = opts && typeof opts.qPos === "number" ? opts.qPos : null;
    currentView = viewName;
    Object.keys(views).forEach((key) => {
      views[key].classList.toggle("active", key === viewName);
    });
    const inActiveExam = viewName === "kiosk" || viewName === "paper";
    els.btnExitExam.classList.toggle("hidden", !inActiveExam);
    if (historyMode !== "none") {
      syncHistoryForView(viewName, historyMode, qPos !== null ? { qPos } : undefined);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function navigateToHome(opts) {
    const discardSession = Boolean(opts && opts.discardSession);
    const keepSaved = Boolean(opts && opts.keepSaved);
    if (window.DMVHandbookViewer && window.DMVHandbookViewer.isOpen()) {
      window.DMVHandbookViewer.close({ fromPopstate: true });
    }
    els.modalExit.classList.add("hidden");
    if (keepSaved && session && !session.finished) {
      saveActiveSession();
      session = null;
    } else if (discardSession) {
      clearActiveSession();
      session = null;
    }
    renderResumeBanner();
    const depth = getCurrentHistoryEntryIndex();
    if (depth > 0) {
      bypassExitPrompt = true;
      window.history.go(-depth);
    } else {
      switchView("home", { historyMode: "replace" });
    }
  }

  // =========================================================================
  // QUESTION SELECTION & BALANCED A/B/C SHUFFLING
  // =========================================================================
  function recordMinorQuestionPresentation(ids) {
    if (!session || session.examType !== "minor" || (session.topicFilter && session.topicFilter !== "all")) return;
    persisted.minorRotation = window.DMV_MINOR_SELECTION.markPresented(
      window.DMV_QUESTIONS || [], persisted.minorRotation, ids
    );
    savePersistedState();
  }

  function generateBalancedCorrectPositions(count) {
    // 3-item bag shuffle guarantees an exact ~1/3 A, ~1/3 B, ~1/3 C split,
    // never repeats the same letter more than twice in a row, and never goes
    // more than 4 questions without any letter (A, B, or C).
    const positions = [];
    while (positions.length < count) {
      const bag = shuffle([0, 1, 2]);
      positions.push(...bag);
    }
    return positions.slice(0, count);
  }

  function prepareQuestionItems(questions) {
    const targetSlots = generateBalancedCorrectPositions(questions.length);
    return questions.map((q, i) => {
      const targetIdx = targetSlots[i];
      const correctText = q.choices[q.correctIndex];
      const distractors = shuffle(
        q.choices.filter((_, idx) => idx !== q.correctIndex)
      );
      const displayChoices = [];
      let dPtr = 0;
      for (let slot = 0; slot < 3; slot++) {
        if (slot === targetIdx) {
          displayChoices.push(correctText);
        } else {
          displayChoices.push(distractors[dPtr++]);
        }
      }

      return {
        ...q,
        displayChoices,
        displayCorrectIndex: targetIdx,
        userChoice: null,
        isCorrect: null,
        skippedOnce: false
      };
    });
  }

  function buildExamQuestions(examType, topicFilter) {
    const bank = window.DMV_QUESTIONS || [];

    // 1. Missed Questions Deck
    if (examType === "missed") {
      const missedPool = bank.filter((q) => persisted.missedIds.includes(q.id));
      const chosen = shuffle(missedPool);
      const count = chosen.length;
      const passRequired = Math.ceil(count * 0.83);
      return {
        items: prepareQuestionItems(chosen),
        title: `Missed Questions Review (${count} Questions)`,
        shortTitle: `Missed Review (${count}Q)`,
        count,
        passRequired,
        maxWrong: count - passRequired
      };
    }

    // 2. Single Handbook Section Practice (overrides default pool if chosen)
    if (topicFilter && topicFilter !== "all") {
      const topicPool = bank.filter((q) => q.category === topicFilter);
      const chosen = shuffle(topicPool);
      const count = chosen.length;
      const passRequired = Math.ceil(count * 0.83);
      return {
        items: prepareQuestionItems(chosen),
        title: `Section Drill: ${topicFilter}`,
        shortTitle: `${topicFilter} (${count}Q)`,
        count,
        passRequired,
        maxWrong: count - passRequired
      };
    }

    const cfg = EXAM_CONFIGS[examType] || EXAM_CONFIGS.minor;

    // 3. Road Signs & Visual Markings Drill
    if (examType === "signs") {
      const visualPool = bank.filter((q) => Boolean(q.signId) || q.category === "Signs & Signals");
      const chosen = shuffle(visualPool).slice(0, cfg.count);
      const count = chosen.length;
      const passRequired = Math.min(cfg.passRequired, Math.ceil(count * 0.83));
      return {
        items: prepareQuestionItems(chosen),
        title: cfg.title,
        shortTitle: cfg.shortTitle,
        count,
        passRequired,
        maxWrong: count - passRequired
      };
    }

    // 4. Adaptations of the currently published DMV sample questions.
    if (examType === "official_samples") {
      const samplePool = bank.filter((q) => q.officialSample);
      const chosen = shuffle(samplePool).slice(0, cfg.count);
      const count = chosen.length;
      const passRequired = Math.min(cfg.passRequired, Math.ceil(count * 0.83));
      return {
        items: prepareQuestionItems(chosen),
        title: cfg.title,
        shortTitle: cfg.shortTitle,
        count,
        passRequired,
        maxWrong: count - passRequired,
        countsAsPassed: true
      };
    }

    // 4b. Full Bank Practice — tracks wrong answers, does not count toward Exams Passed.
    if (examType === "all_questions") {
      const chosen = shuffle(bank);
      const count = chosen.length;
      return {
        items: prepareQuestionItems(chosen),
        title: `All ${count} Questions (Full Bank Practice)`,
        shortTitle: `All ${count} Questions`,
        count,
        passRequired: 0,
        maxWrong: count,
        countsAsPassed: false
      };
    }

    // 5. Every full minor practice exam covers the 23 historical subjects,
    // supplements them with current minor rules, and rotates questions due.
    if (examType === "minor") {
      const selected = window.DMV_MINOR_SELECTION.select(bank, persisted.minorRotation);
      persisted.minorRotation = selected.rotation;
      savePersistedState();
      return {
        items: prepareQuestionItems(selected.questions),
        title: cfg.title,
        shortTitle: cfg.shortTitle,
        count: selected.questions.length,
        passRequired: cfg.passRequired,
        maxWrong: cfg.maxWrong
      };
    }

    // 6. Adult practice retains its broader editorial subject quotas.
    const coverage = [
      ["signs-signals", 3],
      ["lanes-passing", 5],
      ["right-of-way", 5],
      ["speed-parking", 5],
      ["sharing-road", 4],
      ["safe-driving", 4],
      ["emergencies", 3],
      ["teen-rules", 1],
      ["alcohol-drugs", 3],
      ["insurance-collisions", 3]
    ];
    const selected = [];
    const usedTopics = new Set();
    for (const [area, count] of coverage) {
      const pool = shuffle(bank.filter(q => q.curriculumArea === area));
      let added = 0;
      for (const q of pool) {
        if (usedTopics.has(q.studyTopic)) continue;
        selected.push(q);
        usedTopics.add(q.studyTopic);
        if (++added === count) break;
      }
    }
    const chosen = shuffle(selected);

    return {
      items: prepareQuestionItems(chosen),
      title: cfg.title,
      shortTitle: cfg.shortTitle,
      count: chosen.length,
      passRequired: cfg.passRequired,
      maxWrong: cfg.maxWrong
    };
  }

  // =========================================================================
  // HOME / CHECK-IN RENDERING
  // =========================================================================
  function formatSavedSessionProgress(s) {
    if (s.deliveryMode === "paper") {
      const answered = s.items.filter((it) => it.userChoice !== null).length;
      return `${answered} of ${s.totalCount} answered`;
    }
    const answered = s.correctCount + s.wrongCount;
    const qNum = Math.min(s.totalCount, s.confirmedCurrent ? answered : answered + 1);
    let progressText = `Question ${qNum} of ${s.totalCount}`;
    if (s.immediateFeedback && answered > 0) {
      progressText += ` \u00b7 ${s.correctCount} correct, ${s.wrongCount} missed`;
    } else if (answered > 0) {
      progressText += ` \u00b7 ${answered} answered`;
    }
    if (s.skippedQueue && s.skippedQueue.length > 0) {
      progressText += ` \u00b7 ${s.skippedQueue.length} skipped`;
    }
    return progressText;
  }

  function renderResumeBanner() {
    if (!els.resumeExamBanner) return;
    const saved = loadActiveSession();
    if (!saved) {
      els.resumeExamBanner.classList.add("hidden");
      return;
    }
    const s = saved.session;
    const modeLabel = s.deliveryMode === "paper" ? "Paper Exam" : "DMV Kiosk";
    els.resumeExamTitle.textContent = `${s.title} \u00b7 ${modeLabel}`;

    const progressText = formatSavedSessionProgress(s);

    const savedTime = new Date(saved.savedAt).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
    els.resumeExamMeta.textContent = `${progressText} \u00b7 Saved ${savedTime}`;
    els.resumeExamBanner.classList.remove("hidden");
  }

  function requestStartExam(overrideOptions) {
    const saved = loadActiveSession();
    if (saved && els.modalOverwriteSaved) {
      pendingStartOptions = overrideOptions || null;
      const s = saved.session;
      const modeLabel = s.deliveryMode === "paper" ? "Paper Exam" : "DMV Kiosk";
      const progress = formatSavedSessionProgress(s);
      if (els.modalOverwriteDesc) {
        els.modalOverwriteDesc.textContent =
          `You have a saved ${s.shortTitle} (${modeLabel}, ${progress}). Starting a new exam will permanently discard your saved progress.`;
      }
      els.modalOverwriteSaved.classList.remove("hidden");
      return;
    }
    startExam(overrideOptions);
  }

  function resumeSavedSession(saved, opts) {
    if (!saved || !saved.session) return;
    session = ensureSessionNavState(saved.session);
    const fromReload = Boolean(opts && opts.fromReload);
    const fromPopstate = Boolean(opts && opts.fromPopstate);
    const targetView = session.deliveryMode === "paper" ? "paper" : "kiosk";

    if (targetView === "paper") {
      renderPaperExam();
    } else {
      historyBaseCursor = session.viewCursor;
      historyMaxCursor = session.viewCursor;
      renderKioskQuestion();
    }

    const qPosOpt = (targetView === "kiosk" && allowsQuestionNav(session)) ? { qPos: session.viewCursor } : {};
    if (fromReload) {
      syncHistoryForView("home", "replace");
      switchView(targetView, { historyMode: "push", ...qPosOpt });
    } else if (fromPopstate) {
      switchView(targetView, { historyMode: "none" });
    } else {
      const historyMode = currentView === "home" ? "push" : "replace";
      switchView(targetView, { historyMode, ...qPosOpt });
    }
  }

  function renderHomeStats() {
    renderResumeBanner();
    const totalAttempts = persisted.history.length;
    const totalPassed = persisted.history.filter((h) => h.passed && !h.practiceOnly).length;
    const bestPct = totalAttempts > 0
      ? Math.max(...persisted.history.map((h) => h.accuracyPct)) + "%"
      : "\u2014";
    const missedCount = persisted.missedIds.length;
    const bankSize = (window.DMV_QUESTIONS || []).length;

    els.statAttempts.textContent = String(totalAttempts);
    els.statPassed.textContent = String(totalPassed);
    els.statBest.textContent = bestPct;
    els.statBankSize.textContent = String(bankSize);
    els.statMissedCount.textContent = String(missedCount);
    els.missedDeckBadge.textContent = `${missedCount} Saved`;

    const missedRadio = els.optionMissedDeck.querySelector('input[type="radio"]');
    if (missedCount === 0) {
      els.optionMissedDeck.classList.add("disabled-option");
      if (missedRadio) {
        missedRadio.disabled = true;
        if (missedRadio.checked) {
          selectExamTypeOption("minor");
        }
      }
    } else {
      els.optionMissedDeck.classList.remove("disabled-option");
      if (missedRadio) missedRadio.disabled = false;
    }

    // Render recent attempts table
    if (totalAttempts === 0) {
      els.homeHistoryCard.classList.add("hidden");
    } else {
      els.homeHistoryCard.classList.remove("hidden");
      const recent = persisted.history.slice(0, 8);
      els.homeHistoryTbody.innerHTML = recent.map((h) => {
        const badgeClass = h.practiceOnly
          ? "badge-practice"
          : (h.passed ? "badge-pass" : "badge-fail");
        const badgeLabel = h.practiceOnly
          ? "PRACTICE"
          : (h.passed ? "PASS" : "DID NOT PASS");
        return `
        <tr>
          <td>${escapeHtml(h.dateLabel)}</td>
          <td>${escapeHtml(h.examTitle)}</td>
          <td>${escapeHtml(h.modeLabel)}</td>
          <td><strong>${h.correct} / ${h.answered}</strong> (${h.accuracyPct}%)</td>
          <td><span class="${badgeClass}">${badgeLabel}</span></td>
        </tr>
      `;
      }).join("");
    }
  }

  function getSelectedExamType() {
    const checked = document.querySelector('input[name="examType"]:checked');
    return checked ? checked.value : "minor";
  }

  function getSelectedDeliveryMode() {
    const checked = document.querySelector('input[name="deliveryMode"]:checked');
    return checked ? checked.value : "kiosk";
  }

  function selectExamTypeOption(val) {
    document.querySelectorAll(".exam-option").forEach((el) => {
      const radio = el.querySelector('input[type="radio"]');
      const match = el.dataset.examType === val;
      el.classList.toggle("selected", match);
      if (radio && match && !radio.disabled) {
        radio.checked = true;
      }
    });
  }

  function selectDeliveryMode(mode) {
    document.querySelectorAll(".mode-tile").forEach((el) => {
      const radio = el.querySelector('input[type="radio"]');
      const match = el.dataset.mode === mode;
      el.classList.toggle("selected", match);
      if (radio && match) radio.checked = true;
    });
    els.kioskOptionsPanel.classList.toggle("hidden", mode === "paper");
    els.btnStartExam.textContent = mode === "paper"
      ? "Open DMV Paper Exam \u2192"
      : "Begin Knowledge Test \u2192";
  }

  // =========================================================================
  // STARTING AN EXAM SESSION
  // =========================================================================
  function startExam(overrideOptions) {
    const examType = (overrideOptions && overrideOptions.examType) || getSelectedExamType();
    const deliveryMode = (overrideOptions && overrideOptions.deliveryMode) || getSelectedDeliveryMode();
    const selectedTopicOption = els.selectTopic.selectedOptions[0];
    const topicFilter = (overrideOptions && overrideOptions.topicFilter !== undefined)
      ? overrideOptions.topicFilter
      : (selectedTopicOption && selectedTopicOption.dataset.href ? "all" : els.selectTopic.value);

    const built = buildExamQuestions(examType, topicFilter);
    if (!built.items.length) {
      alert("No questions available for the selected option.");
      return;
    }

    const countsAsPassed = built.countsAsPassed !== false;
    const earlyStop = countsAsPassed ? els.optEarlyStop.checked : false;
    const immediateFeedback = els.optImmediateFeedback.checked;
    const skipsAllowed = countsAsPassed
      ? Math.min(MAX_SKIPS, Math.max(0, built.count - 1))
      : Math.max(0, built.count - 1);

    session = {
      examType,
      topicFilter,
      deliveryMode,
      title: built.title,
      shortTitle: built.shortTitle,
      items: built.items,
      totalCount: built.count,
      passRequired: built.passRequired,
      maxWrong: built.maxWrong,
      countsAsPassed,
      earlyStop,
      immediateFeedback,
      startedAt: Date.now(),

      // Kiosk-specific state
      queue: built.items.map((_, idx) => idx),
      skippedQueue: [],
      inSkippedReview: false,
      visitedIndices: [],
      viewCursor: 0,
      currentItemIndex: 0,
      skipsRemaining: skipsAllowed,
      selectedChoice: null,
      confirmedCurrent: false,
      correctCount: 0,
      wrongCount: 0,
      answeredOrder: [],
      earlyStopReason: null, // "pass" | "fail" | null
      finished: false
    };

    const historyMode = currentView === "home" ? "push" : "replace";
    if (deliveryMode === "paper") {
      renderPaperExam();
      saveActiveSession();
      renderResumeBanner();
      switchView("paper", { historyMode });
    } else {
      const firstIdx = session.queue.shift();
      session.visitedIndices = [firstIdx];
      session.viewCursor = 0;
      session.currentItemIndex = firstIdx;
      historyBaseCursor = 0;
      historyMaxCursor = 0;
      renderKioskQuestion();
      renderResumeBanner();
      const qPosOpt = allowsQuestionNav(session) ? { qPos: 0 } : {};
      switchView("kiosk", { historyMode, ...qPosOpt });
    }
  }

  // =========================================================================
  // KIOSK MODE LOGIC
  // =========================================================================
  function getCurrentKioskItem() {
    if (!session || session.currentItemIndex == null) return null;
    return session.items[session.currentItemIndex] || null;
  }

  function isAtFrontier() {
    if (!session || !Array.isArray(session.visitedIndices)) return true;
    return session.viewCursor >= session.visitedIndices.length - 1;
  }

  function formatWrongMetric() {
    if (!session) return "0";
    return session.countsAsPassed === false
      ? String(session.wrongCount)
      : `${session.wrongCount} / ${session.maxWrong}`;
  }

  function renderKioskFeedbackUI(item, opts) {
    const isCorrect = item.isCorrect;
    const shouldFocus = !(opts && opts.skipFocus);
    const chosenIdx = item.userChoice;
    const atFrontier = isAtFrontier();

    els.kioskChoices.querySelectorAll(".choice-btn").forEach((btn) => {
      const idx = Number(btn.dataset.choiceIndex);
      btn.disabled = true;
      btn.classList.toggle("selected", idx === chosenIdx);
      btn.setAttribute("aria-checked", String(idx === chosenIdx));
      if (session.immediateFeedback) {
        if (idx === item.displayCorrectIndex) {
          btn.classList.add("is-correct");
        } else if (idx === chosenIdx && !isCorrect) {
          btn.classList.add("is-wrong");
        }
      }
    });

    if (session.immediateFeedback) {
      els.kioskFeedback.classList.remove("hidden", "correct", "wrong");
      els.kioskFeedback.classList.add(isCorrect ? "correct" : "wrong");
      els.feedbackIcon.textContent = isCorrect ? "\u2713" : "\u2717";
      els.feedbackHeading.textContent = isCorrect
        ? "Correct!"
        : `Incorrect \u2014 Correct answer is ${LETTERS[item.displayCorrectIndex]}`;
      els.feedbackExplanation.textContent = item.explanation;
      els.feedbackSource.textContent = `Reference: ${item.source}`;

      if (els.btnSeeHandbookKiosk) {
        const hbEntry = (window.DMV_HANDBOOK_MAP || {})[item.id];
        els.btnSeeHandbookKiosk.dataset.questionId = item.id;
        els.btnSeeHandbookKiosk.textContent = hbEntry
          ? `\uD83D\uDCD6 See in Handbook (p. ${hbEntry.printedPage})`
          : `\uD83D\uDCD6 See in Handbook`;
      }
    } else {
      els.kioskFeedback.className = "kiosk-feedback hidden";
    }

    const isPracticeOnly = session.countsAsPassed === false;
    const hasMoreQuestions = session.queue.length > 0 || session.skippedQueue.length > 0;
    els.btnKioskSkip.disabled = isPracticeOnly ? (!hasMoreQuestions && atFrontier) : true;
    els.btnKioskConfirm.classList.add("hidden");
    els.btnKioskNext.classList.remove("hidden");

    if (!atFrontier) {
      els.btnKioskNext.textContent = "Next Question \u2192";
    } else if (session.earlyStopReason === "pass") {
      els.btnKioskNext.textContent = "Passing Score Reached \u2014 View Result \u2192";
    } else if (session.earlyStopReason === "fail") {
      els.btnKioskNext.textContent = "Max Misses Exceeded \u2014 View Result \u2192";
    } else if (!hasMoreQuestions) {
      els.btnKioskNext.textContent = session.countsAsPassed === false
        ? "Finish & View Summary \u2192"
        : "Finish & View Practice Result \u2192";
    } else {
      els.btnKioskNext.textContent = "Next Question \u2192";
    }
    if (shouldFocus) {
      els.btnKioskNext.focus();
    }
  }

  function renderKioskQuestion() {
    ensureSessionNavState(session);
    const item = getCurrentKioskItem();
    if (!item) {
      finishExam();
      return;
    }

    const atFrontier = isAtFrontier();
    const alreadyAnswered = item.userChoice !== null;

    // A restored session can still hold the previous question's selection.
    session.selectedChoice = alreadyAnswered ? item.userChoice : (item.draftChoice ?? null);
    session.confirmedCurrent = alreadyAnswered;

    const answeredSoFar = session.correctCount + session.wrongCount;
    const displayNum = Math.min(session.totalCount, session.viewCursor + 1);

    const isPracticeOnly = session.countsAsPassed === false;
    els.kioskExamTitle.textContent = session.shortTitle;
    els.kioskReviewPassBadge.classList.toggle("visible", session.inSkippedReview && atFrontier);
    els.kioskQCounter.textContent = `${displayNum} of ${session.totalCount}`;
    els.kioskCorrectCount.textContent = String(session.correctCount);
    els.kioskWrongCount.textContent = formatWrongMetric();
    els.kioskSkipsLeft.textContent = String(session.skipsRemaining);

    // Hide live correct/wrong counters when immediate feedback is OFF (strict blind mode)
    els.metricCorrectWrap.classList.toggle("hidden", !session.immediateFeedback);
    els.metricWrongWrap.classList.toggle("hidden", !session.immediateFeedback);
    if (els.metricSkipsWrap) {
      els.metricSkipsWrap.classList.toggle("hidden", isPracticeOnly);
    }

    const pct = Math.round((answeredSoFar / session.totalCount) * 100);
    els.kioskProgressFill.style.width = `${pct}%`;
    els.kioskProgressBarWrap.setAttribute("aria-valuenow", String(pct));

    els.kioskCategoryTag.textContent = item.category;
    els.kioskQuestionText.textContent = item.prompt;

    // Visual road sign / diagram
    if (item.signId && window.DMV_SIGNS && window.DMV_SIGNS[item.signId]) {
      els.kioskVisualPane.classList.remove("hidden");
      els.kioskQuestionLayout.classList.add("has-visual");
      els.kioskSignSvg.innerHTML = window.DMV_SIGNS[item.signId];
    } else {
      els.kioskVisualPane.classList.add("hidden");
      els.kioskQuestionLayout.classList.remove("has-visual");
      els.kioskSignSvg.innerHTML = "";
    }

    // Render 3 touchscreen choices (A, B, C)
    els.kioskChoices.innerHTML = item.displayChoices.map((choiceText, idx) => `
      <button type="button" class="choice-btn" data-choice-index="${idx}" role="radio" aria-checked="false">
        <span class="choice-letter">${LETTERS[idx]}</span>
        <span class="choice-text">${escapeHtml(choiceText)}</span>
      </button>
    `).join("");

    // Previous button & shortcut hint (only for full-bank practice)
    const canNavQuestions = allowsQuestionNav(session);
    if (els.btnKioskPrev) {
      els.btnKioskPrev.classList.toggle("hidden", !canNavQuestions);
      els.btnKioskPrev.disabled = !canNavQuestions || session.viewCursor <= 0;
    }
    if (els.kioskKeyboardHint) {
      els.kioskKeyboardHint.textContent = canNavQuestions
        ? "A/B/C select \u00b7 Enter confirm \u00b7 \u2190/\u2192 prev/next"
        : "Shortcuts: A / B / C to select \u00b7 Enter to confirm \u00b7 S to skip";
    }

    // Reset feedback & buttons
    els.kioskFeedback.className = "kiosk-feedback hidden";
    els.btnKioskConfirm.classList.remove("hidden");
    els.btnKioskConfirm.disabled = true;
    els.btnKioskNext.classList.add("hidden");

    const hasMoreQuestions = session.queue.length > 0 || session.skippedQueue.length > 0;
    els.btnKioskSkip.classList.remove("hidden");
    if (isPracticeOnly) {
      if (els.btnSkipLabel) els.btnSkipLabel.textContent = "Next \u2192";
      els.btnSkipCount.classList.add("hidden");
      els.btnKioskSkip.disabled = !hasMoreQuestions && atFrontier;
    } else {
      if (els.btnSkipLabel) els.btnSkipLabel.textContent = "Skip";
      els.btnSkipCount.classList.remove("hidden");
      const canSkip = atFrontier && !alreadyAnswered && !session.inSkippedReview && session.skipsRemaining > 0 && hasMoreQuestions;
      els.btnKioskSkip.disabled = !canSkip;
      els.btnSkipCount.textContent = session.inSkippedReview
        ? "Review pass"
        : `${session.skipsRemaining} left`;
    }

    if (alreadyAnswered) {
      renderKioskFeedbackUI(item, { skipFocus: true });
    } else {
      if (session.selectedChoice !== null) {
        els.kioskChoices.querySelectorAll(".choice-btn").forEach((btn) => {
          const idx = Number(btn.dataset.choiceIndex);
          const isSelected = idx === session.selectedChoice;
          btn.classList.toggle("selected", isSelected);
          btn.setAttribute("aria-checked", String(isSelected));
        });
        els.btnKioskConfirm.disabled = false;
      }
      // If viewing an earlier skipped/unanswered question on a standard exam, allow stepping forward via Next
      if (!atFrontier && !isPracticeOnly) {
        els.btnKioskNext.classList.remove("hidden");
        els.btnKioskNext.textContent = "Next Question \u2192";
      }
    }

    recordMinorQuestionPresentation([item.id]);
    saveActiveSession();
  }

  function handleSelectChoice(choiceIdx) {
    if (!session || session.confirmedCurrent) return;
    const item = getCurrentKioskItem();
    if (!item || item.userChoice !== null) return;
    session.selectedChoice = choiceIdx;
    item.draftChoice = choiceIdx;

    els.kioskChoices.querySelectorAll(".choice-btn").forEach((btn) => {
      const idx = Number(btn.dataset.choiceIndex);
      const isSelected = idx === choiceIdx;
      btn.classList.toggle("selected", isSelected);
      btn.setAttribute("aria-checked", String(isSelected));
    });

    els.btnKioskConfirm.disabled = false;
    saveActiveSession();
  }

  function handleConfirmAnswer() {
    if (!session || session.confirmedCurrent || session.selectedChoice === null) return;

    const item = getCurrentKioskItem();
    if (!item || item.userChoice !== null) return;
    const isCorrect = session.selectedChoice === item.displayCorrectIndex;

    item.userChoice = session.selectedChoice;
    item.isCorrect = isCorrect;
    delete item.draftChoice;
    session.confirmedCurrent = true;
    session.answeredOrder.push(session.currentItemIndex);

    // If this was previously skipped and user navigated back to answer it, remove from skippedQueue
    const skipPos = session.skippedQueue.indexOf(session.currentItemIndex);
    if (skipPos !== -1) {
      session.skippedQueue.splice(skipPos, 1);
    }

    if (isCorrect) {
      session.correctCount += 1;
    } else {
      session.wrongCount += 1;
    }

    // Update metrics immediately
    els.kioskCorrectCount.textContent = String(session.correctCount);
    els.kioskWrongCount.textContent = formatWrongMetric();
    const answeredNow = session.correctCount + session.wrongCount;
    const pct = Math.round((answeredNow / session.totalCount) * 100);
    els.kioskProgressFill.style.width = `${pct}%`;
    els.kioskProgressBarWrap.setAttribute("aria-valuenow", String(pct));

    // Check this practice preset's cutoffs (never triggers for unscored full-bank practice).
    let earlyTrigger = null;
    if (session.earlyStop && session.countsAsPassed !== false) {
      if (session.correctCount >= session.passRequired) {
        earlyTrigger = "pass";
      } else if (session.wrongCount > session.maxWrong) {
        earlyTrigger = "fail";
      }
    }
    session.earlyStopReason = earlyTrigger;

    // If Immediate Feedback is OFF, advance straight away
    if (!session.immediateFeedback) {
      if (earlyTrigger) {
        finishExam();
      } else {
        advanceToNextKioskQuestion();
      }
      return;
    }

    saveActiveSession();
    renderKioskFeedbackUI(item);
  }

  function handleSkipQuestion() {
    if (!session) return;
    if (session.countsAsPassed === false) {
      advanceToNextKioskQuestion();
      return;
    }
    if (session.confirmedCurrent || session.inSkippedReview || session.skipsRemaining <= 0 || !isAtFrontier()) return;

    const item = getCurrentKioskItem();
    if (!item || item.userChoice !== null) return;
    item.skippedOnce = true;
    delete item.draftChoice;
    session.skipsRemaining -= 1;
    if (!session.skippedQueue.includes(session.currentItemIndex)) {
      session.skippedQueue.push(session.currentItemIndex);
    }

    advanceToNextKioskQuestion();
  }

  function goToVisitedCursor(targetCursor, opts) {
    if (!session || !Array.isArray(session.visitedIndices)) return;
    const clamped = Math.max(0, Math.min(session.visitedIndices.length - 1, targetCursor));
    session.viewCursor = clamped;
    session.currentItemIndex = session.visitedIndices[clamped];
    const historyMode = (opts && opts.historyMode) || "none";
    if (historyMode !== "none") {
      syncHistoryForView("kiosk", historyMode, { qPos: clamped });
    }
    renderKioskQuestion();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function handlePreviousKioskQuestion() {
    if (!session || currentView !== "kiosk" || !allowsQuestionNav(session)) return;
    ensureSessionNavState(session);
    if (session.viewCursor <= 0) return;

    const curState = window.history.state;
    const syncedInHistory = Boolean(
      curState &&
      curState.dmvApp &&
      curState.view === "kiosk" &&
      !curState.modal &&
      curState.qPos === session.viewCursor &&
      session.viewCursor > historyBaseCursor
    );
    if (syncedInHistory) {
      window.history.back();
    } else {
      const nextCursor = session.viewCursor - 1;
      historyBaseCursor = nextCursor;
      historyMaxCursor = nextCursor;
      goToVisitedCursor(nextCursor, { historyMode: "replace" });
    }
  }

  function advanceToNextKioskQuestion() {
    if (!session) return;
    ensureSessionNavState(session);

    // 1. If viewing an earlier visited question, step forward through visitedIndices
    if (session.viewCursor < session.visitedIndices.length - 1) {
      const curState = window.history.state;
      const canUseHistoryForward = Boolean(
        curState &&
        curState.dmvApp &&
        curState.view === "kiosk" &&
        !curState.modal &&
        curState.qPos === session.viewCursor &&
        session.viewCursor >= historyBaseCursor &&
        session.viewCursor < historyMaxCursor
      );
      if (canUseHistoryForward) {
        window.history.forward();
      } else {
        historyMaxCursor = session.viewCursor + 1;
        goToVisitedCursor(historyMaxCursor, { historyMode: "push" });
      }
      return;
    }

    // 2. At the frontier: check early pass/fail cutoff first
    if (session.earlyStopReason) {
      finishExam();
      return;
    }

    // If clicking Next on an unanswered question in full-bank practice mode, queue it for later review
    const curItem = getCurrentKioskItem();
    if (session.countsAsPassed === false && curItem && curItem.userChoice === null) {
      curItem.skippedOnce = true;
      delete curItem.draftChoice;
      if (!session.skippedQueue.includes(session.currentItemIndex)) {
        session.skippedQueue.push(session.currentItemIndex);
      }
    }

    // 3. Advance to next unseen question
    let nextIdx = null;
    if (session.queue.length > 0) {
      nextIdx = session.queue.shift();
    } else {
      // Drop any skipped items that were already answered via Previous navigation
      while (session.skippedQueue.length > 0) {
        const cand = session.skippedQueue.shift();
        if (session.items[cand] && session.items[cand].userChoice === null) {
          session.inSkippedReview = true;
          nextIdx = cand;
          break;
        }
      }
    }

    if (nextIdx === null) {
      finishExam();
      return;
    }

    session.visitedIndices.push(nextIdx);
    session.viewCursor = session.visitedIndices.length - 1;
    session.currentItemIndex = nextIdx;
    if (allowsQuestionNav(session)) {
      historyMaxCursor = session.viewCursor;
      syncHistoryForView("kiosk", "push", { qPos: session.viewCursor });
    }
    renderKioskQuestion();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // =========================================================================
  // PAPER EXAM MODE LOGIC
  // =========================================================================
  function renderPaperExam() {
    els.paperToolbarTitle.textContent = `Paper Exam: ${session.shortTitle}`;
    els.paperSheetTitle.textContent = `CLASS C DRIVER LICENSE WRITTEN EXAMINATION (PRACTICE)`;
    els.paperSheetSubtitle.textContent = session.countsAsPassed === false
      ? `${session.title} \u00b7 ${session.totalCount} Questions \u00b7 Practice Only (Tracks Missed Questions)`
      : `${session.title} \u00b7 ${session.totalCount} Questions \u00b7 Passing Score: ${session.passRequired} Correct (Max ${session.maxWrong} Missed)`;
    els.paperTotalBlank.textContent = String(session.totalCount);
    updatePaperAnsweredCounter();

    document.body.classList.toggle("print-include-key", els.optPrintAnswerKey.checked);

    els.paperQuestionsList.innerHTML = session.items.map((item, qIdx) => {
      const signHtml = (item.signId && window.DMV_SIGNS && window.DMV_SIGNS[item.signId])
        ? `<div class="paper-q-sign">${window.DMV_SIGNS[item.signId]}</div>`
        : "";

      const choicesHtml = item.displayChoices.map((text, cIdx) => `
        <label class="paper-choice-label">
          <input type="radio" name="paper-q-${qIdx}" value="${cIdx}" data-paper-q="${qIdx}"${item.userChoice === cIdx ? " checked" : ""}>
          <span><strong>${LETTERS[cIdx]}.</strong> ${escapeHtml(text)}</span>
        </label>
      `).join("");

      return `
        <article class="paper-question-item">
          <div class="paper-q-row">
            ${signHtml}
            <div class="paper-q-body">
              <p class="paper-q-prompt">${qIdx + 1}. ${escapeHtml(item.prompt)}</p>
              <div class="paper-q-choices">${choicesHtml}</div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    // Populate print-only Answer Key
    els.printAnswerKeyGrid.innerHTML = session.items.map((item, qIdx) => `
      <div class="answer-key-row">
        <strong>#${qIdx + 1}: ${LETTERS[item.displayCorrectIndex]}</strong> &mdash;
        ${escapeHtml(item.displayChoices[item.displayCorrectIndex])}
        <div style="color:#444;font-size:8.5pt;">${escapeHtml(item.source)}</div>
      </div>
    `).join("");
    recordMinorQuestionPresentation(session.items.map((item) => item.id));
  }

  function updatePaperAnsweredCounter() {
    if (!session) return;
    const answered = session.items.filter((it) => it.userChoice !== null).length;
    els.paperAnsweredCount.textContent = `Answered: ${answered} / ${session.totalCount}`;
  }

  function gradePaperExam() {
    if (!session) return;
    const unanswered = session.items.filter((it) => it.userChoice === null).length;
    if (unanswered > 0) {
      const proceed = window.confirm(
        `You have ${unanswered} unanswered question${unanswered === 1 ? "" : "s"}. Unanswered questions will be marked incorrect. Grade the paper exam anyway?`
      );
      if (!proceed) return;
    }

    session.correctCount = 0;
    session.wrongCount = 0;
    session.answeredOrder = [];

    session.items.forEach((item, idx) => {
      session.answeredOrder.push(idx);
      if (item.userChoice === item.displayCorrectIndex) {
        item.isCorrect = true;
        session.correctCount += 1;
      } else {
        item.isCorrect = false;
        session.wrongCount += 1;
      }
    });

    finishExam();
  }

  // =========================================================================
  // FINISH EXAM & RENDER RESULTS
  // =========================================================================
  function finishExam() {
    if (!session || session.finished) return;
    session.finished = true;
    clearActiveSession();

    const durationMs = Date.now() - session.startedAt;
    const answeredCount = session.answeredOrder.length;
    const isPracticeOnly = session.countsAsPassed === false;
    const passed = isPracticeOnly
      ? false
      : (session.correctCount >= session.passRequired && session.wrongCount <= session.maxWrong);
    const accuracyPct = answeredCount > 0
      ? Math.round((session.correctCount / answeredCount) * 100)
      : 0;

    // Update persistent Missed Deck: add missed IDs, remove IDs answered correctly
    const missedSet = new Set(persisted.missedIds);
    session.answeredOrder.forEach((idx) => {
      const item = session.items[idx];
      if (item.isCorrect) {
        missedSet.delete(item.id);
      } else {
        missedSet.add(item.id);
      }
    });
    persisted.missedIds = Array.from(missedSet);

    // Save attempt to history (practice-only full bank runs are flagged so they never count as Passed Exams)
    const now = new Date();
    const dateLabel = now.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
    persisted.history.unshift({
      dateLabel,
      examTitle: session.shortTitle,
      modeLabel: session.deliveryMode === "paper" ? "Paper Exam" : "DMV Kiosk",
      correct: session.correctCount,
      wrong: session.wrongCount,
      answered: answeredCount,
      total: session.totalCount,
      accuracyPct,
      passed,
      practiceOnly: isPracticeOnly
    });
    if (persisted.history.length > 25) {
      persisted.history = persisted.history.slice(0, 25);
    }
    savePersistedState();
    renderHomeStats();

    // Populate Results Banner
    els.resultBanner.classList.remove("pass", "fail", "practice");
    if (isPracticeOnly) {
      els.resultBanner.classList.add("practice");
      els.resultBadge.textContent = "PRACTICE COMPLETE";
      els.resultTitle.textContent = `Full ${session.totalCount}-Question Bank Practice Complete.`;
      els.resultSubtitle.textContent =
        `You answered ${session.correctCount} of ${answeredCount} correctly (${accuracyPct}%) and missed ${session.wrongCount}. Missed questions were saved to your Missed Deck (not counted toward Exams Passed).`;
    } else {
      els.resultBanner.classList.add(passed ? "pass" : "fail");
      els.resultBadge.textContent = passed ? "PASS" : "DID NOT PASS";
      els.resultTitle.textContent = passed
        ? "You Passed This Practice Test."
        : "You Did Not Pass This Attempt.";

      if (session.earlyStopReason === "pass") {
        els.resultSubtitle.textContent = `Practice target reached: ${session.passRequired} correct answers with ${session.wrongCount} missed.`;
      } else if (session.earlyStopReason === "fail") {
        els.resultSubtitle.textContent = `Practice cutoff: You missed ${session.wrongCount} questions, exceeding this preset\u2019s maximum of ${session.maxWrong}.`;
      } else if (passed) {
        els.resultSubtitle.textContent = `You answered ${session.correctCount} of ${session.totalCount} correctly (required: ${session.passRequired}).`;
      } else {
        els.resultSubtitle.textContent = `You answered ${session.correctCount} correctly and missed ${session.wrongCount} (required: ${session.passRequired} correct, max ${session.maxWrong} missed).`;
      }
    }

    els.resCorrect.textContent = String(session.correctCount);
    els.resPassReq.textContent = isPracticeOnly ? "Practice mode (ungraded)" : `Required: ${session.passRequired}`;
    els.resWrong.textContent = String(session.wrongCount);
    els.resMaxWrong.textContent = isPracticeOnly ? "Saved to Missed Deck" : `Max Allowed: ${session.maxWrong}`;
    els.resAnswered.textContent = `${answeredCount} / ${session.totalCount}`;
    els.resStopNote.textContent = session.earlyStopReason
      ? `Stopped early (${session.earlyStopReason})`
      : "Completed full test";
    els.resAccuracy.textContent = `${accuracyPct}%`;
    els.resDuration.textContent = `Time: ${formatDuration(durationMs)}`;

    // Retake missed button visibility
    els.btnRetakeMissed.classList.toggle("hidden", persisted.missedIds.length === 0);
    els.btnRetakeMissed.textContent = `Practice Missed Questions (${persisted.missedIds.length})`;

    // Handbook Section Breakdown
    const catMap = {};
    session.answeredOrder.forEach((idx) => {
      const item = session.items[idx];
      if (!catMap[item.category]) {
        catMap[item.category] = { correct: 0, total: 0 };
      }
      catMap[item.category].total += 1;
      if (item.isCorrect) catMap[item.category].correct += 1;
    });

    const categories = Object.keys(catMap).sort((a, b) => {
      const pctA = catMap[a].correct / catMap[a].total;
      const pctB = catMap[b].correct / catMap[b].total;
      return pctA - pctB; // Show weakest sections first so student knows what to study
    });

    els.resBreakdownList.innerHTML = categories.map((cat) => {
      const { correct, total } = catMap[cat];
      const pct = Math.round((correct / total) * 100);
      const level = pct >= 83 ? "strong" : pct >= 65 ? "mid" : "weak";
      return `
        <div class="breakdown-row">
          <div class="breakdown-name">${escapeHtml(cat)}</div>
          <div class="breakdown-bar-bg">
            <div class="breakdown-bar-fill ${level}" style="width:${pct}%"></div>
          </div>
          <div class="breakdown-score">${correct}/${total} (${pct}%)</div>
        </div>
      `;
    }).join("");

    // Update Review Tabs & Default Filter
    els.tabMissed.textContent = `Missed Only (${session.wrongCount})`;
    els.tabAll.textContent = `All Answered (${answeredCount})`;
    els.tabCorrect.textContent = `Correct Only (${session.correctCount})`;

    const defaultFilter = session.wrongCount > 0 ? "missed" : "all";
    setReviewTab(defaultFilter);

    switchView("results", { historyMode: "replace" });
  }

  function setReviewTab(filter) {
    document.querySelectorAll(".review-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.filter === filter);
    });
    renderReviewList(filter);
  }

  function renderReviewList(filter) {
    if (!session) return;

    const answeredItems = session.answeredOrder.map((idx, seqNum) => ({
      seqNum: seqNum + 1,
      item: session.items[idx]
    }));

    const filtered = answeredItems.filter(({ item }) => {
      if (filter === "missed") return !item.isCorrect;
      if (filter === "correct") return item.isCorrect;
      return true;
    });

    if (filtered.length === 0) {
      els.resReviewList.innerHTML = `<div class="review-empty">No questions in this filter — great work!</div>`;
      return;
    }

    els.resReviewList.innerHTML = filtered.map(({ seqNum, item }) => {
      const signHtml = (item.signId && window.DMV_SIGNS && window.DMV_SIGNS[item.signId])
        ? `<div class="review-sign-mini">${window.DMV_SIGNS[item.signId]}</div>`
        : "";

      const userChoiceText = item.userChoice !== null
        ? `${LETTERS[item.userChoice]}. ${escapeHtml(item.displayChoices[item.userChoice])}`
        : "Unanswered";

      const correctChoiceText = `${LETTERS[item.displayCorrectIndex]}. ${escapeHtml(item.displayChoices[item.displayCorrectIndex])}`;

      return `
        <article class="review-item ${item.isCorrect ? "is-correct" : "is-wrong"}">
          <div class="review-item-top">
            ${signHtml}
            <div style="flex:1;">
              <p class="review-q-text">Q${seqNum}. ${escapeHtml(item.prompt)}</p>
              <div class="review-answer-line">
                <strong>Your answer:</strong>
                <span class="${item.isCorrect ? "stat-green" : "stat-red"}">
                  ${userChoiceText} ${item.isCorrect ? "\u2713" : "\u2717"}
                </span>
              </div>
              ${!item.isCorrect ? `
                <div class="review-answer-line">
                  <strong>Correct answer:</strong>
                  <span class="stat-green">${correctChoiceText}</span>
                </div>
              ` : ""}
              <div class="review-explanation">
                ${escapeHtml(item.explanation)}
                <div class="feedback-source-row" style="margin-top:8px;">
                  <span style="font-weight:700;">${escapeHtml(item.source)}</span>
                  <button type="button" class="btn-see-handbook no-print" data-see-handbook-id="${escapeHtml(item.id)}">
                    &#128214; See in Handbook${(window.DMV_HANDBOOK_MAP && window.DMV_HANDBOOK_MAP[item.id]) ? ` (p. ${escapeHtml(window.DMV_HANDBOOK_MAP[item.id].printedPage)})` : ""}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // =========================================================================
  // EVENT LISTENERS
  // =========================================================================
  function bindEvents() {
    // Font size controls
    els.btnFontNormal.addEventListener("click", () => setFontSize("normal"));
    els.btnFontLarge.addEventListener("click", () => setFontSize("large"));
    els.btnFontXLarge.addEventListener("click", () => setFontSize("xlarge"));

    // Brand / Exit navigation
    function requestReturnHome() {
      if (currentView === "kiosk" || currentView === "paper") {
        if (hasActiveExamProgress()) {
          els.modalExit.classList.remove("hidden");
        } else {
          navigateToHome({ discardSession: true });
        }
      } else if (currentView !== "home") {
        navigateToHome();
      }
    }

    els.brandHome.addEventListener("click", requestReturnHome);
    els.brandHome.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        requestReturnHome();
      }
    });

    els.btnExitExam.addEventListener("click", () => {
      if (hasActiveExamProgress()) {
        els.modalExit.classList.remove("hidden");
      } else {
        navigateToHome({ discardSession: true });
      }
    });

    els.btnCancelExit.addEventListener("click", () => {
      els.modalExit.classList.add("hidden");
    });

    if (els.btnSaveExit) {
      els.btnSaveExit.addEventListener("click", () => {
        navigateToHome({ keepSaved: true });
      });
    }

    els.btnConfirmExit.addEventListener("click", () => {
      navigateToHome({ discardSession: true });
    });

    if (els.btnResumeExam) {
      els.btnResumeExam.addEventListener("click", () => {
        const saved = loadActiveSession();
        if (saved) {
          resumeSavedSession(saved);
        } else {
          renderResumeBanner();
        }
      });
    }

    if (els.btnDiscardSaved) {
      els.btnDiscardSaved.addEventListener("click", () => {
        clearActiveSession();
        renderResumeBanner();
      });
    }

    // Browser Back / Forward navigation inside the SPA (including question-by-question navigation)
    window.addEventListener("popstate", (e) => {
      const state = e.state;
      const targetView = (state && state.dmvApp && state.view) ? state.view : "home";
      const targetModal = (state && state.dmvApp && state.modal) || null;
      const targetQPos = (state && state.dmvApp && typeof state.qPos === "number") ? state.qPos : null;

      // 1. Handle Handbook PDF modal open/close via Back/Forward
      if (window.DMVHandbookViewer) {
        if (targetModal === "handbook" && state.questionId && targetView === currentView) {
          window.DMVHandbookViewer.openForQuestion(state.questionId, { fromPopstate: true });
          return;
        }
        if (window.DMVHandbookViewer.isOpen() && targetModal !== "handbook") {
          window.DMVHandbookViewer.close({ fromPopstate: true });
          if (targetView === currentView && (targetView !== "kiosk" || targetQPos === null || (session && targetQPos === session.viewCursor))) {
            return;
          }
        }
      }

      // 2. Question-by-question Back/Forward within an active full-bank Kiosk exam
      if (currentView === "kiosk" && targetView === "kiosk" && session && !session.finished && allowsQuestionNav(session)) {
        if (targetQPos !== null && targetQPos >= 0 && targetQPos < session.visitedIndices.length) {
          els.modalExit.classList.add("hidden");
          goToVisitedCursor(targetQPos, { historyMode: "none" });
        }
        return;
      }

      // 3. If Back was pressed from Results and landed on an old finished #exam/qN entry, skip straight to Home
      if (session && session.finished && targetView === "kiosk") {
        const depth = (state && typeof state.entryIndex === "number") ? state.entryIndex : 0;
        if (depth > 0) {
          window.history.go(-depth);
        } else {
          renderResumeBanner();
          switchView("home", { historyMode: "replace" });
        }
        return;
      }

      // 4. Leaving an active exam via Back
      if ((currentView === "kiosk" || currentView === "paper") && targetView !== currentView) {
        if (bypassExitPrompt) {
          bypassExitPrompt = false;
          els.modalExit.classList.add("hidden");
          renderResumeBanner();
          switchView("home", { historyMode: "none" });
          return;
        }

        // After a page reload during full-bank practice, earlier questions aren't in browser history yet —
        // let Back step to the previous question until Q1 before showing the Leave modal
        if (currentView === "kiosk" && session && allowsQuestionNav(session) && session.viewCursor > 0 && els.modalExit.classList.contains("hidden")) {
          const prevCursor = session.viewCursor - 1;
          historyBaseCursor = prevCursor;
          historyMaxCursor = prevCursor;
          goToVisitedCursor(prevCursor, { historyMode: "push" });
          return;
        }

        if (!els.modalExit.classList.contains("hidden")) {
          // Second Back press while exit prompt is open -> save progress and return home
          els.modalExit.classList.add("hidden");
          saveActiveSession();
          session = null;
          renderResumeBanner();
          switchView("home", { historyMode: "none" });
          return;
        }
        if (hasActiveExamProgress()) {
          const qPosOpt = (currentView === "kiosk" && allowsQuestionNav(session)) ? { qPos: session.viewCursor } : undefined;
          syncHistoryForView(currentView, "push", qPosOpt);
          els.modalExit.classList.remove("hidden");
          return;
        }
        clearActiveSession();
        session = null;
        renderResumeBanner();
        switchView("home", { historyMode: "none" });
        return;
      }

      bypassExitPrompt = false;

      // 5. Forward/Back between Home and Results (or stale exam entries)
      if (targetView === "results") {
        if (session && session.finished) {
          switchView("results", { historyMode: "none" });
        } else {
          renderResumeBanner();
          switchView("home", { historyMode: "replace" });
        }
        return;
      }

      if (targetView === "kiosk" || targetView === "paper") {
        if (session && !session.finished && session.deliveryMode === targetView) {
          if (targetView === "kiosk" && targetQPos !== null && targetQPos >= 0 && targetQPos < session.visitedIndices.length) {
            goToVisitedCursor(targetQPos, { historyMode: "none" });
          }
          switchView(targetView, { historyMode: "none" });
        } else {
          const saved = loadActiveSession();
          if (saved && saved.session.deliveryMode === targetView) {
            resumeSavedSession(saved, { fromPopstate: true });
          } else {
            renderResumeBanner();
            switchView("home", { historyMode: "replace" });
          }
        }
        return;
      }

      renderResumeBanner();
      switchView("home", { historyMode: "none" });
    });

    // Opening a study aid navigates in the same tab (avoids popup blockers)
    // and keeps the selected practice section intact when returning.
    let practiceTopic = els.selectTopic.value;
    els.selectTopic.addEventListener("change", () => {
      const selected = els.selectTopic.selectedOptions[0];
      const href = selected ? selected.dataset.href : "";
      if (href) {
        els.selectTopic.value = practiceTopic;
        window.location.assign(href);
      } else {
        practiceTopic = els.selectTopic.value;
      }
    });

    window.addEventListener("pageshow", () => {
      const selected = els.selectTopic.selectedOptions[0];
      if (selected && selected.dataset.href) {
        els.selectTopic.value = practiceTopic;
      }
    });

    // Check-in radio cards
    document.querySelectorAll(".exam-option").forEach((el) => {
      el.addEventListener("click", () => {
        const radio = el.querySelector('input[type="radio"]');
        if (radio && !radio.disabled) {
          selectExamTypeOption(el.dataset.examType);
          // Reset topic filter to "all" when user explicitly selects an exam track
          practiceTopic = "all";
          els.selectTopic.value = practiceTopic;
        }
      });
    });

    document.querySelectorAll(".mode-tile").forEach((el) => {
      el.addEventListener("click", () => {
        selectDeliveryMode(el.dataset.mode);
      });
    });

    els.btnStartExam.addEventListener("click", () => requestStartExam());

    els.btnQuickPrintPaper.addEventListener("click", () => {
      requestStartExam({ deliveryMode: "paper" });
    });

    if (els.btnCancelOverwrite) {
      els.btnCancelOverwrite.addEventListener("click", () => {
        pendingStartOptions = null;
        els.modalOverwriteSaved.classList.add("hidden");
      });
    }

    if (els.btnResumeFromOverwrite) {
      els.btnResumeFromOverwrite.addEventListener("click", () => {
        pendingStartOptions = null;
        els.modalOverwriteSaved.classList.add("hidden");
        const saved = loadActiveSession();
        if (saved) {
          resumeSavedSession(saved);
        } else {
          renderResumeBanner();
        }
      });
    }

    if (els.btnConfirmOverwrite) {
      els.btnConfirmOverwrite.addEventListener("click", () => {
        const opts = pendingStartOptions;
        pendingStartOptions = null;
        els.modalOverwriteSaved.classList.add("hidden");
        clearActiveSession();
        startExam(opts);
      });
    }

    if (els.modalOverwriteSaved) {
      els.modalOverwriteSaved.addEventListener("click", (e) => {
        if (e.target === els.modalOverwriteSaved) {
          pendingStartOptions = null;
          els.modalOverwriteSaved.classList.add("hidden");
        }
      });
    }

    els.btnResetHistory.addEventListener("click", () => {
      if (window.confirm("Clear all saved practice scores, your Missed Questions deck, and any in-progress test?")) {
        persisted = { history: [], missedIds: [], minorRotation: null, fontSize: persisted.fontSize };
        savePersistedState();
        clearActiveSession();
        renderHomeStats();
      }
    });

    // Kiosk interaction
    els.kioskChoices.addEventListener("click", (e) => {
      const btn = e.target.closest(".choice-btn");
      if (!btn || btn.disabled) return;
      handleSelectChoice(Number(btn.dataset.choiceIndex));
    });

    els.btnKioskConfirm.addEventListener("click", handleConfirmAnswer);
    els.btnKioskNext.addEventListener("click", advanceToNextKioskQuestion);
    els.btnKioskSkip.addEventListener("click", handleSkipQuestion);
    if (els.btnKioskPrev) {
      els.btnKioskPrev.addEventListener("click", handlePreviousKioskQuestion);
    }

    if (els.btnSeeHandbookKiosk) {
      els.btnSeeHandbookKiosk.addEventListener("click", () => {
        const qid = els.btnSeeHandbookKiosk.dataset.questionId;
        if (qid && window.DMVHandbookViewer) {
          window.DMVHandbookViewer.openForQuestion(qid);
          // The handbook's pushState replaces any forward question entries.
          if (allowsQuestionNav(session)) historyMaxCursor = session.viewCursor;
        }
      });
    }

    els.resReviewList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-see-handbook-id]");
      if (!btn) return;
      const qid = btn.dataset.seeHandbookId;
      if (qid && window.DMVHandbookViewer) {
        window.DMVHandbookViewer.openForQuestion(qid);
      }
    });

    // Paper exam interaction
    els.paperQuestionsList.addEventListener("change", (e) => {
      const input = e.target;
      if (input && input.matches('input[type="radio"][data-paper-q]')) {
        const qIdx = Number(input.dataset.paperQ);
        if (session && session.items[qIdx]) {
          session.items[qIdx].userChoice = Number(input.value);
          updatePaperAnsweredCounter();
          saveActiveSession();
        }
      }
    });

    els.optPrintAnswerKey.addEventListener("change", () => {
      document.body.classList.toggle("print-include-key", els.optPrintAnswerKey.checked);
    });

    els.btnPrintPaper.addEventListener("click", () => {
      document.body.classList.toggle("print-include-key", els.optPrintAnswerKey.checked);
      window.print();
    });

    els.btnGradePaper.addEventListener("click", gradePaperExam);
    els.btnGradePaperBottom.addEventListener("click", gradePaperExam);

    // Results screen buttons
    els.btnRetakeMissed.addEventListener("click", () => {
      if (persisted.missedIds.length > 0) {
        startExam({ examType: "missed", deliveryMode: "kiosk", topicFilter: "all" });
      }
    });

    els.btnNewExam.addEventListener("click", () => {
      if (session) {
        startExam({
          examType: session.examType === "missed" && persisted.missedIds.length === 0 ? "minor" : session.examType,
          deliveryMode: session.deliveryMode,
          topicFilter: session.topicFilter
        });
      } else {
        switchView("home");
      }
    });

    els.btnPrintResults.addEventListener("click", () => window.print());
    els.btnResultsHome.addEventListener("click", () => navigateToHome());

    document.querySelectorAll(".review-tab").forEach((tab) => {
      tab.addEventListener("click", () => setReviewTab(tab.dataset.filter));
    });

    // Keyboard shortcuts in Kiosk Mode
    document.addEventListener("keydown", (e) => {
      const pdfModal = document.getElementById("modal-handbook-pdf");
      if (pdfModal && !pdfModal.classList.contains("hidden")) {
        return;
      }
      if (els.modalOverwriteSaved && !els.modalOverwriteSaved.classList.contains("hidden")) {
        if (e.key === "Escape") {
          pendingStartOptions = null;
          els.modalOverwriteSaved.classList.add("hidden");
        }
        return;
      }
      if (!els.modalExit.classList.contains("hidden")) {
        if (e.key === "Escape") els.modalExit.classList.add("hidden");
        return;
      }

      if (currentView !== "kiosk" || !session) return;
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA")) {
        return;
      }

      const key = e.key.toLowerCase();
      if (e.key === "ArrowLeft") {
        if (allowsQuestionNav(session) && els.btnKioskPrev && !els.btnKioskPrev.disabled) {
          e.preventDefault();
          handlePreviousKioskQuestion();
        }
        return;
      }
      if (e.key === "ArrowRight") {
        if (allowsQuestionNav(session) && (!els.btnKioskNext.classList.contains("hidden") || !els.btnKioskSkip.disabled)) {
          e.preventDefault();
          advanceToNextKioskQuestion();
        }
        return;
      }
      if (!session.confirmedCurrent) {
        if (key === "a" || key === "1") {
          e.preventDefault();
          handleSelectChoice(0);
        } else if (key === "b" || key === "2") {
          e.preventDefault();
          handleSelectChoice(1);
        } else if (key === "c" || key === "3") {
          e.preventDefault();
          handleSelectChoice(2);
        } else if (key === "enter" && session.selectedChoice !== null) {
          e.preventDefault();
          handleConfirmAnswer();
        } else if (key === "s" && !els.btnKioskSkip.disabled) {
          e.preventDefault();
          handleSkipQuestion();
        }
      } else if (key === "enter") {
        e.preventDefault();
        advanceToNextKioskQuestion();
      }
    });
  }

  // =========================================================================
  // INITIALIZE
  // =========================================================================
  function init() {
    const initialHash = window.location.hash;
    setFontSize(persisted.fontSize || "normal");
    renderHomeStats();
    bindEvents();

    const saved = loadActiveSession();
    const isExamHash = initialHash === "#exam" || initialHash.startsWith("#exam/") || initialHash === "#paper" || initialHash === "#handbook";
    if (saved && isExamHash) {
      resumeSavedSession(saved, { fromReload: true });
    } else {
      syncHistoryForView("home", "replace");
    }
  }

  init();
})();
