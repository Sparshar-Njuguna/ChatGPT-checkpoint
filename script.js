const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

themeToggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark');

  // Update toggle icon for clarity
  if (body.classList.contains('dark')) {
    themeToggleBtn.textContent = '☀️'; // sun for light mode toggle
  } else {
    themeToggleBtn.textContent = '🌙'; // moon for dark mode toggle
  }
});