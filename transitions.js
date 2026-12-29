// Shared by the reader and the editor's draft preview.
function renderScene(paragraph, graph, from, to) {
  if (from !== null) {
    const text = graph[from].edges[to]?.trim();
    const marker = document.createElement('button');
    marker.type = 'button';
    marker.className = 'transition';
    marker.innerHTML = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="8.5"/><path d="M5.5 10h9m-4-4 4 4-4 4"/></svg>';
    const label = from + ' → ' + to + (text ? '' : ' · No transition text');
    marker.setAttribute('aria-label', label);
    marker.setAttribute('aria-expanded', 'false');
    marker.onpointerenter = e => {
      if (e.pointerType === 'mouse') showTransition(marker);
    };
    marker.onpointerleave = e => {
      if (e.pointerType === 'mouse' && document.activeElement !== marker) hideTransition(marker);
    };
    marker.onfocus = () => showTransition(marker);
    marker.onblur = () => hideTransition(marker);
    marker.onclick = () => {
      if (marker.dataset.pinned) hideTransition(marker);
      else {
        showTransition(marker);
        marker.dataset.pinned = 'true';
      }
    };
    paragraph.append(marker);
    if (text) {
      const span = document.createElement('span');
      span.className = 'transition-text';
      span.textContent = text;
      paragraph.append(span, ' ');
    }
  }
  paragraph.append(graph[to].text);
}

let activeTransition = null;
function hideTransition(marker) {
  if (!marker || marker !== activeTransition) return;
  marker.setAttribute('aria-expanded', 'false');
  delete marker.dataset.pinned;
  activeTransition = null;
}
function showTransition(marker) {
  if (activeTransition === marker) return;
  hideTransition(activeTransition);
  marker.classList.toggle('below', marker.getBoundingClientRect().top < 76);
  marker.setAttribute('aria-expanded', 'true');
  activeTransition = marker;
}
document.addEventListener('pointerdown', e => {
  if (!activeTransition?.contains(e.target)) hideTransition(activeTransition);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') hideTransition(activeTransition);
});
