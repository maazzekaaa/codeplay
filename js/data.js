'use strict';
/* =========================================================
   KONTEN CODEPLAY
   - PROGRAM   : alokasi waktu & jumlah pertemuan
   - CP        : Capaian Pembelajaran Informatika Fase D (per elemen)
   - TOPICS    : 4 topik; tiap topik berisi CP terkait, TP + indikator,
                 rincian pertemuan, materi, LKPD, dan asesmen
   - MAZES / QBANK / QUIZ : isi game & kuis (di bagian bawah file)
   ========================================================= */

/* ---------- alokasi waktu ----------
   Informatika SMP kelas IX: 2 JP per minggu, 1 JP = 40 menit.
   Tiap pertemuan = 2 JP = 80 menit (Pendahuluan 10' · Inti 60' · Penutup 10'). */
const PROGRAM = {
  menitPerJP: 40,
  jpPerPertemuan: 2,
  fase: [['Pendahuluan', 10], ['Inti', 60], ['Penutup', 10]]
};

/* ---------- Capaian Pembelajaran (CP) — satu rumusan untuk seluruh CODEPLAY ----------
   Informatika Fase D (kelas VII–IX); CODEPLAY ditujukan untuk kelas IX (akhir Fase D).
   Ubah teks di bawah bila sekolah/dosen memakai rumusan CP yang berbeda. */
const CP = {
  judul: 'Capaian Pembelajaran Informatika Fase D',
  capaian: 'Pada akhir Fase D, peserta didik mampu menerapkan berpikir komputasional (dekomposisi, pengenalan pola, abstraksi, dan algoritma) untuk menyelesaikan persoalan sehari-hari, serta menuliskan dan menelusuri program sederhana yang memuat urutan instruksi, variabel dan operator, percabangan, dan perulangan, yang direpresentasikan dalam bentuk deskriptif, pseudocode, atau flowchart.'
};
/* nama lama tetap tersedia */
const CP_PAYUNG = CP.capaian;

const RUBRIK = [
  ['4 — Sangat baik', 'Konsep tepat, tantangan diselesaikan mandiri, alasan/strategi jelas.'],
  ['3 — Baik', 'Konsep umumnya tepat, tantangan selesai dengan sedikit bantuan atau koreksi.'],
  ['2 — Cukup', 'Sebagian konsep dipahami, tetapi masih memerlukan arahan dan perbaikan.'],
  ['1 — Perlu bimbingan', 'Konsep belum dipahami dan penyelesaian belum sesuai; memerlukan pendampingan.']
];

const ALUR = [
  'Guru menyampaikan tujuan dan mengaitkan materi dengan situasi sehari-hari',
  'Siswa membaca materi singkat di website',
  'Siswa mencoba game sesuai subtema',
  'Siswa menyelesaikan LKPD atau tantangan lanjutan',
  'Guru memberi umpan balik dan mengklarifikasi konsep',
  'Siswa mengikuti kuis atau evaluasi',
  'Siswa melakukan refleksi singkat'
];

/* ---------- format satu materi ----------
   { h: judul, p: paragraf, code?: contoh kode, list?: [poin], tip?: catatan penting } */
