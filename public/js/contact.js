const form = document.getElementById('contact-form');
form.elements.formLoadedAt.value = Date.now();
const statusEl = document.getElementById('form-status');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  console.log("Submit handler ran");
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  statusEl.textContent = '';
  statusEl.className = 'form-status';

  const formData = new FormData(form);

  console.log([...formData.entries()]);

  const data = Object.fromEntries(formData);
  console.log(data);

  try {
    const response = await fetch("/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await response.json();

    if (!result.ok) {
      form.reset();
      statusEl.textContent =
        error.message ||
        "Something went wrong. Please email hello@calicomedia.co instead.";
      statusEl.classList.add("form-status--error");
    }

    form.reset();
    statusEl.textContent = "Thanks, we'll be in touch within one business day.";
    statusEl.classList.add('form-status--success');
  } catch (error) {
    statusEl.textContent = error.message || 'Something went wrong. Please email hello@calicomedia.co instead.';
    statusEl.classList.add('form-status--error');
  } finally {
    button.disabled = false;
  }
});
