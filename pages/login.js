// pages/login.js

import { createNavbar } from '../modules/navbar.js';
import { createFooter } from '../modules/footer.js';
import { login } from '../modules/auth.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Render Common Components
  document.body.prepend(createNavbar());
  document.body.appendChild(createFooter());

  const loginForm = document.getElementById('login-form');
  const messageDiv = document.getElementById('message');

  if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const username = loginForm.username.value.trim();
      const password = loginForm.password.value.trim();
      
      messageDiv.textContent = '';

      if (!username || !password) {
        messageDiv.textContent = 'Please enter both username and password.';
        return;
      }

      const result = login(username, password);

      messageDiv.textContent = result.message;
      messageDiv.style.color = result.success ? 'green' : 'red';
      
      if (result.success) {
        // Redirect to todos page on successful login
        setTimeout(() => {
          window.location.href = 'todos.html';
        }, 1000);
      }
    });
  }
});