const TOPICS = [
  /* ===================== TOPIK 1 ===================== */
  {
    id: 'algo', no: 1, color: 'violet', icon: 'compass',
    name: 'Algoritma dan Urutan Instruksi', short: 'Algoritma',
    fokus: 'Menyusun langkah-langkah logis untuk menyelesaikan masalah.',
    game: 'Logic Maze', gameDesc: 'Susun instruksi arah agar robot sampai ke bendera tujuan.',
    produk: 'Urutan instruksi dan flowchart sederhana.',
    tujuan: 'Peserta didik mampu menjelaskan konsep algoritma, memecah masalah menjadi langkah kecil, menyusun langkah penyelesaian secara runtut, dan merepresentasikannya dalam bentuk pseudocode atau flowchart.',
    tp: [
      { kode: '1.1', tp: 'Menjelaskan pengertian dan ciri-ciri algoritma menggunakan contoh kehidupan sehari-hari.', indikator: 'Menyebutkan minimal 3 ciri algoritma yang baik dan memberi 1 contoh algoritma sehari-hari.' },
      { kode: '1.2', tp: 'Memecah masalah besar menjadi langkah-langkah kecil (dekomposisi).', indikator: 'Menguraikan satu kegiatan (mis. berangkat sekolah) menjadi minimal 6 langkah berurutan.' },
      { kode: '1.3', tp: 'Menyusun urutan instruksi yang runtut dan tepat untuk menyelesaikan masalah sederhana.', indikator: 'Menyelesaikan Logic Maze level 1–3 tanpa menabrak tembok.' },
      { kode: '1.4', tp: 'Merepresentasikan algoritma dalam bentuk pseudocode dan flowchart dengan simbol yang tepat.', indikator: 'Menggambar flowchart dengan simbol mulai/selesai, proses, dan input/output yang benar.' }
    ],
    pertemuan: [
      { judul: 'Mengenal algoritma dan dekomposisi', tp: ['1.1', '1.2', '1.3'],
        pendahuluan: ['Salam, doa, presensi.', 'Pertanyaan pemantik: apa yang terjadi bila langkah membuat mi instan diacak?', 'Guru menyampaikan tujuan pembelajaran pertemuan ini.'],
        inti: ['Siswa membaca materi 1–3 (pengertian, ciri, dekomposisi) di CODEPLAY.', 'Diskusi kelompok: memecah kegiatan "berangkat sekolah" menjadi langkah kecil.', 'Siswa memainkan Logic Maze level 1–2 dan mencatat urutan instruksinya.', 'Perwakilan kelompok mempresentasikan rute yang ditemukan.'],
        penutup: ['Guru dan siswa menyimpulkan ciri algoritma yang baik.', 'Refleksi singkat: langkah mana yang paling sulit diurutkan?'] },
      { judul: 'Pseudocode dan flowchart', tp: ['1.3', '1.4'],
        pendahuluan: ['Mengulas Logic Maze pertemuan lalu.', 'Pertanyaan pemantik: bagaimana menjelaskan rute ke kelas kepada teman baru?'],
        inti: ['Siswa membaca materi pseudocode dan simbol flowchart.', 'Guru mencontohkan flowchart "membuat teh".', 'Siswa memainkan Logic Maze level 3 (mencari rute terpendek).', 'Siswa mengerjakan LKPD nomor 1–3.'],
        penutup: ['Umpan balik pada flowchart siswa.', 'Latihan soal di halaman materi dan refleksi.'] }
    ],
    kompetensiAwal: 'Siswa kelas IX telah mengenal berpikir komputasional di kelas VII–VIII dan terbiasa mengikuti prosedur bertahap (resep, rute, petunjuk penggunaan alat).',
    bermakna: 'Setiap masalah dapat dipecahkan dengan langkah yang runtut dan jelas, sehingga bisa diikuti siapa pun, termasuk komputer.',
    pemantik: [
      'Apa yang terjadi jika langkah membuat mi instan diurutkan secara acak?',
      'Bagaimana kamu menjelaskan rute ke kelas kepada teman yang baru pindah?'
    ],
    materi: [
      { h: 'Apa itu algoritma?', p: 'Algoritma adalah urutan langkah yang jelas dan runtut untuk menyelesaikan suatu masalah. Komputer tidak bisa menebak maksud kita; ia hanya menjalankan langkah persis seperti yang ditulis. Karena itu, algoritma harus disusun dengan teliti.' },
      { h: 'Ciri algoritma yang baik', p: 'Algoritma yang baik memiliki ciri-ciri berikut:', list: ['Jelas — setiap langkah hanya punya satu arti.', 'Runtut — langkah disusun dengan urutan yang benar.', 'Berhingga — ada langkah terakhir; tidak berjalan selamanya.', 'Efektif — setiap langkah bisa dikerjakan.', 'Menghasilkan tujuan — ada hasil (output) yang diinginkan.'] },
      { h: 'Algoritma di sekitar kita', p: 'Tanpa sadar kita memakai algoritma setiap hari.', list: ['Resep masakan: urutan bahan dan cara memasak.', 'Aplikasi peta (GPS): menghitung urutan belokan menuju tujuan.', 'Mesin cuci: isi air → cuci → bilas → peras.', 'Mesin ATM: masukkan kartu → PIN → pilih menu → ambil uang.'] },
      { h: 'Dekomposisi: memecah masalah', p: 'Masalah besar lebih mudah diselesaikan jika dipecah menjadi bagian kecil. Cara ini disebut dekomposisi dan merupakan bagian dari berpikir komputasional.', code: 'Masalah: "Berangkat ke sekolah"\n├─ Bersiap   : bangun, mandi, berpakaian\n├─ Sarapan   : ambil piring, makan, minum\n└─ Perjalanan: pakai sepatu, pamit, naik angkot' },
      { h: 'Contoh: membuat teh', p: 'Perhatikan bahwa jika urutannya diubah, hasilnya bisa gagal. Misalnya teh celup diangkat sebelum air dituang.', code: '1. Mulai\n2. Ambil gelas\n3. Masukkan teh celup\n4. Tuang air panas\n5. Tunggu 3 menit\n6. Angkat teh celup\n7. Selesai' },
      { h: 'Pseudocode', p: 'Pseudocode adalah algoritma yang ditulis dengan bahasa sehari-hari namun terstruktur seperti program. Pseudocode tidak bisa dijalankan komputer, tetapi mudah diubah menjadi bahasa pemrograman.', code: 'MULAI\n  BACA jarak\n  JIKA jarak < 1 km MAKA jalan kaki\n  LAINNYA naik sepeda\nSELESAI' },
      { h: 'Flowchart dan simbolnya', p: 'Flowchart menggambarkan algoritma dengan simbol yang dihubungkan anak panah (garis alir).', list: ['Oval (terminator): MULAI dan SELESAI.', 'Persegi panjang (proses): langkah yang dikerjakan, misalnya "tuang air".', 'Jajaran genjang (input/output): menerima atau menampilkan data.', 'Belah ketupat (keputusan): pertanyaan ya/tidak.', 'Anak panah: menunjukkan arah urutan langkah.'] },
      { h: 'Contoh flowchart sederhana', p: 'Flowchart menghitung luas persegi panjang dibaca dari atas ke bawah mengikuti panah.', code: '  ( MULAI )\n      ↓\n /input panjang, lebar/\n      ↓\n [ luas = panjang × lebar ]\n      ↓\n   /tampilkan luas/\n      ↓\n  ( SELESAI )' },
      { h: 'Contoh soal dan pembahasan', p: 'Soal: susun algoritma mengirim pesan kepada wali kelas melalui aplikasi chat. Pembahasan: pecah kegiatan menjadi langkah kecil, lalu urutkan dari awal sampai akhir. Pastikan setiap langkah jelas dan ada langkah terakhirnya.', code: '1. Mulai\n2. Buka aplikasi chat\n3. Cari nama wali kelas\n4. Ketik pesan\n5. Periksa kembali pesan\n6. Tekan tombol kirim\n7. Selesai', tip: 'Langkah 5 (memeriksa) sering terlupa, padahal penting agar hasilnya benar.' },
      { h: 'Dari algoritma menjadi program', p: 'Algoritma adalah rencana, sedangkan program adalah algoritma yang ditulis dalam bahasa yang dimengerti komputer. Programmer biasanya bekerja dengan tahapan berikut.', list: ['Memahami masalah: apa masukan (input) dan hasil (output) yang diinginkan.', 'Menyusun algoritma dalam bentuk pseudocode atau flowchart.', 'Menulis program dengan bahasa pemrograman, misalnya Python.', 'Menguji program dan memperbaiki kesalahan (debugging).'] },
      { h: 'Kesalahan yang sering terjadi', p: 'Perhatikan hal-hal berikut saat menyusun algoritma.', list: ['Urutan langkah tertukar.', 'Ada langkah yang terlewat (mis. lupa "ambil gelas").', 'Langkah ambigu, seperti "masak sebentar" (berapa lama?).', 'Tidak ada langkah selesai.'], tip: 'Uji algoritmamu dengan meminta teman menjalankannya persis seperti yang tertulis. Jika teman bingung, langkahmu belum jelas.' }
    ],
    python: '# Algoritma membuat teh\nprint("Ambil gelas")\nprint("Masukkan teh celup")\nprint("Tuang air panas")\nprint("Tunggu 3 menit")\nprint("Angkat teh celup")',
    rangkuman: ['Algoritma = langkah jelas, runtut, dan berhingga untuk menyelesaikan masalah.', 'Dekomposisi memecah masalah besar menjadi langkah kecil.', 'Urutan langkah sangat menentukan hasil.', 'Algoritma dapat ditulis sebagai pseudocode atau digambar sebagai flowchart.'],
    lkpd: [
      'Tulis algoritma "mencuci tangan" minimal 6 langkah yang berurutan.',
      'Ubah algoritma tersebut menjadi flowchart sederhana dengan simbol yang tepat (mulai – proses – selesai).',
      'Pecah kegiatan "menyiapkan tas sekolah" menjadi 3 bagian, lalu tulis langkah tiap bagian (dekomposisi).',
      'Tuliskan urutan panah rute Logic Maze level 2 versi kamu dan jelaskan mengapa memilih jalur itu.'
    ],
    asesmen: {
      diagnostik: 'Pertanyaan pemantik: urutan kegiatan apa yang pernah kamu ikuti sehari-hari? (TP 1.1)',
      formatif: 'Observasi strategi saat bermain Logic Maze (TP 1.3) dan penilaian LKPD dekomposisi & flowchart (TP 1.2, 1.4).',
      sumatif: 'Logic Maze level 3 dan soal kuis evaluasi topik Algoritma.'
    },
    remedial: 'Latihan menyusun kartu langkah (acak → urut) dengan contoh kegiatan sehari-hari.',
    pengayaan: 'Membuat labirin sendiri di kertas berpetak dan menantang teman menyusun rutenya.',
    refleksi: 'Bagian mana dari menyusun urutan yang paling sulit? Apa yang akan kamu lakukan berbeda?'
  },

  /* ===================== TOPIK 2 ===================== */
  {
    id: 'var', no: 2, color: 'teal', icon: 'box',
    name: 'Variabel dan Operator', short: 'Variabel',
    fokus: 'Memahami nilai, variabel, tipe data, serta operasi dasar.',
    game: 'Variable Challenge', gameDesc: 'Tebak nilai variabel setelah operasi dijalankan.',
    produk: 'Tabel penelusuran nilai variabel dan hasil operasi.',
    tujuan: 'Peserta didik mampu menjelaskan konsep variabel dan tipe data, menelusuri perubahan nilai variabel, serta menghitung ekspresi dengan operator aritmetika sesuai urutan operasi.',
    tp: [
      { kode: '2.1', tp: 'Menjelaskan konsep variabel dan memberi nama variabel yang bermakna sesuai aturan.', indikator: 'Membuat 3 variabel dengan nama yang benar dan menjelaskan isinya.' },
      { kode: '2.2', tp: 'Membedakan tipe data bilangan bulat, desimal, teks, dan boolean.', indikator: 'Mengelompokkan 8 contoh nilai ke tipe data yang tepat.' },
      { kode: '2.3', tp: 'Menelusuri perubahan nilai variabel setelah beberapa langkah penugasan.', indikator: 'Mengisi tabel penelusuran dan menentukan nilai akhir variabel dengan benar.' },
      { kode: '2.4', tp: 'Menghitung ekspresi menggunakan operator aritmetika sesuai urutan operasi.', indikator: 'Menjawab benar minimal 7 dari 10 soal Variable Challenge.' }
    ],
    pertemuan: [
      { judul: 'Variabel dan tipe data', tp: ['2.1', '2.2'],
        pendahuluan: ['Salam, doa, presensi.', 'Pertanyaan pemantik: bagaimana game "mengingat" skor terbarumu?', 'Guru menyampaikan tujuan pembelajaran.'],
        inti: ['Siswa membaca materi variabel, aturan penamaan, dan tipe data.', 'Permainan kotak berlabel: siswa "menyimpan" kartu angka di kotak bernama.', 'Diskusi: mengelompokkan contoh nilai ke tipe data.', 'Siswa mengerjakan LKPD nomor 1–2.'],
        penutup: ['Menyimpulkan perbedaan nama variabel dan nilainya.', 'Refleksi singkat.'] },
      { judul: 'Penugasan, penelusuran, dan operator', tp: ['2.3', '2.4'],
        pendahuluan: ['Mengulas tipe data.', 'Pertanyaan pemantik: mengapa 2 + 3 × 4 tidak sama dengan 20?'],
        inti: ['Siswa membaca materi penugasan, tabel penelusuran, dan operator.', 'Guru mencontohkan penelusuran nilai dengan tabel.', 'Siswa memainkan Variable Challenge.', 'Siswa mengerjakan LKPD nomor 3–4.'],
        penutup: ['Umpan balik pada kesalahan urutan operasi.', 'Latihan soal di halaman materi dan refleksi.'] }
    ],
    kompetensiAwal: 'Siswa menguasai operasi hitung, urutan operasi, dan bentuk aljabar sederhana dari pelajaran Matematika, serta mampu menyusun algoritma sederhana.',
    bermakna: 'Komputer menyimpan dan mengubah data lewat variabel; hasil akhir bergantung pada aturan operasi yang dipakai.',
    pemantik: [
      'Jika saldo tabunganmu berubah tiap hari, bagaimana komputer "mengingat" nilai terbarunya?',
      'Mengapa 2 + 3 × 4 hasilnya tidak sama dengan 20?'
    ],
    materi: [
      { h: 'Variabel = kotak bernama', p: 'Variabel adalah tempat menyimpan nilai yang diberi nama. Bayangkan sebuah kotak berlabel "skor": isinya bisa diganti kapan saja, tetapi labelnya tetap. Nilai lama akan hilang ketika diganti nilai baru.', code: 'umur = 14\numur = umur + 1   # sekarang umur bernilai 15' },
      { h: 'Aturan memberi nama variabel', p: 'Nama variabel sebaiknya menggambarkan isinya dan mengikuti aturan berikut.', list: ['Diawali huruf atau garis bawah, bukan angka (nilai1 boleh, 1nilai tidak).', 'Tidak memakai spasi; gunakan garis bawah (nilai_akhir).', 'Huruf besar dan kecil dianggap berbeda (Nama ≠ nama).', 'Tidak memakai kata khusus bahasa pemrograman (if, for, print).'], tip: 'Pilih nama yang bermakna: "jumlah_siswa" lebih jelas daripada "x".' },
      { h: 'Tipe data', p: 'Setiap nilai punya tipe. Tipe data menentukan operasi apa yang boleh dilakukan.', list: ['Bilangan bulat (integer): 15, -5, 0.', 'Bilangan desimal (float): 3.5, 0.75.', 'Teks (string): "Dina", "SMP 1" — selalu diapit tanda kutip.', 'Benar/salah (boolean): True atau False.'] },
      { h: 'Penugasan (assignment)', p: 'Tanda "=" dalam pemrograman berarti "simpan nilai di sebelah kanan ke variabel di sebelah kiri", bukan "sama dengan" seperti di matematika. Sisi kanan selalu dihitung lebih dulu.', code: 'x = 5\nx = x * 2   # hitung kanan dulu: 5 × 2 = 10, lalu simpan ke x' },
      { h: 'Menelusuri nilai dengan tabel', p: 'Untuk mengetahui nilai akhir, catat nilai setiap variabel baris demi baris.', code: 'Program        |  a  |  b\n---------------+-----+-----\na = 4          |  4  |  -\nb = a + 3      |  4  |  7\na = b * 2      | 14  |  7\nb = b - a      | 14  | -7' },
      { h: 'Operator aritmetika', p: 'Operator dipakai untuk menghitung nilai.', list: ['+ tambah, − kurang, * kali, / bagi (hasil desimal).', '// bagi bulat: 17 // 5 = 3.', '% sisa bagi (modulo): 17 % 5 = 2.'], code: '17 // 5   # 3  (berapa kali 5 masuk ke 17)\n17 % 5    # 2  (sisanya)' },
      { h: 'Urutan operasi', p: 'Kurung dikerjakan paling dulu, lalu kali/bagi/sisa bagi, terakhir tambah/kurang. Jika setingkat, kerjakan dari kiri ke kanan.', code: '2 + 3 * 4      # 14\n(2 + 3) * 4    # 20\n10 - 4 - 3     # 3 (kiri ke kanan)' },
      { h: 'Operasi pada teks', p: 'Teks bisa digabungkan dengan tanda +. Angka yang ditulis dalam kutip dianggap teks, bukan bilangan.', code: 'nama = "Dina"\nsapa = "Halo, " + nama   # "Halo, Dina"\n"5" + "3"                # "53", bukan 8' },
      { h: 'Variabel dalam aplikasi sehari-hari', p: 'Hampir semua aplikasi memakai variabel. Game menyimpan skor dan nyawa, aplikasi belanja menyimpan jumlah barang dan total harga, dan aplikasi cuaca menyimpan suhu terkini. Setiap kali terjadi perubahan, nilai variabelnya diperbarui.', code: 'skor = 0\nnyawa = 3\nskor = skor + 10    # mendapat koin\nnyawa = nyawa - 1   # terkena musuh' },
      { h: 'Contoh soal dan pembahasan', p: 'Soal: harga satu buku Rp4.000. Dina membeli 3 buku dan membayar Rp20.000. Berapa kembaliannya? Pembahasan: simpan setiap data dalam variabel, lalu hitung langkah demi langkah.', code: 'harga = 4000\njumlah = 3\nbayar = 20000\ntotal = harga * jumlah    # 12000\nkembali = bayar - total   # 8000', tip: 'Data yang disimpan dalam variabel bernama jelas membuat perhitungan mudah diperiksa dan diubah.' },
      { h: 'Kesalahan yang sering terjadi', p: 'Waspadai hal berikut saat bekerja dengan variabel.', list: ['Menganggap "=" sebagai "sama dengan".', 'Lupa bahwa nilai lama tertimpa nilai baru.', 'Mengabaikan urutan operasi.', 'Mencampur teks dan angka ("5" + 3).'] }
    ],
    python: 'a = 5\nb = 3\nhasil = a + b * 2\nprint(hasil)        # 11\nprint(17 % 5)       # 2',
    rangkuman: ['Variabel menyimpan nilai dan nilainya bisa diubah.', 'Tanda "=" artinya menyimpan nilai ke variabel.', 'Tipe data: bulat, desimal, teks, dan boolean.', 'Gunakan tabel penelusuran untuk melacak nilai.', 'Ingat urutan operasi: kurung → kali/bagi/% → tambah/kurang.'],
    lkpd: [
      'Buat 3 variabel tentang dirimu (nama, umur, tinggi) dengan nama yang benar, lalu tuliskan tipe datanya.',
      'Kelompokkan nilai berikut ke tipe datanya: 15, "15", 2.5, True, "Budi", -3, 0.0, False.',
      'Isi tabel penelusuran: a = 8; b = 2; a = a / b; hasil = a + b * 3. Berapa nilai akhir hasil?',
      'Susun operasi dari angka 3, 4, dan 2 (boleh memakai kurung) yang hasilnya 14, lalu yang hasilnya 24.'
    ],
    asesmen: {
      diagnostik: 'Kuis awal: hasil dari 2 + 3 × 4 dan arti "menyimpan nilai". (TP 2.4)',
      formatif: 'Penilaian LKPD penamaan & tipe data (TP 2.1, 2.2) dan tabel penelusuran (TP 2.3).',
      sumatif: 'Skor Variable Challenge dan soal kuis evaluasi topik Variabel. (TP 2.3, 2.4)'
    },
    remedial: 'Penelusuran nilai dengan tabel (variabel di kolom, langkah di baris) pada contoh yang lebih pendek.',
    pengayaan: 'Membuat 3 soal tebak nilai sendiri untuk ditukar dengan teman.',
    refleksi: 'Kesalahan apa yang paling sering kamu buat saat menebak nilai variabel?'
  },

  /* ===================== TOPIK 3 ===================== */
  {
    id: 'if', no: 3, color: 'coral', icon: 'branch',
    name: 'Percabangan (IF–ELSE)', short: 'Percabangan',
    fokus: 'Mengambil keputusan berdasarkan kondisi.',
    game: 'Decision Challenge', gameDesc: 'Tentukan hasil keputusan berdasarkan kondisi yang diberikan.',
    produk: 'Diagram keputusan dan aturan percabangan sederhana.',
    tujuan: 'Peserta didik mampu menentukan nilai suatu kondisi, menentukan hasil percabangan, menggunakan operator logika, dan menyusun percabangan bertingkat untuk situasi sederhana.',
    tp: [
      { kode: '3.1', tp: 'Menentukan nilai benar atau salah dari suatu kondisi menggunakan operator pembanding.', indikator: 'Menentukan dengan benar nilai 6 kondisi pembanding.' },
      { kode: '3.2', tp: 'Menentukan hasil program percabangan JIKA–MAKA–LAINNYA.', indikator: 'Menjawab benar minimal 7 dari 10 soal Decision Challenge.' },
      { kode: '3.3', tp: 'Menggunakan operator logika DAN, ATAU, dan TIDAK dalam kondisi.', indikator: 'Melengkapi tabel kebenaran DAN dan ATAU dengan benar.' },
      { kode: '3.4', tp: 'Menyusun percabangan bertingkat dan diagram keputusan untuk masalah sehari-hari.', indikator: 'Membuat aturan konversi nilai angka ke huruf (A/B/C) yang tepat.' }
    ],
    pertemuan: [
      { judul: 'Kondisi dan JIKA–MAKA–LAINNYA', tp: ['3.1', '3.2'],
        pendahuluan: ['Salam, doa, presensi.', 'Pertanyaan pemantik: apa yang kamu lakukan jika hujan, dan jika cerah?', 'Guru menyampaikan tujuan pembelajaran.'],
        inti: ['Siswa membaca materi kondisi, operator pembanding, dan JIKA–MAKA–LAINNYA.', 'Permainan "lampu lalu lintas": siswa bereaksi sesuai kondisi yang disebut guru.', 'Siswa memainkan Decision Challenge.', 'Siswa mengerjakan LKPD nomor 1.'],
        penutup: ['Menyimpulkan cara kerja percabangan.', 'Refleksi singkat.'] },
      { judul: 'Operator logika dan percabangan bertingkat', tp: ['3.3', '3.4'],
        pendahuluan: ['Mengulas percabangan sederhana.', 'Pertanyaan pemantik: syarat apa saja agar boleh naik wahana?'],
        inti: ['Siswa membaca materi DAN, ATAU, TIDAK, dan percabangan bertingkat.', 'Kelompok melengkapi tabel kebenaran.', 'Siswa menyusun aturan konversi nilai ke huruf dan diagram keputusan.', 'Siswa mengerjakan LKPD nomor 2–4.'],
        penutup: ['Umpan balik pada penggunaan DAN/ATAU dan batas kondisi.', 'Latihan soal di halaman materi dan refleksi.'] }
    ],
    kompetensiAwal: 'Siswa memahami variabel, operator, dan pertidaksamaan (lebih besar, lebih kecil) yang telah dipelajari di Matematika.',
    bermakna: 'Program dapat memilih tindakan berbeda tergantung kondisi, sama seperti manusia mengambil keputusan.',
    pemantik: [
      'Apa yang kamu lakukan jika hujan, dan apa jika cerah? Bagaimana menuliskannya sebagai aturan?',
      'Bagaimana lampu lalu lintas "tahu" kapan harus berganti warna?'
    ],
    materi: [
      { h: 'Kondisi bernilai benar atau salah', p: 'Kondisi adalah pernyataan yang hasilnya hanya benar (True) atau salah (False). Contoh: "nilai >= 75". Jika nilai = 80, kondisi benar; jika nilai = 60, kondisi salah.' },
      { h: 'Operator pembanding', p: 'Operator pembanding membandingkan dua nilai dan menghasilkan benar/salah.', list: ['>  lebih besar dari: 8 > 5 → benar.', '<  lebih kecil dari: 3 < 1 → salah.', '>= lebih besar atau sama dengan: 75 >= 75 → benar.', '<= lebih kecil atau sama dengan.', '== sama dengan: 4 == 4 → benar.', '!= tidak sama dengan: 4 != 5 → benar.'], tip: 'Satu tanda "=" berarti menyimpan nilai; dua tanda "==" berarti membandingkan.' },
      { h: 'JIKA – MAKA', p: 'Bentuk paling sederhana: jika kondisi benar, jalankan tindakan. Jika salah, tidak terjadi apa-apa.', code: 'JIKA hujan MAKA\n    bawa payung' },
      { h: 'JIKA – MAKA – LAINNYA', p: 'Jika kondisi benar, jalankan tindakan pertama. Jika salah, jalankan tindakan LAINNYA (else). Selalu tepat satu jalur yang dijalankan.', code: 'JIKA nilai >= 75 MAKA\n    tampilkan "Lulus"\nLAINNYA\n    tampilkan "Remedial"' },
      { h: 'Operator logika DAN, ATAU, TIDAK', p: 'Beberapa kondisi dapat digabung dengan operator logika.', list: ['DAN: hasil benar hanya jika kedua kondisi benar.', 'ATAU: hasil benar jika minimal satu kondisi benar.', 'TIDAK: membalik nilai (benar menjadi salah, salah menjadi benar).'], code: 'A      B      | A DAN B | A ATAU B\n-------+-------+---------+---------\nbenar  benar  |  benar  |  benar\nbenar  salah  |  salah  |  benar\nsalah  benar  |  salah  |  benar\nsalah  salah  |  salah  |  salah' },
      { h: 'Percabangan bertingkat', p: 'Jika ada lebih dari dua pilihan, gunakan LAINNYA JIKA. Kondisi diperiksa dari atas; begitu satu kondisi benar, sisanya dilewati.', code: 'JIKA skor >= 90 MAKA nilai = "A"\nLAINNYA JIKA skor >= 80 MAKA nilai = "B"\nLAINNYA JIKA skor >= 70 MAKA nilai = "C"\nLAINNYA nilai = "D"' },
      { h: 'Percabangan dalam flowchart', p: 'Percabangan digambar dengan belah ketupat berisi pertanyaan. Dari belah ketupat keluar dua panah: "Ya" dan "Tidak".', code: '      < suhu > 30 ? >\n       /          \\\n     Ya           Tidak\n      ↓             ↓\n[nyalakan kipas] [matikan kipas]' },
      { h: 'Contoh soal dan pembahasan', p: 'Soal: toko memberi diskon jika total belanja minimal Rp100.000. Tentukan hasilnya untuk total belanja Rp85.000. Pembahasan: periksa kondisinya terlebih dahulu. 85000 >= 100000 bernilai salah, sehingga jalur LAINNYA yang dijalankan.', code: 'total = 85000\nJIKA total >= 100000 MAKA\n    tampilkan "Dapat diskon"\nLAINNYA\n    tampilkan "Belum dapat diskon"\n# hasil: Belum dapat diskon' },
      { h: 'Percabangan di sekitar kita', p: 'Percabangan dipakai setiap kali program harus memilih tindakan.', list: ['Aplikasi login: jika kata sandi benar, masuk; jika salah, tampilkan peringatan.', 'Lampu otomatis: jika ruangan gelap, lampu menyala.', 'Game: jika nyawa habis, permainan selesai.', 'Mesin minuman: jika uang cukup, minuman keluar; jika kurang, uang dikembalikan.'] },
      { h: 'Kesalahan yang sering terjadi', p: 'Periksa kembali kondisimu jika hasilnya tidak sesuai.', list: ['Memakai > padahal yang dimaksud >= (nilai 75 jadi tidak lulus).', 'Tertukar DAN dengan ATAU.', 'Urutan kondisi bertingkat salah (memeriksa >= 70 sebelum >= 90).', 'Memakai "=" saat membandingkan.'] }
    ],
    python: 'nilai = 80\nif nilai >= 90:\n    print("A")\nelif nilai >= 75:\n    print("Lulus")\nelse:\n    print("Remedial")',
    rangkuman: ['Percabangan memilih tindakan berdasarkan kondisi.', 'Kondisi selalu bernilai benar atau salah.', 'Operator pembanding: > < >= <= == !=.', 'DAN menuntut keduanya benar; ATAU cukup salah satu; TIDAK membalik nilai.', 'LAINNYA JIKA dipakai untuk lebih dari dua pilihan.'],
    lkpd: [
      'Tentukan benar atau salah: 7 > 7, 7 >= 7, 10 != 3, "a" == "A", 5 < 2 ATAU 3 < 4, TIDAK (4 > 1).',
      'Tulis aturan JIKA–MAKA–LAINNYA untuk meminjam buku (kartu aktif DAN tidak ada denda).',
      'Buat percabangan bertingkat untuk mengubah nilai angka menjadi A, B, C, atau D.',
      'Gambar diagram keputusan untuk memilih pakaian saat hujan atau cerah.'
    ],
    asesmen: {
      diagnostik: 'Pertanyaan pemantik tentang keputusan sehari-hari yang bergantung pada kondisi. (TP 3.1)',
      formatif: 'Observasi saat Decision Challenge (TP 3.2) dan penilaian tabel kebenaran & diagram keputusan (TP 3.3, 3.4).',
      sumatif: 'Skor Decision Challenge dan soal kuis evaluasi topik Percabangan.'
    },
    remedial: 'Latihan kondisi tunggal dengan kartu "jika–maka" sebelum memakai DAN/ATAU.',
    pengayaan: 'Menulis aturan bertingkat untuk kasus nyata, misalnya tarif parkir berdasarkan lama parkir.',
    refleksi: 'Bagaimana kamu memastikan kondisi yang kamu pilih benar?'
  },

  /* ===================== TOPIK 4 ===================== */
  {
    id: 'loop', no: 4, color: 'amber', icon: 'repeat',
    name: 'Perulangan (Looping)', short: 'Perulangan',
    fokus: 'Instruksi berulang dan mengenali pola untuk menyederhanakan langkah.',
    game: 'Loop Challenge', gameDesc: 'Pakai blok ULANGI agar robot sampai tujuan dengan instruksi sesingkat mungkin.',
    produk: 'Rangkaian instruksi perulangan yang efisien.',
    tujuan: 'Peserta didik mampu mengenali pola instruksi yang berulang, menyusun perulangan dengan jumlah tetap maupun bersyarat, dan membandingkan efisiensi program dengan dan tanpa perulangan.',
    tp: [
      { kode: '4.1', tp: 'Mengenali pola instruksi yang berulang dalam suatu masalah (pengenalan pola).', indikator: 'Menandai bagian yang berulang pada 3 rangkaian instruksi.' },
      { kode: '4.2', tp: 'Menyusun perulangan dengan jumlah tetap (ULANGI n KALI).', indikator: 'Menyelesaikan Loop Challenge level 1–3.' },
      { kode: '4.3', tp: 'Membandingkan efisiensi program dengan dan tanpa perulangan.', indikator: 'Menghitung jumlah blok sebelum dan sesudah memakai perulangan.' },
      { kode: '4.4', tp: 'Menjelaskan perulangan bersyarat (ULANGI SELAMA) dan bahaya perulangan tanpa akhir.', indikator: 'Menentukan kapan sebuah perulangan bersyarat berhenti.' }
    ],
    pertemuan: [
      { judul: 'Pola berulang dan ULANGI n KALI', tp: ['4.1', '4.2', '4.3'],
        pendahuluan: ['Salam, doa, presensi.', 'Pertanyaan pemantik: bagaimana menyuruh temanmu bertepuk tangan 20 kali dengan singkat?', 'Guru menyampaikan tujuan pembelajaran.'],
        inti: ['Siswa membaca materi pola, ULANGI n KALI, dan efisiensi.', 'Gerak berirama: siswa menirukan pola gerakan lalu menuliskannya sebagai blok ULANGI.', 'Siswa memainkan Loop Challenge level 1–2 dan membandingkan jumlah blok.', 'Siswa mengerjakan LKPD nomor 1–2.'],
        penutup: ['Menyimpulkan manfaat perulangan.', 'Refleksi singkat.'] },
      { judul: 'Perulangan bersarang dan bersyarat', tp: ['4.2', '4.4'],
        pendahuluan: ['Mengulas ULANGI n KALI.', 'Pertanyaan pemantik: kapan kamu berhenti mengisi gelas dengan air?'],
        inti: ['Siswa membaca materi perulangan bersarang, bersyarat, dan penghitung.', 'Guru mencontohkan perulangan tanpa akhir dan cara menghentikannya.', 'Siswa memainkan Loop Challenge level 3.', 'Siswa mengerjakan LKPD nomor 3–4.'],
        penutup: ['Umpan balik pada pola yang terlewat.', 'Latihan soal di halaman materi dan refleksi.'] }
    ],
    kompetensiAwal: 'Siswa memahami algoritma, variabel, dan percabangan, serta mampu mengenali pola bilangan dan barisan dari pelajaran Matematika.',
    bermakna: 'Pola yang berulang dapat ditulis sekali lalu diulang, sehingga program lebih singkat dan rapi.',
    pemantik: [
      'Bagaimana cara singkat memerintahkan temanmu bertepuk tangan 20 kali?',
      'Pola apa yang berulang dalam kegiatan harianmu?'
    ],
    materi: [
      { h: 'Mengapa perlu perulangan?', p: 'Menulis instruksi yang sama berkali-kali itu melelahkan dan rawan salah. Perulangan (looping) membuat instruksi cukup ditulis sekali lalu dijalankan berulang, sehingga program lebih singkat dan mudah diubah.' },
      { h: 'Mengenali pola', p: 'Sebelum membuat perulangan, cari bagian yang berulang. Kemampuan ini disebut pengenalan pola dan merupakan bagian dari berpikir komputasional.', code: 'kanan, bawah, kanan, bawah, kanan, bawah\n└─pola─┘ └─pola─┘ └─pola─┘   → pola "kanan, bawah" diulang 3 kali' },
      { h: 'Bagian-bagian perulangan', p: 'Setiap perulangan memiliki dua bagian penting.', list: ['Isi (badan) perulangan: instruksi yang diulang.', 'Aturan berhenti: berapa kali diulang, atau sampai kapan.'] },
      { h: 'ULANGI n KALI', p: 'Dipakai jika jumlah pengulangan sudah diketahui. Tulis bagian yang berulang sekali, lalu tentukan berapa kali diulang.', code: 'ULANGI 4 KALI\n    maju\n    belok kanan\n# robot menggambar persegi' },
      { h: 'Efisiensi: menghitung blok', p: 'Bandingkan panjang program dengan dan tanpa perulangan. Semakin sedikit blok, semakin mudah dibaca dan diperbaiki.', code: 'Tanpa loop : → → → → → → →      (7 blok)\nDengan loop: ULANGI 7× [ → ]     (3 blok)' },
      { h: 'Perulangan bersarang', p: 'Perulangan dapat berada di dalam perulangan lain. Perulangan dalam diselesaikan dulu setiap kali perulangan luar berjalan satu kali.', code: 'ULANGI 3 KALI          # 3 baris\n    ULANGI 4 KALI      # 4 bintang per baris\n        gambar ★\n    pindah baris\n# total 3 × 4 = 12 bintang' },
      { h: 'Perulangan bersyarat (ULANGI SELAMA)', p: 'Dipakai jika jumlah pengulangan belum diketahui. Perulangan terus berjalan selama kondisi masih benar, dan berhenti ketika kondisi menjadi salah.', code: 'SELAMA gelas belum penuh\n    tuang air sedikit' },
      { h: 'Variabel penghitung', p: 'Perulangan sering memakai variabel untuk menghitung atau menjumlahkan.', code: 'total = 0\nangka = 1\nSELAMA angka <= 5\n    total = total + angka\n    angka = angka + 1\n# total = 1+2+3+4+5 = 15' },
      { h: 'Contoh soal dan pembahasan', p: 'Soal: tampilkan angka 1 sampai 5. Pembahasan: tanpa perulangan dibutuhkan 5 perintah tampilkan. Dengan perulangan bersyarat dan variabel penghitung, cukup satu blok yang berhenti saat angka melewati 5.', code: 'angka = 1\nSELAMA angka <= 5\n    tampilkan angka\n    angka = angka + 1\n# hasil: 1 2 3 4 5' },
      { h: 'Perulangan di sekitar kita', p: 'Perulangan ada di banyak teknologi yang kita pakai.', list: ['Pemutar musik mengulang daftar lagu (repeat).', 'Mesin cuci memutar tabung berkali-kali selama waktu tertentu.', 'Game menggambar ulang layar puluhan kali setiap detik.', 'Alarm berbunyi berulang sampai dimatikan (perulangan bersyarat).'] },
      { h: 'Kesalahan yang sering terjadi', p: 'Perhatikan hal berikut saat membuat perulangan.', list: ['Perulangan tanpa akhir: kondisi tidak pernah menjadi salah (lupa menambah penghitung).', 'Isi perulangan kurang atau lebih satu instruksi.', 'Jumlah pengulangan meleset satu (mis. ULANGI 4 padahal butuh 5).', 'Pola tidak dicari dulu, sehingga program tetap panjang.'], tip: 'Coba jalankan perulangan di kepala untuk 1–2 putaran pertama sebelum menekan Jalankan.' }
    ],
    python: '# perulangan jumlah tetap\nfor i in range(4):\n    print("Maju")\n    print("Belok kanan")\n\n# perulangan bersyarat\nangka = 1\nwhile angka <= 3:\n    print(angka)\n    angka = angka + 1',
    rangkuman: ['Perulangan mengulang instruksi tanpa menulisnya berkali-kali.', 'Temukan pola yang berulang, lalu jadikan isi perulangan.', 'ULANGI n KALI untuk jumlah tetap; ULANGI SELAMA untuk jumlah yang bergantung kondisi.', 'Pastikan setiap perulangan punya aturan berhenti.', 'Program yang lebih pendek lebih mudah dibaca dan diperbaiki.'],
    lkpd: [
      'Tandai pola yang berulang pada: maju, kanan, maju, kanan, maju, kanan, maju, kanan. Sederhanakan menjadi satu blok ULANGI.',
      'Hitung jumlah blok rute Loop Challenge level 2 tanpa dan dengan perulangan.',
      'Tulis perulangan bersarang untuk menggambar 2 baris berisi 5 bintang.',
      'Perhatikan: angka = 1; SELAMA angka < 4: tampilkan angka; angka = angka + 1. Angka apa saja yang tampil, dan kapan berhenti?'
    ],
    asesmen: {
      diagnostik: 'Pertanyaan pemantik tentang pola berulang dan cara menyingkatnya. (TP 4.1)',
      formatif: 'Observasi pola dan jumlah blok di Loop Challenge (TP 4.2, 4.3) serta LKPD perulangan bersyarat (TP 4.4).',
      sumatif: 'Bintang Loop Challenge level 1–3 dan soal kuis evaluasi topik Perulangan.'
    },
    remedial: 'Mengenali pola berulang pada deret gambar dan gerakan sebelum menulis blok ULANGI.',
    pengayaan: 'Menyusun perulangan bersarang untuk membuat pola segitiga bintang.',
    refleksi: 'Apakah programmu bisa dibuat lebih pendek lagi? Bagaimana caranya?'
  }
];

