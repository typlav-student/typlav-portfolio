// Slideshow on project pages: swipe, arrows, dots or the left and right keys.
document.querySelectorAll('.carousel').forEach(carousel => {
  const track = carousel.querySelector('.slides');
  const slides = [...track.children];
  const dots = [...carousel.querySelectorAll('.dots button')];
  const caption = carousel.querySelector('.caption');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const two = n => String(n).padStart(2, '0');
  let current = -1;

  const mark = i => {
    if (i === current) return;
    current = i;
    dots.forEach((dot, n) => n === i ? dot.setAttribute('aria-current', 'true') : dot.removeAttribute('aria-current'));
    caption.textContent = `${two(i + 1)} / ${two(slides.length)} – ${slides[i].dataset.name}`;
  };
  const go = i => {
    const target = (i + slides.length) % slides.length;           // wraps round at both ends
    const far = calm.matches || Math.abs(target - current) > 1;   // only glide to a neighbour
    track.scrollTo({ left: target * track.clientWidth, behavior: far ? 'instant' : 'smooth' });
    mark(target);
  };

  let settle;
  track.addEventListener('scroll', () => {
    clearTimeout(settle);
    settle = setTimeout(() => mark(Math.round(track.scrollLeft / track.clientWidth)), 80);
  }, { passive: true });
  carousel.querySelector('.prev').addEventListener('click', () => go(current - 1));
  carousel.querySelector('.next').addEventListener('click', () => go(current + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => go(i)));
  track.addEventListener('keydown', e => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (step) { e.preventDefault(); go(current + step); }
  });
  addEventListener('resize', () => track.scrollTo({ left: current * track.clientWidth, behavior: 'instant' }));
  mark(0);
});
