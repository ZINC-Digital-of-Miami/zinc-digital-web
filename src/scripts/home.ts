// The project and service links remain in normal document flow.
export function initHome() {
  const band = document.querySelector<HTMLElement>('.zn-editorial .services');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (!band || reduce.matches) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    const {top, height} = band.getBoundingClientRect();
    if (top > innerHeight || top + height < 0) return;
    const progress = (innerHeight - top) / (innerHeight + height);
    band.style.setProperty('--stripe-shift', (progress * 60 - 30).toFixed(1) + 'px');
    band.style.setProperty('--seal-shift', (progress * 18 - 9).toFixed(1) + 'px');
  };
  const request = () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  update();
}
