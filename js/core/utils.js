'use strict';
/* ============ UTIL UMUM ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const topic = id => TOPICS.find(t => t.id === id);
/* bintang SVG: stars(2) → ★★☆ ; miniStars(2) → ★★ kecil (untuk tombol level) */
const starSvg = on => `<svg class="st ${on ? 'on' : 'off'}" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>`;
const stars = n => `<span class="stars" role="img" aria-label="${n} dari 3 bintang">${[0, 1, 2].map(i => starSvg(i < n)).join('')}</span>`;
const miniStars = n => n ? `<span class="stars mini" aria-label="${n} bintang">${starSvg(true).repeat(n)}</span>` : '';
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const DIRS = { U: [-1, 0], D: [1, 0], L: [0, -1], R: [0, 1] };
const ARW = { U: '↑', D: '↓', L: '←', R: '→' };
/* isi satu bagian materi: paragraf, daftar poin, kode, dan catatan penting */
const materiBody = m => `<p>${esc(m.p)}</p>`
  + (m.list ? `<ul class="mlist">${m.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '')
  + (m.code ? codeBlock(m.code) : '')
  + (m.tip ? `<div class="tip">${icon('bulb')}<p>${esc(m.tip)}</p></div>` : '');
/* kotak umpan balik jawaban: status, jawaban siswa vs kunci, lalu pembahasan bertahap */
const feedbackHTML = (ok, q, given) => {
  const key = q.type === 'input' ? q.a : q.opts[q.a];
  const steps = String(q.why || '').split('\n').filter(Boolean);
  const why = steps.length > 1
    ? `<ol>${steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`
    : `<p>${esc(steps[0] || '')}</p>`;
  return `${icon(ok ? 'ok' : 'no')}<div class="fb-body">
    <b class="fb-title">${ok ? 'Benar!' : 'Belum tepat.'}</b>
    ${ok ? '' : `<p class="fb-ans">Jawabanmu: <span>${esc(given)}</span><br>Jawaban yang benar: <b>${esc(key)}</b></p>`}
    <div class="why"><span class="why-label">${icon('bulb')} Pembahasan</span>${why}</div>
  </div>`;
};
/* blok kode dengan tombol salin */
const codeBlock = code => `<div class="codebox"><pre class="code">${esc(code)}</pre><button class="copy" type="button">${icon('copy')}<span>Salin</span></button></div>`;
