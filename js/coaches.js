document.addEventListener('DOMContentLoaded', () => {
  const { coaches, goals } = window.APP_DATA;
  const app = window.FitCoachApp;
  const grid = document.getElementById('coachesGrid');
  const filters = {
    search: document.getElementById('searchInput'), specialty: document.getElementById('specialtyFilter'), goal: document.getElementById('goalFilter'),
    price: document.getElementById('priceFilter'), rating: document.getElementById('ratingFilter'), language: document.getElementById('languageFilter'), sort: document.getElementById('sortFilter')
  };
  filters.goal.innerHTML += goals.map(g => `<option>${g}</option>`).join('');
  grid.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';
  setTimeout(render, 600);

  Object.values(filters).forEach(el => el.addEventListener('input', render));
  document.getElementById('priceValue').textContent = `Up to $${filters.price.value}`;
  filters.price.addEventListener('input', () => document.getElementById('priceValue').textContent = `Up to $${filters.price.value}`);

  function render() {
    let filtered = [...coaches].filter(c => {
      const q = filters.search.value.toLowerCase();
      return (!q || `${c.name} ${c.bio}`.toLowerCase().includes(q))
        && (!filters.specialty.value || c.specialty === filters.specialty.value)
        && (!filters.goal.value || c.goals.includes(filters.goal.value))
        && c.price <= Number(filters.price.value)
        && (!filters.rating.checked || c.rating >= 4)
        && (!filters.language.value || c.language.includes(filters.language.value));
    });
    if (filters.sort.value === 'price') filtered.sort((a,b) => a.price - b.price);
    if (filters.sort.value === 'rating') filtered.sort((a,b) => b.rating - a.rating);
    grid.innerHTML = filtered.length ? filtered.map(app.coachCard).join('') : '<p class="muted">No coaches match your filters.</p>';
  }
});
