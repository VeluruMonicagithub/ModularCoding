// modules/footer.js

export function createFooter() {
  const footer = document.createElement('footer');
  footer.innerHTML = `
    <p>&copy; ${new Date().getFullYear()} Modular JavaScript App. All rights reserved.</p>
  `;
  return footer;
}