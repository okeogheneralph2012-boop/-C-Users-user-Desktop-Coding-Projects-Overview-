const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  status.textContent = 'Thank you! Your message has been submitted.';
  form.reset();
});
