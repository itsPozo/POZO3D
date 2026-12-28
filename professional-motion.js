/* POZO3D V15.3 — silent, local previews on professional cards only. */
(() => {
  'use strict';
  const home = document.body.classList.contains('home-page');
  const archive = document.body.dataset.gallery === 'professional';
  const grid = document.getElementById('projects');
  if ((!home && !archive) || !grid || !window.IntersectionObserver || !window.MutationObserver) return;

  // Explicit public-project allowlist: never point at a protected breakdown.
  // Add a matching silent MP4 under media/project-previews/ for future previews.
  const previewIds = new Set(['BavPq9', 'EYzZmq', 'QxWeqr', 'o09yaL', 'V8BbAR', 'WXoO8J', 'Ze8x20', 'aon4rJ', 'XgY5Nl']);
  const storageKey = 'pozo3d-previews-paused';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine)');
  const connection = navigator.connection;
  const dialog = document.getElementById('detail');
  const states = new Map();
  let active = null;
  let paused = false;
  try { paused = sessionStorage.getItem(storageKey) === '1'; } catch (_) {}

  const controls = document.createElement('div');
  controls.className = 'motion-preview-controls';
  controls.hidden = true;
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'motion-preview-toggle';
  controls.append(toggle);
  grid.before(controls);

  const supported = () => desktop.matches && !reduced.matches && !connection?.saveData;
  const allowed = () => supported() && !paused && !document.hidden && !dialog?.open;
  const eligible = s => !s.failed && !s.finished && s.card.isConnected && s.ratio >= 0.25;
  const updateControls = () => {
    controls.hidden = !supported() || ![...states.values()].some(s => !s.failed);
    toggle.textContent = paused ? 'Play previews' : 'Pause previews';
    toggle.setAttribute('aria-label', paused ? 'Enable professional motion previews' : 'Pause professional motion previews');
  };

  function stop() {
    const s = active;
    if (!s) return;
    active = null;
    s.run += 1;
    s.card.classList.remove('is-motion-playing');
    if (s.video) {
      s.video.pause();
      try { s.video.currentTime = 0; } catch (_) {}
    }
  }

  function fail(s) {
    s.failed = true;
    if (active === s) stop();
    updateControls();
    choose();
  }

  function makeVideo(s) {
    const v = document.createElement('video');
    v.className = 'motion-preview-video';
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    v.loop = home;
    v.preload = 'none';
    v.tabIndex = -1;
    v.setAttribute('aria-hidden', 'true');
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.addEventListener('playing', () => {
      if (active === s && allowed() && eligible(s) && (home || s.hover || s.focus)) {
        s.card.classList.add('is-motion-playing');
      } else {
        v.pause();
      }
    });
    v.addEventListener('pause', () => s.card.classList.remove('is-motion-playing'));
    v.addEventListener('ended', () => {
      // Archive previews play once per hover/focus; homepage previews loop.
      s.finished = true;
      if (active === s) stop();
      choose();
    });
    v.addEventListener('error', () => fail(s));
    s.video = v;
    s.thumb.append(v);
    v.src = 'media/project-previews/' + encodeURIComponent(s.id) + '.mp4' + (s.id === 'Ze8x20' ? '?v=15.3' : '');
    return v;
  }

  function start(s) {
    if (active === s) return;
    stop();
    if (!s || !allowed() || !eligible(s)) return;
    active = s;
    const run = ++s.run;
    const v = s.video || makeVideo(s);
    v.muted = true;
    try {
      Promise.resolve(v.play()).catch(() => {
        // An interrupted play can reject after the next card has started.
        if (active === s && run === s.run) fail(s);
      });
    } catch (_) { if (active === s && run === s.run) fail(s); }
  }

  function choose() {
    if (!allowed()) { stop(); return; }
    let candidates = [...states.values()].filter(eligible);
    if (!home) candidates = candidates.filter(s => s.hover || s.focus);
    // One video at a time, preferring an intentional hover/focus, then visibility.
    candidates.sort((a, b) =>
      Number(b.hover || b.focus) - Number(a.hover || a.focus) ||
      b.ratio - a.ratio);
    const next = candidates[0] || null;
    if (next !== active) start(next);
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const s = states.get(entry.target);
      if (!s) continue;
      s.ratio = entry.isIntersecting ? entry.intersectionRatio : 0;
    }
    choose();
  }, { threshold: [0, 0.25, 0.40, 0.55, 0.70, 0.85, 1] });

  function syncCards() {
    for (const [card, s] of states) {
      if (grid.contains(card)) continue;
      if (active === s) stop();
      observer.unobserve(card);
      states.delete(card);
    }
    for (const card of grid.querySelectorAll('a.project')) {
      if (states.has(card)) continue;
      let id = card.dataset.projectId;
      if (!id) {
        try { id = new URL(card.href, location.href).searchParams.get('id'); }
        catch (_) { continue; }
      }
      const thumb = card.querySelector('.thumb');
      if (!previewIds.has(id) || !thumb || card.querySelector('.project-lock')) continue;
      const state = {card, thumb, id, ratio: 0, hover: false, focus: false,
                     failed: false, finished: false, video: null, run: 0};
      states.set(card, state);
      card.addEventListener('pointerenter', e => {
        if (e.pointerType === 'touch') return;
        state.hover = true;
        state.finished = false;
        choose();
      });
      card.addEventListener('pointerleave', () => {
        state.hover = false;
        if (!state.focus) state.finished = false;
        choose();
      });
      card.addEventListener('focusin', () => {
        state.focus = card.matches(':focus-visible');
        if (state.focus) {
          state.finished = false;
          choose();
        }
      });
      card.addEventListener('focusout', () => {
        state.focus = false;
        if (!state.hover) state.finished = false;
        choose();
      });
      observer.observe(card);
    }
    updateControls();
    choose();
  }

  toggle.addEventListener('click', () => {
    paused = !paused;
    try { sessionStorage.setItem(storageKey, paused ? '1' : '0'); } catch (_) {}
    updateControls();
    choose();
  });

  function preferencesChanged() { updateControls(); choose(); }
  for (const query of [desktop, reduced]) {
    if (query.addEventListener) query.addEventListener('change', preferencesChanged);
    else query.addListener(preferencesChanged);
  }
  connection?.addEventListener?.('change', preferencesChanged);
  document.addEventListener('visibilitychange', choose);
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', choose);
  if (dialog) new MutationObserver(choose).observe(dialog, {attributes:true, attributeFilter:['open']});
  new MutationObserver(syncCards).observe(grid, {childList:true});
  syncCards();
})();
