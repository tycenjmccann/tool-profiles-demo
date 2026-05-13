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
  const toggle = document.getElementById('darkModeToggle');
  const icon = toggle.querySelector('.toggle-icon');
  const label = toggle.querySelector('.toggle-label');

  function applyTheme(isDark) {
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
      icon.textContent = '☀️';
      label.textContent = 'Light';
      toggle.setAttribute('aria-pressed', 'true');
    } else {
      document.documentElement.removeAttribute('data-theme');
      icon.textContent = '🌙';
      label.textContent = 'Dark';
      toggle.setAttribute('aria-pressed', 'false');
    }
  }

  // Restore saved preference or honour OS preference
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved ? saved === 'dark' : prefersDark);

  toggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(!isDark);
    localStorage.setItem('theme', !isDark ? 'dark' : 'light');
  });
});
