// pages/signup.js

import { createNavbar } from '../modules/navbar.js';
import { createFooter } from '../modules/footer.js';
import { signup } from '../modules/auth.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Render Common Components
  document.body.prepend(createNavbar());
  document.body.appendChild(createFooter());

  const signupForm = document.getElementById('signup-form');
  const messageDiv = document.getElementById('message');

  if (signupForm) {
    signupForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const username = signupForm.username.value.trim();
      const password = signupForm.password.value.trim();
      
      messageDiv.textContent = '';

      if (!username || !password) {
        messageDiv.textContent = 'Please enter both username and password.';
        return;
      }

      const result = signup(username, password);

      messageDiv.textContent = result.message;
      messageDiv.style.color = result.success ? 'green' : 'red';
      
      if (result.success) {
        // Redirect to todos page on successful signup (with auto-login)
        setTimeout(() => {
          window.location.href = 'todos.html';
        }, 1000);
      }
    });
  }
});