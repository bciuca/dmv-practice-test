# California DMV Class C Knowledge Test Simulator

## [Unofficial California DMV practice test](https://bcbc.dev/dmv/)

Unofficial California Class C driver's license knowledge test simulator modeled after the DMV touchscreen kiosk and paper exam formats. The questions draw on the [California Driver's Handbook](assets/california-driver-handbook.pdf), DL 600 (rev 6.2025), and the [California DMV sample knowledge tests](https://www.dmv.ca.gov/portal/driver-education-and-safety/educational-materials/sample-driver-license-dl-knowledge-tests/).

> **Disclaimer:** This is an **unofficial study tool** and is not affiliated with, endorsed by, or sponsored by the California Department of Motor Vehicles (DMV) or the State of California.

![California DMV practice test home screen showing exam types, kiosk and paper formats, and practice settings](assets/screenshot.png)

## Features

- **Touchscreen Kiosk Mode:** 3 choices (`A`, `B`, `C`), confirm-before-advance, up to 3 skips with review pass, early pass/fail cutoffs, text size controls, and optional Web Speech audio read-aloud.
- **Exam Presets:** Minor Permit (46 questions, 38 to pass), Adult Permit/License (36 questions, 30 to pass), Road Signs & Curbs Drill (25 questions), DMV Sample Questions (40 drawn from a pool of 51, including adaptations), and a Missed Questions study deck.
- **Printable Paper Exam Mode:** Interactive or print-ready exam sheet with optional answer key.
- **Built-in Handbook Viewer:** Jump directly from any question to the corresponding page in the bundled California Driver's Handbook (DL 600) with section framing and exact-sentence highlighting powered by PDF.js.
- **Privacy and local progress** — Your answers and practice results stay in this browser. Select **Reset Saved History** to clear your results and any unfinished test. [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/) measures site traffic and performance without tracking cookies. GitHub Pages [logs visitor IP addresses](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection) for security.

## License

I built this as a free educational tool for anyone preparing for their California DMV knowledge test.

You're welcome to use, share, and improve it for non-commercial purposes under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).

**Commercial use requires separate written permission.** This includes driving schools, paid test-prep services, ad-supported websites, and businesses offering the simulator for free to attract customers.

If you'd like to use this project commercially, open an issue in this repo and tag me.

See [LICENSE](LICENSE) and [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) for details.

### Third-Party Content & Attribution

- **California Driver's Handbook & Extracted Diagrams** (`assets/california-driver-handbook.pdf`, `assets/diagrams/*.png`, and verbatim handbook excerpts in `js/handbook-map.js`):
  > California Driver's Handbook, California Department of Motor Vehicles, licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
  Non-commercial educational use only; commercial use is prohibited without prior written permission from the California DMV.
- **Sample questions** draw on California DMV sample tests. See the [DMV website's ownership terms](https://www.dmv.ca.gov/portal/conditions-of-use/) and [third-party notices](THIRD_PARTY_LICENSES.md).
- **Mozilla PDF.js 6.5.438** (`assets/pdfjs/`): Copyright 2024 Mozilla Foundation, licensed under [Apache-2.0](assets/pdfjs/LICENSE). The bundled image and color components have separate notices.
- **Traffic Sign SVGs** (`assets/signs/`): U.S. FHWA / MUTCD public-domain designs.

See [`THIRD_PARTY_LICENSES.md`](THIRD_PARTY_LICENSES.md) for the complete file-by-file breakdown.
