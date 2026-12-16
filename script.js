const form = document.getElementById('registration-form');
const message = document.getElementById('form-message');
const emailInput = document.getElementById('email');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  message.className = 'form-message';
  message.textContent = '';

  const requiredFields = form.querySelectorAll('[required]');
  let firstMissingField = null;

  requiredFields.forEach(function (field) {
    if (!field.value.trim() && !firstMissingField) {
      firstMissingField = field;
    }
  });

  if (firstMissingField) {
    message.textContent = 'Please complete all fields before submitting.';
    message.classList.add('error');
    firstMissingField.focus();
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailInput.value.trim())) {
    message.textContent = 'Please enter a valid email address.';
    message.classList.add('error');
    emailInput.focus();
    return;
  }

  message.textContent = 'Success! Your student registration has been submitted.';
  message.classList.add('success');
  form.reset();
});
