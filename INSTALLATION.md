# Installation to Run Locally

No build or dependency installation is required. Serve the folder over HTTP so the browser can load the bundled PDF.js modules and handbook.

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8000> in your browser.
