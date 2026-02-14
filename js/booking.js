document.addEventListener('DOMContentLoaded', () => {
  const app = window.FitCoachApp;
  const id = Number(app.getQueryParam('coach')); const slot = app.getQueryParam('slot') || 'To be selected after booking';
  const coach = window.APP_DATA.coaches.find(c => c.id === id) || window.APP_DATA.coaches[0];
  document.getElementById('bookingSummary').innerHTML = `<h3>Booking Summary</h3><p><strong>${coach.name}</strong></p><p class="muted">${slot}</p><p>$${coach.price}/session</p>`;
  document.getElementById('goal').innerHTML = `<option value="">Select goal</option>${window.APP_DATA.goals.map(g=>`<option>${g}</option>`).join('')}`;
  let pay = 'card';
  document.querySelectorAll('[data-pay]').forEach(btn => btn.addEventListener('click', () => { pay = btn.dataset.pay; document.getElementById('cardFields').classList.toggle('hidden', pay !== 'card'); }));
  document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (pay === 'card' && (!/^\d{16}$/.test(cardNumber.value) || !/^\d{2}\/\d{2}$/.test(expiry.value) || !/^\d{3}$/.test(cvc.value))) return app.toast('Invalid card fields', 'error');
    const bookings = app.getLocal(app.STORAGE_KEYS.bookings, []);
    const booking = { ref: `FC-${Date.now().toString().slice(-6)}`, coachId: coach.id, coachName: coach.name, slot, price: coach.price, name: fullName.value, email: email.value, phone: phone.value, goal: goal.value, notes: notes.value };
    bookings.push(booking); app.setLocal(app.STORAGE_KEYS.bookings, bookings);
    document.getElementById('bookingSuccess').classList.remove('hidden');
    document.getElementById('bookingSuccess').innerHTML = `<h3>Booking Confirmed 🎉</h3><p>Reference: <strong>${booking.ref}</strong></p><a class="btn primary" href="dashboard-user.html">Go to Dashboard</a>`;
    app.toast('Booking saved successfully');
    e.target.reset();
  });
});