/* ---------- pertemuan penutup (evaluasi seluruh topik) ---------- */
const EVALUASI = {
  judul: 'Evaluasi dan refleksi akhir',
  pendahuluan: ['Salam, doa, presensi.', 'Mengulas keempat topik secara singkat.'],
  inti: ['Siswa mengerjakan Kuis Evaluasi CODEPLAY.', 'Siswa melihat halaman Progres dan menuntaskan game yang belum selesai.', 'Diskusi kelas membahas soal yang paling banyak salah.'],
  penutup: ['Refleksi akhir: topik mana yang paling menantang dan mengapa?', 'Guru menyampaikan tindak lanjut remedial atau pengayaan.']
};

/* ---------- hitungan durasi (otomatis dari data di atas) ---------- */
const durasi = n => {
  const jp = n * PROGRAM.jpPerPertemuan, menit = jp * PROGRAM.menitPerJP;
  return { pertemuan: n, jp, menit, teks: `${n} pertemuan · ${jp} JP (${menit} menit)` };
};
const totalPertemuan = () => TOPICS.reduce((s, t) => s + t.pertemuan.length, 0) + 1;


/* ============ LEVEL LABIRIN ============
   S = start, G = goal, # = tembok, . = jalan */
const MAZES = {
  algo: [
    { title: 'Level 1 — Mengitari tembok', hint: 'Robot tidak bisa menembus tembok. Cari jalan memutar.',
      map: ['......', '..#...', 'S.#.G.', '..#...', '......'] },
    { title: 'Level 2 — Lorong berliku', hint: 'Hanya ada satu jalur. Telusuri dengan teliti.',
      map: ['S...#.', '.##.#.', '.#..#.', '.#.##.', '.#...G'] },
    { title: 'Level 3 — Zig-zag', hint: 'Coba cari jalur terpendek. Bintang tergantung jumlah langkah.',
      map: ['S.#...', '..#.#.', '.##.#.', '....#.', '.####.', '.....G'] }
  ],
  loop: [
    { title: 'Level 1 — Jalan lurus', hint: 'Gunakan ULANGI untuk berjalan lurus ke kanan tanpa mengetik panah berkali-kali.', par: 3,
      map: ['S......G'] },
    { title: 'Level 2 — Tangga', hint: 'Pola "kanan, bawah" berulang. Masukkan keduanya ke dalam satu blok ULANGI.', par: 4,
      map: ['S.###', '#..##', '##..#', '###..', '####G'] },
    { title: 'Level 3 — Mengelilingi tepi', hint: 'Tiga sisi, tiga blok. Perhatikan arah di setiap sisi.', par: 9,
      map: ['S....', '####.', '####.', '####.', 'G....'] }
  ]
};

