document.addEventListener('DOMContentLoaded', () => {
  const app = window.FitCoachApp;
  const id = Number(app.getQueryParam('id'));
  const coach = window.APP_DATA.coaches.find(c => c.id === id) || window.APP_DATA.coaches[0];
  const savedReviews = app.getLocal(`${app.STORAGE_KEYS.reviews}_${coach.id}`, []);
  let slot = '';
  document.getElementById('profileHeader').innerHTML = `<div class="coach-card"><div class="avatar" style="background:${app.getAvatarGradient(coach.name)}">${coach.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div><div><h1>${coach.name}</h1><span class="badge">${coach.specialty}</span><p class="muted stars">${app.createStars(coach.rating)} ${coach.rating}</p><p class="muted">Languages: ${coach.language.join(', ')} · ${coach.location}</p><p>${coach.about}</p><a id="bookBtn" class="btn primary" href="booking.html?coach=${coach.id}">Book Session</a></div></div>`;
  document.getElementById('packages').innerHTML = [
    ['Single Session', coach.price], ['Monthly Plan', coach.price * 8], ['Transformation 12 weeks', coach.price * 20]
  ].map(([name, price]) => `<div class="card"><h3>${name}</h3><p class="muted">$${price}</p><button class="btn secondary small package-btn" data-name="${name}">Choose</button></div>`).join('');
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  document.getElementById('calendar').innerHTML = days.map(day => `<div class="card"><h4>${day}</h4><div style="display:flex;gap:.4rem;flex-wrap:wrap">${['09:00','12:00','18:00'].map(t=>`<button type="button" class="btn ghost small slot-btn" data-slot="${day} ${t}">${t}</button>`).join('')}</div></div>`).join('');
  document.querySelectorAll('.slot-btn').forEach(b => b.addEventListener('click', () => {
    slot = b.dataset.slot; document.getElementById('bookBtn').href = `booking.html?coach=${coach.id}&slot=${encodeURIComponent(slot)}`; app.toast(`Selected ${slot}`);
  }));
  function renderReviews() {
    const reviews = [...coach.reviews, ...savedReviews];
    document.getElementById('reviewsList').innerHTML = reviews.map(r => `<article class="card"><strong>${r.name}</strong> <span class="stars">${app.createStars(r.rating)}</span><p class="muted">${r.text}</p></article>`).join('');
  }
  renderReviews();
  document.getElementById('reviewForm').addEventListener('submit', (e) => {
    e.preventDefault();
    savedReviews.push({ name: reviewer.value, rating: Number(reviewRating.value), text: reviewText.value });
    app.setLocal(`${app.STORAGE_KEYS.reviews}_${coach.id}`, savedReviews);
    renderReviews(); e.target.reset(); app.toast('Review added!');
  });
});
