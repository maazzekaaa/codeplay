'use strict';
/* ============ HALAMAN: MODUL AJAR ============ */
const MTABS = [['info', 'Informasi umum'], ['tujuan', 'Tujuan & pemantik'], ['materi', 'Materi'], ['langkah', 'Langkah kegiatan'], ['lkpd', 'LKPD'], ['asesmen', 'Asesmen']];

/* isi tiap tab modul */
const ModulTabs = {
  info: t => `<table><tbody>
    <tr><td>Jenjang / Kelas / Fase</td><td>SMP / VII / D</td></tr>
    <tr><td>Bidang</td><td>Informatika</td></tr>
    <tr><td>Subtema</td><td>${esc(t.name)}</td></tr>
    <tr><td>Alokasi waktu</td><td>Menyesuaikan arahan dosen/guru (draft)</td></tr>
    <tr><td>Kompetensi awal</td><td>${esc(t.kompetensiAwal)}</td></tr>
    <tr><td>Profil Pelajar Pancasila</td><td>Bernalar kritis, mandiri, kreatif; gotong royong saat diskusi</td></tr>
    <tr><td>Sarana & media</td><td>Website CODEPLAY, perangkat dengan peramban, LKPD</td></tr>
    <tr><td>Model & strategi</td><td>Game-Based Learning; Problem Based Learning sebagai model yang dapat dipilih</td></tr>
    <tr><td>Landasan teori</td><td>Konstruktivisme, kognitivisme, dan konstruktivisme sosial untuk diskusi</td></tr>
    <tr><td>CP payung (sementara)</td><td>${esc(CP_PAYUNG)}</td></tr>
    <tr><td>Pemahaman bermakna</td><td>${esc(t.bermakna)}</td></tr></tbody></table>`,
  tujuan: t => `<h3>Tujuan pembelajaran</h3><p>${esc(t.tujuan)}</p>
    <h3>Pertanyaan pemantik</h3><ul>${t.pemantik.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
    <h3>Produk</h3><p>${esc(t.produk)}</p>`,
  materi: t => `${t.materi.map(m => `<h3>${esc(m.h)}</h3><p>${esc(m.p)}</p>${m.code ? codeBlock(m.code) : ''}`).join('')}
    <div class="actions"><a class="btn alt" href="#/materi/${t.id}">Buka halaman materi lengkap</a><a class="btn" href="#/game/${t.id}">${icon('gamepad')} Main ${esc(t.game)}</a></div>`,
  langkah: t => [['rocket', 'Pendahuluan', 0, 1], ['puzzle', 'Inti', 1, 5], ['flag', 'Penutup', 5, 7]]
    .map(([ic, n, a, b]) => `<div class="phase reveal"><h3>${icon(ic)} ${n}</h3><ol start="${a + 1}">${t.langkah.slice(a, b).map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>`).join(''),
  lkpd: t => `<p class="muted">Jawabanmu tersimpan otomatis di perangkat ini. <span class="saved" id="saved">${icon('check')} Tersimpan</span></p>
    <ol class="task">${t.lkpd.map((s, i) => `<li>${esc(s)}<textarea data-i="${i}" placeholder="Tulis jawabanmu di sini…" aria-label="Jawaban nomor ${i + 1}">${esc((P.lkpd[t.id] || [])[i] || '')}</textarea></li>`).join('')}</ol>
    <div class="actions"><button class="alt" id="print">${icon('printer')} Cetak LKPD</button></div>`,
  asesmen: t => `<table><tbody>
    <tr><td>Diagnostik</td><td>${esc(t.asesmen.diagnostik)}</td></tr>
    <tr><td>Formatif</td><td>${esc(t.asesmen.formatif)}</td></tr>
    <tr><td>Sumatif</td><td>${esc(t.asesmen.sumatif)}</td></tr></tbody></table>
    <h3>Rubrik umum (skala 1–4)</h3>
    <table><thead><tr><th>Skor</th><th>Deskripsi</th></tr></thead><tbody>${RUBRIK.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</tbody></table>
    <h3>Remedial</h3><p>${esc(t.remedial)}</p><h3>Pengayaan</h3><p>${esc(t.pengayaan)}</p>
    <h3>Refleksi</h3><p>${esc(t.refleksi)}</p>
    <div class="actions"><a class="btn" href="#/kuis">${icon('quiz')} Kerjakan kuis</a></div>`
};

Router.add('modul', {
  title: 'Modul Ajar',
  render(id, tab) {
    const t = topic(id);
    if (!t) {
      app.innerHTML = `<section class="wrap"><h1>Modul Ajar</h1>
        <p class="lead">Satu modul untuk tiap subtema. Klik kartu untuk membuka tujuan, materi, langkah kegiatan, LKPD, dan asesmen.</p>
        <div class="grid4">${TOPICS.map(x => `
          <a class="tcard tilt c-${x.color} reveal" href="#/modul/${x.id}"><div class="head"><span class="no">${x.no}</span><span class="ticon">${icon(x.icon)}</span></div>
          <h3>${esc(x.name)}</h3><p>${esc(x.fokus)}</p><span class="tag">Produk: ${esc(x.produk.replace(/\.$/, ''))}</span>
          <span class="go">Buka modul ${icon('right')}</span></a>`).join('')}</div></section>`;
      return;
    }
    tab = MTABS.some(m => m[0] === tab) ? tab : 'info';
    const ti = MTABS.findIndex(m => m[0] === tab), prevTab = MTABS[ti - 1], nextTab = MTABS[ti + 1];
    app.innerHTML = `<section class="wrap">
      <p><a class="back" href="#/modul">${icon('left')} Semua modul</a></p>
      <h1 class="c-${t.color}">${icon(t.icon)} Modul ${t.no}: ${esc(t.name)}</h1>
      <div class="tabs mtabs" role="tablist">${MTABS.map(m => `<a role="tab" aria-selected="${m[0] === tab}" class="tab c-${t.color} ${m[0] === tab ? 'on' : ''}" href="#/modul/${t.id}/${m[0]}">${m[1]}</a>`).join('')}</div>
      <article class="card c-${t.color} mbody">${ModulTabs[tab](t)}</article>
      <div class="pager">
        ${prevTab ? `<a href="#/modul/${t.id}/${prevTab[0]}"><small>${icon('left')} Sebelumnya</small>${prevTab[1]}</a>` : '<span></span>'}
        ${nextTab ? `<a class="nx" href="#/modul/${t.id}/${nextTab[0]}"><small>Berikutnya ${icon('right')}</small>${nextTab[1]}</a>` : ''}
      </div></section>`;

    if (tab === 'lkpd') {
      let hideT = null;
      $$('textarea', app).forEach(a => a.oninput = () => {
        const arr = P.lkpd[t.id] || []; arr[+a.dataset.i] = a.value; P.lkpd[t.id] = arr; save();
        const s = $('#saved'); s.classList.add('show'); clearTimeout(hideT); hideT = setTimeout(() => s.classList.remove('show'), 1200);
      });
      $('#print').onclick = () => window.print();
    }
  }
});
