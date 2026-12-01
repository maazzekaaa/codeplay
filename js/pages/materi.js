'use strict';
/* ============ HALAMAN: MATERI ============ */
Router.add('materi', {
  title: 'Materi',
  render(id) {
    const t = topic(id) || TOPICS[0];
    const idx = TOPICS.indexOf(t), prev = TOPICS[idx - 1], next = TOPICS[idx + 1];
    const secs = [...t.materi.map(m => m.h), 'Sekilas dalam Python', 'Rangkuman', 'Latihan soal'];
    const soal = LATIHAN[t.id] || [];
    const best = (P.latihan || {})[t.id];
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
            <span class="meta">${icon('target')} TP ${t.tp.kode}</span>
            <span class="meta">${icon('book')} ${t.materi.length} bagian materi</span>
          </div>
          <details class="goals" open>
            <summary>${icon('target')} Tujuan pembelajaran (TP ${t.tp.kode})</summary>
            <p class="goal-tp">${esc(t.tp.tp)}</p>
            <p class="goal-sub">Kamu dikatakan berhasil bila mampu:</p>
            <ol>${t.tp.indikator.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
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
          <section class="msec latihan" id="s${n0 + 2}">
            <h3><span class="n">${n0 + 3}</span>Latihan soal</h3>
            <div id="latihanBox" class="latihan-box">
              <div class="latihan-start">
                <div><b>${soal.length} soal latihan ${esc(t.short)}</b>
                <p class="muted">Soal pilihan ganda dan isian. Setiap jawaban langsung disertai pembahasan.${best != null ? ` Skor terbaikmu: <b>${best}/${soal.length}</b>.` : ''}</p></div>
                <button id="startLatihan">${best != null ? icon('refresh') + ' Ulangi latihan' : 'Mulai latihan ' + icon('right')}</button>
              </div>
            </div>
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

    // latihan soal (10 soal per materi, memakai mesin soal yang sama dengan kuis)
    $('#startLatihan').onclick = () => {
      UI.sfx('click');
      QuizEngine.run($('#latihanBox'), shuffle(soal), {
        onDone: (sk, n) => { P.latihan = P.latihan || {}; P.latihan[t.id] = Math.max(P.latihan[t.id] || 0, sk); save(); },
        summary: (sk, n) => `<h2>Hasil latihan ${esc(t.short)}</h2><p class="big-score">${sk}/${n}</p>
          <p>${sk === n ? 'Sempurna! Kamu siap lanjut ke game.' : sk >= n * .7 ? 'Bagus! Pelajari lagi pembahasan soal yang salah.' : 'Baca ulang materinya, lalu coba latihan sekali lagi.'}</p>`,
        extra: `<a class="btn alt" href="#/game/${t.id}">${icon('gamepad')} Main ${esc(t.game)}</a>`
      });
    };

    // daftar isi: klik = scroll halus (tanpa mengganti hash router)
    $$('.toc a', app).forEach(a => a.onclick = e => {
      e.preventDefault();
      const toc = $('#toc'), mobile = !matchMedia('(min-width: 861px)').matches;
      if (mobile) toc.open = false;                       // tutup dulu agar posisi tujuan tidak bergeser
      const target = $('#s' + a.dataset.s);               // posisi dihitung SETELAH daftar ditutup
      if (!target) return;
      const offset = $('.top').offsetHeight + (mobile ? toc.offsetHeight + 8 : 0) + 16;
      window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - offset, behavior: reduceMotion() ? 'auto' : 'smooth' });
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
