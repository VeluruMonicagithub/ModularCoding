// pages/todos.js

import { createNavbar } from '../modules/navbar.js';
import { createFooter } from '../modules/footer.js';
import { checkAuth } from '../modules/auth.js';
import { displayTodos } from '../modules/displayTodos.js';

document.addEventListener('DOMContentLoaded', async () => {
  // 1. Authentication Check
  if (!checkAuth()) {
    return; // Stop execution if not logged in (checkAuth redirects)
  }

  // 2. Render Common Components
  document.body.prepend(createNavbar());
  document.body.appendChild(createFooter());

  // 3. Fetch and Display Todos
  const todosContainer = document.getElementById('todos-container');
  todosContainer.innerHTML = '<h2>Loading Todos...</h2>';

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const todos = await response.json();
    
    // Import and use the displayTodos module function
    displayTodos(todos); 
    
  } catch (error) {
    console.error('Error fetching todos:', error);
    todosContainer.innerHTML = `<h2>Error fetching todos: ${error.message}</h2>`;
  }
});