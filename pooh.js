// Pooh: touch his head and he's happy, keep stroking and he closes his eyes, touch his tail and he's angry.
{
  const pooh = document.getElementById('pooh');
  const head = pooh.querySelector('.head');
  const tail = pooh.querySelector('.tail');
  const status = document.getElementById('mood');
  const says = { default: '', happy: 'Pooh is happy', pet: 'Pooh loves being petted', angry: 'Pooh is angry' };
  let timer, stroked = 0, last = null;

  const set = mood => {
    clearTimeout(timer);
    if (pooh.dataset.mood === mood) return;
    pooh.dataset.mood = mood;
    status.textContent = says[mood];
  };
  const later = (mood, ms) => { clearTimeout(timer); timer = setTimeout(set, ms, mood); };

  head.addEventListener('pointerenter', e => { stroked = 0; last = e; set('happy'); });
  head.addEventListener('pointermove', e => {
    if (last) stroked += Math.hypot(e.clientX - last.clientX, e.clientY - last.clientY);
    last = e;
    if (stroked > head.offsetWidth * 1.2) {
      set('pet');
      clearTimeout(timer);
      timer = setTimeout(() => { stroked = 0; set('happy'); }, 900); // hand stopped moving
    }
  });
  head.addEventListener('pointerleave', () => { last = null; later('default', 900); });
  head.addEventListener('pointercancel', () => later('default', 900));

  tail.addEventListener('pointerenter', () => set('angry'));
  tail.addEventListener('pointerleave', () => later('default', 1400));
  tail.addEventListener('pointercancel', () => later('default', 1400));

  // Keyboard: Enter or Space on either spot (detail is 0 only for keyboard clicks)
  head.addEventListener('click', e => { if (!e.detail) { set('pet'); later('default', 2000); } });
  tail.addEventListener('click', e => { if (!e.detail) { set('angry'); later('default', 2000); } });
}
