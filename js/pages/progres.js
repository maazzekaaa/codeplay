'use strict';
/* ============ HALAMAN: PROGRES ============ */
Router.add('progres', {
  title: 'Progres',
  render() {
    const row = (label, pct, text, color) => `<div class="prow c-${color}"><b>${label}</b><div class="meter"><i data-w="${pct}"></i></div><span>${text}</span></div>`;
    const pct = percent(), nx = nextStep(), bs = badges();
    app.innerHTML = `<section class="wrap"><h1>Progres</h1>
      <p class="lead">Pantau materi yang sudah dibaca, game yang selesai, dan lencana yang kamu kumpulkan.</p>
      <div class="pgrid">
        <div class="card ring-card">
          <div class="big-ring" id="bigRing"><b id="bigPct">0%</b></div>
          <p class="muted">dari 9 target: 4 materi, 4 game, dan 1 kuis. Data tersimpan di perangkat ini.</p>
          ${pct < 100 ? `<a class="btn" href="${nx.href}">${esc(nx.label)} ${icon('right')}</a>` : `<p><b>${icon('party')} Semua target tuntas!</b></p>`}
        </div>
        <div class="card">
          <h2 style="margin-top:0">${icon('medal')} Lencana</h2>
          <div class="badges">${bs.map(b => `<div class="bdg reveal ${b.ok ? '' : 'locked'}" title="${esc(b.how)}"><span class="e">${icon(b.e)}</span>${esc(b.name)}<br><small class="muted">${b.ok ? 'Didapat!' : esc(b.how)}</small></div>`).join('')}</div>
        </div>
      </div>
      <div class="card" style="margin-top:var(--s4)">
        ${TOPICS.map(t => {
          const st = gameStatus(t);
          return `<div class="psec"><h3>${icon(t.icon)} ${esc(t.name)}</h3>
            ${row('Materi', P.materi[t.id] ? 100 : 0, P.materi[t.id] ? 'Dibaca' : 'Belum', t.color)}
            ${row(esc(t.game), Math.round(st.pct), st.text, t.color)}</div>`;
        }).join('')}
        <div class="psec"><h3>${icon('quiz')} Kuis</h3>
        ${row('Evaluasi', P.quiz ? Math.round(P.quiz.best / P.quiz.total * 100) : 0, P.quiz ? `Terbaik ${P.quiz.best}/${P.quiz.total}` : 'Belum', 'violet')}</div>
        <div class="actions"><button class="alt" id="reset">Atur ulang progres</button></div>
      </div></section>`;

    requestAnimationFrame(() => { const r = $('#bigRing'); if (r) r.style.setProperty('--p', pct); });
    UI.countUp($('#bigPct'), pct, 1100, '%');
    $('#reset').onclick = () => {
      if (confirm('Hapus semua progres di perangkat ini?')) { P = fresh(); save(); UI.toast('Progres diatur ulang', 'info'); Router.refresh(); }
    };
  }
});
