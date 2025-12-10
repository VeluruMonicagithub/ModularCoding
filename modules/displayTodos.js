// modules/displayTodos.js

/**
 * Dynamically displays todos on the page.
 * @param {Array<Object>} data - The array of todo objects.
 */
export function displayTodos(data) {
  const todosContainer = document.getElementById('todos-container');
  if (!todosContainer) {
    console.error('Todos container not found.');
    return;
  }

  // Clear previous content
  todosContainer.innerHTML = '';

  const ul = document.createElement('ul');
  ul.classList.add('todos-list');

  data.forEach(todo => {
    const li = document.createElement('li');
    li.className = `todo-item ${todo.completed ? 'completed' : 'pending'}`;
    
    // Create status indicator
    const statusSpan = document.createElement('span');
    statusSpan.textContent = todo.completed ? '✅' : '⏳';
    statusSpan.classList.add('todo-status');
    
    // Create title text
    const titleSpan = document.createElement('span');
    titleSpan.textContent = todo.title;
    titleSpan.classList.add('todo-title');

    li.appendChild(statusSpan);
    li.appendChild(titleSpan);
    
    ul.appendChild(li);
  });

  todosContainer.appendChild(ul);
}