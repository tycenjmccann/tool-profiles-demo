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

  // Contact form submission
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      // Basic validation
      if (!name || !email || !message) {
        formFeedback.textContent = 'Please fill in all fields.';
        formFeedback.className = 'form-feedback error';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.textContent = 'Please enter a valid email address.';
        formFeedback.className = 'form-feedback error';
        return;
      }

      // Simulate form submission (static site — no backend)
      console.log('Contact form submitted:', { name, email, message });
      formFeedback.textContent = 'Thanks for your message! We\'ll be in touch soon.';
      formFeedback.className = 'form-feedback success';
      contactForm.reset();
    });
  }
});
