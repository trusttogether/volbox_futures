document.getElementById('yr').textContent = new Date().getFullYear();

const form = document.getElementById('apply-form');
const errBox = document.getElementById('form-error');
const btn = document.getElementById('submit-btn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  errBox.hidden = true;

  let firstBad = null;
  form.querySelectorAll('input, select, textarea').forEach((el) => {
    if (el.name === '_gotcha' || el.type === 'hidden') return;
    const bad = !el.checkValidity();
    el.setAttribute('aria-invalid', bad ? 'true' : 'false');
    if (bad && !firstBad) firstBad = el;
  });
  if (firstBad) {
    errBox.textContent = 'Please fill in all required fields correctly.';
    errBox.hidden = false;
    firstBad.focus();
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Sending...';
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    if (res.ok) {
      form.hidden = true;
      document.getElementById('form-success').hidden = false;
      document.getElementById('apply').scrollIntoView({ behavior: 'smooth' });
    } else {
      const data = await res.json().catch(() => ({}));
      errBox.textContent = (data.errors && data.errors.map((x) => x.message).join(', ')) ||
        'Something went wrong. Please try again.';
      errBox.hidden = false;
    }
  } catch {
    errBox.textContent = 'Network error. Please check your connection and try again.';
    errBox.hidden = false;
  } finally {
    btn.disabled = false;
    btn.textContent = 'Submit application';
  }
});
