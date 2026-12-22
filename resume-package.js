(async () => {
  const status = document.getElementById('pdfStatus');
  try {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    // isEvalSupported:false mitigates CVE-2024-4367 in this pdf.js version
    const pdf = await pdfjsLib.getDocument({ url: 'Dhruv_Kapoor_Resume_Cybersec.pdf', isEvalSupported: false }).promise;
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({ scale: 2 });
    const canvas = document.getElementById('pdfCanvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
    status.remove();
  } catch {
    status.textContent = 'Preview unavailable. Use the download links above.';
  }
})();