/* ============ BANK SOAL GAME (Variable & Decision Challenge) ============
   Soal di sini KHUSUS untuk game, berbeda dari LATIHAN (materi) dan QUIZ (evaluasi).
   Pembahasan (why): tiap baris dipisah \n dan tampil sebagai langkah-langkah. */
const QBANK = {
  var: [
    { type: 'input', q: 'Berapa nilai hasil?', code: 'a = 5\nb = 3\nhasil = a + b', a: '8',
      why: 'Baris 1: a menyimpan 5.\nBaris 2: b menyimpan 3.\nBaris 3: hasil = a + b = 5 + 3 = 8.\nJadi nilai hasil adalah 8.' },
    { type: 'input', q: 'Berapa nilai x sekarang?', code: 'x = 10\nx = x - 4', a: '6',
      why: 'Baris 1: x menyimpan 10.\nBaris 2: sisi kanan dihitung dulu memakai nilai lama x, yaitu 10 − 4 = 6.\nHasil 6 lalu disimpan kembali ke x dan menggantikan nilai 10.\nIngat: tanda = berarti "simpan", bukan "sama dengan" seperti di matematika.' },
    { q: 'Apa tipe data dari variabel nama?', code: 'nama = "Dina"', opts: ['Teks', 'Angka', 'Benar/Salah', 'Tidak ada tipe'], a: 0,
      why: 'Nilai "Dina" diapit tanda kutip, sehingga termasuk tipe teks (string).\nAngka ditulis tanpa kutip (misalnya 15), dan benar/salah ditulis True atau False.\nSetiap nilai di program selalu punya tipe, jadi pilihan "tidak ada tipe" keliru.' },
    { type: 'input', q: 'Berapa nilai hasil?', code: 'n = 7\nn = n + 3\nhasil = n * 2', a: '20',
      why: 'Baris 1: n = 7.\nBaris 2: n = 7 + 3 = 10 (nilai 7 tergantikan).\nBaris 3: hasil = n × 2 = 10 × 2 = 20.\nKesalahan umum: memakai nilai n yang lama (7) sehingga menjawab 14.' },
    { type: 'input', q: 'Berapa nilai hasil?', code: 'hasil = 2 + 3 * 4', a: '14',
      why: 'Perkalian dikerjakan lebih dulu daripada penjumlahan.\nLangkah 1: 3 × 4 = 12.\nLangkah 2: 2 + 12 = 14.\nJika dikerjakan dari kiri ke kanan begitu saja, hasilnya keliru menjadi (2 + 3) × 4 = 20.' },
    { type: 'input', q: 'Berapa nilai sisa?', code: 'a = 17\nb = 5\nsisa = a % b', a: '2',
      why: 'Operator % menghasilkan sisa pembagian.\n17 dibagi 5: 5 masuk ke 17 sebanyak 3 kali (3 × 5 = 15).\nSisanya 17 − 15 = 2.\nJadi sisa = 2.' },
    { type: 'input', q: 'Berapa nilai a di akhir program?', code: 'a = 4\nb = a * 3\na = b - a', a: '8',
      why: 'Baris 1: a = 4.\nBaris 2: b = a × 3 = 4 × 3 = 12.\nBaris 3: a = b − a = 12 − 4 = 8 (nilai a lama, yaitu 4, dipakai dulu di sisi kanan).\nJadi nilai akhir a adalah 8.' },
    { type: 'input', q: 'Berapa nilai x?', code: 'x = 9\ny = 2\nx = x // y', a: '4',
      why: 'Operator // adalah pembagian bulat: hanya mengambil bagian bulatnya.\n9 dibagi 2 = 4,5. Bagian bulatnya adalah 4 (sisa 1 dibuang).\nJadi x = 4.\nBandingkan: 9 / 2 = 4.5 dan 9 % 2 = 1.' },
    { type: 'input', q: 'Berapa nilai p?', code: 'p = 3\np = p * p\np = p + 1', a: '10',
      why: 'Baris 1: p = 3.\nBaris 2: p = 3 × 3 = 9.\nBaris 3: p = 9 + 1 = 10.\nSetiap baris memakai nilai p terbaru dari baris sebelumnya.' },
    { q: 'Apa nilai c?', code: 'a = "7"\nb = "3"\nc = a + b', opts: ['"73"', '10', '"10"', 'Error'], a: 0,
      why: '"7" dan "3" ditulis dalam tanda kutip, jadi keduanya teks, bukan angka.\nPada teks, tanda + berarti menggabungkan (menyambung), bukan menjumlahkan.\n"7" + "3" menjadi "73".\nJawaban 10 hanya benar jika a = 7 dan b = 3 ditulis tanpa kutip.' }
  ],
  if: [
    { q: 'Apa yang ditampilkan?', code: 'nilai = 68\nJIKA nilai >= 75 MAKA\n    tampilkan "Lulus"\nLAINNYA\n    tampilkan "Remedial"', opts: ['Remedial', 'Lulus', 'Tidak ada', 'Keduanya'], a: 0,
      why: 'Periksa kondisinya: 68 >= 75 → salah, karena 68 lebih kecil dari 75.\nKarena kondisi salah, bagian MAKA dilewati dan bagian LAINNYA yang dijalankan.\nYang tampil adalah "Remedial".\nPercabangan JIKA–LAINNYA selalu menjalankan tepat satu jalur, jadi "Keduanya" atau "Tidak ada" tidak mungkin.' },
    { q: 'Apa yang terjadi?', code: 'suhu = 34\nJIKA suhu > 30 MAKA\n    nyalakan kipas\nLAINNYA\n    matikan kipas', opts: ['Kipas dimatikan', 'Kipas dinyalakan', 'Tidak terjadi apa-apa', 'Kipas rusak'], a: 1,
      why: 'Periksa kondisinya: 34 > 30 → benar.\nKarena kondisi benar, bagian MAKA dijalankan: kipas dinyalakan.\nBagian LAINNYA (matikan kipas) hanya berjalan jika suhu 30 atau kurang.' },
    { q: 'Apa yang ditampilkan?', code: 'skor = 85\nJIKA skor >= 90 MAKA tampilkan "A"\nLAINNYA JIKA skor >= 80 MAKA tampilkan "B"\nLAINNYA tampilkan "C"', opts: ['A', 'B', 'C', 'A dan B'], a: 1,
      why: 'Kondisi diperiksa dari atas ke bawah.\nKondisi 1: 85 >= 90 → salah, lanjut ke kondisi berikutnya.\nKondisi 2: 85 >= 80 → benar, tampilkan "B" lalu percabangan selesai.\nBagian LAINNYA terakhir ("C") tidak diperiksa lagi karena sudah ada kondisi yang benar.' },
    { q: 'Apa yang ditampilkan?', code: 'umur = 15\ntinggi = 135\nJIKA umur >= 12 DAN tinggi >= 140 MAKA\n    tampilkan "Boleh naik"\nLAINNYA\n    tampilkan "Belum boleh"', opts: ['Boleh naik', 'Belum boleh', 'Error', 'Tidak ada'], a: 1,
      why: 'Periksa kedua kondisi satu per satu.\numur >= 12 → 15 >= 12 → benar.\ntinggi >= 140 → 135 >= 140 → salah.\nDAN hanya benar jika KEDUA kondisi benar. Benar DAN salah = salah.\nJadi jalur LAINNYA dijalankan: "Belum boleh".' },
    { q: 'Apa yang ditampilkan?', code: 'hari = "Minggu"\nJIKA hari == "Sabtu" ATAU hari == "Minggu" MAKA\n    tampilkan "Libur"\nLAINNYA\n    tampilkan "Sekolah"', opts: ['Sekolah', 'Libur', 'Sabtu', 'Error'], a: 1,
      why: 'Periksa kedua kondisi.\nhari == "Sabtu" → "Minggu" sama dengan "Sabtu"? salah.\nhari == "Minggu" → benar.\nATAU sudah benar jika minimal satu kondisi benar. Salah ATAU benar = benar.\nJadi yang tampil "Libur".' },
    { q: 'Robot harus berhenti bila ada tembok di depannya. Aturan mana yang tepat?', opts: ['JIKA ada_tembok_di_depan MAKA berhenti', 'JIKA tidak_ada_tembok MAKA berhenti', 'LAINNYA berhenti', 'JIKA berhenti MAKA ada_tembok'], a: 0,
      why: 'Aturan percabangan ditulis: JIKA <penyebab> MAKA <tindakan>.\nPenyebabnya "ada tembok di depan", tindakannya "berhenti".\n"JIKA tidak_ada_tembok MAKA berhenti" justru membuat robot berhenti di jalan kosong.\n"JIKA berhenti MAKA ada_tembok" terbalik: tindakan ditaruh sebagai syarat.\n"LAINNYA" tidak bisa berdiri sendiri tanpa JIKA.' },
    { q: 'Apa yang ditampilkan?', code: 'jam = 13\nJIKA jam < 12 MAKA tampilkan "Selamat pagi"\nLAINNYA JIKA jam < 18 MAKA tampilkan "Selamat siang"\nLAINNYA tampilkan "Selamat malam"', opts: ['Selamat siang', 'Selamat pagi', 'Selamat malam', 'Tidak ada'], a: 0,
      why: 'Kondisi 1: 13 < 12 → salah, lanjut.\nKondisi 2: 13 < 18 → benar, tampilkan "Selamat siang".\nPercabangan berhenti di kondisi pertama yang benar, sehingga "Selamat malam" tidak tampil.' },
    { q: 'Apa yang ditampilkan?', code: 'saldo = 50000\nharga = 65000\nJIKA saldo >= harga MAKA tampilkan "Beli"\nLAINNYA tampilkan "Uang kurang"', opts: ['Uang kurang', 'Beli', 'Error', 'Tidak ada'], a: 0,
      why: 'Ganti variabel dengan nilainya: saldo >= harga → 50000 >= 65000.\n50000 lebih kecil dari 65000, jadi kondisinya salah.\nJalur LAINNYA dijalankan: "Uang kurang".\nUang masih kurang 65000 − 50000 = 15000.' },
    { q: 'Apa yang ditampilkan?', code: 'hujan = Benar\npunya_payung = Salah\nJIKA hujan DAN TIDAK punya_payung MAKA\n    tampilkan "Tunggu reda"\nLAINNYA\n    tampilkan "Berangkat"', opts: ['Tunggu reda', 'Berangkat', 'Error', 'Keduanya'], a: 0,
      why: 'Kerjakan TIDAK lebih dulu: TIDAK punya_payung = TIDAK salah = benar.\nLalu gabungkan dengan DAN: hujan DAN (benar) = benar DAN benar = benar.\nKarena kondisinya benar, tampil "Tunggu reda".\nArtinya: sedang hujan dan tidak membawa payung, jadi lebih baik menunggu.' },
    { q: 'Apa yang ditampilkan?', code: 'n = 15\nJIKA n % 3 == 0 DAN n % 5 == 0 MAKA\n    tampilkan "FizzBuzz"\nLAINNYA\n    tampilkan n', opts: ['FizzBuzz', '15', '3', '5'], a: 0,
      why: 'n % 3 = 15 % 3 = 0 (15 habis dibagi 3), jadi n % 3 == 0 → benar.\nn % 5 = 15 % 5 = 0 (15 habis dibagi 5), jadi n % 5 == 0 → benar.\nBenar DAN benar = benar, sehingga tampil "FizzBuzz".\nTrik: x % k == 0 dipakai untuk memeriksa apakah x habis dibagi k.' }
  ]
};

