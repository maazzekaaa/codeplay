'use strict';
/* =========================================================
   MUSIK LATAR CODEPLAY
   Dibuat langsung dengan Web Audio API (tanpa file mp3),
   jadi ringan dan bebas hak cipta.
   - Ubah tempo, akor, atau volume di bagian PENGATURAN di bawah.
   - Pilihan on/off disimpan di perangkat (localStorage).
   ========================================================= */
const Music = (() => {
  /* ---------- PENGATURAN ---------- */
  const TEMPO = 84;            // ketukan per menit (makin kecil makin santai)
  const VOLUME = 0.18;         // volume keseluruhan (0 – 1); naikkan bila kurang keras
  // progresi akor C – Am – F – G (nada dalam MIDI; 60 = C tengah)
  const CHORDS = [
    [48, 60, 64, 67, 71],      // Cmaj7
    [45, 57, 60, 64, 67],      // Am7
    [41, 57, 60, 65, 69],      // Fmaj7
    [43, 55, 59, 62, 65]       // G7
  ];
  // pola melodi arpeggio per birama (indeks ke nada akor, -1 = diam)
  const ARP = [[1, 2, 3, 4, 3, 2, 3, -1], [1, 3, 2, 4, -1, 3, 2, 1]];
  const KEY = 'codeplay_music';

  /* ---------- mesin ---------- */
  let ctx = null, master = null, filter = null, timer = null;
  let playing = false, step = 0, nextTime = 0;
  const STEP = 60 / TEMPO / 2;               // seperdelapan ketukan
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  function setup() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0;
    filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 2600;
    master.connect(filter).connect(ctx.destination);
  }
  /* satu nada lembut dengan naik-turun volume (envelope) */
  function note(midi, t, dur, type, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = hz(midi);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(0.08, dur / 3));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.05);
  }
  /* jadwalkan nada sedikit ke depan agar ritme tetap stabil */
  function schedule() {
    while (nextTime < ctx.currentTime + 0.2) {
      const bar = Math.floor(step / 8) % CHORDS.length, beat = step % 8, chord = CHORDS[bar];
      if (beat === 0) {
        chord.slice(1).forEach(m => note(m, nextTime, STEP * 8, 'sine', 0.16));   // pad akor
        note(chord[0], nextTime, STEP * 3, 'triangle', 0.35);                   // bas
      }
      if (beat === 4) note(chord[0] + 7, nextTime, STEP * 3, 'triangle', 0.22);
      const k = ARP[Math.floor(step / 32) % ARP.length][beat];
      if (k >= 0) note(chord[k] + 12, nextTime, STEP * 1.6, 'triangle', 0.13);  // melodi
      nextTime += STEP; step++;
    }
  }
  function start() {
    setup();
    if (ctx.state === 'suspended') ctx.resume();
    if (playing) return;
    playing = true; nextTime = ctx.currentTime + 0.05;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.linearRampToValueAtTime(VOLUME, ctx.currentTime + 1.5);       // masuk perlahan
    timer = setInterval(schedule, 50); schedule();
    updateButton();
  }
  function stop() {
    if (!playing) return;
    playing = false; clearInterval(timer);
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);           // keluar perlahan
    updateButton();
  }

  /* ---------- preferensi & tombol ---------- */
  const wanted = () => { try { return localStorage.getItem(KEY) !== 'off'; } catch (e) { return true; } };
  const remember = on => { try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) { /* abaikan */ } };
  function updateButton() {
    const b = $('#musicBtn'); if (!b) return;
    b.innerHTML = icon(playing ? 'music' : 'musicOff') + '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>';
    b.classList.toggle('playing', playing);
    b.setAttribute('aria-pressed', playing);
    b.title = playing ? 'Matikan musik latar' : 'Nyalakan musik latar';
  }
  function toggle() {
    if (playing) { stop(); remember(false); UI.toast('Musik latar dimatikan'); }
    else { start(); remember(true); UI.toast('Musik latar menyala'); }
  }
  function init() {
    updateButton();
    $('#musicBtn').onclick = e => { e.stopPropagation(); toggle(); };
    // peramban hanya mengizinkan suara setelah ada interaksi pertama
    const first = e => {
      document.removeEventListener('pointerdown', first); document.removeEventListener('keydown', first);
      if (e.target.closest && e.target.closest('#musicBtn')) return;   // biar tombol musik yang menentukan
      if (wanted() && !playing) start();
    };
    document.addEventListener('pointerdown', first); document.addEventListener('keydown', first);
    // jeda saat tab tidak dilihat, lanjut saat kembali
    document.addEventListener('visibilitychange', () => {
      if (!ctx) return;
      if (document.hidden) ctx.suspend(); else if (playing) ctx.resume();
    });
  }
  return { init, start, stop, toggle, isPlaying: () => playing };
})();
