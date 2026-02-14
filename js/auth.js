document.addEventListener('DOMContentLoaded', () => {
  const app = window.FitCoachApp;
  const registerForm = document.getElementById('registerForm');
  const loginForm = document.getElementById('loginForm');

  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const profile = { name: regName.value, email: regEmail.value, role: regRole.value };
      app.setLocal(app.STORAGE_KEYS.user, profile);
      localStorage.setItem(app.STORAGE_KEYS.role, profile.role);
      app.toast('Registration successful');
      window.location.href = profile.role === 'coach' ? 'dashboard-coach.html' : 'dashboard-user.html';
    });
  }

  if (loginForm) {
    const saved = app.getLocal(app.STORAGE_KEYS.user, null);
    if (saved?.role) loginRole.value = saved.role;
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const role = saved?.role || loginRole.value;
      localStorage.setItem(app.STORAGE_KEYS.role, role);
      app.toast('Login successful');
      window.location.href = role === 'coach' ? 'dashboard-coach.html' : 'dashboard-user.html';
    });
  }
});
