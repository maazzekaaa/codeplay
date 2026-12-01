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
      <div id="stage">
        <div class="quiz-start card">
          <div class="quiz-main">
          <div class="quiz-intro">
            <div>${icon('quiz')}<b>${QUIZ.length}</b><span>soal pilihan ganda</span></div>
            <div>${icon('target')}<b>${TOPICS.length}</b><span>topik diuji</span></div>
            <div>${icon('medal')}<b>${q ? q.best + '/' + q.total : '–'}</b><span>skor terbaikmu</span></div>
          </div>
          <ul class="quiz-rules">
            <li>${icon('check')}<span>Pilih satu jawaban; tekan <kbd>1</kbd>–<kbd>4</kbd> untuk memilih lebih cepat.</span></li>
            <li>${icon('check')}<span>Penjelasan muncul setelah kamu menjawab.</span></li>
            <li>${icon('check')}<span>Di akhir kuis ada ringkasan nilai per topik.</span></li>
          </ul>
          <div class="quiz-cta">
            <button id="start" class="big">${q ? icon('refresh') + ' Ulangi kuis' : 'Mulai kuis ' + icon('right')}</button>
            ${q ? `<span class="muted">Hasil terakhir: <b>${q.last}/${q.total}</b></span>` : ''}
          </div>
          </div>
          <aside class="quiz-topics">
            <span class="panel-label">Topik yang diuji</span>
            <ul>${TOPICS.map(t => `<li class="c-${t.color}"><span class="ticon">${icon(t.icon)}</span><div><b>${esc(t.short)}</b><small>${QUIZ.filter(x => x.topic === t.id).length} soal</small></div></li>`).join('')}</ul>
          </aside>
        </div>
      </div>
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
