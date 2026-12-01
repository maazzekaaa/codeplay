'use strict';
/* ============ HALAMAN: MODUL AJAR ============ */
const MTABS = [['info', 'Informasi umum'], ['cp', 'CP & Tujuan'], ['pertemuan', 'Pertemuan'], ['materi', 'Materi'], ['lkpd', 'LKPD'], ['asesmen', 'Asesmen']];

/* satu kartu rencana pertemuan (pendahuluan – inti – penutup) */
const pertemuanCard = (no, p, t) => `<div class="meet reveal">
  <div class="meet-head"><span class="meet-no">P${no}</span><div><b>Pertemuan ${no}: ${esc(p.judul)}</b>
    <small>${PROGRAM.jpPerPertemuan} JP · ${PROGRAM.jpPerPertemuan * PROGRAM.menitPerJP} menit · TP ${t.tp.kode} (indikator ${p.ind.join(', ')})</small></div></div>
  ${PROGRAM.fase.map(([nama, menit], k) => `<div class="phase"><h4>${icon(['rocket', 'puzzle', 'flag'][k])} ${nama} <span class="muted">(${menit} menit)</span></h4>
    <ul>${p[nama.toLowerCase()].map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>`).join('')}
</div>`;

/* isi tiap tab modul */
const ModulTabs = {
  info: t => {
    const d = durasi(t.pertemuan.length);
    return `<table><tbody>
    <tr><td>Jenjang / Kelas / Fase</td><td>SMP / IX / D</td></tr>
    <tr><td>Mata pelajaran</td><td>Informatika</td></tr>
    <tr><td>Subtema</td><td>${esc(t.name)}</td></tr>
    <tr><td>Alokasi waktu</td><td><b>${d.pertemuan} pertemuan × ${PROGRAM.jpPerPertemuan} JP = ${d.jp} JP (${d.menit} menit)</b><br><span class="muted">1 JP = ${PROGRAM.menitPerJP} menit</span></td></tr>
    <tr><td>Capaian Pembelajaran</td><td>${esc(CP.capaian)}</td></tr>
    <tr><td>Kompetensi awal</td><td>${esc(t.kompetensiAwal)}</td></tr>
    <tr><td>Profil Pelajar Pancasila</td><td>Bernalar kritis, mandiri, kreatif; gotong royong saat diskusi</td></tr>
    <tr><td>Sarana & media</td><td>Website CODEPLAY, perangkat dengan peramban, LKPD</td></tr>
    <tr><td>Model & strategi</td><td>Game-Based Learning; Problem Based Learning sebagai model yang dapat dipilih</td></tr>
    <tr><td>Landasan teori</td><td>Konstruktivisme, kognitivisme, dan konstruktivisme sosial untuk diskusi</td></tr>
    <tr><td>Pemahaman bermakna</td><td>${esc(t.bermakna)}</td></tr></tbody></table>`;
  },
  cp: t => `<h3>Capaian Pembelajaran</h3>
    <div class="cpbox"><b>${esc(CP.judul)}</b><p>${esc(CP.capaian)}</p></div>
    <h3>Tujuan pembelajaran (TP ${t.tp.kode})</h3>
    <div class="cpbox tpbox"><b>TP ${t.tp.kode} · ${esc(t.name)}</b><p>${esc(t.tp.tp)}</p></div>
    <h3>Alur tujuan pembelajaran</h3>
    <p class="muted">CP di atas dicapai melalui ${TOPICS.length} TP, satu TP untuk setiap materi, dipelajari berurutan.</p>
    <ol class="atp">${TOPICS.map(x => `<li class="${x.id === t.id ? 'on' : ''}"><span class="cp-tag">TP ${x.tp.kode}</span><div><b>${esc(x.name)}</b><span>${esc(x.tp.tp)}</span></div></li>`).join('')}</ol>
    <h3>Indikator ketercapaian TP ${t.tp.kode}</h3>
    <div class="table-scroll"><table class="align"><thead><tr><th>No</th><th>Indikator ketercapaian tujuan pembelajaran</th><th>Pertemuan</th></tr></thead><tbody>
    ${t.tp.indikator.map((x, k) => `<tr><td><span class="cp-tag">${t.tp.kode}.${k + 1}</span></td><td>${esc(x)}</td>
      <td>${t.pertemuan.map((p, i) => p.ind.includes(k + 1) ? 'P' + (i + 1) : '').filter(Boolean).join(', ')}</td></tr>`).join('')}
    </tbody></table></div>
    <h3>Pertanyaan pemantik</h3><ul>${t.pemantik.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
    <h3>Produk</h3><p>${esc(t.produk)}</p>`,
  pertemuan: t => `<p class="lead">${durasi(t.pertemuan.length).teks}. Setiap pertemuan ${PROGRAM.jpPerPertemuan} × ${PROGRAM.menitPerJP} menit.</p>
    ${t.pertemuan.map((p, i) => pertemuanCard(i + 1, p, t)).join('')}`,
  materi: t => `${t.materi.map(m => `<h3>${esc(m.h)}</h3>${materiBody(m)}`).join('')}
    <div class="actions"><a class="btn alt" href="#/materi/${t.id}">Buka halaman materi lengkap</a><a class="btn" href="#/game/${t.id}">${icon('gamepad')} Main ${esc(t.game)}</a></div>`,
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

/* tabel rencana seluruh pertemuan (halaman daftar modul) */
function programTable() {
  let no = 0;
  const rows = TOPICS.flatMap(t => t.pertemuan.map(p => `<tr><td>${++no}</td><td><a href="#/modul/${t.id}/pertemuan">${icon(t.icon)} ${esc(t.short)}</a></td><td>${esc(p.judul)}</td><td>TP ${t.tp.kode}</td><td>${PROGRAM.jpPerPertemuan} JP</td></tr>`));
  rows.push(`<tr><td>${++no}</td><td>${icon('quiz')} Evaluasi</td><td>${esc(EVALUASI.judul)}</td><td>Semua</td><td>${PROGRAM.jpPerPertemuan} JP</td></tr>`);
  const d = durasi(no);
  return `<div class="table-scroll"><table class="align"><thead><tr><th>Ke-</th><th>Topik</th><th>Kegiatan</th><th>TP</th><th>Waktu</th></tr></thead>
    <tbody>${rows.join('')}</tbody><tfoot><tr><td colspan="4">Total</td><td>${d.jp} JP</td></tr></tfoot></table></div>`;
}

Router.add('modul', {
  title: 'Modul Ajar',
  render(id, tab) {
    const t = topic(id);
    if (!t) {
      app.innerHTML = `<section class="wrap"><h1>Modul Ajar</h1>
        <p class="lead">Satu modul untuk tiap subtema. Klik kartu untuk membuka CP & tujuan, rencana pertemuan, materi, LKPD, dan asesmen.</p>
        <div class="summary reveal">
          <div>${icon('clock')}<b>${durasi(totalPertemuan()).jp} JP</b><span>${durasi(totalPertemuan()).menit} menit</span></div>
          <div>${icon('library')}<b>${totalPertemuan()} pertemuan</b><span>${TOPICS.length} topik × 2 + 1 evaluasi</span></div>
          <div>${icon('target')}<b>${TOPICS.length} TP</b><span>1 TP per materi, selaras CP</span></div>
        </div>
        <div class="grid4">${TOPICS.map(x => `
          <a class="tcard c-${x.color} reveal" href="#/modul/${x.id}"><div class="head"><span class="no">${x.no}</span><span class="ticon">${icon(x.icon)}</span></div>
          <h3>${esc(x.name)}</h3><p class="desc">${esc(x.fokus)}</p>
          <ul class="cmeta"><li>${icon('pencil')} <span>Produk: ${esc(x.produk.replace(/\.$/, ''))}</span></li><li>${icon('clock')} <span>${durasi(x.pertemuan.length).teks}</span></li></ul>
          <span class="go">Buka modul ${icon('right')}</span></a>`).join('')}</div>
        <div class="sec-head reveal"><h2 class="sec-title">Rencana pertemuan</h2><p>Urutan ${totalPertemuan()} pertemuan dari awal sampai evaluasi.</p></div>
        <div class="card reveal">${programTable()}
          <div class="cpbox" style="margin-top:var(--s4)"><b>Pertemuan ${totalPertemuan()} — ${esc(EVALUASI.judul)}</b><p>${EVALUASI.inti.map(esc).join(' ')}</p></div>
        </div></section>`;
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
