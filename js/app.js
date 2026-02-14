(function () {
  const STORAGE_KEYS = {
    role: 'fitcoachRole',
    user: 'fitcoachUser',
    bookings: 'fitcoachBookings',
    progress: 'fitcoachProgress',
    reviews: 'fitcoachReviews',
    darkMode: 'fitcoachDarkMode'
  };

  function getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function getAvatarGradient(name) {
    const gradients = [
      'linear-gradient(135deg,#4f46e5,#06b6d4)',
      'linear-gradient(135deg,#0ea5e9,#14b8a6)',
      'linear-gradient(135deg,#22c55e,#06b6d4)',
      'linear-gradient(135deg,#f97316,#ef4444)',
      'linear-gradient(135deg,#a855f7,#3b82f6)'
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash += name.charCodeAt(i);
    return gradients[hash % gradients.length];
  }

  function createStars(rating) {
    const full = Math.round(rating);
    return `${'★'.repeat(full)}${'☆'.repeat(5 - full)}`;
  }

  function toast(message, type = 'success') {
    const holder = document.getElementById('toastContainer') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'toastContainer', className: 'toast-container' }));
    const item = document.createElement('div');
    item.className = `toast ${type}`;
    item.textContent = message;
    holder.appendChild(item);
    setTimeout(() => item.classList.add('show'), 10);
    setTimeout(() => {
      item.classList.remove('show');
      setTimeout(() => item.remove(), 300);
    }, 2400);
  }

  function getLocal(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  }

  function setLocal(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function updateAuthNav() {
    const role = localStorage.getItem(STORAGE_KEYS.role);
    const dashboardLink = document.querySelector('[data-nav="dashboard"]');
    const authArea = document.querySelector('[data-auth-area]');

    if (role && dashboardLink) {
      dashboardLink.classList.remove('hidden');
      dashboardLink.href = role === 'coach' ? 'dashboard-coach.html' : 'dashboard-user.html';
    }

    if (authArea) {
      authArea.innerHTML = role
        ? `<button class="btn ghost" id="logoutBtn">Logout</button>`
        : `<a class="btn ghost" href="login.html">Login</a><a class="btn primary" href="register.html">Register</a>`;
    }

    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_KEYS.role);
        toast('Logged out successfully');
        window.location.href = 'index.html';
      });
    }
  }

  function initHeader() {
    const menuBtn = document.getElementById('menuBtn');
    const navMenu = document.getElementById('navMenu');
    if (menuBtn && navMenu) {
      menuBtn.addEventListener('click', () => navMenu.classList.toggle('open'));
    }
  }

  function initDarkMode() {
    const toggle = document.getElementById('themeToggle');
    const saved = localStorage.getItem(STORAGE_KEYS.darkMode);
    if (saved === 'true') document.body.classList.add('dark');
    if (toggle) {
      toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        const dark = document.body.classList.contains('dark');
        localStorage.setItem(STORAGE_KEYS.darkMode, dark);
      });
    }
  }

  function coachCard(coach) {
    return `<article class="card coach-card"><div class="avatar" style="background:${getAvatarGradient(coach.name)}">${coach.name.split(' ').map(n => n[0]).slice(0,2).join('')}</div><div><h3>${coach.name}</h3><span class="badge">${coach.specialty}</span><p class="muted stars">${createStars(coach.rating)} <small>${coach.rating}</small></p><p class="muted">${coach.bio}</p><div class="card-row"><strong>$${coach.price}/session</strong><a class="btn small primary" href="coach-profile.html?id=${coach.id}">View Profile</a></div></div></article>`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initDarkMode();
    updateAuthNav();
  });

  window.FitCoachApp = {
    STORAGE_KEYS,
    getQueryParam,
    getAvatarGradient,
    createStars,
    toast,
    getLocal,
    setLocal,
    coachCard
  };
})();
