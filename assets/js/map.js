// ============================================================
//  MAP.JS — Leaflet WebGIS Script
//  WebGIS Objek Wisata Alam Lampung Selatan
// ============================================================

let map, markerLayer, geojsonLayer, allMarkers = [];

document.addEventListener('DOMContentLoaded', () => {

  // ---- INIT MAP ----
  map = L.map('map', { center: [-5.73, 105.62], zoom: 11, zoomControl: false });
  L.control.zoom({ position: 'bottomright' }).addTo(map);

  // ---- BASE LAYERS ----
  const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://openstreetmap.org">OpenStreetMap</a>', maxZoom: 19
  });
  const satelit = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: '© Esri & contributors', maxZoom: 19
  });
  const dark = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '© CartoDB', maxZoom: 19
  });
  const topo = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenTopoMap', maxZoom: 17
  });

  osm.addTo(map);
  L.control.layers(
    { "🗺 OpenStreetMap": osm, "🛰 Satelit (Esri)": satelit, "🌍 CartoDB Dark": dark, "🗾 Topo": topo },
    {},
    { position: 'topright', collapsed: true }
  ).addTo(map);

  L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(map);

  // ---- LOAD GEOJSON ----
  loadGeoJSON();

  // ---- MARKERS dari data.js ----
  markerLayer = L.layerGroup().addTo(map);
  renderMarkers(dataWisata);
  renderSidebarList(dataWisata);

  // ---- FILTER ----
  document.querySelectorAll('.map-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.map-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      const filtered = f === 'all' ? dataWisata
        : dataWisata.filter(w => getKategoriGroup(w.kategori) === f
            || w.kategori === f);
      markerLayer.clearLayers();
      allMarkers = [];
      renderMarkers(filtered);
      renderSidebarList(filtered);
    });
  });

  // ---- SEARCH ----
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.toLowerCase().trim();
      const filtered = q
        ? dataWisata.filter(w =>
            w.nama.toLowerCase().includes(q) ||
            w.kecamatan.toLowerCase().includes(q) ||
            w.kategori.toLowerCase().includes(q))
        : dataWisata;
      markerLayer.clearLayers();
      allMarkers = [];
      renderMarkers(filtered);
      renderSidebarList(filtered);
    });
  }

  // ---- SIDEBAR TOGGLE MOBILE ----
  const toggleBtn = document.getElementById('sidebarToggle');
  const sidebar   = document.getElementById('sidebar');
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
  }

  // ---- TOMBOL RESET VIEW ----
  const resetBtn = document.getElementById('resetView');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      map.setView([-5.73, 105.62], 11);
    });
  }

});

// ==========================================
//  RENDER MARKERS dari dataWisata (data.js)
// ==========================================
function renderMarkers(data) {
  data.forEach(w => {
    const color = getMarkerColor(w.kategori);
    const icon = L.divIcon({
      className: '',
      html: `<div class="custom-marker" style="background:${color}"><span>${w.icon}</span></div>`,
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -44]
    });
    const marker = L.marker([w.lat, w.lng], { icon })
      .bindPopup(buildPopup(w), { maxWidth: 280, className: 'custom-popup' })
      .addTo(markerLayer);
    allMarkers.push({ marker, data: w });
  });
}

// ==========================================
//  BUILD POPUP HTML
// ==========================================
function buildPopup(w) {
  const imgPath = w.gambar
    ? `../../ObjekWisataLamsel_Data/assets/gambar/${w.gambar}`
    : null;
  const imgHtml = imgPath
    ? `<img src="${imgPath}" class="popup-img" onerror="this.style.display='none'" alt="${w.nama}"/>`
    : `<div class="popup-img-placeholder">${w.icon}</div>`;

  return `
    <div class="popup-content">
      ${imgHtml}
      <div class="popup-body">
        <span class="popup-no">No. ${String(w.no).padStart(2,'0')}</span>
        <h3 class="popup-title">${w.nama}</h3>
        <span class="popup-kategori">${w.kategori}</span>
        <div class="popup-info">
          <div><i class="fas fa-map-pin"></i> <b>Kecamatan:</b> ${w.kecamatan}</div>
          <div><i class="fas fa-home"></i> <b>Desa:</b> ${w.desa}</div>
          <div><i class="fas fa-location-dot"></i> ${w.alamat}</div>
          <div><i class="fas fa-crosshairs"></i> ${w.lat.toFixed(6)}, ${w.lng.toFixed(6)}</div>
        </div>
        <a class="popup-gmaps"
           href="https://maps.google.com/?q=${w.lat},${w.lng}"
           target="_blank" rel="noopener">
          <i class="fas fa-map-marked-alt"></i> Buka di Google Maps
        </a>
      </div>
    </div>`;
}

// ==========================================
//  SIDEBAR LIST
// ==========================================
function renderSidebarList(data) {
  const list = document.getElementById('wisataList');
  if (!list) return;
  list.innerHTML = '';
  const countEl = document.getElementById('listCount');
  if (countEl) countEl.textContent = `${data.length} lokasi`;

  data.forEach(w => {
    const item = document.createElement('div');
    item.className = 'list-item';
    item.innerHTML = `
      <div class="list-icon" style="background:${getMarkerColor(w.kategori)}">${w.icon}</div>
      <div class="list-text">
        <div class="list-nama">${w.nama}</div>
        <div class="list-kec"><i class="fas fa-map-pin"></i> Kec. ${w.kecamatan}</div>
      </div>`;
    item.addEventListener('click', () => {
      map.setView([w.lat, w.lng], 15);
      const found = allMarkers.find(m => m.data.no === w.no);
      if (found) found.marker.openPopup();
      if (window.innerWidth < 768) document.getElementById('sidebar').classList.remove('open');
    });
    list.appendChild(item);
  });
}

// ==========================================
//  LOAD GEOJSON
// ==========================================
function loadGeoJSON() {
  fetch('../../ObjekWisataLamsel_Data/data/wisata_lampung_selatan.geojson')
    .then(r => { if (!r.ok) throw new Error('GeoJSON not found'); return r.json(); })
    .then(data => {
      geojsonLayer = L.geoJSON(data, {
        pointToLayer: () => null,   // marker sudah dari data.js, GeoJSON hanya untuk layer info
        onEachFeature: (feature, layer) => {
          // GeoJSON bisa dipakai untuk polygon batas wilayah di masa depan
        },
        style: {
          color: '#1e90d4', weight: 2,
          fillColor: '#5bc4f5', fillOpacity: 0.12
        }
      }).addTo(map);

      const statusEl = document.getElementById('geojsonStatus');
      if (statusEl) {
        statusEl.innerHTML = '<i class="fas fa-check-circle" style="color:#00d4aa"></i> GeoJSON dimuat';
      }
      console.log(`✅ GeoJSON dimuat: ${data.features.length} fitur`);
    })
    .catch(err => {
      console.warn('ℹ️ GeoJSON:', err.message);
      const statusEl = document.getElementById('geojsonStatus');
      if (statusEl) {
        statusEl.innerHTML = '<i class="fas fa-circle-info" style="color:#ff9800"></i> GeoJSON belum ada';
      }
    });
}
