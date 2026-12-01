'use strict';
/* ============ ROUTER (berbasis hash: #/halaman/param1/param2) ============
   Setiap file di js/pages/ mendaftarkan dirinya:
     Router.add('nama', { title: 'Judul', render(p1, p2) { ... } })
   Perpindahan halaman memakai View Transitions API (animasi halus),
   dengan cadangan animasi CSS biasa untuk peramban lama.
   ======================================================================= */
const app = $('#app');
const Router = {
  pages: {},
  cleanups: [],
  add(name, page) { this.pages[name] = page; },
  /* daftarkan fungsi pembersih (timer, event listener) untuk halaman aktif */
  onLeave(fn) { this.cleanups.push(fn); },
  render() {
    this.cleanups.forEach(fn => fn()); this.cleanups = [];
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const name = this.pages[parts[0]] ? parts[0] : 'beranda';
    const page = this.pages[name];
    $$('#nav a').forEach(a => { const on = a.dataset.p === name; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
    page.render(parts[1], parts[2]);
    document.title = (page.title ? page.title + ' · ' : '') + 'CODEPLAY';
    UI.afterRender(app);
    UI.moveNavIndicator();
    if (UI.closeMenu) UI.closeMenu();
    updatePill();
  },
  /* pindah halaman dengan transisi */
  go(scrollTop = true) {
    let ran = false;
    const swap = () => { if (ran) return; ran = true; this.render(); if (scrollTop) window.scrollTo(0, 0); };
    if (document.startViewTransition && !reduceMotion() && !document.hidden) {
      document.documentElement.classList.toggle('vt-back', this.isBack());
      const vt = document.startViewTransition(swap);
      [vt.ready, vt.finished, vt.updateCallbackDone].forEach(p => p && p.catch(() => {}));  // transisi yang dilewati bukan error
      // pengaman: bila transisi tertahan (tab di latar belakang, dsb.), tetap tampilkan halaman
      setTimeout(() => { if (!ran) { if (vt.skipTransition) vt.skipTransition(); swap(); } }, 400);
    } else {
      this.isBack();
      swap();
      app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter');
    }
  },
  /* arah animasi: mundur bila menu tujuan ada di kiri menu sebelumnya */
  _last: null,
  isBack() {
    const order = $$('#nav a').map(a => a.dataset.p), cur = (location.hash.replace(/^#\/?/, '').split('/')[0]) || 'beranda';
    const back = this._last !== null && order.indexOf(cur) < order.indexOf(this._last);
    this._last = cur; return back;
  },
  /* render ulang tanpa scroll ke atas (mis. setelah tombol ditekan) */
  refresh() { const y = scrollY; this.render(); window.scrollTo(0, y); },
  start() {
    window.addEventListener('hashchange', () => this.go());
    this._last = (location.hash.replace(/^#\/?/, '').split('/')[0]) || 'beranda';
    this.render();
    app.classList.add('enter');
  }
};
