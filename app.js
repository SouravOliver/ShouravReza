const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const viewer = document.querySelector('.viewer');
const frame = document.querySelector('.document-frame');
const title = document.querySelector('.viewer-title');
const zoomLabel = document.querySelector('.zoom-level');
const viewerStatus = document.querySelector('.viewer-foot span:first-child');
let zoom = 1;
function updateZoom() {
  frame.style.transform = `scale(${zoom})`;
  zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
}
document.querySelectorAll('.document-card').forEach(card => card.addEventListener('click', () => {
  title.textContent = card.dataset.title;
  viewerStatus.textContent = card.dataset.placeholder !== 'false'
    ? 'LOCAL DOCUMENT PREVIEW'
    : card.dataset.kind === 'image'
      ? 'IMAGE FILE · PROVIDED'
      : 'CERTIFICATE DOCUMENT · PROVIDED FILE';
  zoom = 1;
  updateZoom();
  frame.replaceChildren();
  if (card.dataset.kind === 'image') {
    const image = document.createElement('img');
    image.src = card.dataset.document;
    image.alt = card.dataset.title + ' certificate image';
    frame.append(image);
  } else {
    const pdf = document.createElement('iframe');
    pdf.src = card.dataset.document;
    pdf.title = card.dataset.title + ' PDF preview';
    frame.append(pdf);
  }
  viewer.showModal();
}));
document.querySelector('.zoom-in').addEventListener('click', () => { zoom = Math.min(2.5, zoom + .15); updateZoom(); });
document.querySelector('.zoom-out').addEventListener('click', () => { zoom = Math.max(.5, zoom - .15); updateZoom(); });
document.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
document.querySelector('.fullscreen').addEventListener('click', async () => {
  try {
    if (!document.fullscreenElement) await viewer.requestFullscreen();
    else await document.exitFullscreen();
  } catch { /* Full-screen is optional when restricted by the browser. */ }
});
document.addEventListener('keydown', event => { if (event.key === 'Escape' && viewer.open) viewer.close(); });
