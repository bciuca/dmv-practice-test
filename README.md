# California DMV Class C Knowledge Test Simulator

Unofficial California Class C driver's license knowledge test simulator modeled after the DMV touchscreen kiosk and paper exam formats. The questions draw on the [California Driver's Handbook](assets/california-driver-handbook.pdf), DL 600 (rev 6.2025), and the [California DMV sample knowledge tests](https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/).

> **Disclaimer:** This is an **unofficial study tool** and is not affiliated with, endorsed by, or sponsored by the California Department of Motor Vehicles (DMV) or the State of California. Provided for non-commercial educational use under the public license track.

## Features

- **Touchscreen Kiosk Mode:** 3 choices (`A`, `B`, `C`), confirm-before-advance, up to 3 skips with review pass, early pass/fail cutoffs, text size controls, and optional Web Speech audio read-aloud.
- **Exam Presets:** Minor Permit (46 questions, 38 to pass), Adult Permit/License (36 questions, 30 to pass), Road Signs & Curbs Drill (25 questions), DMV Sample Questions (40 drawn from a pool of 51, including adaptations), and a Missed Questions study deck.
- **Printable Paper Exam Mode:** Interactive or print-ready exam sheet with optional answer key.
- **Built-in Handbook Viewer:** Jump directly from any question to the corresponding page in the bundled California Driver's Handbook (DL 600) with section framing and exact-sentence highlighting powered by PDF.js.
- **Privacy and local progress** — Your answers and practice results stay in this browser. This educational tool uses no analytics or tracking cookies. To clear your results and any unfinished test, select **Reset Saved History**. GitHub Pages logs visitor IP addresses for security.

## License & Commercial Licensing

This project's original code (`index.html`, `styles.css`, `js/*.js`) is **dual-licensed**:

1. **Non-Commercial Use (Free) — `CC BY-NC-SA 4.0`:**
   Free for personal study, students, and strictly non-commercial educational use under [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-nc-sa/4.0/) (see [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE)). Attribution to `bciuca` is required, derivatives must use the same license, and **all commercial use is prohibited** (including driving schools, paid test-prep sites, ad-monetized clones, or free lead-generation tools run by for-profit businesses).

2. **Commercial Licensing (Paid):**
   Driving schools, instructors, commercial websites, and businesses wishing to host, white-label, or integrate this software must obtain a separate paid commercial license from `@bciuca`.
   *Note:* Commercial licenses cover only original code and original content authored by `bciuca`; commercial deployments must omit or replace bundled California DMV `CC BY-NC 4.0` assets unless separately cleared with the California DMV.

### Third-Party Content & Attribution

- **California Driver's Handbook & Extracted Diagrams** (`assets/california-driver-handbook.pdf`, `assets/diagrams/*.png`, and verbatim handbook excerpts in `js/handbook-map.js`):
  > California Driver's Handbook, California Department of Motor Vehicles, licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
  Non-commercial educational use only; commercial use is prohibited without prior written permission from the California DMV.
- **Sample questions** draw on California DMV sample tests. See the [DMV website's ownership terms](https://www.dmv.ca.gov/portal/conditions-of-use/) and [third-party notices](THIRD_PARTY_LICENSES.md).
- **Mozilla PDF.js 6.5.438** (`assets/pdfjs/`): Copyright 2024 Mozilla Foundation, licensed under [Apache-2.0](assets/pdfjs/LICENSE). The bundled image and color components have separate notices.
- **Traffic Sign SVGs** (`assets/signs/`): U.S. FHWA / MUTCD public-domain designs.

See [`THIRD_PARTY_LICENSES.md`](THIRD_PARTY_LICENSES.md) for the complete file-by-file breakdown.
