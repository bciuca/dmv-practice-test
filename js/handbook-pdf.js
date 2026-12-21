// Copyright (c) 2026 bciuca
// SPDX-License-Identifier: CC-BY-NC-SA-4.0 OR LicenseRef-Commercial

// Both handbook views use the same local PDF, worker and image decoders.
window.DMVHandbookPDF = (() => {
  const url = "assets/california-driver-handbook.pdf";
  let pending;

  async function open() {
    const pdfjs = await import("../assets/pdfjs/pdf.min.mjs");
    pdfjs.GlobalWorkerOptions.workerSrc = "assets/pdfjs/pdf.worker.min.mjs";
    return pdfjs.getDocument({
      url,
      iccUrl: new URL("assets/pdfjs/iccs/", document.baseURI).href,
      wasmUrl: new URL("assets/pdfjs/wasm/", document.baseURI).href,
      useWorkerFetch: true
    }).promise;
  }

  function load() {
    pending ??= open().catch(error => {
      pending = null;
      throw error;
    });
    return pending;
  }

  return { url, load };
})();
