'use strict';
/* ============ MESIN SOAL ============
   Dipakai oleh game Variabel & Percabangan serta halaman Kuis.
   QuizEngine.run(box, soal[], { onDone(skor, n, hasil), summary(skor, n, hasil), extra })
   ==================================== */
const QuizEngine = (() => {
  function run(box, raw, o) {
    const qs = raw.map(q => ({ ...q, _o: q.opts ? shuffle(q.opts.map((_, i) => i)) : null }));
    const n = qs.length;
    let i = 0, score = 0, streak = 0, results = [], answered = false;

    function show() {
      const q = qs[i]; answered = false;
      const prevW = i ? (i - 1) / n * 100 : 0;
      box.innerHTML = `
      <div class="qwrap">
        <div class="qhead">
          <span class="qnum">Soal <b>${i + 1}</b>/${n}</span>
          <div class="bar"><i id="qbar" style="width:${prevW}%"></i></div>
          <span class="streak" id="streak" ${streak < 2 ? 'hidden' : ''}>${icon('flame')} <span>${streak} beruntun</span></span>
        </div>
        <div class="card qcard">
          <p class="q">${esc(q.q)}</p>
          ${q.code ? codeBlock(q.code) : ''}
          ${q.type === 'input'
            ? `<form class="inline" id="f"><input id="ans" inputmode="decimal" autocomplete="off" aria-label="Jawabanmu" placeholder="Ketik jawaban"><button>${icon('check')} Cek</button></form>`
            : `<div class="opts">${q._o.map((k, j) => `<button class="opt" data-k="${k}" style="--i:${j}"><span class="k">${j + 1}</span><span>${esc(q.opts[k])}</span></button>`).join('')}</div>
               <p class="keys" style="margin-top:.6rem">Tekan <kbd>1</kbd>–<kbd>${q._o.length}</kbd> untuk memilih jawaban.</p>`}
          <div class="fb" id="fb" role="status"></div>
          <div id="nxt"></div>
        </div>
      </div>`;
      requestAnimationFrame(() => requestAnimationFrame(() => { const b = $('#qbar'); if (b) b.style.width = i / n * 100 + '%'; }));
      if (q.type === 'input') {
        $('#ans').focus({ preventScroll: true });
        $('#f').onsubmit = e => {
          e.preventDefault();
          const inp = $('#ans'), v = inp.value.trim().replace(',', '.');
          if (v === '' || isNaN(Number(v))) { inp.classList.remove('no'); void inp.offsetWidth; inp.classList.add('no'); UI.toast('Masukkan jawaban berupa angka', 'bad', 1800); return; }
          inp.disabled = true; $('#f button').disabled = true;
          const ok = Number(v) === Number(q.a);
          inp.classList.add(ok ? 'ok' : 'no');
          result(ok, q, inp);
        };
      } else {
        $$('.opt', box).forEach(b => b.onclick = () => pick(b, q));
      }
    }
    function pick(b, q) {
      if (answered) return;
      const k = +b.dataset.k;
      $$('.opt', box).forEach(x => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add('ok'); else if (x !== b) x.classList.add('dim'); });
      if (k !== q.a) b.classList.add('no');
      result(k === q.a, q, b);
    }
    function result(ok, q, el) {
      answered = true;
      if (ok) { score++; streak++; } else streak = 0;
      results.push({ topic: q.topic, ok, q: q.q });
      UI.sfx(ok ? 'good' : 'bad');
      if (ok && el) UI.burstFrom(el, 24);
      const st = $('#streak');
      if (streak >= 2) { st.hidden = false; $('span', st).textContent = `${streak} beruntun`; st.classList.remove('bump'); void st.offsetWidth; st.classList.add('bump'); }
      else st.hidden = true;
      const fb = $('#fb'); fb.className = 'fb ' + (ok ? 'good' : 'bad');
      fb.innerHTML = `${icon(ok ? 'ok' : 'no')}<div><b>${ok ? 'Benar!' : 'Belum tepat.'}</b>${!ok && q.type === 'input' ? ' Jawaban: <b>' + esc(q.a) + '</b>.' : ''} ${esc(q.why)}</div>`;
      $('#nxt').innerHTML = `<div class="actions"><button id="go">${i + 1 < n ? 'Lanjut ' + icon('right') : icon('flag') + ' Lihat hasil'}</button></div>`;
      $('#go').focus({ preventScroll: true });
      $('#go').onclick = () => {
        const card = $('.qcard', box);
        const next = () => { i++; i < n ? show() : end(); };
        if (card && !reduceMotion()) { card.classList.add('leave'); setTimeout(next, 220); } else next();
      };
    }
    function end() {
      o.onDone(score, n, results);
      box.innerHTML = `<div class="qwrap"><div class="card qcard result">${o.summary(score, n, results)}
        <h3>Ringkasan jawaban</h3>
        <ul class="review">${results.map((r, k) => `<li class="${r.ok ? 'ok' : 'no'}" style="--i:${k}">${icon(r.ok ? 'ok' : 'no')} ${esc(r.q)}</li>`).join('')}</ul>
        <div class="actions"><button id="again">${icon('refresh')} Main lagi</button>${o.extra || ''}</div></div></div>`;
      hydrateIcons(box);
      const sc = $('.big-score', box);
      if (sc) UI.countUp(sc, score, 900, '/' + n);
      if (score === n) { UI.sfx('win'); UI.confetti(160); } else if (score >= n / 2) UI.sfx('good');
      $('#again').onclick = () => { i = 0; score = 0; streak = 0; results = []; qs.forEach(q => { if (q.opts) q._o = shuffle(q.opts.map((_, k) => k)); }); show(); };
    }
    /* pintasan angka 1–4 untuk pilihan ganda */
    const onKey = e => {
      if (answered || ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      const k = +e.key; if (!k) return;
      const b = $$('.opt', box)[k - 1];
      if (b && !b.disabled) { e.preventDefault(); b.click(); }
    };
    document.addEventListener('keydown', onKey);
    Router.onLeave(() => document.removeEventListener('keydown', onKey));
    show();
  }

  /* game berbasis soal untuk satu topik */
  function topicGame(box, t) {
    run(box, shuffle(QBANK[t.id]), {
      onDone: (s, n) => {
        const g = P.game[t.id] || {};
        if (s > (g.best || 0)) UI.toast(`Skor terbaik baru: ${s}/${n}`, 'medal');
        P.game[t.id] = { best: Math.max(g.best || 0, s), total: n }; save();
      },
      summary: (s, n) => {
        const st = s === n ? 3 : s >= n - 2 ? 2 : 1;
        return `<h2>Hasil ${esc(t.game)}</h2><p class="big-score">${s}/${n}</p><p>${stars(st)}</p>
          <p>${st === 3 ? 'Sempurna! Kamu menguasai topik ini.' : st === 2 ? 'Bagus! Sedikit lagi sempurna. Coba ulangi dan perhatikan soal yang salah.' : 'Ayo baca materinya lagi, lalu coba main sekali lagi.'}</p>`;
      },
      extra: `<a class="btn alt" href="#/materi/${t.id}">${icon('book')} Baca materi</a>`
    });
  }

  return { run, topicGame };
})();
