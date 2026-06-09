// ============================================================
//  MAIN.JS — Index Page Script
//  WebGIS Objek Wisata Alam Lampung Selatan
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // --- NAVBAR SCROLL ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // --- MOBILE TOGGLE ---
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');
  if (toggle) {
    toggle.addEventListener('click', () => menu.classList.toggle('open'));
  }

  // --- RENDER CARDS ---
  const grid = document.getElementById('wisataGrid');
  if (grid) renderCards('all');

  // --- FILTER ---
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCards(btn.dataset.filter);
    });
  });

  // --- COUNTER ANIMATION ---
  const counters = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));

});

// ---------- RENDER WISATA CARDS ----------
function renderCards(filter) {
  const grid = document.getElementById('wisataGrid');
  grid.innerHTML = '';

  const filtered = filter === 'all'
    ? dataWisata
    : dataWisata.filter(w => getKategoriGroup(w.kategori) === filter);

  filtered.forEach((w, i) => {
    const card = document.createElement('div');
    card.className = 'wisata-card';
    card.style.animationDelay = `${i * 0.05}s`;

    const imgContent = w.gambar
      ? `<img src="../ObjekWisataLamsel_Data/assets/gambar/${w.gambar}" alt="${w.nama}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
      : '';
    const placeholder = `<div class="card-img-placeholder" style="${w.gambar ? 'display:none' : ''}">${w.icon}</div>`;

    card.innerHTML = `
      <div class="card-img-wrap">
        ${imgContent}
        ${placeholder}
        <span class="card-kategori">${w.kategori}</span>
      </div>
      <div class="card-body">
        <div class="card-no">No. ${String(w.no).padStart(2,'0')}</div>
        <h3>${w.nama}</h3>
        <div class="card-location">
          <i class="fas fa-map-marker-alt"></i>
          <span>Kec. ${w.kecamatan}</span>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

// ---------- COUNTER ANIMATION ----------
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1500;
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}
