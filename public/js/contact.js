const form = document.getElementById('enquiryForm');
const statusText = document.getElementById('formStatus');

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
    statusText.textContent = result.message;
    if (result.success) form.reset();
  } catch {
    statusText.textContent = 'Network error. Please try again.';
  } finally {
    button.disabled = false;
  }
});
