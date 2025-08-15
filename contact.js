const form = document.getElementById('contact-form');
const errName = document.getElementById('err-name');
const errEmail = document.getElementById('err-email');
const errMsg = document.getElementById('err-message');
const statusEl = document.querySelector('.form-status');

form.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Name validation
  if (!name) {
    errName.textContent = 'Name required';
    valid = false;
  } else {
    errName.textContent = '';
  }

  // Email validation
  if (!email) {
    errEmail.textContent = 'Email required';
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errEmail.textContent = 'Invalid email';
    valid = false;
  } else {
    errEmail.textContent = '';
  }

  // Message validation
  if (!message) {
    errMsg.textContent = 'Message required';
    valid = false;
  } else {
    errMsg.textContent = '';
  }

  if (valid) {
    statusEl.textContent = 'Form submitted successfully ✔ (demo only)';
    form.reset();
  } else {
    statusEl.textContent = '';
  }
});
