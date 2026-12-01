'use strict';
/* ============ PROGRES (disimpan di localStorage) ============ */
const KEY = 'codeplay_progress_v1';
const fresh = () => ({ materi: {}, game: {}, quiz: null, lkpd: {}, latihan: {} });
function loadP() { try { return Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { return fresh(); } }
let P = loadP();

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* penyimpanan tidak tersedia */ }
  updatePill();
}
function gameDone(id) {
  const g = P.game[id]; if (!g) return false;
  if (MAZES[id]) return Object.keys(g.levels || {}).length >= MAZES[id].length;
  return g.best != null;
}
function percent() {
  let n = 0;
  TOPICS.forEach(t => { if (P.materi[t.id]) n++; if (gameDone(t.id)) n++; });
  if (P.quiz) n++;
  return Math.round(n / 9 * 100);
}
/* langkah berikutnya yang disarankan untuk siswa */
function nextStep() {
  for (const t of TOPICS) {
    if (!P.materi[t.id]) return { href: `#/materi/${t.id}`, label: `Baca materi ${t.short}`, t };
    if (!gameDone(t.id)) return { href: `#/game/${t.id}`, label: `Main ${t.game}`, t };
  }
  if (!P.quiz) return { href: '#/kuis', label: 'Kerjakan kuis evaluasi' };
  return { href: '#/progres', label: 'Lihat pencapaianmu' };
}
/* lencana pencapaian */
function badges() {
  const totalStars = Object.values(P.game).reduce((s, g) => s + Object.values(g.levels || {}).reduce((a, b) => a + b, 0), 0);
  return [
    { e: 'book', name: 'Pembaca Rajin', ok: TOPICS.every(t => P.materi[t.id]), how: 'Baca semua materi' },
    { e: 'compass', name: 'Pemandu Robot', ok: gameDone('algo'), how: 'Selesaikan Logic Maze' },
    { e: 'repeat', name: 'Raja Loop', ok: gameDone('loop'), how: 'Selesaikan Loop Challenge' },
    { e: 'star', name: 'Kolektor Bintang', ok: totalStars >= 15, how: 'Kumpulkan 15 bintang di labirin' },
    { e: 'bulb', name: 'Nilai Sempurna', ok: !!P.quiz && P.quiz.best === P.quiz.total, how: 'Kuis 100%' },
    { e: 'trophy', name: 'Tamat!', ok: percent() === 100, how: 'Progres 100%' }
  ];
}
let lastPct = null;
function updatePill() {
  const p = percent();
  $('#pillText').textContent = p + '%';
  $('#pillRing').style.setProperty('--p', p);
  $('#topMeter').style.width = p + '%';
  if (lastPct !== null && p > lastPct) { const pill = $('#pill'); pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump'); }
  lastPct = p;
}
