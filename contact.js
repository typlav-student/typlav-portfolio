// Contact form: opens the visitor's email app with a draft. Nothing is sent or stored here.
{
  const form = document.getElementById('contact-form');
  const done = document.getElementById('done');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const { name, email, budget, message } = form.elements;
    const to = form.dataset.to;
    const body = [
      message.value.trim().replace(/\r?\n/g, '\r\n'), '',
      `Name: ${name.value.trim()}`,
      `Email: ${email.value.trim()}`,
      `Budget: ${budget.value || 'Not given'}`,
    ].join('\r\n');
    const link = document.createElement('a');
    link.href = `mailto:${to}?subject=${encodeURIComponent(`Project enquiry from ${name.value.trim()}`)}&body=${encodeURIComponent(body)}`;
    link.textContent = to;
    done.replaceChildren('Your email app should open with the draft, ready to send. If it doesn’t, write to ', link, '.');
    link.click();
  });
}
