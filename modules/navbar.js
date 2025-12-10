// modules/navbar.js

export function createNavbar() {
  const isUserLoggedIn = localStorage.getItem('currentUser');
  let navLinksHtml;

  if (isUserLoggedIn) {
    // Links for logged-in users
    navLinksHtml = `
      <button class="nav-btn" data-href="todos.html">Todos</button>
      <button id="logout-btn" class="nav-btn">Logout</button>
    `;
  } else {
    // Links for logged-out users (Home, Login, Signup)
    navLinksHtml = `
      <button class="nav-btn" data-href="index.html">Home</button>
      <button class="nav-btn" data-href="login.html">Login</button>
      <button class="nav-btn" data-href="signup.html">Signup</button>
    `;
  }

  const nav = document.createElement('nav');
  nav.innerHTML = `
    <h1>Modular App</h1>
    <div class="nav-links">
      ${navLinksHtml}
    </div>
  `;
  
  // Attach event listeners for all navigation buttons
  // Using setTimeout(..., 0) to ensure the elements are available in the DOM
  setTimeout(() => {
    // 1. Handle Navigation Buttons (Home, Login, Signup, Todos)
    const navButtons = nav.querySelectorAll('.nav-btn[data-href]');
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const url = button.getAttribute('data-href');
            window.location.href = url;
        });
    });

    // 2. Handle Logout Button (Special Case)
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        // Redirect to login page after logout
        window.location.href = 'login.html'; 
      });
    }
  }, 0);

  return nav;
}