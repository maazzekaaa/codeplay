# Panduan Edit CODEPLAY

Buka `index.html` langsung di browser (tidak perlu server). Setelah mengedit file, cukup refresh halaman.

## Mau mengubah apa? → Edit file ini

| Yang ingin diubah | File |
|---|---|
| Teks materi, soal game, soal kuis, level labirin, isi modul ajar | `js/data.js` |
| Latihan 10 soal per materi (di halaman Materi) | `js/data.js` → `LATIHAN` |
| Soal game Variable & Decision Challenge | `js/data.js` → `QBANK` |
| Soal kuis evaluasi | `js/data.js` → `QUIZ` |
| Durasi (menit per JP, JP per pertemuan) | `js/data.js` → `PROGRAM` |
| Capaian Pembelajaran (satu rumusan CP) | `js/data.js` → `CP.capaian` |
| Tujuan pembelajaran (1 TP per materi) + indikatornya | `js/data.js` → `tp: { kode, tp, indikator: [...] }` di tiap topik; pertemuan memakai `ind: [nomor indikator]` |
| Rencana pertemuan (pendahuluan/inti/penutup) | `js/data.js` → `pertemuan:` di tiap topik, dan `EVALUASI` |
| Menu navigasi, judul tab, footer, favicon | `index.html` |
| Warna, font, tombol, kartu, animasi umum, transisi halaman | `css/base.css` (bagian `:root` untuk warna) |
| Tampilan halaman tertentu | `css/pages/<halaman>.css` |
| Isi & perilaku halaman | `js/pages/<halaman>.js` |
| Game labirin (Logic Maze & Loop Challenge) | `js/games/maze.js` + `css/pages/game.css` |
| Game soal & kuis (mesin soal) | `js/games/questions.js` + `css/pages/kuis.css` |
| Ikon (pengganti emoji), gambar robot & bendera | `js/core/icons.js` |
| Logo di tab browser | `assets/favicon.svg`, `assets/favicon-32.png`, `assets/apple-touch-icon.png` |
| Notifikasi (lonceng di navbar) | `js/core/notif.js` — kirim pesan dengan `UI.notify('teks', 'good')` |
| Efek suara, confetti, perilaku navbar | `js/core/ui.js` |
| Musik latar (tempo, akor, volume) | `js/core/music.js` → bagian PENGATURAN (`VOLUME`, sekarang 0.18) |
| Penyimpanan progres & lencana | `js/core/progress.js` |
| Perpindahan halaman (router) | `js/core/router.js` |
| Daftar isi materi yang menempel saat scroll | `css/pages/materi.css` (`.toc`) + `js/pages/materi.js` |

Nama halaman: `beranda`, `materi`, `game`, `kuis`, `modul`, `progres`.

## Peta seluruh file

```
codeplay/
├── index.html              kerangka halaman: navbar, footer, urutan pemuatan file
├── PANDUAN-EDIT.md         panduan ini
├── assets/                 logo & favicon
├── css/
│   ├── base.css            warna, spasi, navbar, tombol, kartu, animasi umum
│   └── pages/              gaya khusus tiap halaman
│       ├── beranda.css  materi.css  game.css  kuis.css  modul.css  progres.css
└── js/
    ├── data.js             ★ SEMUA ISI: materi, CP/TP, pertemuan, soal, level labirin
    ├── main.js             titik mulai aplikasi
    ├── core/               mesin inti (jarang perlu diubah)
    │   ├── utils.js        fungsi bantu kecil
    │   ├── icons.js        ikon SVG, gambar robot & bendera
    │   ├── progress.js     simpan progres & lencana
    │   ├── ui.js           efek suara, confetti, perilaku navbar
    │   ├── notif.js        pusat notifikasi (lonceng)
    │   ├── music.js        musik latar
    │   └── router.js       perpindahan halaman
    ├── games/
    │   ├── maze.js         game labirin (Logic Maze & Loop Challenge)
    │   └── questions.js    mesin soal (Variable/Decision Challenge & Kuis)
    └── pages/              tampilan tiap halaman
        ├── beranda.js  materi.js  game.js  kuis.js  modul.js  progres.js
```

