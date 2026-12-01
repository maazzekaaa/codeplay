'use strict';
/* =========================================================
   PUSAT NOTIFIKASI
   Pesan (materi selesai, rekor baru, skor terbaik, dll.) tidak lagi
   muncul sebagai pop-up di atas konten. Pesan masuk ke daftar di
   tombol lonceng pada navbar, dengan angka penanda yang belum dibaca.
   - Tambah pesan dari kode mana pun: UI.notify('Teks', 'good')
     jenis: good · bad · info · star · medal
   - Riwayat (maks. 20 pesan) disimpan di perangkat.
   ========================================================= */
const Notif = (() => {
  const KEY = 'codeplay_notif', MAX = 20;
  const ICON = { good: 'ok', bad: 'no', info: 'info', star: 'star', medal: 'medal' };
  let items = [];
  try { items = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { items = []; }
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* abaikan */ } };

  const ago = ts => {
    const s = Math.round((Date.now() - ts) / 1000);
    if (s < 60) return 'baru saja';
    if (s < 3600) return Math.floor(s / 60) + ' menit lalu';
    if (s < 86400) return Math.floor(s / 3600) + ' jam lalu';
    return Math.floor(s / 86400) + ' hari lalu';
  };
  const unread = () => items.filter(n => !n.read).length;

  function renderBadge() {
    const b = $('#notifBadge'), n = unread();
    b.textContent = n > 9 ? '9+' : n; b.hidden = !n;
    $('#notifBtn').setAttribute('aria-label', n ? `Notifikasi, ${n} belum dibaca` : 'Notifikasi');
  }
  function renderList() {
    $('#notifList').innerHTML = items.length
      ? items.map(n => `<li class="${n.type} ${n.read ? '' : 'unread'}">${icon(ICON[n.type] || 'info')}<div><p>${n.text}</p><small>${ago(n.ts)}</small></div></li>`).join('')
      : `<li class="empty">${icon('bell')}<div><p>Belum ada notifikasi.</p><small>Pesan seperti "materi selesai" atau "rekor baru" akan muncul di sini.</small></div></li>`;
    $('#notifClear').disabled = !items.length;
  }
  function open(state) {
    const panel = $('#notifPanel'), btn = $('#notifBtn');
    const show = state ?? panel.hidden;
    panel.hidden = !show; btn.setAttribute('aria-expanded', show);
    if (show) {
      renderList();
      items.forEach(n => { n.read = true; }); persist(); renderBadge();
      if (UI.closeMenu) UI.closeMenu();
    }
  }
  function add(text, type = 'info') {
    items.unshift({ text, type, ts: Date.now(), read: false });
    items = items.slice(0, MAX); persist(); renderBadge();
    if (!$('#notifPanel').hidden) { renderList(); items[0].read = true; persist(); renderBadge(); }
    // tanda halus: lonceng bergoyang sebentar, tanpa menutupi konten
    const btn = $('#notifBtn'); btn.classList.remove('ring-it'); void btn.offsetWidth; btn.classList.add('ring-it');
  }
  function init() {
    $('#notifBtn').onclick = e => { e.stopPropagation(); open(); };
    $('#notifClear').onclick = () => { items = []; persist(); renderList(); renderBadge(); };
    $('#notifPanel').onclick = e => e.stopPropagation();
    document.addEventListener('click', () => open(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });
    window.addEventListener('hashchange', () => open(false));
    renderBadge();
  }
  return { init, add, open, count: () => items.length, unread };
})();

/* nama lama tetap bisa dipakai: UI.toast(...) sekarang masuk ke pusat notifikasi */
UI.notify = (text, type) => Notif.add(text, type);
UI.toast = UI.notify;
