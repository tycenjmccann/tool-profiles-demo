// Simple app logic
// Test comment added by Agentis E2E verification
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
});
