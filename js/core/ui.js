'use strict';
/* =========================================================
   KOMPONEN UI: toast, suara, confetti, animasi & efek interaktif
   ========================================================= */
const UI = {};

/* ---- toast (notifikasi kecil di pojok kanan bawah) ---- */
UI.toast = (text, type = 'info', ms = 2800) => {
  const box = $('#toasts'), el = document.createElement('div');
  const ic = { good: 'ok', bad: 'no', info: 'info', star: 'star', medal: 'medal' }[type] || 'info';
  el.className = 'toast ' + type; el.setAttribute('role', 'status');
  el.innerHTML = `${icon(ic)}<span>${text}</span><i class="toast-time" style="animation-duration:${ms}ms"></i>`;
  box.appendChild(el);
  const close = () => { el.classList.add('out'); el.addEventListener('animationend', () => el.remove(), { once: true }); };
  const t = setTimeout(close, ms);
  el.onclick = () => { clearTimeout(t); close(); };
};

/* ---- suara (Web Audio, tanpa file) ---- */
const SOUND_KEY = 'codeplay_sound';
UI.soundOn = (() => { try { return localStorage.getItem(SOUND_KEY) !== 'off'; } catch (e) { return true; } })();
let actx = null;
UI.sfx = kind => {
  if (!UI.soundOn) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = { click: [[520, .05]], step: [[380, .04]], good: [[660, .08], [880, .12]], bad: [[220, .12], [170, .16]], win: [[523, .1], [659, .1], [784, .1], [1047, .22]] }[kind] || [[440, .05]];
    let t = actx.currentTime;
    notes.forEach(([f, d]) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = kind === 'bad' ? 'sawtooth' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + d); t += d * .9;
    });
  } catch (e) { /* audio tidak didukung */ }
};
UI.setSound = on => {
  UI.soundOn = on;
  try { localStorage.setItem(SOUND_KEY, on ? 'on' : 'off'); } catch (e) { /* abaikan */ }
  const b = $('#soundBtn');
  b.innerHTML = icon(on ? 'volume' : 'mute'); b.setAttribute('aria-pressed', on); b.title = on ? 'Matikan suara' : 'Nyalakan suara';
};

/* ---- confetti (canvas) ---- */
UI.confetti = (count = 120, origin) => {
  if (reduceMotion()) return;
  const cv = $('#confetti'), cx = cv.getContext('2d');
  cv.width = innerWidth; cv.height = innerHeight;
  const ox = origin ? origin.x : innerWidth / 2, oy = origin ? origin.y : innerHeight * .35;
  const colors = ['#6c4cf1', '#0fa896', '#ff6b57', '#ffb626', '#1d1b3a'];
  const ps = Array.from({ length: count }, () => {
    const a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 10;
    return { x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, s: 6 + Math.random() * 6,
      r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: colors[(Math.random() * colors.length) | 0], round: Math.random() < .3 };
  });
  let frames = 0;
  (function tick() {
    cx.clearRect(0, 0, cv.width, cv.height);
    const fade = Math.min(1, (170 - frames) / 40);
    ps.forEach(p => {
      p.vy += .32; p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      cx.save(); cx.globalAlpha = fade; cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c;
      if (p.round) { cx.beginPath(); cx.arc(0, 0, p.s / 2.4, 0, 7); cx.fill(); } else cx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .66);
      cx.restore();
    });
    if (++frames < 170) requestAnimationFrame(tick); else cx.clearRect(0, 0, cv.width, cv.height);
  })();
};
/* confetti yang meledak dari posisi sebuah elemen */
UI.burstFrom = (el, count = 90) => { const r = el.getBoundingClientRect(); UI.confetti(count, { x: r.left + r.width / 2, y: r.top + r.height / 2 }); };

/* ---- angka naik bertahap ---- */
UI.countUp = (el, to, ms = 800, suffix = '') => {
  if (reduceMotion()) { el.textContent = to + suffix; return; }
  const t0 = performance.now();
  (function f(now) { const k = Math.min(1, (now - t0) / ms); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suffix; if (k < 1) requestAnimationFrame(f); })(t0);
};

/* ---- indikator menu yang meluncur ke menu aktif ---- */
UI.moveNavIndicator = () => {
  const ind = $('#navInd'), on = $('#nav a.on');
  if (!ind) return;
  if (!on || !on.offsetWidth) { ind.style.opacity = 0; return; }
  ind.style.opacity = 1;
  ind.style.transform = `translate(${on.offsetLeft}px, ${on.offsetTop}px)`;
  ind.style.width = on.offsetWidth + 'px'; ind.style.height = on.offsetHeight + 'px';
};

