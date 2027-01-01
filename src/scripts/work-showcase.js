// The Work page only. Static case links stay useful without this module.
const root = document.getElementById('work-showcase');
const choices = [...root.querySelectorAll('[data-choice]')];
const stories = [...root.querySelectorAll('[data-story]')];
const shots = [...root.querySelectorAll('[data-shot]')];
const pause = root.querySelector('[data-pause]');
const cta = root.querySelector('.wk-case');
const device = root.querySelector('.wk-device');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
// Arrows accumulate rapid manual steps, but autoplay only counts once it is visible.
let manualTarget = 0;
let selectionVersion = 0;
let paused = motion.matches;
let inView = true;
let hovering = false;
let timer;
let origin;

function suspended() {
  return paused || !inView || hovering || document.hidden;
}

function syncPlayback() {
  root.toggleAttribute('data-still', paused);
  pause.setAttribute('aria-label', paused ? 'Play rotation' : 'Pause rotation');
  root.querySelector('.wk-stories').setAttribute('aria-live', paused ? 'polite' : 'off');
  if (suspended()) {
    // A finished timer may still be waiting for a delayed pair to decode.
    // On resume, give the visible project a full interval.
    if (timer?.playState === 'finished') {
      timer.cancel();
      timer = undefined;
      selectionVersion++;
    }
    timer?.pause();
    return;
  }
  if (!timer) {
    // Use one clock for progress and advancing. A visitor can explicitly
    // opt into rotation while still keeping reduced-motion transitions off.
    const meter = choices[current].querySelector('.wk-meter span');
    const frames = motion.matches
      ? [{ opacity: 1 }, { opacity: 1 }]
      : [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }];
    timer = meter.animate(frames, { duration: 9000, fill: 'both' });
    timer.onfinish = (event) => {
      if (event.target === timer && !suspended()) select(current + 1, false);
    };
  } else if (timer.playState === 'paused') {
    timer.play();
  }
}

function revealScreens() {
  for (const shot of shots) shot.hidden = false;
}

async function select(index, manual = true) {
  const next = (index + choices.length) % choices.length;
  if (manual) {
    paused = true;
    syncPlayback();
    manualTarget = next;
  }
  const version = ++selectionVersion;
  if (next === current) return;

  // Keep the previous pair visible until the incoming monitor and phone
  // are ready. A newer click or swipe wins even on a slow connection.
  revealScreens();
  const pair = shots.filter((shot) => Number(shot.dataset.shot) === next);
  const images = pair.map((shot) => shot.querySelector('img'));
  for (const image of images) image.loading = 'eager';
  await Promise.allSettled(images.map((image) => image.decode()));
  if (version !== selectionVersion || (!manual && suspended()) || current === next) return;
  if (images.some((image) => !image.naturalWidth)) {
    // A broken asset must never replace a working screen or change its case link.
    manualTarget = current;
    paused = true;
    syncPlayback();
    return;
  }

  timer?.cancel();
  timer = undefined;
  current = next;
  manualTarget = next;
  root.dataset.at = String(next);
  const { name, path, description } = choices[next].dataset;
  choices.forEach((button, i) => button.setAttribute('aria-pressed', String(i === next)));
  stories.forEach((story, i) => {
    story.setAttribute('aria-hidden', String(i !== next));
    story.inert = i !== next;
  });
  shots.forEach((shot) => shot.classList.toggle('on', pair.includes(shot)));
  device.setAttribute('aria-label', description);
  cta.href = path;
  cta.setAttribute('aria-label', 'View case study for ' + name);
  syncPlayback();
}

choices.forEach((button, index) => button.addEventListener('click', () => select(index)));
root.querySelector('[data-back]').addEventListener('click', () => select(manualTarget - 1));
root.querySelector('[data-next]').addEventListener('click', () => select(manualTarget + 1));
pause.addEventListener('click', () => {
  paused = !paused;
  syncPlayback();
});
root.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const moves = {
    ArrowLeft: manualTarget - 1,
    ArrowRight: manualTarget + 1,
    Home: 0,
    End: choices.length - 1,
  };
  if (!Object.hasOwn(moves, event.key)) return;
  event.preventDefault();
  select(moves[event.key]);
  if (event.target.closest('[data-choice]')) choices[manualTarget].focus({ preventScroll: true });
});
root.addEventListener('focusin', (event) => {
  if (event.target !== pause && event.target.matches(':focus-visible')) {
    paused = true;
    syncPlayback();
  }
});
cta.addEventListener('pointerenter', () => {
  hovering = true;
  syncPlayback();
});
cta.addEventListener('pointerleave', () => {
  hovering = false;
  syncPlayback();
});
root.querySelector('.wk-stage').addEventListener(
  'touchstart',
  (event) => {
    origin = event.touches.length === 1 ? event.touches[0] : null;
  },
  { passive: true },
);
root.addEventListener(
  'touchcancel',
  () => {
    origin = null;
  },
  { passive: true },
);
root.addEventListener(
  'touchend',
  (event) => {
    if (!origin) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - origin.clientX;
    const dy = touch.clientY - origin.clientY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.55)
      select(manualTarget + (dx < 0 ? 1 : -1));
    origin = null;
  },
  { passive: true },
);

motion.addEventListener('change', () => {
  if (motion.matches) paused = true;
  timer?.cancel();
  timer = undefined;
  syncPlayback();
});
document.addEventListener('visibilitychange', syncPlayback);
new IntersectionObserver(
  ([entry]) => {
    inView = entry.isIntersecting && entry.intersectionRatio >= 0.15;
    syncPlayback();
  },
  { threshold: 0.15 },
).observe(root);

root.querySelector('.wk-reel').hidden = false;
syncPlayback();
// Defer the inactive device pairs until after the lead images paint.
if (document.readyState === 'complete') revealScreens();
else window.addEventListener('load', revealScreens, { once: true });
