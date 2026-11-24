'use strict';
/* ============ HALAMAN: GAME (daftar game + halaman tiap game) ============
   Logika permainannya ada di:
     js/games/maze.js      → Logic Maze & Loop Challenge
     js/games/questions.js → mesin soal (dipakai game lain & kuis)
   ======================================================================== */
function gameStatus(x) {
  const g = P.game[x.id];
  if (MAZES[x.id]) {
    const l = (g && g.levels) || {}, n = Object.keys(l).length, s = Object.values(l).reduce((a, b) => a + b, 0);
    return { pct: n / MAZES[x.id].length * 100, text: n ? `Level ${n}/${MAZES[x.id].length} · ${s} bintang` : 'Belum dimainkan' };
  }
  if (g && g.best != null) return { pct: g.best / g.total * 100, text: `Skor terbaik: ${g.best}/${g.total}` };
  return { pct: 0, text: 'Belum dimainkan' };
}

Router.add('game', {
  title: 'Game',
  render(id) {
    const t = topic(id);
    if (!t) {
      app.innerHTML = `
      <section class="wrap">
        <h1>Game</h1>
        <p class="lead">Setiap topik punya satu tantangan. Kumpulkan bintang sebanyak mungkin!</p>
        <div class="grid4">
          ${TOPICS.map(x => {
            const st = gameStatus(x);
            return `<div class="card c-${x.color} gcard tilt reveal">
              <span class="tag">Topik ${x.no}</span>
              <h3 style="margin:.2rem 0"><span class="gicon">${icon(x.icon)}</span> ${esc(x.game)}</h3>
              <p>${esc(x.gameDesc)}</p>
              <div class="meter"><i data-w="${Math.round(st.pct)}"></i></div>
              <p class="muted" style="margin:0;font-size:.9rem">${st.text}</p>
              <a class="btn" href="#/game/${x.id}">${st.pct ? icon('refresh') + ' Main lagi' : icon('play') + ' Main'}</a>
            </div>`;
          }).join('')}
        </div>
      </section>`;
      return;
    }
    app.innerHTML = `
    <section class="wrap">
      <p><a class="back" href="#/game">${icon('left')} Semua game</a></p>
      <div class="tabs">${TOPICS.map(x => `<a class="tab c-${x.color} ${x.id === t.id ? 'on' : ''}" href="#/game/${x.id}">${esc(x.game)}</a>`).join('')}</div>
      <h1 class="c-${t.color}">${icon(t.icon)} ${esc(t.game)}</h1>
      <p class="lead">${esc(t.gameDesc)}</p>
      <div id="stage"></div>
      <div class="actions"><a class="btn alt" href="#/materi/${t.id}">${icon('book')} Baca materi ${esc(t.short)}</a></div>
    </section>`;
    if (MAZES[t.id]) MazeGame.mount($('#stage'), t.id);
    else QuizEngine.topicGame($('#stage'), t);
  }
});