/* ---- dijalankan setelah setiap halaman dirender ---- */
let revealObs = null;
UI.afterRender = root => {
  hydrateIcons(root);
  if (revealObs) revealObs.disconnect();
  const items = $$('.reveal', root);
  if ('IntersectionObserver' in window && !reduceMotion()) {
    let batch = 0;
    revealObs = new IntersectionObserver(es => {
      es.filter(e => e.isIntersecting).forEach(e => {
        e.target.style.setProperty('--d', (batch++ % 6) * .06 + 's'); e.target.classList.add('in'); revealObs.unobserve(e.target);
      });
      batch = 0;
    }, { threshold: .1, rootMargin: '0px 0px -40px 0px' });
    items.forEach(el => revealObs.observe(el));
  } else items.forEach(el => el.classList.add('in'));
  // isi meter progres dengan animasi
  requestAnimationFrame(() => requestAnimationFrame(() => $$('[data-w]', root).forEach(el => { el.style.width = el.dataset.w + '%'; })));
};

/* ---- efek ripple saat tombol ditekan ---- */
document.addEventListener('pointerdown', e => {
  const el = e.target.closest('button, .btn, .tab, #nav a, .pager a');
  if (!el || el.disabled || reduceMotion()) return;
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  el.classList.add('has-ripple');
  const r = el.getBoundingClientRect(), size = Math.max(r.width, r.height) * 2.2, rp = document.createElement('span');
  rp.className = 'ripple';
  rp.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
  el.appendChild(rp);
  rp.addEventListener('animationend', () => rp.remove(), { once: true });
});

/* ---- efek miring 3D mengikuti kursor (elemen ber-class .tilt) ---- */
document.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || reduceMotion()) return;
  const el = e.target.closest('.tilt');
  $$('.tilt.tilting').forEach(t => { if (t !== el) { t.classList.remove('tilting'); t.style.removeProperty('--rx'); t.style.removeProperty('--ry'); } });
  if (!el) return;
  const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  el.classList.add('tilting');
  el.style.setProperty('--rx', (-y * 8).toFixed(2) + 'deg'); el.style.setProperty('--ry', (x * 10).toFixed(2) + 'deg');
  el.style.setProperty('--mx', (x + .5) * 100 + '%'); el.style.setProperty('--my', (y + .5) * 100 + '%');
}, { passive: true });

/* tombol "Salin" pada blok kode (delegasi, cukup dipasang sekali) */
document.addEventListener('click', e => {
  const b = e.target.closest('.copy'); if (!b) return;
  const text = b.previousElementSibling.textContent, lbl = $('span', b);
  const done = () => { b.classList.add('copied'); lbl.textContent = 'Tersalin'; UI.sfx('click'); setTimeout(() => { b.classList.remove('copied'); lbl.textContent = 'Salin'; }, 1400); };
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => UI.toast('Gagal menyalin', 'bad'));
  else UI.toast('Peramban tidak mendukung salin otomatis', 'bad');
});

/* ---- perilaku header: ikon, menu mobile, bayangan saat scroll, tombol ke atas ---- */
UI.initChrome = () => {
  hydrateIcons(document);
  const nav = $('#nav'), menu = $('#menuBtn');
  const setMenu = open => {
    nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open);
    menu.innerHTML = icon(open ? 'x' : 'menu'); setTimeout(UI.moveNavIndicator, 320);
  };
  menu.onclick = () => setMenu(!nav.classList.contains('open'));
  UI.closeMenu = () => { if (nav.classList.contains('open')) setMenu(false); };
  $('#soundBtn').onclick = () => { UI.setSound(!UI.soundOn); UI.toast(UI.soundOn ? 'Suara menyala' : 'Suara dimatikan'); };
  UI.setSound(UI.soundOn);
  const toTop = $('#toTop');
  toTop.onclick = () => window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' });
  window.addEventListener('scroll', () => {
    $('.top').classList.toggle('scrolled', scrollY > 10);
    toTop.classList.toggle('show', scrollY > 600);
  }, { passive: true });
  window.addEventListener('resize', UI.moveNavIndicator);
  // posisikan indikator setelah font selesai dimuat
  if (document.fonts) document.fonts.ready.then(UI.moveNavIndicator);
};
