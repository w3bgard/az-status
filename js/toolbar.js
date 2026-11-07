// Keep filters below the persistent header, revealing them on any upward scroll.
export function initToolbar() {
  const toolbar = document.querySelector('.toolbar');
  const header = document.querySelector('.site-header');
  if (!toolbar || !header) return;

  const measureHeader = () => {
    document.documentElement.style.setProperty('--header-height', `${header.getBoundingClientRect().height}px`);
  };
  measureHeader();
  new ResizeObserver(measureHeader).observe(header);

  // Clamp Safari's rubber-band overscroll so a bounce cannot reverse direction.
  const scrollY = () => Math.max(0, Math.min(window.scrollY,
    Math.max(0, document.documentElement.scrollHeight - window.innerHeight)));
  let previousY = scrollY();
  let frame = 0;
  const reveal = () => toolbar.classList.remove('toolbar--hidden');

  window.addEventListener('scroll', () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      const currentY = scrollY();
      if (currentY <= 0 || currentY < previousY || toolbar.querySelector(':focus-visible')) {
        reveal();
      } else if (currentY > previousY) {
        toolbar.classList.add('toolbar--hidden');
      }
      previousY = currentY;
      frame = 0;
    });
  }, { passive: true });

  // Offscreen filters remain reachable with Tab; reveal before focus is painted.
  toolbar.addEventListener('focusin', reveal);
  window.addEventListener('pageshow', () => {
    previousY = scrollY();
    reveal();
    measureHeader();
  });
}
