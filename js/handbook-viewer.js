/* ==========================================================================
   Official California Driver's Handbook PDF Overlay Viewer (PDF.js)
   Copyright (c) 2026 bciuca
   SPDX-License-Identifier: CC-BY-NC-SA-4.0 OR LicenseRef-Commercial
   Dual-licensed: Non-commercial use under CC BY-NC-SA 4.0 (see LICENSE).
   Commercial/business use (including driving schools) requires a separate paid license.
   Uses shared window.DMVHighlightEngine for multi-layer section, exact-text,
   hollow sign box, inner sign box, and multi-page (prevPageSection) rendering.
   ========================================================================== */

(function () {
  "use strict";

  const VIEWER_PROFILE_ID = "ca-dl600-hv719";

  let currentPage = 1;
  let currentEntry = null;
  let currentZoom = 1.35;
  let renderSeq = 0;

  const modal = document.getElementById("modal-handbook-pdf");
  const titleSub = document.getElementById("pdf-modal-sub");
  const highlightBanner = document.getElementById("pdf-highlight-banner");
  const highlightSwatch = highlightBanner ? highlightBanner.querySelector(".pdf-highlight-swatch") : null;
  const highlightTextEl = document.getElementById("pdf-highlight-phrase");
  const statusEl = document.getElementById("pdf-viewer-status");
  const stageEl = document.getElementById("pdf-page-stage");
  const canvasEl = document.getElementById("pdf-canvas");
  const overlayEl = document.getElementById("pdf-highlight-layer");
  const scrollWrap = document.getElementById("pdf-scroll-wrap");
  const btnPrev = document.getElementById("btn-pdf-prev");
  const btnNext = document.getElementById("btn-pdf-next");
  const btnZoomOut = document.getElementById("btn-pdf-zoom-out");
  const btnZoomIn = document.getElementById("btn-pdf-zoom-in");
  const btnClose = document.getElementById("btn-pdf-close");
  const pageIndicator = document.getElementById("pdf-page-indicator");
  const newTabLink = document.getElementById("pdf-open-new-tab");

  let prevStageEl = null;
  let prevCanvasEl = null;
  let prevOverlayEl = null;
  let nextStageEl = null;
  let nextCanvasEl = null;
  let nextOverlayEl = null;

  function ensureNextStage() {
    if (nextStageEl) return;
    nextStageEl = document.createElement("div");
    nextStageEl.id = "pdf-next-page-stage";
    nextStageEl.className = "pdf-page-stage pdf-next-page-stage hidden";
    nextStageEl.style.marginTop = "12px";

    nextCanvasEl = document.createElement("canvas");
    nextCanvasEl.id = "pdf-next-canvas";

    nextOverlayEl = document.createElement("div");
    nextOverlayEl.id = "pdf-next-highlight-layer";
    nextOverlayEl.className = "pdf-highlight-layer";

    nextStageEl.appendChild(nextCanvasEl);
    nextStageEl.appendChild(nextOverlayEl);

    if (scrollWrap && stageEl) {
      scrollWrap.insertBefore(nextStageEl, stageEl.nextSibling);
    }
  }

  function hideNextStage() {
    if (nextStageEl) nextStageEl.classList.add("hidden");
    if (nextOverlayEl) nextOverlayEl.innerHTML = "";
  }

  function ensurePrevStage() {
    if (prevStageEl) return;
    prevStageEl = document.createElement("div");
    prevStageEl.id = "pdf-prev-page-stage";
    prevStageEl.className = "pdf-page-stage pdf-prev-page-stage hidden";

    prevCanvasEl = document.createElement("canvas");
    prevCanvasEl.id = "pdf-prev-canvas";

    prevOverlayEl = document.createElement("div");
    prevOverlayEl.id = "pdf-prev-highlight-layer";
    prevOverlayEl.className = "pdf-highlight-layer";

    prevStageEl.appendChild(prevCanvasEl);
    prevStageEl.appendChild(prevOverlayEl);

    if (scrollWrap && stageEl) {
      scrollWrap.insertBefore(prevStageEl, stageEl);
    }
  }

  function hidePrevStage() {
    if (prevStageEl) {
      prevStageEl.classList.add("hidden");
    }
    if (prevOverlayEl) {
      prevOverlayEl.innerHTML = "";
    }
  }

  function updateBanner(entry) {
    if (!highlightBanner || !highlightTextEl) return;
    const isBoxOnly = Boolean(entry && (entry.box || entry.boxOnly));
    const phrase = entry ? (entry.highlight || entry.label || "") : "";

    if (phrase) {
      highlightBanner.classList.remove("hidden");
      const label = phrase.length > 86 ? phrase.slice(0, 86).trim() + "..." : phrase;
      if (highlightTextEl.previousSibling && highlightTextEl.previousSibling.nodeType === Node.TEXT_NODE) {
        highlightTextEl.previousSibling.textContent = isBoxOnly
          ? "Referenced on this page: "
          : "Highlighted on this page: ";
      }
      if (highlightSwatch) {
        highlightSwatch.classList.toggle("is-box-only", isBoxOnly);
      }
      highlightTextEl.textContent = isBoxOnly ? label : `"${label}"`;
    } else {
      highlightBanner.classList.add("hidden");
    }
  }

  async function renderPdfPageInto(doc, pageNum, targetStage, targetCanvas, targetOverlay, availWidth, dpr, seq) {
    const page = await doc.getPage(pageNum);
    if (seq !== renderSeq) return null;

    const baseViewport = page.getViewport({ scale: 1 });
    const fitScale = availWidth / baseViewport.width;
    const cssScale = Math.min(currentZoom, Math.max(0.75, fitScale * (currentZoom / 1.25)));

    const cssViewport = page.getViewport({ scale: cssScale });
    const renderViewport = page.getViewport({ scale: cssScale * dpr });

    const cssW = Math.floor(cssViewport.width);
    const cssH = Math.floor(cssViewport.height);

    targetCanvas.width = Math.floor(renderViewport.width);
    targetCanvas.height = Math.floor(renderViewport.height);
    targetCanvas.style.width = `${cssW}px`;
    targetCanvas.style.height = `${cssH}px`;

    targetStage.style.width = `${cssW}px`;
    targetStage.style.height = `${cssH}px`;
    targetOverlay.style.width = `${cssW}px`;
    targetOverlay.style.height = `${cssH}px`;

    const ctx = targetCanvas.getContext("2d");
    await page.render({ canvasContext: ctx, viewport: renderViewport }).promise;
    if (seq !== renderSeq) return null;

    const textContent = await page.getTextContent();
    if (seq !== renderSeq) return null;

    return { cssViewport, textContent };
  }

  async function renderPage(pageNum, entry) {
    const seq = ++renderSeq;
    try {
      statusEl.textContent = "Loading California Driver's Handbook PDF...";
      statusEl.classList.remove("hidden");
      const doc = await window.DMVHandbookPDF.load();
      if (seq !== renderSeq) return;

      const clamped = Math.max(1, Math.min(doc.numPages, pageNum));
      currentPage = clamped;
      currentEntry = entry || null;

      const hasPrevSection = Boolean(
        currentEntry &&
        currentEntry.prevPageSection &&
        currentEntry.prevPageSection.page
      );
      const hasNextSection = Boolean(
        currentEntry &&
        currentEntry.nextPageSection &&
        currentEntry.nextPageSection.page
      );
      const prevPageNum = hasPrevSection
        ? Math.max(1, Math.min(doc.numPages, Number(currentEntry.prevPageSection.page)))
        : null;
      const nextPageNum = hasNextSection
        ? Math.max(1, Math.min(doc.numPages, Number(currentEntry.nextPageSection.page)))
        : null;

      btnPrev.disabled = (hasPrevSection ? Math.min(prevPageNum, currentPage) : currentPage) <= 1;
      btnNext.disabled = (hasNextSection ? Math.max(nextPageNum, currentPage) : currentPage) >= doc.numPages;
      pageIndicator.textContent = hasPrevSection
        ? `PDF Pages ${prevPageNum}\u2013${currentPage} of ${doc.numPages}`
        : hasNextSection
          ? `PDF Pages ${currentPage}\u2013${nextPageNum} of ${doc.numPages}`
          : `PDF Page ${currentPage} of ${doc.numPages}`;
      newTabLink.href = `${window.DMVHandbookPDF.url}#page=${currentPage}`;

      updateBanner(currentEntry);

      statusEl.textContent = hasPrevSection
        ? `Rendering pages ${prevPageNum}\u2013${currentPage}...`
        : hasNextSection
          ? `Rendering pages ${currentPage}\u2013${nextPageNum}...`
          : `Rendering page ${currentPage}...`;
      statusEl.classList.remove("hidden");

      const availWidth = Math.max(300, (scrollWrap.clientWidth || 760) - 40);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (hasPrevSection) {
        ensurePrevStage();
        prevStageEl.classList.remove("hidden");
        const prevRendered = await renderPdfPageInto(
          doc,
          prevPageNum,
          prevStageEl,
          prevCanvasEl,
          prevOverlayEl,
          availWidth,
          dpr,
          seq
        );
        if (!prevRendered || seq !== renderSeq) return;

        if (window.DMVHighlightEngine) {
          const prevSec = currentEntry.prevPageSection;
          const prevEntry = {
            page: prevPageNum,
            section: prevSec.section,
            sectionUnionBox: prevSec.sectionUnionBox,
            signBox: prevSec.signBox,
            signBoxes: prevSec.signBoxes,
            highlight: prevSec.highlight || "",
            highlightEnd: prevSec.highlightEnd || "",
            boxOnly: !prevSec.highlight
          };
          window.DMVHighlightEngine.renderHighlights(
            prevOverlayEl,
            prevRendered.textContent,
            prevRendered.cssViewport,
            prevEntry,
            { continuation: "bottom" }
          );
        } else {
          prevOverlayEl.innerHTML = "";
        }
      } else {
        hidePrevStage();
      }

      const mainRendered = await renderPdfPageInto(
        doc,
        currentPage,
        stageEl,
        canvasEl,
        overlayEl,
        availWidth,
        dpr,
        seq
      );
      if (!mainRendered || seq !== renderSeq) return;

      let scrollY = null;
      if (currentEntry && window.DMVHighlightEngine) {
        const mainCont = hasPrevSection ? { continuation: "top" } : hasNextSection ? { continuation: "bottom" } : undefined;
        const res = window.DMVHighlightEngine.renderHighlights(
          overlayEl,
          mainRendered.textContent,
          mainRendered.cssViewport,
          currentEntry,
          mainCont
        );
        scrollY = res.scrollY;
      } else {
        overlayEl.innerHTML = "";
      }

      if (hasNextSection) {
        ensureNextStage();
        nextStageEl.classList.remove("hidden");
        const nextRendered = await renderPdfPageInto(
          doc,
          nextPageNum,
          nextStageEl,
          nextCanvasEl,
          nextOverlayEl,
          availWidth,
          dpr,
          seq
        );
        if (!nextRendered || seq !== renderSeq) return;

        if (window.DMVHighlightEngine) {
          const nextSec = currentEntry.nextPageSection;
          const nextEntry = {
            page: nextPageNum,
            section: nextSec.section,
            sectionUnionBox: nextSec.sectionUnionBox,
            signBox: nextSec.signBox,
            signBoxes: nextSec.signBoxes,
            highlight: nextSec.highlight || "",
            highlightEnd: nextSec.highlightEnd || "",
            boxOnly: !nextSec.highlight
          };
          window.DMVHighlightEngine.renderHighlights(
            nextOverlayEl,
            nextRendered.textContent,
            nextRendered.cssViewport,
            nextEntry,
            { continuation: "top" }
          );
        } else {
          nextOverlayEl.innerHTML = "";
        }
      } else {
        hideNextStage();
      }

      statusEl.classList.add("hidden");

      if (hasPrevSection) {
        const targetY = stageEl.offsetTop + (scrollY !== null ? scrollY : 0);
        const targetScroll = Math.max(0, targetY - Math.floor(scrollWrap.clientHeight * 0.24));
        scrollWrap.scrollTo({ top: targetScroll, behavior: "smooth" });
      } else if (scrollY !== null) {
        const targetScroll = Math.max(0, stageEl.offsetTop + scrollY - Math.floor(scrollWrap.clientHeight * 0.24));
        scrollWrap.scrollTo({ top: targetScroll, behavior: "smooth" });
      } else {
        scrollWrap.scrollTo({ top: 0, behavior: "instant" });
      }
    } catch (err) {
      statusEl.textContent = `Could not render handbook page (${err.message}). Use "Open PDF" above.`;
      statusEl.classList.remove("hidden");
    }
  }

  function isOpen() {
    return Boolean(modal && !modal.classList.contains("hidden"));
  }

  function openForQuestion(questionId, opts) {
    const map = window.DMV_HANDBOOK_MAP || {};
    const entry = map[questionId] || { page: 1, printedPage: "1", highlight: "" };
    if (titleSub) {
      const ppStr = String(entry.printedPage || "");
      let pageLabel = `Handbook p. ${ppStr}`;
      if (/[\-\u2013]/.test(ppStr)) {
        pageLabel = `Handbook pp. ${ppStr}`;
      } else if (entry.prevPageSection && entry.prevPageSection.printedPage) {
        pageLabel = `Handbook pp. ${entry.prevPageSection.printedPage}\u2013${ppStr}`;
      }
      titleSub.textContent = `DL 600 (rev 6.2025) \u00b7 ${pageLabel}`;
    }
    const wasOpen = isOpen();
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    if (!wasOpen && (!opts || !opts.fromPopstate)) {
      try {
        const cur = window.history.state;
        const baseView = (cur && cur.dmvApp && cur.view) || "home";
        const baseEntryIndex = (cur && cur.dmvApp && typeof cur.entryIndex === "number") ? cur.entryIndex : 0;
        const nextState = {
          dmvApp: true,
          view: baseView,
          modal: "handbook",
          questionId,
          entryIndex: baseEntryIndex + 1
        };
        if (cur && cur.dmvApp && typeof cur.qPos === "number") {
          nextState.qPos = cur.qPos;
        }
        window.history.pushState(nextState, "", "#handbook");
      } catch (e) {
        // Ignore history errors in restricted contexts
      }
    }
    renderPage(entry.page, entry);
  }

  function closeModal(opts) {
    if (!isOpen()) return;
    modal.classList.add("hidden");
    document.body.style.overflow = "";
    if (!opts || !opts.fromPopstate) {
      try {
        if (window.history.state && window.history.state.dmvApp && window.history.state.modal === "handbook") {
          window.history.back();
        }
      } catch (e) {
        // Ignore history errors
      }
    }
  }

  if (btnClose) btnClose.addEventListener("click", () => closeModal());
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  if (btnPrev) btnPrev.addEventListener("click", () => renderPage(currentPage - 1, null));
  if (btnNext) btnNext.addEventListener("click", () => renderPage(currentPage + 1, null));
  if (btnZoomOut) {
    btnZoomOut.addEventListener("click", () => {
      currentZoom = Math.max(0.85, Number((currentZoom - 0.2).toFixed(2)));
      renderPage(currentPage, currentEntry);
    });
  }
  if (btnZoomIn) {
    btnZoomIn.addEventListener("click", () => {
      currentZoom = Math.min(2.2, Number((currentZoom + 0.2).toFixed(2)));
      renderPage(currentPage, currentEntry);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      closeModal();
    }
  });

  window.DMVHandbookViewer = {
    profileId: VIEWER_PROFILE_ID,
    isOpen,
    openForQuestion,
    close: closeModal
  };
})();
