# Panduan Edit CODEPLAY

Buka `index.html` langsung di browser (tidak perlu server). Setelah mengedit file, cukup refresh halaman.

## Mau mengubah apa? → Edit file ini

| Yang ingin diubah | File |
|---|---|
| Teks materi, soal game, soal kuis, level labirin, isi modul ajar | `js/data.js` |
| Menu navigasi, judul tab, footer, favicon | `index.html` |
| Warna, font, tombol, kartu, animasi umum, transisi halaman | `css/base.css` (bagian `:root` untuk warna) |
| Tampilan halaman tertentu | `css/pages/<halaman>.css` |
| Isi & perilaku halaman | `js/pages/<halaman>.js` |
| Game labirin (Logic Maze & Loop Challenge) | `js/games/maze.js` + `css/pages/game.css` |
| Game soal & kuis (mesin soal) | `js/games/questions.js` + `css/pages/kuis.css` |
| Ikon (pengganti emoji), gambar robot & bendera | `js/core/icons.js` |
| Logo di tab browser | `assets/favicon.svg`, `assets/favicon-32.png`, `assets/apple-touch-icon.png` |
| Notifikasi (toast), suara, confetti, efek ripple/tilt | `js/core/ui.js` |
| Penyimpanan progres & lencana | `js/core/progress.js` |
| Perpindahan halaman (router) | `js/core/router.js` |

Nama halaman: `beranda`, `materi`, `game`, `kuis`, `modul`, `progres`.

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
