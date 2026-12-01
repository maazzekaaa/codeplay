'use strict';
/* =========================================================
   IKON SVG CODEPLAY (pengganti emoji)
   - Pakai di template JS : icon('home')  atau  icon('star', 'besar')
   - Pakai di HTML statis : <i data-icon="home"></i>  (diubah otomatis saat halaman dimuat)
   - Tambah ikon baru     : tambahkan entri di objek ICONS di bawah
     (gambar 24×24, garis memakai currentColor sehingga ikut warna teks)
   ========================================================= */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  book: '<path d="M2 5.5C4.5 4 8 4 12 6c4-2 7.5-2 10-.5V19c-2.5-1.5-6-1.5-10 .5-4-2-7.5-2-10-.5z"/><path d="M12 6v13.5"/>',
  gamepad: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10.5v4M5 12.5h4"/><circle cx="15.5" cy="11.5" r="1.1" fill="currentColor"/><circle cx="18" cy="14" r="1.1" fill="currentColor"/>',
  library: '<path d="M4 4h4v16H4zM10 4h4v16h-4z"/><path d="m16 5.2 3.6-.9 3.2 15-3.6.9z"/>',
  quiz: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4"/><path d="m9 13 2 2 4-4"/>',
  trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"/><path d="M12 14v4M8 21h8l-1-3H9z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  musicOff: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/><path d="M3 3l18 18"/>',
  volume: '<path d="M4 9.5h3.5L12 5v14l-4.5-4.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  mute: '<path d="M4 9.5h3.5L12 5v14l-4.5-4.5H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  ok: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/>',
  no: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
  alert: '<path d="M12 3.5 2.8 20h18.4z"/><path d="M12 10v4.5M12 17.5v.01"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  play: '<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  flame: '<path d="M12 22c4 0 7-2.7 7-6.8 0-4.2-3.4-6.4-4.4-10.2-2.4 1.6-3.6 4-3.6 6.2-1.3-.8-2-2.3-2-3.7C7.1 9 5 11.7 5 15.2 5 19.3 8 22 12 22z"/>',
  medal: '<circle cx="12" cy="15" r="6"/><path d="M8.5 10 6 3h4l2 5M15.5 10 18 3h-4l-2 5"/>',
  star: '<path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/>',
  printer: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
  rocket: '<path d="M12 15c4-3 7-7 7.5-12-5 .5-9 3.5-12 7.5z"/><path d="M8 10.5H4.5L7 7h4M13.5 16v3.5L17 17v-4"/><path d="M7.5 16.5C5.5 17 4.5 18.5 4.5 20.5c2 0 3.5-1 4-3"/>',
  puzzle: '<path d="M4 8h3.5a2 2 0 1 1 4 0H15v3.5a2 2 0 1 1 0 4V20H4z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  box: '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>',
  branch: '<path d="M12 21v-7M12 14 6.5 6.5M12 14l5.5-7.5"/><path d="M6 10.5V6h4.5M18 10.5V6h-4.5"/>',
  repeat: '<path d="M4 11V9a3 3 0 0 1 3-3h13"/><path d="m17 3 3 3-3 3"/><path d="M20 13v2a3 3 0 0 1-3 3H4"/><path d="m7 21-3-3 3-3"/>',
  pencil: '<path d="M4 20h4L19.5 8.5a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m14 6 4 4"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
  party: '<path d="M4 20 8.5 8l7.5 7.5z"/><path d="M13 4.5c.5 1.5 0 3-1.5 3.5M19.5 11c-1.5-.5-3 0-3.5 1.5M16 3v2M21 8h-2M19 4l-1.5 1.5"/>',
  backspace: '<path d="M8 5h12v14H8l-6-7z"/><path d="m11.5 9.5 5 5M16.5 9.5l-5 5"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  spinner: '<path d="M12 3a9 9 0 1 1-9 9"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.01"/>',
  sparkle: '<path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z"/><path d="M19 16.5c.2 1.3.9 2 2.2 2.2-1.3.2-2 .9-2.2 2.2-.2-1.3-.9-2-2.2-2.2 1.3-.2 2-.9 2.2-2.2z"/>'
};

function icon(name, cls = '') {
  return `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.sparkle}</svg>`;
}

/* ---- ilustrasi berwarna (robot & bendera untuk game) ---- */
const ART = {
  robot: `<svg class="robot-art" viewBox="0 0 48 48" aria-hidden="true">
    <g stroke="#1d1b3a" stroke-width="3" stroke-linejoin="round">
      <path d="M24 5v6" stroke-linecap="round"/><circle class="antenna" cx="24" cy="5" r="3" fill="#ff6b57"/>
      <rect x="4" y="19" width="5" height="10" rx="2.5" fill="#ffb626"/><rect x="39" y="19" width="5" height="10" rx="2.5" fill="#ffb626"/>
      <rect x="8" y="11" width="32" height="25" rx="9" fill="#6c4cf1"/>
      <rect x="13" y="16.5" width="22" height="12" rx="6" fill="#fff"/>
      <path d="M16 36v5.5h16V36" fill="#0fa896"/>
    </g>
    <g class="eyes" fill="#1d1b3a"><circle cx="19.5" cy="22.5" r="2.6"/><circle cx="28.5" cy="22.5" r="2.6"/></g>
  </svg>`,
  flag: `<svg class="flag-art" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M13 44V6" stroke="#1d1b3a" stroke-width="3.5" stroke-linecap="round"/>
    <path class="cloth" d="M13 7h24l-6 8 6 8H13z" fill="#ff6b57" stroke="#1d1b3a" stroke-width="3" stroke-linejoin="round"/>
  </svg>`
};

/* ubah semua <i data-icon="..."> di dalam root menjadi SVG */
function hydrateIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach(el => { el.outerHTML = icon(el.dataset.icon, el.className); });
}
