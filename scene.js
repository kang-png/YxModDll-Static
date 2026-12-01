'use strict';
(() => {
  const hero = document.getElementById('home');
  const control = document.getElementById('motion-control');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = false;
  let visible = true;
  let frame = 0;
  try { paused = localStorage.getItem('yxmod-scene') === 'off'; } catch (_) { /* Storage is optional. */ }

  function update() {
    frame = 0;
    if (!visible || paused || reduced.matches) return;
    const {top, height} = hero.getBoundingClientRect();
    const travel = Math.max(0, Math.min(1, -top / height));
    hero.style.setProperty('--travel', travel.toFixed(4));
  }
  function queue() {
    if (visible && !paused && !reduced.matches && !frame) frame = requestAnimationFrame(update);
  }
  function apply() {
    control.hidden = reduced.matches;
    control.setAttribute('aria-pressed', String(!paused && !reduced.matches));
    if (!paused && !reduced.matches) { queue(); return; }
    cancelAnimationFrame(frame);
    frame = 0;
    hero.style.removeProperty('--travel');
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) queue();
    }).observe(hero);
  }
  window.addEventListener('scroll', queue, {passive: true});
  window.addEventListener('resize', queue);
  reduced.addEventListener('change', apply);
  control.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem('yxmod-scene', paused ? 'off' : 'on'); } catch (_) { /* Storage is optional. */ }
    apply();
  });
  apply();
})();