/* ============ LATIHAN SOAL PER MATERI (10 soal, dikerjakan di halaman Materi) ============ */
const LATIHAN = {
  algo: [
    { q: 'Algoritma adalah...', opts: ['Urutan langkah yang jelas dan runtut untuk menyelesaikan masalah', 'Bahasa pemrograman untuk komputer', 'Perangkat keras komputer', 'Kumpulan gambar dan simbol'], a: 0,
      why: 'Algoritma adalah RENCANA berupa langkah-langkah yang jelas dan berurutan untuk menyelesaikan masalah.\nBahasa pemrograman (misalnya Python) hanyalah alat untuk menuliskan algoritma agar dijalankan komputer.\nFlowchart memang berisi gambar dan simbol, tetapi itu salah satu cara menggambarkan algoritma, bukan algoritma itu sendiri.' },
    { q: 'Manakah yang BUKAN ciri algoritma yang baik?', opts: ['Langkahnya tidak pernah berakhir', 'Langkahnya jelas', 'Langkahnya runtut', 'Menghasilkan tujuan yang diinginkan'], a: 0,
      why: 'Algoritma yang baik harus berhingga, artinya punya langkah terakhir dan pasti selesai.\nAlgoritma yang tidak pernah berakhir tidak akan pernah memberi hasil.\nTiga pilihan lainnya (jelas, runtut, menghasilkan tujuan) justru ciri algoritma yang baik.' },
    { q: 'Memecah masalah besar menjadi bagian-bagian kecil disebut...', opts: ['Dekomposisi', 'Abstraksi', 'Perulangan', 'Variabel'], a: 0,
      why: 'Dekomposisi = memecah masalah besar menjadi bagian kecil yang lebih mudah diselesaikan satu per satu.\nContoh: "berangkat sekolah" dipecah menjadi bersiap, sarapan, dan perjalanan.\nAbstraksi berarti mengambil inti dan mengabaikan detail yang tidak penting; perulangan dan variabel adalah konsep pemrograman lain.' },
    { q: 'Pada algoritma membuat teh, langkah yang tepat setelah "Masukkan teh celup" adalah...', opts: ['Tuang air panas', 'Angkat teh celup', 'Ambil gelas', 'Selesai'], a: 0,
      why: 'Urutannya: ambil gelas → masukkan teh celup → tuang air panas → tunggu → angkat teh celup.\n"Ambil gelas" seharusnya sudah dilakukan sebelumnya.\nMengangkat teh celup sebelum air dituang membuat teh tidak jadi.\nContoh ini menunjukkan bahwa urutan langkah menentukan hasil.' },
    { q: 'Simbol oval pada flowchart digunakan untuk...', opts: ['Mulai dan selesai', 'Proses', 'Keputusan', 'Input dan output'], a: 0,
      why: 'Oval (terminator) menandai awal (MULAI) dan akhir (SELESAI) sebuah flowchart.\nProses memakai persegi panjang, keputusan memakai belah ketupat, dan input/output memakai jajaran genjang.\nSetiap flowchart yang lengkap punya satu oval MULAI dan minimal satu oval SELESAI.' },
    { q: 'Simbol jajaran genjang pada flowchart digunakan untuk...', opts: ['Input dan output', 'Mulai dan selesai', 'Keputusan', 'Proses'], a: 0,
      why: 'Jajaran genjang dipakai saat algoritma menerima data (input), misalnya "masukkan panjang", atau menampilkan data (output), misalnya "tampilkan luas".\nMulai/selesai memakai oval, keputusan memakai belah ketupat, dan proses memakai persegi panjang.' },
    { q: 'Simbol persegi panjang pada flowchart digunakan untuk...', opts: ['Proses atau langkah yang dikerjakan', 'Keputusan', 'Mulai', 'Arah alur'], a: 0,
      why: 'Persegi panjang berisi proses, yaitu langkah yang dikerjakan, misalnya "luas = panjang × lebar" atau "tuang air".\nKeputusan memakai belah ketupat, mulai memakai oval, dan arah alur ditunjukkan oleh anak panah.' },
    { q: 'Robot ingin bergerak 3 petak ke kanan tanpa halangan. Instruksi yang tepat adalah...', opts: ['→ → →', '→ →', '↓ ↓ ↓', '← ← ←'], a: 0,
      why: 'Setiap instruksi → menggerakkan robot tepat satu petak ke kanan.\nUntuk 3 petak dibutuhkan 3 instruksi: → → →.\n"→ →" hanya 2 petak, sedangkan ↓ (bawah) dan ← (kiri) membawa robot ke arah yang salah.\nKomputer menjalankan instruksi persis seperti yang ditulis, tidak bisa menebak maksud kita.' },
    { q: 'Pseudocode adalah...', opts: ['Algoritma yang ditulis dengan bahasa sehari-hari secara terstruktur', 'Program yang langsung dijalankan komputer', 'Gambar alur dengan simbol', 'Bahasa mesin berupa angka 0 dan 1'], a: 0,
      why: 'Pseudocode menuliskan algoritma dengan bahasa sehari-hari tetapi tersusun seperti program, misalnya MULAI, JIKA, SELESAI.\nPseudocode tidak dapat dijalankan komputer; fungsinya sebagai rancangan sebelum menulis program sungguhan.\nGambar alur dengan simbol adalah flowchart, dan angka 0–1 adalah bahasa mesin.' },
    { q: 'Langkah "masak mi sebentar" kurang baik dalam algoritma karena...', opts: ['Tidak jelas (ambigu): berapa lama "sebentar"?', 'Terlalu pendek', 'Tidak berurutan', 'Tidak ada hasilnya'], a: 0,
      why: 'Kata "sebentar" bisa diartikan berbeda oleh setiap orang: 1 menit, 3 menit, atau 10 menit.\nLangkah algoritma harus jelas dan hanya punya satu arti.\nPerbaikannya: "masak mi selama 3 menit".\nPanjang pendeknya kalimat tidak menjadi masalah; yang penting jelas.' }
  ],
  var: [
    { type: 'input', q: 'Berapa nilai x?', code: 'x = 3\nx = x + 4', a: '7',
      why: 'Baris 1: x menyimpan 3.\nBaris 2: sisi kanan dihitung dulu dengan nilai lama x: 3 + 4 = 7.\nHasil 7 disimpan kembali ke x dan menggantikan nilai 3.\nJadi x = 7.' },
    { q: 'Nama variabel yang benar adalah...', opts: ['nilai_akhir', 'nilai akhir', '1nilai', 'if'], a: 0,
      why: '"nilai_akhir" memenuhi semua aturan: diawali huruf, tanpa spasi, dan bermakna.\n"nilai akhir" salah karena mengandung spasi.\n"1nilai" salah karena diawali angka.\n"if" salah karena merupakan kata khusus (perintah) dalam bahasa pemrograman.' },
    { q: 'Tipe data dari nilai 3.75 adalah...', opts: ['Bilangan desimal (float)', 'Bilangan bulat (integer)', 'Teks (string)', 'Boolean'], a: 0,
      why: '3.75 memiliki angka di belakang koma (titik desimal), sehingga termasuk bilangan desimal (float).\nBilangan bulat tidak punya bagian desimal, misalnya 3 atau 15.\nNilai itu bukan teks karena tidak diapit kutip, dan bukan boolean karena boolean hanya True atau False.' },
    { q: 'Nilai True dan False termasuk tipe data...', opts: ['Boolean', 'Teks', 'Bilangan desimal', 'Bilangan bulat'], a: 0,
      why: 'Boolean adalah tipe data yang hanya memiliki dua nilai: True (benar) dan False (salah).\nBoolean sering dipakai sebagai hasil kondisi, misalnya 5 > 3 menghasilkan True.\nJika ditulis "True" dengan tanda kutip, nilainya menjadi teks, bukan boolean.' },
    { type: 'input', q: 'Berapa hasilnya?', code: '(4 + 6) * 2', a: '20',
      why: 'Bagian dalam kurung selalu dikerjakan paling dulu.\nLangkah 1: 4 + 6 = 10.\nLangkah 2: 10 × 2 = 20.\nTanpa kurung, 4 + 6 * 2 hasilnya berbeda: 4 + 12 = 16.' },
    { type: 'input', q: 'Berapa hasilnya?', code: '20 // 6', a: '3',
      why: 'Operator // adalah bagi bulat: berapa kali 6 masuk ke dalam 20.\n6 × 3 = 18 (masih ≤ 20), sedangkan 6 × 4 = 24 (melebihi 20).\nJadi 20 // 6 = 3.\nSisanya (20 − 18 = 2) tidak ikut dihitung oleh //.' },
    { type: 'input', q: 'Berapa hasilnya?', code: '20 % 6', a: '2',
      why: 'Operator % menghasilkan sisa pembagian.\n6 masuk ke 20 sebanyak 3 kali: 6 × 3 = 18.\nSisanya 20 − 18 = 2.\nSoal ini pasangan dari soal 20 // 6 = 3: hasil bagi bulat 3, sisanya 2.' },
    { q: 'Apa isi variabel sapa?', code: 'nama = "Rina"\nsapa = "Hai " + nama', opts: ['"Hai Rina"', '"Hai nama"', '"HaiRina"', 'Error'], a: 0,
      why: 'nama berisi teks "Rina".\nPada baris 2, + menggabungkan teks "Hai " dengan ISI variabel nama, bukan dengan tulisan "nama".\n"Hai " sudah mengandung spasi di akhir, sehingga hasilnya "Hai Rina" (bukan "HaiRina").\nMenggabungkan dua teks tidak menyebabkan error.' },
    { type: 'input', q: 'Berapa nilai b di akhir program?', code: 'a = 5\nb = a\na = 9', a: '5',
      why: 'Baris 1: a = 5.\nBaris 2: b = a, artinya b menyalin nilai a SAAT ITU, yaitu 5.\nBaris 3: a diubah menjadi 9, tetapi b tidak ikut berubah.\nJadi b tetap 5. Variabel menyimpan nilai, bukan "tautan" ke variabel lain.' },
    { q: 'Arti dari a = a + 1 adalah...', opts: ['Nilai a ditambah 1 lalu disimpan kembali ke a', 'a sama dengan a + 1 (persamaan matematika)', 'Program pasti error', 'Nilai a dikurangi 1'], a: 0,
      why: 'Dalam pemrograman, = adalah perintah menyimpan (penugasan).\nKomputer menghitung sisi kanan dulu (nilai a + 1), lalu menyimpan hasilnya ke a.\nContoh: jika a = 4, setelah a = a + 1 nilai a menjadi 5.\nDi matematika persamaan a = a + 1 mustahil, tetapi di program ini perintah yang sangat umum.' }
  ],
  if: [
    { q: 'Kondisi 10 > 7 bernilai...', opts: ['Benar', 'Salah'], a: 0,
      why: 'Tanda > berarti "lebih besar dari".\n10 memang lebih besar dari 7, sehingga kondisinya benar (True).\nSetiap kondisi hanya bisa bernilai benar atau salah.' },
    { q: 'Kondisi 5 >= 5 bernilai...', opts: ['Benar', 'Salah'], a: 0,
      why: 'Tanda >= berarti "lebih besar dari ATAU sama dengan".\n5 tidak lebih besar dari 5, tetapi 5 sama dengan 5.\nKarena salah satu bagian terpenuhi, kondisinya benar.\nBandingkan: 5 > 5 bernilai salah.' },
    { q: 'Kondisi 8 != 8 bernilai...', opts: ['Salah', 'Benar'], a: 0,
      why: 'Tanda != berarti "tidak sama dengan".\nPertanyaannya: apakah 8 tidak sama dengan 8? Tidak, keduanya sama.\nJadi kondisinya salah.\nBandingkan: 8 == 8 bernilai benar.' },
    { q: 'Apa yang ditampilkan?', code: 'x = 12\nJIKA x % 2 == 0 MAKA tampilkan "Genap"\nLAINNYA tampilkan "Ganjil"', opts: ['Genap', 'Ganjil', '12', 'Error'], a: 0,
      why: 'Hitung dulu: x % 2 = 12 % 2 = 0 (12 habis dibagi 2).\nKondisi 0 == 0 → benar.\nKarena benar, jalur MAKA dijalankan: tampil "Genap".\nTrik: bilangan genap selalu bersisa 0 jika dibagi 2, bilangan ganjil bersisa 1.' },
    { q: '"Benar ATAU Salah" bernilai...', opts: ['Benar', 'Salah'], a: 0,
      why: 'ATAU bernilai benar jika minimal satu bagian benar.\nBagian pertama sudah benar, jadi hasilnya benar.\nATAU hanya bernilai salah jika semua bagiannya salah.' },
    { q: 'TIDAK (3 < 5) bernilai...', opts: ['Salah', 'Benar'], a: 0,
      why: 'Kerjakan bagian dalam kurung dulu: 3 < 5 → benar.\nTIDAK membalik nilai: TIDAK benar = salah.\nJadi hasil akhirnya salah.' },
    { q: 'Apa yang ditampilkan?', code: 'nilai = 75\nJIKA nilai > 75 MAKA tampilkan "Lulus"\nLAINNYA tampilkan "Remedial"', opts: ['Remedial', 'Lulus'], a: 0,
      why: 'Kondisi: 75 > 75 → salah, karena 75 tidak LEBIH BESAR dari 75 (keduanya sama).\nKarena salah, jalur LAINNYA dijalankan: "Remedial".\nJika maksudnya nilai 75 sudah lulus, kondisinya harus nilai >= 75.\nPerbedaan > dan >= sering menjadi sumber kesalahan program.' },
    { q: 'Kondisi yang tepat untuk "nilai minimal 75" adalah...', opts: ['nilai >= 75', 'nilai > 75', 'nilai <= 75', 'nilai == 75'], a: 0,
      why: '"Minimal 75" berarti 75 atau lebih, sehingga nilai 75 sendiri juga termasuk.\nnilai >= 75 mencakup 75, 76, 77, dan seterusnya.\nnilai > 75 tidak mencakup 75; nilai <= 75 berarti "maksimal 75"; nilai == 75 hanya tepat 75.' },
    { q: 'Berapa isi variabel nilai?', code: 'skor = 72\nJIKA skor >= 90 MAKA nilai = "A"\nLAINNYA JIKA skor >= 80 MAKA nilai = "B"\nLAINNYA JIKA skor >= 70 MAKA nilai = "C"\nLAINNYA nilai = "D"', opts: ['C', 'B', 'D', 'A'], a: 0,
      why: 'Periksa dari atas:\n72 >= 90 → salah, lanjut.\n72 >= 80 → salah, lanjut.\n72 >= 70 → benar, nilai = "C", lalu percabangan selesai.\nBagian terakhir ("D") hanya dipakai jika skor di bawah 70.' },
    { q: 'Tiket gratis jika umur < 5 ATAU umur > 60. Siapa yang mendapat tiket gratis?', opts: ['Nenek berumur 65 tahun', 'Kakak berumur 20 tahun', 'Adik berumur 6 tahun', 'Ayah berumur 45 tahun'], a: 0,
      why: 'Nenek: 65 < 5 salah, tetapi 65 > 60 benar. Salah ATAU benar = benar → gratis.\nAdik 6 tahun: 6 < 5 salah dan 6 > 60 salah → tidak gratis (hanya di bawah 5 tahun yang gratis).\nKakak (20) dan Ayah (45) juga tidak memenuhi kedua kondisi.' }
  ],
  loop: [
    { q: 'Perulangan digunakan untuk...', opts: ['Menjalankan instruksi yang sama berulang kali', 'Menyimpan nilai', 'Memilih salah satu dari dua jalur', 'Menggambar flowchart'], a: 0,
      why: 'Perulangan (looping) menjalankan satu kelompok instruksi berkali-kali tanpa harus menuliskannya berulang.\nMenyimpan nilai adalah tugas variabel, dan memilih jalur adalah tugas percabangan.\nDengan perulangan, program menjadi lebih pendek dan mudah diubah.' },
    { type: 'input', q: 'Berapa kali "Halo" ditampilkan?', code: 'ULANGI 5 KALI\n    tampilkan "Halo"', a: '5',
      why: 'Isi blok (tampilkan "Halo") dijalankan sesuai angka pada ULANGI.\nPutaran 1, 2, 3, 4, 5 → masing-masing menampilkan "Halo".\nJadi "Halo" tampil 5 kali.' },
    { q: 'Program "maju, maju, maju, maju" dapat disederhanakan menjadi...', opts: ['ULANGI 4 KALI [ maju ]', 'ULANGI 2 KALI [ maju ]', 'JIKA maju MAKA maju', 'maju × maju'], a: 0,
      why: 'Hitung berapa kali instruksi yang sama muncul: maju sebanyak 4 kali.\nJadikan instruksi itu isi blok, lalu ulangi 4 kali: ULANGI 4 KALI [ maju ].\nULANGI 2 KALI hanya maju 2 kali.\nJIKA adalah percabangan, bukan perulangan, dan "maju × maju" bukan instruksi yang valid.' },
    { type: 'input', q: 'Berapa total bintang yang digambar?', code: 'ULANGI 3 KALI\n    ULANGI 4 KALI\n        gambar ★', a: '12',
      why: 'Ini perulangan bersarang (perulangan di dalam perulangan).\nSetiap 1 putaran luar, perulangan dalam berjalan penuh: 4 bintang.\nPerulangan luar berjalan 3 kali: 4 + 4 + 4.\nTotal = 3 × 4 = 12 bintang.' },
    { type: 'input', q: 'Berapa nilai total di akhir?', code: 'total = 0\nULANGI 4 KALI\n    total = total + 5', a: '20',
      why: 'Lacak nilai total di setiap putaran:\nAwal: total = 0.\nPutaran 1: 0 + 5 = 5. Putaran 2: 5 + 5 = 10.\nPutaran 3: 10 + 5 = 15. Putaran 4: 15 + 5 = 20.\nJadi total akhir = 20 (sama dengan 4 × 5).' },
    { q: 'Perulangan yang berhenti ketika kondisinya menjadi salah disebut...', opts: ['ULANGI SELAMA (perulangan bersyarat)', 'ULANGI n KALI', 'Percabangan', 'Dekomposisi'], a: 0,
      why: 'ULANGI SELAMA memeriksa kondisi sebelum setiap putaran. Selama kondisi benar, isi blok dijalankan; begitu kondisi salah, perulangan berhenti.\nULANGI n KALI berhenti setelah jumlah putaran tertentu, bukan karena kondisi.\nPercabangan dan dekomposisi bukan jenis perulangan.' },
    { q: 'Mengapa program berikut tidak pernah berhenti?', code: 'angka = 1\nSELAMA angka <= 3\n    tampilkan angka', opts: ['Nilai angka tidak pernah berubah', 'Kondisinya salah sejak awal', 'Tidak ada perintah tampilkan', 'Angkanya terlalu kecil'], a: 0,
      why: 'Di dalam blok hanya ada perintah tampilkan; tidak ada baris yang mengubah angka.\nAkibatnya angka selalu 1, dan kondisi 1 <= 3 selalu benar, sehingga perulangan berjalan terus (perulangan tanpa akhir).\nPerbaikannya: tambahkan baris angka = angka + 1 di dalam blok.\nKondisinya justru benar sejak awal, bukan salah.' },
    { type: 'input', q: 'Berapa blok yang dibutuhkan untuk bergerak → sebanyak 6 kali dengan ULANGI? (hitung blok ULANGI, →, dan ])', a: '3',
      why: 'Dengan perulangan cukup ditulis: ULANGI 6× [ → ].\nBloknya: (1) ULANGI 6× [, (2) →, (3) ].\nJadi dibutuhkan 3 blok, jauh lebih sedikit daripada 6 blok → tanpa perulangan.\nSemakin banyak pengulangan, semakin besar penghematannya.' },
    { q: 'Pola yang berulang pada "kanan, bawah, kanan, bawah, kanan, bawah" adalah...', opts: ['"kanan, bawah" sebanyak 3 kali', '"kanan" sebanyak 6 kali', '"bawah, bawah"', '"kanan, kanan, bawah"'], a: 0,
      why: 'Kelompokkan instruksinya: (kanan, bawah) (kanan, bawah) (kanan, bawah).\nPasangan "kanan, bawah" muncul 3 kali, sehingga dapat ditulis ULANGI 3 KALI [ kanan, bawah ].\nInstruksi "kanan" hanya muncul 3 kali, bukan 6, dan tidak ada "bawah, bawah" yang berurutan.' },
    { type: 'input', q: 'Angka terakhir yang ditampilkan adalah?', code: 'angka = 2\nSELAMA angka < 10\n    tampilkan angka\n    angka = angka + 3', a: '8',
      why: 'Lacak setiap putaran:\nangka = 2 → 2 < 10 benar → tampil 2, angka menjadi 5.\nangka = 5 → 5 < 10 benar → tampil 5, angka menjadi 8.\nangka = 8 → 8 < 10 benar → tampil 8, angka menjadi 11.\nangka = 11 → 11 < 10 salah → berhenti. Angka terakhir yang tampil adalah 8.' }
  ]
};

