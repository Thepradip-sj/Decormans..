const form = document.getElementById('enquiryForm');
const statusText = document.getElementById('formStatus');

function showThankYou() {
  const modal = document.createElement('div');
  modal.className = 'thanks-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML = `
    <div class="thanks-modal__box">
      <div class="thanks-modal__icon">&#10003;</div>
      <h3>Thank You!</h3>
      <p>Thank you for choosing us. We will contact you soon.</p>
      <button type="button" class="btn thanks-modal__close">Close</button>
    </div>`;
  document.body.appendChild(modal);
  requestAnimationFrame(() => modal.classList.add('is-open'));

  const close = () => {
    modal.classList.remove('is-open');
    setTimeout(() => modal.remove(), 300);
    document.removeEventListener('keydown', onKey);
  };
  const onKey = (e) => { if (e.key === 'Escape') close(); };

  modal.querySelector('.thanks-modal__close').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', onKey);
  modal.querySelector('.thanks-modal__close').focus();
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  statusText.textContent = 'Sending...';

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const result = await res.json();

    if (result.success) {
      statusText.textContent = '';
      form.reset();
      showThankYou();
    } else {
      statusText.textContent = result.message;
    }
  } catch {
    statusText.textContent = 'Network error. Please try again.';
  } finally {
    button.disabled = false;
  }
});