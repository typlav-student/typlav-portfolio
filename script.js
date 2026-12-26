// Pages that aren't built yet. Remove an item's data-soon once its page exists.
{
  const toast = document.getElementById('toast');
  let timer;
  document.addEventListener('click', e => {
    const item = e.target.closest('[data-soon]');
    if (!item) return;
    e.preventDefault();
    toast.textContent = item.dataset.soon + ' is coming soon';
    toast.classList.add('on');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('on'), 1800);
  });
}

// The = box on a window rolls it up to its title bar, and back down.
document.querySelectorAll('.roll').forEach(button => {
  button.addEventListener('click', () => {
    const rolled = button.closest('.window').classList.toggle('rolled');
    button.setAttribute('aria-expanded', String(!rolled));
  });
});

// On phones the menu scrolls sideways: start with the current page in view.
{
  const here = document.querySelector('.bar [aria-current]');
  if (here) here.parentElement.scrollLeft = here.offsetLeft - here.parentElement.offsetLeft - 12;
}
