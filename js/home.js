document.addEventListener('DOMContentLoaded', () => {
  const { categories, testimonials, coaches } = window.APP_DATA;
  document.getElementById('categories').innerHTML = categories.map(c => `<div class="card"><h3>${c}</h3><p class="muted">Certified coaches specialized in ${c.toLowerCase()}.</p></div>`).join('');
  document.getElementById('featuredCoaches').innerHTML = coaches.slice(0,4).map(window.FitCoachApp.coachCard).join('');
  document.getElementById('testimonials').innerHTML = testimonials.map(t => `<div class="card"><p>“${t.text}”</p><p class="muted"><strong>${t.name}</strong> · ${t.role}</p></div>`).join('');
  document.getElementById('newsletterForm').addEventListener('submit', (e) => { e.preventDefault(); window.FitCoachApp.toast('Thanks for subscribing!'); e.target.reset(); });
});
