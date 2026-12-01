'use strict';
/* ============ HALAMAN: MATERI ============ */
Router.add('materi', {
  title: 'Materi',
  render(id) {
    const t = topic(id) || TOPICS[0];
    const idx = TOPICS.indexOf(t), prev = TOPICS[idx - 1], next = TOPICS[idx + 1];
    const secs = [...t.materi.map(m => m.h), 'Sekilas dalam Python', 'Rangkuman', 'Cek cepat'];
    const pool = QBANK[t.id] || QUIZ.filter(q => q.topic === t.id);
    const quick = pool[Math.floor(Math.random() * pool.length)];
    const n0 = t.materi.length;

    app.innerHTML = `
    <div class="read-bar c-${t.color}" id="readBar"></div>
    <section class="wrap">
      <h1>Materi</h1>
      <div class="tabs">${TOPICS.map(x => `<a class="tab c-${x.color} ${x.id === t.id ? 'on' : ''}" href="#/materi/${x.id}">${x.no}. ${esc(x.short)}${P.materi[x.id] ? icon('check') : ''}</a>`).join('')}</div>
      <div class="mlayout c-${t.color}">
        <details class="toc" id="toc" aria-label="Daftar isi" ${matchMedia('(min-width: 861px)').matches ? 'open' : ''}>
          <summary><b>Daftar isi</b><span class="now" id="tocNow"></span><span class="muted">${secs.length} bagian</span></summary>
          ${secs.map((s, i) => `<a href="#s${i}" data-s="${i}">${i + 1}. ${esc(s)}</a>`).join('')}
        </details>
        <article class="card c-${t.color}">
          <h2>${icon(t.icon)} ${esc(t.name)}</h2>
          <p class="lead">${esc(t.fokus)}</p>
          <div class="meta-row">
            <span class="meta">${icon('clock')} ${durasi(t.pertemuan.length).teks}</span>
            <span class="meta">${icon('target')} ${t.tp.length} tujuan pembelajaran</span>
            <span class="meta">${icon('book')} ${t.materi.length} bagian materi</span>
          </div>
          <details class="goals" open>
            <summary>${icon('target')} Setelah mempelajari topik ini, kamu mampu:</summary>
            <ol>${t.tp.map(x => `<li><b>${x.kode}</b> ${esc(x.tp)}</li>`).join('')}</ol>
          </details>
          ${t.materi.map((m, i) => `<section class="msec reveal" id="s${i}"><h3><span class="n">${i + 1}</span>${esc(m.h)}</h3>${materiBody(m)}</section>`).join('')}
          <section class="msec reveal" id="s${n0}">
            <h3><span class="n">${n0 + 1}</span>Sekilas dalam Python</h3>
            <p>Ide yang sama ditulis dengan bahasa pemrograman sungguhan:</p>${codeBlock(t.python)}
          </section>
          <section class="msec reveal" id="s${n0 + 1}">
            <h3><span class="n">${n0 + 2}</span>Rangkuman</h3>
            <ul class="tick">${t.rangkuman.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
          </section>
          <section class="msec quick" id="s${n0 + 2}">
            <h3>${icon('bolt')} Cek cepat</h3>
            <p><b>${esc(quick.q)}</b></p>${quick.code ? codeBlock(quick.code) : ''}
            ${quick.type === 'input'
              ? `<form id="qf"><input id="qa" inputmode="decimal" autocomplete="off" placeholder="Jawabanmu" aria-label="Jawaban cek cepat"><button>Cek</button></form>`
              : `<div class="opts">${shuffle(quick.opts.map((_, k) => k)).map(k => `<button class="opt" data-k="${k}">${esc(quick.opts[k])}</button>`).join('')}</div>`}
            <div class="fb" id="qfb" role="status"></div>
          </section>
          <div class="actions">
            <button id="done" class="${P.materi[t.id] ? 'is-done' : ''}">${P.materi[t.id] ? icon('check') + ' Sudah dibaca' : icon('book') + ' Tandai selesai dibaca'}</button>
            <a class="btn alt" href="#/game/${t.id}">${icon('gamepad')} Main ${esc(t.game)}</a>
          </div>
        </article>
      </div>
      <div class="pager">
        ${prev ? `<a href="#/materi/${prev.id}"><small>${icon('left')} Sebelumnya</small>${icon(prev.icon)} ${esc(prev.short)}</a>` : '<span></span>'}
        ${next ? `<a class="nx" href="#/materi/${next.id}"><small>Berikutnya ${icon('right')}</small>${icon(next.icon)} ${esc(next.short)}</a>` : `<a class="nx" href="#/kuis"><small>Selesai semua? ${icon('right')}</small>${icon('quiz')} Kerjakan kuis</a>`}
      </div>
    </section>`;

    // tandai selesai dibaca
    $('#done').onclick = () => {
      if (P.materi[t.id]) return;
      P.materi[t.id] = true; save();
      UI.sfx('good'); UI.burstFrom($('#done'), 80);
      UI.toast(`Materi ${esc(t.short)} selesai! Saatnya main ${esc(t.game)}.`, 'good');
      Router.refresh();
    };

    // cek cepat (1 soal acak)
    const fb = $('#qfb');
    const answer = ok => {
      fb.className = 'fb ' + (ok ? 'good' : 'bad');
      fb.innerHTML = (ok ? icon('ok') + ' <b>Benar!</b> ' : icon('no') + ' <b>Belum tepat.</b> ' + (quick.type === 'input' ? `Jawaban: <b>${esc(quick.a)}</b>. ` : '')) + esc(quick.why);
      UI.sfx(ok ? 'good' : 'bad');
    };
    if (quick.type === 'input') {
      $('#qf').onsubmit = e => {
        e.preventDefault();
        const v = $('#qa').value.trim().replace(',', '.'); if (v === '') return;
        $('#qa').disabled = true; $('#qf button').disabled = true;
        answer(Number(v) === Number(quick.a));
      };
    } else {
      $$('.quick .opt', app).forEach(b => b.onclick = () => {
        $$('.quick .opt', app).forEach(x => { x.disabled = true; if (+x.dataset.k === quick.a) x.classList.add('ok'); });
        if (+b.dataset.k !== quick.a) b.classList.add('no');
        answer(+b.dataset.k === quick.a);
      });
    }

    // daftar isi: klik = scroll halus (tanpa mengganti hash router)
    $$('.toc a', app).forEach(a => a.onclick = e => {
      e.preventDefault();
      $('#s' + a.dataset.s).scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth' });
      if (!matchMedia('(min-width: 861px)').matches) $('#toc').open = false;
    });

    // bar progres baca + sorot bagian aktif di daftar isi
    const bar = $('#readBar'), secEls = $$('.msec', app), links = $$('.toc a', app), art = $('article', app);
    const onScroll = () => {
      const r = art.getBoundingClientRect();
      bar.style.width = Math.min(1, Math.max(0, (innerHeight - r.top) / r.height)) * 100 + '%';
      let cur = 0; secEls.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = i; });
      links.forEach((l, i) => l.classList.toggle('on', i === cur));
      const now = $('#tocNow'); if (now) now.textContent = secs[cur] || '';
    };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    Router.onLeave(() => window.removeEventListener('scroll', onScroll));
  }
});
