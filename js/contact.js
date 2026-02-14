document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = contactEmail.value;
    if (!email.includes('@')) return window.FitCoachApp.toast('Please enter a valid email', 'error');
    window.FitCoachApp.toast('Message sent successfully');
    e.target.reset();
  });
});
