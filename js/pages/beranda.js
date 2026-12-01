'use strict';
/* ============ HALAMAN: BERANDA ============ */
Router.add('beranda', {
  title: 'Belajar Logika Pemrograman lewat Game',
  render() {
    // denah demo 5×3: w = tembok, G = bendera
    const DEMO = ['', '', '', 'w', '', 'w', 'w', '', 'w', '', '', '', '', '', 'G'];
    const PATH = [0, 1, 2, 7, 12, 13, 14];
    const MOVES = ['right', 'right', 'down', 'down', 'right', 'right'];
    const pct = percent(), nx = nextStep();
    const starsTotal = Object.values(P.game).reduce((s, g) => s + Object.values(g.levels || {}).reduce((a, b) => a + b, 0), 0);
    const STEPS = [['book', 'Baca', 'Materi singkat per topik.'], ['gamepad', 'Main', 'Selesaikan tantangan game.'], ['pencil', 'Latihan', 'Kerjakan LKPD di modul ajar.'], ['trophy', 'Uji', 'Ikuti kuis dan cek progresmu.']];

    app.innerHTML = `
    <section class="hero">
      <div class="hero-text">
        <span class="tag">SMP Kelas IX · Informatika</span>
        <h1 style="margin-top:.8rem">Belajar logika pemrograman <span class="hl">sambil bermain</span></h1>
        <p class="lead">Bukan hafalan syntax. Di CODEPLAY kamu belajar berpikir runtut lewat penjelasan singkat, game, latihan, dan kuis.</p>
        <div class="actions">
          <a class="btn big" href="${pct ? nx.href : '#/materi/algo'}">${pct ? 'Lanjutkan belajar' : 'Mulai belajar'} ${icon('right')}</a>
          <a class="btn alt" href="#/game">${icon('gamepad')} Langsung main game</a>
        </div>
        ${pct ? `<div class="resume">
          <div class="ring" style="--p:${pct}"><b>${pct}%</b></div>
          <p><b>Selamat datang kembali!</b><br><span class="muted">Langkah berikutnya: ${esc(nx.label)}</span></p>
          <a class="btn" href="${nx.href}">Lanjut ${icon('right')}</a></div>` : ''}
      </div>
      <div class="hero-art" id="heroArt" aria-hidden="true">
        <div class="demo" id="demo">
          ${DEMO.map(c => c === 'w' ? '<div class="w"></div>' : `<div>${c === 'G' ? ART.flag : ''}</div>`).join('')}
          <span class="sprite" id="demoBot">${ART.robot}</span>
        </div>
        <div class="demo-code" id="demoCode">${MOVES.map(m => `<span class="chip">${icon(m)}</span>`).join('')}</div>
      </div>
    </section>

    <section class="wrap" style="padding-top:0">
      <div class="stats">
        <div class="stat reveal"><b data-count="4">0</b><span>topik materi</span></div>
        <div class="stat reveal"><b data-count="4">0</b><span>game interaktif</span></div>
        <div class="stat reveal"><b data-count="${totalPertemuan()}">0</b><span>pertemuan · ${durasi(totalPertemuan()).jp} JP</span></div>
        <div class="stat reveal"><b data-count="${starsTotal}">0</b><span>bintang kamu</span></div>
        <div class="stat reveal"><b data-count="${pct}" data-suffix="%">0</b><span>progres belajar</span></div>
      </div>

      <div class="sec-head reveal"><h2 class="sec-title">4 topik, 4 game</h2><p>Mulai dari topik 1, lalu lanjut berurutan.</p></div>
      <div class="grid4">
        ${TOPICS.map(t => `
        <a class="tcard c-${t.color} reveal" href="#/materi/${t.id}">
          ${P.materi[t.id] && gameDone(t.id) ? `<span class="badge-done">${icon('check')} Tuntas</span>` : ''}
          <div class="head"><span class="no">${t.no}</span><span class="ticon">${icon(t.icon)}</span></div>
          <h3>${esc(t.name)}</h3>
          <p class="desc">${esc(t.fokus)}</p>
          <ul class="cmeta"><li>${icon('gamepad')} ${esc(t.game)}</li><li>${icon('clock')} ${durasi(t.pertemuan.length).teks}</li></ul>
          <span class="go">Pelajari ${icon('right')}</span>
        </a>`).join('')}
      </div>

      <div class="sec-head reveal"><h2 class="sec-title">Cara belajar</h2><p>Empat langkah di setiap topik.</p></div>
      <ol class="steps">
        ${STEPS.map(([ic, h, p]) => `<li class="reveal"><span class="ico">${icon(ic)}</span><b>${h}</b><p>${p}</p></li>`).join('')}
      </ol>
    </section>`;

    $$('[data-count]', app).forEach(el => UI.countUp(el, +el.dataset.count, 1100, el.dataset.suffix || ''));

    // robot demo meluncur mulus mengikuti rute, lalu mengulang
    const cells = $$('#demo > div'), chips = $$('#demoCode .chip'), bot = $('#demoBot');
    let i = 0, timer = null;
    const place = (k, instant) => {
      const c = cells[PATH[k]];
      bot.classList.toggle('instant', !!instant);
      bot.style.transform = `translate(${c.offsetLeft}px, ${c.offsetTop}px)`;
    };
    const paint = () => {
      cells.forEach((c, k) => c.classList.toggle('trail', PATH.indexOf(k) > -1 && PATH.indexOf(k) < i));
      cells[14].classList.toggle('goal-hit', i === PATH.length - 1);
      chips.forEach((c, k) => c.classList.toggle('now', k === i - 1));
      bot.classList.toggle('win', i === PATH.length - 1);
      place(i, i === 0);
    };
    const tick = () => {
      paint();
      const wait = i === PATH.length - 1 ? 2200 : 800;
      i = i >= PATH.length - 1 ? 0 : i + 1;
      timer = setTimeout(tick, wait);
    };
    if (reduceMotion()) { i = 0; paint(); } else tick();

    const onResize = () => place(Math.max(0, i - 1), true);
    window.addEventListener('resize', onResize);
    Router.onLeave(() => { clearTimeout(timer); window.removeEventListener('resize', onResize); });
  }
});
