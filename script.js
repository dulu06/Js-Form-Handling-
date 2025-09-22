document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registrationForm');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirm-password');
  const messageInput = document.getElementById('message');

  form.addEventListener('submit', (event) => {
      // Prevent the form from submitting by default
      event.preventDefault();

      // Validate the form fields
      const isFormValid = validateInputs();

      if (isFormValid) {
          // If the form is valid, you can submit it or show a success message
          alert('Form submitted successfully!');
          form.submit(); // or form.reset();
      }
  });

  // Helper function to set an error message
  const setError = (element, message) => {
      const inputGroup = element.parentElement;
      const errorDisplay = inputGroup.querySelector('.error');

      errorDisplay.innerText = message;
      element.classList.add('error');
  };

  // Helper function to clear an error message
  const clearError = (element) => {
      const inputGroup = element.parentElement;
      const errorDisplay = inputGroup.querySelector('.error');

      errorDisplay.innerText = '';
      element.classList.remove('error');
  };
  
  // Helper function to validate email format
  const isValidEmail = (email) => {
      const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      return re.test(String(email).toLowerCase());
  };

  const validateInputs = () => {
      let isValid = true;
      const nameValue = nameInput.value.trim();
      const emailValue = emailInput.value.trim();
      const passwordValue = passwordInput.value.trim();
      const confirmPasswordValue = confirmPasswordInput.value.trim();
      const messageValue = messageInput.value.trim();
      
      // Clear all previous errors
      clearError(nameInput);
      clearError(emailInput);
      clearError(passwordInput);
      clearError(confirmPasswordInput);
      clearError(messageInput);

      // Validate Name
      if (nameValue === '') {
          setError(nameInput, 'Name is required');
          isValid = false;
      }

      // Validate Email
      if (emailValue === '') {
          setError(emailInput, 'Email is required');
          isValid = false;
      } else if (!isValidEmail(emailValue)) {
          setError(emailInput, 'Provide a valid email address');
          isValid = false;
      }

      // Validate Password
      if (passwordValue === '') {
          setError(passwordInput, 'Password is required');
          isValid = false;
      } else if (passwordValue.length < 8) {
          setError(passwordInput, 'Password must be at least 8 characters.');
          isValid = false;
      }

      // Validate Confirm Password
      if (confirmPasswordValue === '') {
          setError(confirmPasswordInput, 'Please confirm your password');
          isValid = false;
      } else if (confirmPasswordValue !== passwordValue) {
          setError(confirmPasswordInput, "Passwords don't match");
          isValid = false;
      }
      
      // Validate Message (optional, here we make it required)
      if (messageValue === '') {
          setError(messageInput, 'Message cannot be empty');
          isValid = false;
      }

      return isValid;
  };
});