# Third-Party Licenses & Content Carve-Outs

The original application source code in this repository (`index.html`, `styles.css`, and `js/*.js`, excluding third-party excerpts noted below) is dual-licensed under **CC BY-NC-SA 4.0** (for non-commercial use) or a **separate paid commercial license** from `bciuca` (see [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE)).

Bundled third-party libraries and reference materials retain their own licenses and are **not** relicensed by the root `LICENSE`.

---

## 1. California Driver's Handbook, DL 600 (rev 6.2025), Extracted Diagrams, and Verbatim Excerpts

- **Scope:**
  - `assets/california-driver-handbook.pdf`
  - `assets/diagrams/*.png` (`center_left_turn_lane.png`, `colored_curbs.png`, `crosshatched_parking.png`, `disabled_parking.png`, `hand_signal_right.png`, `hand_signal_stop.png`)
  - Verbatim handbook highlight excerpts in `js/handbook-map.js`
- **Copyright:** © Copyright, Department of Motor Vehicles 2025
- **License:** Creative Commons Attribution-NonCommercial 4.0 International (**CC BY-NC 4.0**) — <https://creativecommons.org/licenses/by-nc/4.0/>
- **Required Attribution:**
  > California Driver's Handbook, California Department of Motor Vehicles, licensed under CC BY-NC 4.0.
- **Restriction:** Free to copy, distribute, and adapt for **non-commercial educational purposes** with attribution. **Commercial use is prohibited** without prior written permission from the California DMV. These materials are excluded from any commercial license of this application unless replaced or separately licensed from the California DMV.

### California DMV sample tests

The 37 entries marked `officialSample: true` in `js/questions.js` are adaptations of the DMV's four currently linked [online Class C sample tests](https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/), checked December 22, 2026. Each identifies its public sample URL. Other entries are handbook-based study questions; the flag does not indicate access to the live exam bank. Historically attributed samples without a current match are no longer included in the sample-only pool.

The **Ownership** section of the [DMV Conditions of Use](https://www.dmv.ca.gov/portal/conditions-of-use/) generally treats information on the site as public domain unless otherwise indicated. It makes exceptions for third-party content, branding and official marks. The sample tests reviewed did not specify a separate license. The handbook's CC BY-NC 4.0 notice applies to the handbook and its excerpts. This project's commercial license grants no rights to DMV source material.

---

## 2. Mozilla PDF.js 6.5.438

- **Scope:**
  - `assets/pdfjs/pdf.min.mjs`
  - `assets/pdfjs/pdf.worker.min.mjs`
- **Copyright:** Copyright 2024 Mozilla Foundation
- **License:** Apache License, Version 2.0 (full text in [`assets/pdfjs/LICENSE`](assets/pdfjs/LICENSE))
- **Source:** The browser compatibility build (`legacy/build`) from [pdfjs-dist 6.5.438](https://www.npmjs.com/package/pdfjs-dist/v/6.5.438).
- **JBIG2 image decoder and fallback** — [PDFium notices](assets/pdfjs/wasm/LICENSE_JBIG2) and [Mozilla wrapper](assets/pdfjs/wasm/LICENSE_PDFJS_JBIG2).
- **QCMS color management** — [QCMS license](assets/pdfjs/wasm/LICENSE_QCMS) and [wrapper license](assets/pdfjs/wasm/LICENSE_PDFJS_QCMS).
- **CMYK color profile** — [CC0 1.0](assets/pdfjs/iccs/LICENSE).

---

## 3. U.S. Traffic Sign Graphics (FHWA / MUTCD) & California Bear Flag Silhouette

- **Scope:**
  - `assets/signs/*.svg`
  - `assets/ca-bear-logo.svg` (grizzly bear silhouette derived from the 1911 California State Flag, CA Gov. Code § 420)
- **License:** Public Domain (FHWA/MUTCD works of the U.S. federal government under 17 U.S.C. § 105; 1911 California Bear Flag design in the public domain).
