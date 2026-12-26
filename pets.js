// The homepage pets. Everything happens on a click or tap, never on hover.
// Dog: head = happy. After 3 pets, a click on his paws = handshake. Tail = angry.
// Cat: any click = angry. After 3 clicks, the next one = scratches the screen.
{
  const PETS_BEFORE_PAW = 3;
  const CLICKS_BEFORE_SCRATCH = 3;
  const LASTS = { happy: 1800, shake: 2600, angry: 1800, scratch: 2600 }; // milliseconds
  const SAYS = {
    'dog-happy': 'Pooh is happy', 'dog-shake': 'Pooh shakes your hand', 'dog-angry': 'Pooh is angry',
    'cat-angry': 'Kitty is angry', 'cat-scratch': 'Kitty scratches the screen',
  };

  const card = document.getElementById('card');
  const pet = document.getElementById('pet');
  const status = document.getElementById('mood');
  const scratch = document.getElementById('scratch');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let kind = 'dog', pets = 0, pokes = 0, timer;

  const show = mood => {
    clearTimeout(timer);
    const name = `${kind}-${mood}`;
    pet.dataset.mood = mood;
    pet.toggleAttribute('data-ready', kind === 'dog' && pets >= PETS_BEFORE_PAW);
    for (const img of pet.querySelectorAll('[data-for]')) img.classList.toggle('on', img.dataset.for === name);
    scratch.classList.toggle('on', mood === 'scratch');
    status.textContent = SAYS[name] || '';
    if (mood === 'default') return;
    timer = setTimeout(show, LASTS[mood], 'default');
    if (!calm.matches) pet.animate([{ scale: '1' }, { scale: '1.04 .95' }, { scale: '1' }], 160);
  };

  // Dog
  pet.querySelector('.head').addEventListener('click', () => { pets++; show('happy'); });
  pet.querySelector('.paws').addEventListener('click', () => {
    if (pets < PETS_BEFORE_PAW) return;
    pets = 0;
    show('shake');
  });
  pet.querySelector('.tail').addEventListener('click', () => show('angry'));

  // Cat
  pet.querySelector('.body').addEventListener('click', () => {
    if (pet.dataset.mood === 'scratch') return;
    if (++pokes > CLICKS_BEFORE_SCRATCH) { pokes = 0; show('scratch'); } else show('angry');
  });

  // Switch
  const choices = document.querySelectorAll('[data-choose]');
  for (const button of choices) button.addEventListener('click', () => {
    if (button.dataset.choose === kind) return;
    kind = card.dataset.pet = button.dataset.choose;
    pets = pokes = 0;
    for (const b of choices) b.setAttribute('aria-pressed', b === button);
    show('default');
  });
}
