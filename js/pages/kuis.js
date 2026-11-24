'use strict';
/* ============ HALAMAN: KUIS / EVALUASI ============ */
Router.add('kuis', {
  title: 'Kuis',
  render() {
    const q = P.quiz;
    app.innerHTML = `
    <section class="wrap">
      <h1>Kuis / Evaluasi</h1>
      <p class="lead">${QUIZ.length} soal dari keempat topik. Setiap jawaban langsung disertai penjelasan.</p>
      <div class="quiz-intro">
        <div class="reveal">${icon('quiz')}<b>${QUIZ.length}</b>soal pilihan ganda</div>
        <div class="reveal">${icon('target')}<b>${TOPICS.length}</b>topik diuji</div>
        <div class="reveal">${icon('medal')}<b>${q ? q.best + '/' + q.total : '–'}</b>skor terbaikmu</div>
      </div>
      ${q ? `<p class="muted">Hasil terakhir: <b>${q.last}/${q.total}</b></p>` : ''}
      <div id="stage"><div class="actions"><button id="start" class="big">${q ? icon('refresh') + ' Ulangi kuis' : 'Mulai kuis ' + icon('right')}</button></div></div>
    </section>`;

    $('#start').onclick = () => { UI.sfx('click'); QuizEngine.run($('#stage'), shuffle(QUIZ), {
      onDone: (s, n) => {
        const b = P.quiz ? P.quiz.best : 0;
        if (P.quiz && s > b) UI.toast(`Skor terbaik baru: ${s}/${n}`, 'medal');
        P.quiz = { last: s, best: Math.max(b, s), total: n }; save();
      },
      summary: (s, n, res) => {
        const by = {}; TOPICS.forEach(t => { by[t.id] = { ok: 0, n: 0 }; });
        res.forEach(r => { by[r.topic].n++; if (r.ok) by[r.topic].ok++; });
        const weak = TOPICS.filter(t => by[t.id].ok < by[t.id].n);
        return `<h2>Hasil kuis</h2><p class="big-score">${s}/${n}</p>
          <table><tbody>${TOPICS.map(t => `<tr><td>${icon(t.icon)} ${esc(t.short)}</td><td>${by[t.id].ok}/${by[t.id].n} ${by[t.id].ok === by[t.id].n ? icon('ok', 'good-ic') : icon('alert', 'warn-ic')}</td></tr>`).join('')}</tbody></table>
          <p style="margin-top:1rem">${weak.length ? 'Perlu diulang: ' + weak.map(t => `<a href="#/materi/${t.id}">${esc(t.short)}</a>`).join(', ') + '.' : icon('party') + ' Semua topik tepat. Kerja bagus!'}</p>`;
      },
      extra: '<a class="btn alt" href="#/progres">Lihat progres</a>'
    }); };
  }
});
