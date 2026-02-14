document.addEventListener('DOMContentLoaded', () => {
  const app = window.FitCoachApp;
  const user = app.getLocal(app.STORAGE_KEYS.user, { name: 'User' });
  const bookings = app.getLocal(app.STORAGE_KEYS.bookings, []);
  const progress = app.getLocal(app.STORAGE_KEYS.progress, []);

  userGreeting.textContent = `Welcome back, ${user.name || 'User'} 👋`;
  userStats.innerHTML = `<div class="kpi"><p class="muted">Total bookings</p><h3>${bookings.length}</h3></div><div class="kpi"><p class="muted">Upcoming</p><h3>${bookings.length}</h3></div>`;
  userBookings.innerHTML = bookings.length ? `<table class="table"><tr><th>Coach</th><th>Slot</th><th>Goal</th><th>Price</th></tr>${bookings.map(b=>`<tr><td>${b.coachName}</td><td>${b.slot}</td><td>${b.goal}</td><td>$${b.price}</td></tr>`).join('')}</table>` : '<p class="muted">No bookings yet.</p>';

  function renderProgress(){ progressList.innerHTML = progress.map(p => `<li>${p.date} - <strong>${p.weight} kg</strong></li>`).join('') || '<li class="muted">No entries yet.</li>'; }
  renderProgress();
  progressForm.addEventListener('submit', (e) => { e.preventDefault(); progress.push({ weight: weight.value, date: weightDate.value }); app.setLocal(app.STORAGE_KEYS.progress, progress); renderProgress(); e.target.reset(); app.toast('Progress entry added'); });
  recommended.innerHTML = window.APP_DATA.coaches.slice(0,3).map(app.coachCard).join('');
});
