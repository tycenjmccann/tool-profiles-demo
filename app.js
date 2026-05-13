// Simple app logic
document.addEventListener('DOMContentLoaded', () => {
  console.log('Demo app loaded');

  // Smooth scroll for nav links
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Dark mode toggle
  const toggleBtn = document.getElementById('dark-mode-toggle');
  const root = document.documentElement;

  // Restore saved preference
  if (localStorage.getItem('theme') === 'dark') {
    root.setAttribute('data-theme', 'dark');
    toggleBtn.textContent = '☀️ Light Mode';
  }

  toggleBtn.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    if (isDark) {
      root.removeAttribute('data-theme');
      toggleBtn.textContent = '🌙 Dark Mode';
      localStorage.setItem('theme', 'light');
    } else {
      root.setAttribute('data-theme', 'dark');
      toggleBtn.textContent = '☀️ Light Mode';
      localStorage.setItem('theme', 'dark');
    }
  });
});
