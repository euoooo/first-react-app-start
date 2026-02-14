document.addEventListener('DOMContentLoaded', () => {
  const app = window.FitCoachApp;
  const user = app.getLocal(app.STORAGE_KEYS.user, { name: 'Coach' });
  const coachId = 1;
  const bookings = app.getLocal(app.STORAGE_KEYS.bookings, []).filter(b => b.coachId === coachId);
  const earnings = bookings.reduce((sum, b) => sum + b.price, 0);
  coachStats.innerHTML = `<div class="kpi"><p class="muted">Coach</p><h3>${user.name || 'Coach'}</h3></div><div class="kpi"><p class="muted">Mock Earnings</p><h3>$${earnings}</h3></div><div class="kpi"><p class="muted">Upcoming Sessions</p><h3>${bookings.length}</h3></div>`;
  coachSessions.innerHTML = bookings.length ? bookings.map(b => `<p>${b.slot} · ${b.name} (${b.goal})</p>`).join('') : '<p class="muted">No upcoming sessions yet.</p>';

  const availabilityKey = 'fitcoachAvailability';
  availabilityForm.addEventListener('submit', (e) => { e.preventDefault(); const days = [...availabilityForm.querySelectorAll('input[type="checkbox"]:checked')].map(c=>c.value); app.setLocal(availabilityKey, { days, slot: slotInput.value }); app.toast('Availability saved'); });

  const packageKey = 'fitcoachPackages';
  const packages = app.getLocal(packageKey, [{name:'Single Session',price:55},{name:'Monthly Plan',price:380}]);
  function renderPackages(){ packageList.innerHTML = packages.map((p,i)=>`<li style="display:flex;justify-content:space-between;padding:.4rem 0;border-bottom:1px solid var(--border)">${p.name} - $${p.price}<button class="btn ghost small" data-remove="${i}">Remove</button></li>`).join(''); packageList.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{packages.splice(Number(b.dataset.remove),1); app.setLocal(packageKey,packages); renderPackages();}); }
  renderPackages();
  packageForm.addEventListener('submit',(e)=>{e.preventDefault();packages.push({name:pkgName.value,price:Number(pkgPrice.value)});app.setLocal(packageKey,packages);renderPackages();e.target.reset();app.toast('Package added');});
});
