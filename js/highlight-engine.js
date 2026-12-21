/* ==========================================================================
   Shared PDF.js Multi-Layer Highlight Engine
   Copyright (c) 2026 bciuca
   SPDX-License-Identifier: CC-BY-NC-SA-4.0 OR LicenseRef-Commercial
   Dual-licensed: Non-commercial use under CC BY-NC-SA 4.0 (see LICENSE).
   Commercial/business use (including driving schools) requires a separate paid license.
   Used identically by both js/handbook-viewer.js (Exam) and audit.html (Auditor)

   Supports crisp visual layers per handbook entry:
   1. entry.section = [startPhrase, endPhrase] (+ optional entry.sectionUnionBox)
      -> Outer crisp orange frame around the whole relevant Handbook section.
         Supports multi-page continuation via options.continuation ("bottom" | "top").
   2. entry.highlight = "exact verbatim rule sentence..." (+ optional highlightEnd)
      -> Inner bright yellow text-marker with Canvas measureText proportional
         character-accurate X slicing and non-overlapping per-line geometry.
         Suppressed when entry.box or entry.boxOnly is set.
   3. entry.box = [xPct, yPct, wPct, hPct] (normalized 0..1 page coords)
      -> Clean hollow orange outline framing a standalone road sign/illustration.
   4. entry.signBox = [xPct, yPct, wPct, hPct] (or entry.signBoxes = [...])
      -> Clean hollow inner blue outline framing a sign inside a section box
         (automatically unioned into the outer section box with breathing room).
   ========================================================================== */

