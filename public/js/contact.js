const form = document.getElementById('enquiryForm');
const statusText = document.getElementById('formStatus');

function showThankYou() {
  const modal = document.createElement('div');
  modal.className = 'thanks-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML = `
    <div class="thanks-modal__box">
      <button type="button" class="thanks-modal__x" aria-label="Close">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>
      </button>

      <div class="thanks-modal__media"></div>

      <div class="thanks-modal__content">
        <div class="thanks-modal__badge">
          <span class="thanks-modal__check">
            <span>
              <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
            </span>
          </span>
        </div>

        <h3>Thank <span>You!</span></h3>
        <p class="thanks-modal__lead">Your message has been successfully submitted.<br>We appreciate your interest in our designs.</p>

        <div class="thanks-modal__divider"></div>

        <div class="thanks-modal__note">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6"/></svg>
          <span>Our team will review your enquiry and get back to you shortly.</span>
        </div>

        <a href="index.html" class="thanks-modal__home">Back to Home
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg>
        </a>
      </div>
    </div>`;
  document.body.appendChild(modal);
  requestAnimationFrame(() => modal.classList.add('is-open'));

  const close = () => {
    modal.classList.remove('is-open');
    setTimeout(() => modal.remove(), 300);
    document.removeEventListener('keydown', onKey);
  };
  const onKey = (e) => { if (e.key === 'Escape') close(); };

  modal.querySelector('.thanks-modal__x').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', onKey);
  modal.querySelector('.thanks-modal__x').focus();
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