/* ============ KUIS EVALUASI (3 soal per topik, berbeda dari latihan & game) ============ */
const QUIZ = [
  { topic: 'algo', q: 'Urutan langkah yang benar untuk menelepon teman adalah...', opts: ['Buka aplikasi → pilih kontak → tekan panggil → bicara', 'Bicara → buka aplikasi → tekan panggil → pilih kontak', 'Tekan panggil → bicara → pilih kontak → buka aplikasi', 'Pilih kontak → bicara → buka aplikasi → tekan panggil'], a: 0,
    why: 'Setiap langkah bergantung pada langkah sebelumnya.\nKontak hanya bisa dipilih jika aplikasi sudah terbuka, dan panggilan hanya bisa dilakukan setelah kontak dipilih.\nBerbicara baru bisa dilakukan setelah panggilan tersambung.\nPilihan lain menempatkan langkah sebelum syaratnya terpenuhi, sehingga algoritmanya gagal.' },
  { topic: 'algo', q: 'Anak panah (garis alir) pada flowchart berfungsi untuk...', opts: ['Menunjukkan arah urutan langkah', 'Menandai keputusan', 'Menampilkan output', 'Mengakhiri algoritma'], a: 0,
    why: 'Anak panah menghubungkan simbol-simbol dan menunjukkan langkah mana yang dikerjakan berikutnya.\nKeputusan ditandai belah ketupat, output memakai jajaran genjang, dan akhir algoritma memakai oval.\nTanpa anak panah, urutan flowchart tidak dapat dibaca.' },
  { topic: 'algo', q: 'Robot harus turun 2 petak lalu ke kanan 1 petak. Instruksi yang benar adalah...', opts: ['↓ ↓ →', '↓ → →', '→ → ↓', '↑ ↑ →'], a: 0,
    why: 'Terjemahkan setiap bagian perintah:\n"Turun 2 petak" → ↓ ↓.\n"Lalu ke kanan 1 petak" → →.\nGabungkan sesuai urutan: ↓ ↓ →.\n"↓ → →" hanya turun 1 petak, sedangkan ↑ berarti naik, bukan turun.' },
  { topic: 'var', q: 'Berapa nilai c?', code: 'a = 10\nb = 3\nc = a % b + a // b', opts: ['4', '3', '1', '13'], a: 0,
    why: 'Operator % dan // dikerjakan lebih dulu daripada +.\na % b = 10 % 3 = 1 (sisa bagi).\na // b = 10 // 3 = 3 (bagi bulat).\nc = 1 + 3 = 4.\nJawaban 1 dan 3 hanya menghitung salah satu bagian; 13 berasal dari 10 + 3.' },
  { topic: 'var', q: 'Tipe data yang tepat untuk menyimpan "sudah membayar atau belum" adalah...', opts: ['Boolean (benar/salah)', 'Teks', 'Bilangan desimal', 'Bilangan bulat'], a: 0,
    why: 'Jawaban "sudah membayar atau belum" hanya punya dua kemungkinan: ya atau tidak.\nTipe data yang paling tepat untuk dua kemungkinan seperti ini adalah boolean (True/False).\nTeks atau angka memang bisa dipakai, tetapi kurang tepat dan lebih mudah salah ketik.' },
  { topic: 'var', q: 'Berapa nilai x di akhir program?', code: 'x = 2\nx = x * 3\nx = x - 1', opts: ['5', '6', '4', '1'], a: 0,
    why: 'Baris 1: x = 2.\nBaris 2: x = 2 × 3 = 6.\nBaris 3: x = 6 − 1 = 5.\nJawaban 6 berhenti di baris 2, padahal baris 3 masih mengubah nilai x.' },
  { topic: 'if', q: 'Apa yang ditampilkan?', code: 'nilai = 90\nJIKA nilai >= 80 MAKA tampilkan "Bagus"\nLAINNYA JIKA nilai >= 90 MAKA tampilkan "Hebat"\nLAINNYA tampilkan "Coba lagi"', opts: ['Bagus', 'Hebat', 'Coba lagi', 'Bagus dan Hebat'], a: 0,
    why: 'Kondisi diperiksa dari atas: 90 >= 80 → benar, sehingga tampil "Bagus" dan percabangan langsung selesai.\nKondisi kedua (>= 90) tidak pernah diperiksa, walaupun sebenarnya juga benar.\nPelajarannya: pada percabangan bertingkat, letakkan kondisi yang paling ketat (>= 90) di urutan pertama.\nPercabangan hanya menjalankan satu jalur, jadi "Bagus dan Hebat" tidak mungkin.' },
  { topic: 'if', q: '"A ATAU B" bernilai salah jika...', opts: ['A dan B keduanya salah', 'A benar', 'B benar', 'A dan B keduanya benar'], a: 0,
    why: 'ATAU bernilai benar jika minimal satu bagian benar.\nSatu-satunya cara agar ATAU bernilai salah adalah jika SEMUA bagiannya salah.\nJika A benar, B benar, atau keduanya benar, hasil ATAU tetap benar.' },
  { topic: 'if', q: 'Aturan "boleh masuk jika punya tiket dan tidak membawa makanan" ditulis...', opts: ['JIKA tiket DAN TIDAK bawa_makanan MAKA boleh masuk', 'JIKA tiket ATAU bawa_makanan MAKA boleh masuk', 'JIKA TIDAK tiket MAKA boleh masuk', 'JIKA bawa_makanan MAKA boleh masuk'], a: 0,
    why: 'Kata "dan" berarti kedua syarat harus dipenuhi bersamaan, jadi memakai DAN.\n"Tidak membawa makanan" adalah kebalikan dari bawa_makanan, jadi memakai TIDAK.\nPilihan dengan ATAU salah karena orang yang membawa makanan pun bisa masuk.\nDua pilihan lainnya mengabaikan salah satu syarat atau malah membaliknya.' },
  { topic: 'loop', q: 'Berapa kali "Hai" ditampilkan?', code: 'ULANGI 2 KALI\n    ULANGI 3 KALI\n        tampilkan "Hai"', opts: ['6', '5', '3', '2'], a: 0,
    why: 'Perulangan dalam menampilkan "Hai" 3 kali setiap kali dijalankan.\nPerulangan luar menjalankan perulangan dalam sebanyak 2 kali.\nTotal = 2 × 3 = 6 kali.\nJawaban 3 atau 2 hanya menghitung salah satu perulangan; 5 berasal dari 2 + 3 (seharusnya dikali).' },
  { topic: 'loop', q: 'Kapan ULANGI SELAMA tepat digunakan?', opts: ['Saat jumlah pengulangan belum diketahui dan bergantung pada kondisi', 'Saat jumlah pengulangan sudah pasti', 'Saat memilih salah satu dari dua jalur', 'Saat menyimpan sebuah nilai'], a: 0,
    why: 'ULANGI SELAMA terus berjalan selama kondisinya benar, sehingga cocok jika kita tidak tahu berapa kali harus mengulang.\nContoh: "tuang air SELAMA gelas belum penuh".\nJika jumlahnya sudah pasti (misalnya 4 kali), lebih tepat memakai ULANGI n KALI.\nMemilih jalur adalah tugas percabangan, dan menyimpan nilai adalah tugas variabel.' },
  { topic: 'loop', q: 'Berapa nilai total di akhir?', code: 'total = 0\nangka = 1\nSELAMA angka <= 4\n    total = total + angka\n    angka = angka + 1', opts: ['10', '4', '15', '6'], a: 0,
    why: 'Lacak setiap putaran:\nangka 1 → total = 0 + 1 = 1.\nangka 2 → total = 1 + 2 = 3.\nangka 3 → total = 3 + 3 = 6.\nangka 4 → total = 6 + 4 = 10.\nangka menjadi 5 → 5 <= 4 salah → berhenti. Total = 10.' }
];
