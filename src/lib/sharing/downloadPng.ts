export function downloadPng(blob: Blob, name: string) {
  const sanitizedName = name
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .replace(/\s+/g, '-')
    .trim();
  const filename = `HH-Goa-2026-${sanitizedName || 'Builder-ID'}.png`;

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();

  // Cleanup
  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 100);
}

export function downloadFromDataUrl(dataUrl: string, name: string) {
  fetch(dataUrl)
    .then(res => res.blob())
    .then(blob => downloadPng(blob, name))
    .catch(() => {
      // Fallback: open in new tab
      const w = window.open();
      if (w) {
        w.document.write(`<img src="${dataUrl}" />`);
      }
    });
}
