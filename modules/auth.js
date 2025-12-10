// modules/auth.js

// Helper function to get all users from localStorage
function getUsers() {
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
}

// Helper function to save users to localStorage
function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}

// --- Signup Logic ---
export function signup(username, password) {
  const users = getUsers();

  // Check if user already exists
  if (users.find(user => user.username === username)) {
    return { success: false, message: 'Username already exists.' };
  }

  // Add new user
  const newUser = { username, password };
  users.push(newUser);
  saveUsers(users);

  // Auto-login after signup (Optional, but often good UX)
  localStorage.setItem('currentUser', JSON.stringify(newUser));

  return { success: true, message: 'Signup successful! Redirecting to Todos...' };
}

// --- Login Logic ---
export function login(username, password) {
  const users = getUsers();

  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    // Store current logged-in user details (e.g., username)
    localStorage.setItem('currentUser', JSON.stringify({ username: user.username }));
    return { success: true, message: 'Login successful! Redirecting to Todos...' };
  } else {
    return { success: false, message: 'Invalid username or password.' };
  }
}

// --- Auth Check ---
export function checkAuth(redirectUrl = 'login.html') {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = redirectUrl;
        return false;
    }
    return true;
}