## Resep cepat

**Ganti/tambah ikon** — di `js/core/icons.js`, tambahkan entri pada objek `ICONS`
(gambar SVG 24×24, garis `currentColor`). Pakai di JS dengan `icon('nama')`,
atau di HTML dengan `<i data-icon="nama"></i>`. Ikon topik diatur lewat `icon:` di `js/data.js`.

**Ganti warna tema** — ubah variabel di `:root` paling atas `css/base.css`
(`--violet`, `--teal`, `--coral`, `--amber`, `--ink`, `--paper`).

**Atur kecepatan animasi** — variabel `--spring`, `--smooth`, `--ease` di `:root` `css/base.css`.
Transisi antar halaman ada di bagian "transisi antar halaman" (`::view-transition-…`).

**Tambah halaman baru**
1. Buat `js/pages/nama.js` berisi `Router.add('nama', { title: 'Judul', render() { app.innerHTML = '...'; } });`
2. (Opsional) buat `css/pages/nama.css`.
3. Daftarkan `<script>`/`<link>`-nya di `index.html`, dan tambahkan link menu
   `<a data-p="nama" href="#/nama"><i data-icon="..."></i><span>Nama</span></a>` di `<nav>`.

**Ganti logo tab browser** — edit `assets/favicon.svg` (SVG biasa). Versi PNG dipakai
browser lama/Safari iOS; buat ulang dari SVG bila logonya diganti.

**Tambah bagian materi** — di `js/data.js`, tambahkan objek ke `materi:` pada topik:
`{ h: 'Judul', p: 'Paragraf', list: ['poin 1', 'poin 2'], code: 'contoh kode', tip: 'catatan penting' }`
(`list`, `code`, dan `tip` boleh dihapus jika tidak perlu). Daftar isi dibuat otomatis.

**Ubah jumlah pertemuan** — tambah/hapus objek di `pertemuan:` pada topik. Durasi (JP & menit),
tabel rencana pertemuan, dan angka di beranda dihitung otomatis. Kolom `ind: [1, 2]`
menandai indikator TP mana yang dilatih pada pertemuan itu (tampil di tab "CP & Tujuan").

**Atur jarak & lebar layout** — di `:root` `css/base.css`:
`--container` (lebar maksimum konten, 1120px), `--gutter` (jarak tepi layar),
dan skala spasi `--s1`…`--s7` (0,5rem → 4,5rem). Semua halaman memakai nilai ini,
jadi mengubahnya di satu tempat akan merapikan seluruh situs.

**Ubah musik latar** — buka `js/core/music.js`, bagian PENGATURAN:
`TEMPO` (kecepatan), `VOLUME` (0–1), `CHORDS` (urutan akor, angka MIDI; 60 = C tengah),
dan `ARP` (pola melodi). Musik baru berbunyi setelah pengunjung mengklik/menekan tombol
apa pun (aturan browser), dan bisa dimatikan lewat tombol not balok di header.

**Browser masih menampilkan versi lama?** Naikkan angka `?v=…` pada semua tautan
`css/…` dan `js/…` di `index.html` (misalnya `?v=20261210` → `?v=20261211`).

**Menambah atau mengubah soal** — ada tiga bank soal terpisah di `js/data.js` supaya soal tidak berulang:
`LATIHAN` (halaman Materi), `QBANK` (game Variabel & Percabangan), dan `QUIZ` (Kuis evaluasi).
Format pilihan ganda: `{ q: 'Pertanyaan', code: 'kode (opsional)', opts: ['A', 'B', 'C', 'D'], a: 0, why: 'Pembahasan' }`
(`a` = nomor jawaban benar, mulai dari 0; urutan pilihan diacak otomatis).
Pembahasan (`why`) bisa dibuat bertahap: pisahkan tiap langkah dengan `\n`,
misalnya `why: 'Langkah 1 ...\nLangkah 2 ...\nJadi jawabannya ...'` — tiap baris tampil sebagai nomor.
Format isian angka: `{ type: 'input', q: '...', code: '...', a: '8', why: '...' }`.