(function () {
  "use strict";

  let _measureCtx = null;
  const CALVERA_TEXT_EPS = 0.00317;

  function getMeasureCtx() {
    if (_measureCtx !== null) return _measureCtx;
    try {
      const c = document.createElement("canvas");
      _measureCtx = c.getContext("2d") || false;
    } catch (e) {
      _measureCtx = false;
    }
    return _measureCtx;
  }

  function normalizeForSearch(str) {
    return String(str || "")
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function buildTextStream(textContent) {
    const items = (textContent && Array.isArray(textContent.items))
      ? textContent.items.filter((it) => it && typeof it.str === "string")
      : [];
    let combined = "";
    const spans = [];

    for (let i = 0; i < items.length; i++) {
      const raw = items[i].str;
      if (!raw) continue;
      const piece = raw.replace(/\s+/g, " ");
      let trimLead = 0;
      if (combined.length > 0 && combined.endsWith(" ") && piece.startsWith(" ")) {
        trimLead = 1;
      }
      const added = piece.slice(trimLead);
      if (!added) continue;

      if (combined.length > 0 && !combined.endsWith(" ") && !added.startsWith(" ")) {
        combined += " ";
      }
      const start = combined.length;
      combined += added;
      const end = combined.length;
      spans.push({ start, end, piece, pieceOffset: trimLead, item: items[i] });
    }

    const combinedLower = combined
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .toLowerCase();

    return { spans, combinedLower };
  }

  function itemBox(item, viewport) {
    const tx = window.pdfjsLib.Util.transform(viewport.transform, item.transform);
    const fontHeight = Math.hypot(tx[2], tx[3]) || (item.height * viewport.scale) || 14;
    const rawWidth = (item.width || 0) * viewport.scale;
    const width = rawWidth > 0 ? rawWidth : Math.max(2, fontHeight * 0.4);
    const left = tx[4];
    const baselineY = tx[5];
    const top = baselineY - fontHeight * 0.84;
    const bottom = baselineY + fontHeight * 0.18;
    return {
      left,
      top,
      width,
      height: bottom - top,
      fontHeight,
      baselineY,
      right: left + width,
      bottom
    };
  }

  function buildMeasureFont(item, fontHeight, styles) {
    const style = (styles && item.fontName) ? styles[item.fontName] : null;
    const rawFamily = (style && style.fontFamily) ? String(style.fontFamily) : "";
    const fontName = item.fontName ? String(item.fontName) : "";
    const meta = `${fontName} ${rawFamily}`;

    const isBold = /bold|black|heavy|demi|semi/i.test(meta) ||
      Boolean(style && Number(style.fontWeight) >= 600);
    const isItalic = /italic|oblique/i.test(meta) ||
      Boolean(style && style.fontStyle && /italic|oblique/i.test(String(style.fontStyle)));

    let family = "Helvetica, Arial, sans-serif";
    if (/mono|courier/i.test(rawFamily)) {
      family = '"Courier New", Courier, monospace';
    } else if (/\bserif\b/i.test(rawFamily) && !/sans-serif/i.test(rawFamily)) {
      family = 'Georgia, "Times New Roman", serif';
    } else if (/sans-serif/i.test(rawFamily)) {
      family = "Helvetica, Arial, sans-serif";
    } else if (rawFamily.trim()) {
      family = `${rawFamily}, Helvetica, Arial, sans-serif`;
    }

    const sizePx = Math.max(8, Math.round(fontHeight * 10) / 10);
    return `${isItalic ? "italic " : ""}${isBold ? "bold " : ""}${sizePx}px ${family}`;
  }

  function measureSliceBounds(piece, localStart, localEnd, b, item, styles) {
    let s = Math.max(0, Math.min(piece.length, localStart));
    let e = Math.max(s, Math.min(piece.length, localEnd));

    // Trim leading/trailing whitespace so spaces before/after matched text are never highlighted
    while (s < e && /\s/.test(piece[s])) s++;
    while (e > s && /\s/.test(piece[e - 1])) e--;
    if (s >= e) return null;

    let leftRatio = s / piece.length;
    let rightRatio = e / piece.length;

    const ctx = getMeasureCtx();
    if (ctx) {
      ctx.font = buildMeasureFont(item, b.fontHeight, styles);
      const fullW = ctx.measureText(piece).width;
      if (fullW > 0) {
        leftRatio = s === 0 ? 0 : ctx.measureText(piece.slice(0, s)).width / fullW;
        rightRatio = e === piece.length ? 1 : ctx.measureText(piece.slice(0, e)).width / fullW;
      }
    }

    leftRatio = Math.max(0, Math.min(1, leftRatio));
    rightRatio = Math.max(leftRatio, Math.min(1, rightRatio));

    const sliceLeft = b.left + leftRatio * b.width;
    const sliceRight = b.left + rightRatio * b.width;
    if (sliceRight - sliceLeft < 1.5) return null;

    return { left: sliceLeft, right: sliceRight };
  }

  function findRange(combinedLower, startPhrase, endPhrase, searchFrom) {
    const tStart = normalizeForSearch(startPhrase);
    if (!tStart) return null;
    const hitStart = combinedLower.indexOf(tStart, searchFrom || 0);
    if (hitStart === -1) return null;

    let hitEnd = hitStart + tStart.length;
    const tEnd = normalizeForSearch(endPhrase);
    if (tEnd) {
      const endPos = combinedLower.indexOf(tEnd, hitStart);
      if (endPos !== -1) {
        hitEnd = endPos + tEnd.length;
      }
    }
    return { hitStart, hitEnd };
  }

  function collectInnerSignBoxes(entry) {
    const boxes = [];
    if (Array.isArray(entry.signBox) && entry.signBox.length === 4) {
      boxes.push(entry.signBox);
    }
    if (Array.isArray(entry.signBoxes)) {
      for (let i = 0; i < entry.signBoxes.length; i++) {
        const sb = entry.signBoxes[i];
        if (Array.isArray(sb) && sb.length === 4) boxes.push(sb);
      }
    }
    return boxes;
  }

  function renderHighlights(overlayEl, textContent, viewport, entry, options) {
    overlayEl.innerHTML = "";
    const emptyResult = {
      scrollY: null,
      highlightScrollY: null,
      sectionScrollY: null,
      matchedSection: false,
      matchedHighlight: false,
      matchedBox: false,
      matchedSignBox: false
    };
    if (!entry) return emptyResult;

    const opts = options || {};
    const continuation = opts.continuation || entry.continuation ||
      (entry.prevPageSection ? "top" : entry.nextPageSection ? "bottom" : null);
    const styles = (textContent && textContent.styles) ? textContent.styles : null;
    const { spans, combinedLower } = buildTextStream(textContent);

    let boxScrollY = null;
    let sectionScrollY = null;
    let highlightScrollY = null;
    let matchedSection = false;
    let matchedHighlight = false;
    let matchedBox = false;
    let matchedSignBox = false;

    const innerSignBoxes = collectInnerSignBoxes(entry);
    const hasStandaloneBox = Array.isArray(entry.box) && entry.box.length === 4;
    const suppressTextHighlight = Boolean(hasStandaloneBox || entry.boxOnly);

    // -----------------------------------------------------------------------
    // LAYER 1: Outer Section Frame (entry.section + optional sectionUnionBox)
    // -----------------------------------------------------------------------
    let sectionCharStart = 0;
    let boxL = Infinity;
    let boxT = Infinity;
    let boxR = -Infinity;
    let boxB = -Infinity;
    let hasSectionBounds = false;

    if (Array.isArray(entry.section) && entry.section.length >= 1 && entry.section[0]) {
      const secRange = findRange(combinedLower, entry.section[0], entry.section[1] || "", 0);
      if (secRange) {
        sectionCharStart = secRange.hitStart;
        let minL = Infinity;
        let minT = Infinity;
        let maxR = -Infinity;
        let maxB = -Infinity;
        let count = 0;

        for (let s = 0; s < spans.length; s++) {
          const sp = spans[s];
          if (sp.end <= secRange.hitStart || sp.start >= secRange.hitEnd) continue;
          const localS = sp.pieceOffset + Math.max(0, secRange.hitStart - sp.start);
          const localE = sp.pieceOffset + Math.min(sp.end - sp.start, secRange.hitEnd - sp.start);
          if (!sp.piece.slice(localS, localE).trim()) continue;

          const b = itemBox(sp.item, viewport);
          if (b.left < minL) minL = b.left;
          if (b.top < minT) minT = b.top;
          if (b.right > maxR) maxR = b.right;
          if (b.bottom > maxB) maxB = b.bottom;
          count++;
        }

        if (count > 0 && isFinite(minL)) {
          boxL = Math.max(0, minL - 8);
          boxT = Math.max(0, minT - 6);
          boxR = Math.min(viewport.width, maxR + 8);
          boxB = Math.min(viewport.height, maxB + 6);
          hasSectionBounds = true;
        }
      }
    }

    // Union with explicit entry.sectionUnionBox = [x, y, w, h] if provided
    if (Array.isArray(entry.sectionUnionBox) && entry.sectionUnionBox.length === 4) {
      const [ux, uy, uw, uh] = entry.sectionUnionBox;
      const uL = Math.max(0, ux * viewport.width - 4);
      const uT = Math.max(0, uy * viewport.height - 4);
      const uR = Math.min(viewport.width, (ux + uw) * viewport.width + 4);
      const uB = Math.min(viewport.height, (uy + uh) * viewport.height + 4);
      boxL = Math.min(boxL, uL);
      boxT = Math.min(boxT, uT);
      boxR = Math.max(boxR, uR);
      boxB = Math.max(boxB, uB);
      hasSectionBounds = true;
    }

    // Also ensure outer section box cleanly encloses any inner signBox with breathing room
    if (hasSectionBounds && innerSignBoxes.length > 0) {
      for (let i = 0; i < innerSignBoxes.length; i++) {
        const [sx, sy, sw, sh] = innerSignBoxes[i];
        const sL = Math.max(0, sx * viewport.width - 6);
        const sT = Math.max(0, sy * viewport.height - 6);
        const sR = Math.min(viewport.width, (sx + sw) * viewport.width + 6);
        const sB = Math.min(viewport.height, (sy + sh) * viewport.height + 6);
        boxL = Math.min(boxL, sL);
        boxT = Math.min(boxT, sT);
        boxR = Math.max(boxR, sR);
        boxB = Math.max(boxB, sB);
      }
    }

    if (hasSectionBounds && isFinite(boxL) && boxR > boxL && boxB > boxT) {
      const secEl = document.createElement("div");
      secEl.className = "pdf-section-box";
      if (continuation === "bottom") {
        secEl.classList.add("pdf-section-box--cont-bottom");
      } else if (continuation === "top") {
        secEl.classList.add("pdf-section-box--cont-top");
      }
      secEl.style.left = `${boxL}px`;
      secEl.style.top = `${boxT}px`;
      secEl.style.width = `${boxR - boxL}px`;
      secEl.style.height = `${boxB - boxT}px`;
      overlayEl.appendChild(secEl);

      sectionScrollY = boxT;
      matchedSection = true;
    }

    // -----------------------------------------------------------------------
    // LAYER 2: Inner Exact Character-Level Yellow Marker (entry.highlight)
    // -----------------------------------------------------------------------
    if (entry.highlight && !suppressTextHighlight) {
      // Search inside the section first if we matched a section; fallback to start of page
      let hlRange = findRange(combinedLower, entry.highlight, entry.highlightEnd || "", sectionCharStart);
      if (!hlRange && sectionCharStart > 0) {
        hlRange = findRange(combinedLower, entry.highlight, entry.highlightEnd || "", 0);
      }

      if (hlRange) {
        const lineRects = [];
        for (let s = 0; s < spans.length; s++) {
          const sp = spans[s];
          if (sp.end <= hlRange.hitStart || sp.start >= hlRange.hitEnd) continue;
          const trimmedStr = sp.item.str.trim();
          if (!trimmedStr) continue;
          // Skip standalone bullet/list markers so multi-bullet highlights keep a clean aligned left edge
          if (/^[•—\-–]$|^\d+\.$/.test(trimmedStr)) continue;

          const b = itemBox(sp.item, viewport);
          const localStart = sp.pieceOffset + Math.max(0, hlRange.hitStart - sp.start);
          const localEnd = sp.pieceOffset + Math.min(sp.end - sp.start, hlRange.hitEnd - sp.start);

          const slice = measureSliceBounds(sp.piece, localStart, localEnd, b, sp.item, styles);
          if (!slice) continue;

          const lineTol = Math.max(4, b.fontHeight * 0.45);
          const maxColGap = Math.max(36, b.fontHeight * 3.2);
          const existing = lineRects.find((r) =>
            Math.abs(r.baselineY - b.baselineY) < lineTol &&
            slice.left <= r.right + maxColGap &&
            slice.right >= r.left - maxColGap
          );

          if (existing) {
            existing.left = Math.min(existing.left, slice.left);
            existing.right = Math.max(existing.right, slice.right);
            existing.top = Math.min(existing.top, b.top);
            existing.bottom = Math.max(existing.bottom, b.bottom);
          } else {
            lineRects.push({
              left: slice.left,
              right: slice.right,
              top: b.top,
              bottom: b.bottom,
              baselineY: b.baselineY,
              fontHeight: b.fontHeight
            });
          }
        }

        // Merge any same-line fragments that became adjacent after out-of-order spans
        lineRects.sort((a, b) => (a.top - b.top) || (a.left - b.left));
        const merged = [];
        for (let i = 0; i < lineRects.length; i++) {
          const cur = lineRects[i];
          const prev = merged.length ? merged[merged.length - 1] : null;
          const lineTol = Math.max(4, cur.fontHeight * 0.45);
          const maxColGap = Math.max(36, cur.fontHeight * 3.2);
          if (
            prev &&
            Math.abs(prev.baselineY - cur.baselineY) < lineTol &&
            cur.left <= prev.right + maxColGap
          ) {
            prev.left = Math.min(prev.left, cur.left);
            prev.right = Math.max(prev.right, cur.right);
            prev.top = Math.min(prev.top, cur.top);
            prev.bottom = Math.max(prev.bottom, cur.bottom);
          } else {
            merged.push(cur);
          }
        }

        // Sort top ascending and clamp bottom so consecutive lines NEVER overlap (1px breathing gap)
        merged.sort((a, b) => (a.top - b.top) || (a.left - b.left));
        for (let i = 0; i < merged.length - 1; i++) {
          const r = merged[i];
          for (let j = i + 1; j < merged.length; j++) {
            const next = merged[j];
            const horizOverlap = r.left < next.right + 2 && r.right > next.left - 2;
            if (horizOverlap && next.top > r.top + 1) {
              r.bottom = Math.min(r.bottom, next.top - 1);
              break;
            }
          }
          if (r.bottom < r.top + 2) {
            r.bottom = r.top + 2;
          }
        }

        for (let i = 0; i < merged.length; i++) {
          const r = merged[i];
          const markEl = document.createElement("div");
          markEl.className = "pdf-text-mark";
          markEl.style.left = `${Math.max(0, r.left - 1)}px`;
          markEl.style.top = `${Math.max(0, r.top)}px`;
          markEl.style.width = `${(r.right - r.left) + 2}px`;
          markEl.style.height = `${Math.max(2, r.bottom - r.top)}px`;
          overlayEl.appendChild(markEl);
        }

        if (merged.length > 0) {
          highlightScrollY = merged[0].top;
          matchedHighlight = true;
        }
      }
    }

    // -----------------------------------------------------------------------
    // LAYER 3: Standalone Sign / Illustration Hollow Callout Box (entry.box)
    // -----------------------------------------------------------------------
    if (hasStandaloneBox) {
      const [bx, by, bw, bh] = entry.box;
      const px = bx * viewport.width;
      const py = by * viewport.height;
      const pw = bw * viewport.width;
      const ph = bh * viewport.height;

      const boxEl = document.createElement("div");
      boxEl.className = "pdf-sign-box";
      boxEl.style.left = `${px}px`;
      boxEl.style.top = `${py}px`;
      boxEl.style.width = `${pw}px`;
      boxEl.style.height = `${ph}px`;
      overlayEl.appendChild(boxEl);

      boxScrollY = py;
      matchedBox = true;
    }

    // -----------------------------------------------------------------------
    // LAYER 4: Inner Sign Box(es) inside a Section Frame (entry.signBox)
    //          + optional standalone diagramBox (does NOT expand outer section)
    // -----------------------------------------------------------------------
    const allDiagramBoxes = innerSignBoxes.slice();
    if (Array.isArray(entry.diagramBox) && entry.diagramBox.length === 4) {
      allDiagramBoxes.push(entry.diagramBox);
    }
    if (allDiagramBoxes.length > 0) {
      for (let i = 0; i < allDiagramBoxes.length; i++) {
        const [sx, sy, sw, sh] = allDiagramBoxes[i];
        const px = sx * viewport.width;
        const py = sy * viewport.height;
        const pw = sw * viewport.width;
        const ph = sh * viewport.height;

        const innerEl = document.createElement("div");
        innerEl.className = "pdf-inner-sign-box";
        innerEl.style.left = `${px}px`;
        innerEl.style.top = `${py}px`;
        innerEl.style.width = `${pw}px`;
        innerEl.style.height = `${ph}px`;
        overlayEl.appendChild(innerEl);
      }
      matchedSignBox = true;
    }

    // Pick the clearest scroll anchor:
    // - Standalone sign box -> box top
    // - Highlighted text -> highlight top (or section top if close above on same single page)
    // - Section only -> section top
    let scrollY = null;
    if (matchedBox) {
      scrollY = boxScrollY;
    } else if (matchedHighlight) {
      if (
        matchedSection &&
        continuation !== "top" &&
        highlightScrollY - sectionScrollY >= 0 &&
        highlightScrollY - sectionScrollY < viewport.height * 0.28
      ) {
        scrollY = sectionScrollY;
      } else {
        scrollY = highlightScrollY;
      }
    } else if (matchedSection) {
      scrollY = sectionScrollY;
    } else if (matchedSignBox) {
      scrollY = innerSignBoxes[0][1] * viewport.height;
    }

    return {
      scrollY,
      highlightScrollY,
      sectionScrollY,
      matchedSection,
      matchedHighlight,
      matchedBox,
      matchedSignBox
    };
  }

  window.DMVHighlightEngine = {
    engineSpec: "dl600-mlh-2.4.719",
    normalizeForSearch,
    renderHighlights
  };
})();
