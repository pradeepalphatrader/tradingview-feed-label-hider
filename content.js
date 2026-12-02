(() => {
  'use strict';
  const wanted = new Set(['get primary feed', 'indicative data']);
  const normalize = text => (text || '').replace(/[≈∼]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  let scheduled = false;
  function scan() {
    scheduled = false;
    // Match small, exact labels, never an entire chart/header or other data warning.
    for (const element of document.querySelectorAll('span, a, button, div')) {
      const label = normalize(element.textContent);
      const matches = wanted.has(label);
      const parentMatches = element.parentElement && wanted.has(normalize(element.parentElement.textContent));
      const hide = matches && !parentMatches && !element.querySelector('canvas, input, table');
      if (hide) {
        if (!element.hasAttribute('data-tv-feed-label-hidden')) element.setAttribute('data-tv-feed-label-hidden', 'true');
      } else if (element.hasAttribute('data-tv-feed-label-hidden')) {
        element.removeAttribute('data-tv-feed-label-hidden');
      }
    }
  }
  const observer = new MutationObserver(() => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(scan); }
  });
  observer.observe(document.documentElement, {childList:true, subtree:true, characterData:true});
  scan();
})();
