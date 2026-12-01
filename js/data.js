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

/* ---------- Capaian Pembelajaran (CP) Informatika Fase D ----------
   Dirangkum dari CP Kurikulum Merdeka untuk elemen yang relevan dengan CODEPLAY.
   Fase D mencakup kelas VII–IX; CODEPLAY ditujukan untuk kelas IX (akhir Fase D). */
const CP = {
  BK: {
    elemen: 'Berpikir Komputasional (BK)',
    capaian: 'Pada akhir Fase D, peserta didik mampu menerapkan berpikir komputasional untuk menyelesaikan persoalan sehari-hari yang mengandung struktur data sederhana dan algoritma, melalui dekomposisi, pengenalan pola, abstraksi, dan penyusunan algoritma.'
  },
  AP: {
    elemen: 'Algoritma dan Pemrograman (AP)',
    capaian: 'Pada akhir Fase D, peserta didik mampu mengenali objek dan instruksi dalam lingkungan pemrograman (blok/visual), menuliskan serta menelusuri program yang memuat variabel, operator, percabangan, dan perulangan, serta merepresentasikan algoritma dalam bentuk deskriptif, pseudocode, atau flowchart.'
  }
};
/* ringkasan CP lama (tetap dipakai di beberapa tempat) */
const CP_PAYUNG = CP.BK.capaian + ' ' + CP.AP.capaian;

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
    cp: ['BK', 'AP'],
    tujuan: 'Peserta didik mampu menjelaskan konsep algoritma, memecah masalah menjadi langkah kecil, menyusun langkah penyelesaian secara runtut, dan merepresentasikannya dalam bentuk pseudocode atau flowchart.',
    tp: [
      { kode: '1.1', cp: 'BK', tp: 'Menjelaskan pengertian dan ciri-ciri algoritma menggunakan contoh kehidupan sehari-hari.', indikator: 'Menyebutkan minimal 3 ciri algoritma yang baik dan memberi 1 contoh algoritma sehari-hari.' },
      { kode: '1.2', cp: 'BK', tp: 'Memecah masalah besar menjadi langkah-langkah kecil (dekomposisi).', indikator: 'Menguraikan satu kegiatan (mis. berangkat sekolah) menjadi minimal 6 langkah berurutan.' },
      { kode: '1.3', cp: 'AP', tp: 'Menyusun urutan instruksi yang runtut dan tepat untuk menyelesaikan masalah sederhana.', indikator: 'Menyelesaikan Logic Maze level 1–3 tanpa menabrak tembok.' },
      { kode: '1.4', cp: 'AP', tp: 'Merepresentasikan algoritma dalam bentuk pseudocode dan flowchart dengan simbol yang tepat.', indikator: 'Menggambar flowchart dengan simbol mulai/selesai, proses, dan input/output yang benar.' }
    ],
    pertemuan: [
      { judul: 'Mengenal algoritma dan dekomposisi', tp: ['1.1', '1.2', '1.3'],
        pendahuluan: ['Salam, doa, presensi.', 'Pertanyaan pemantik: apa yang terjadi bila langkah membuat mi instan diacak?', 'Guru menyampaikan tujuan pembelajaran pertemuan ini.'],
        inti: ['Siswa membaca materi 1–3 (pengertian, ciri, dekomposisi) di CODEPLAY.', 'Diskusi kelompok: memecah kegiatan "berangkat sekolah" menjadi langkah kecil.', 'Siswa memainkan Logic Maze level 1–2 dan mencatat urutan instruksinya.', 'Perwakilan kelompok mempresentasikan rute yang ditemukan.'],
        penutup: ['Guru dan siswa menyimpulkan ciri algoritma yang baik.', 'Refleksi singkat: langkah mana yang paling sulit diurutkan?'] },
      { judul: 'Pseudocode dan flowchart', tp: ['1.3', '1.4'],
        pendahuluan: ['Mengulas Logic Maze pertemuan lalu.', 'Pertanyaan pemantik: bagaimana menjelaskan rute ke kelas kepada teman baru?'],
        inti: ['Siswa membaca materi pseudocode dan simbol flowchart.', 'Guru mencontohkan flowchart "membuat teh".', 'Siswa memainkan Logic Maze level 3 (mencari rute terpendek).', 'Siswa mengerjakan LKPD nomor 1–3.'],
        penutup: ['Umpan balik pada flowchart siswa.', 'Kuis singkat (Cek cepat) dan refleksi.'] }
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
    cp: ['AP', 'BK'],
    tujuan: 'Peserta didik mampu menjelaskan konsep variabel dan tipe data, menelusuri perubahan nilai variabel, serta menghitung ekspresi dengan operator aritmetika sesuai urutan operasi.',
    tp: [
      { kode: '2.1', cp: 'AP', tp: 'Menjelaskan konsep variabel dan memberi nama variabel yang bermakna sesuai aturan.', indikator: 'Membuat 3 variabel dengan nama yang benar dan menjelaskan isinya.' },
      { kode: '2.2', cp: 'AP', tp: 'Membedakan tipe data bilangan bulat, desimal, teks, dan boolean.', indikator: 'Mengelompokkan 8 contoh nilai ke tipe data yang tepat.' },
      { kode: '2.3', cp: 'AP', tp: 'Menelusuri perubahan nilai variabel setelah beberapa langkah penugasan.', indikator: 'Mengisi tabel penelusuran dan menentukan nilai akhir variabel dengan benar.' },
      { kode: '2.4', cp: 'BK', tp: 'Menghitung ekspresi menggunakan operator aritmetika sesuai urutan operasi.', indikator: 'Menjawab benar minimal 4 dari 6 soal Variable Challenge.' }
    ],
    pertemuan: [
      { judul: 'Variabel dan tipe data', tp: ['2.1', '2.2'],
        pendahuluan: ['Salam, doa, presensi.', 'Pertanyaan pemantik: bagaimana game "mengingat" skor terbarumu?', 'Guru menyampaikan tujuan pembelajaran.'],
        inti: ['Siswa membaca materi variabel, aturan penamaan, dan tipe data.', 'Permainan kotak berlabel: siswa "menyimpan" kartu angka di kotak bernama.', 'Diskusi: mengelompokkan contoh nilai ke tipe data.', 'Siswa mengerjakan LKPD nomor 1–2.'],
        penutup: ['Menyimpulkan perbedaan nama variabel dan nilainya.', 'Refleksi singkat.'] },
      { judul: 'Penugasan, penelusuran, dan operator', tp: ['2.3', '2.4'],
        pendahuluan: ['Mengulas tipe data.', 'Pertanyaan pemantik: mengapa 2 + 3 × 4 tidak sama dengan 20?'],
        inti: ['Siswa membaca materi penugasan, tabel penelusuran, dan operator.', 'Guru mencontohkan penelusuran nilai dengan tabel.', 'Siswa memainkan Variable Challenge.', 'Siswa mengerjakan LKPD nomor 3–4.'],
        penutup: ['Umpan balik pada kesalahan urutan operasi.', 'Cek cepat dan refleksi.'] }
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
    cp: ['AP', 'BK'],
    tujuan: 'Peserta didik mampu menentukan nilai suatu kondisi, menentukan hasil percabangan, menggunakan operator logika, dan menyusun percabangan bertingkat untuk situasi sederhana.',
    tp: [
      { kode: '3.1', cp: 'AP', tp: 'Menentukan nilai benar atau salah dari suatu kondisi menggunakan operator pembanding.', indikator: 'Menentukan dengan benar nilai 6 kondisi pembanding.' },
      { kode: '3.2', cp: 'AP', tp: 'Menentukan hasil program percabangan JIKA–MAKA–LAINNYA.', indikator: 'Menjawab benar minimal 4 dari 6 soal Decision Challenge.' },
      { kode: '3.3', cp: 'AP', tp: 'Menggunakan operator logika DAN, ATAU, dan TIDAK dalam kondisi.', indikator: 'Melengkapi tabel kebenaran DAN dan ATAU dengan benar.' },
      { kode: '3.4', cp: 'BK', tp: 'Menyusun percabangan bertingkat dan diagram keputusan untuk masalah sehari-hari.', indikator: 'Membuat aturan konversi nilai angka ke huruf (A/B/C) yang tepat.' }
    ],
    pertemuan: [
      { judul: 'Kondisi dan JIKA–MAKA–LAINNYA', tp: ['3.1', '3.2'],
        pendahuluan: ['Salam, doa, presensi.', 'Pertanyaan pemantik: apa yang kamu lakukan jika hujan, dan jika cerah?', 'Guru menyampaikan tujuan pembelajaran.'],
        inti: ['Siswa membaca materi kondisi, operator pembanding, dan JIKA–MAKA–LAINNYA.', 'Permainan "lampu lalu lintas": siswa bereaksi sesuai kondisi yang disebut guru.', 'Siswa memainkan Decision Challenge.', 'Siswa mengerjakan LKPD nomor 1.'],
        penutup: ['Menyimpulkan cara kerja percabangan.', 'Refleksi singkat.'] },
      { judul: 'Operator logika dan percabangan bertingkat', tp: ['3.3', '3.4'],
        pendahuluan: ['Mengulas percabangan sederhana.', 'Pertanyaan pemantik: syarat apa saja agar boleh naik wahana?'],
        inti: ['Siswa membaca materi DAN, ATAU, TIDAK, dan percabangan bertingkat.', 'Kelompok melengkapi tabel kebenaran.', 'Siswa menyusun aturan konversi nilai ke huruf dan diagram keputusan.', 'Siswa mengerjakan LKPD nomor 2–4.'],
        penutup: ['Umpan balik pada penggunaan DAN/ATAU dan batas kondisi.', 'Cek cepat dan refleksi.'] }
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
    cp: ['BK', 'AP'],
    tujuan: 'Peserta didik mampu mengenali pola instruksi yang berulang, menyusun perulangan dengan jumlah tetap maupun bersyarat, dan membandingkan efisiensi program dengan dan tanpa perulangan.',
    tp: [
      { kode: '4.1', cp: 'BK', tp: 'Mengenali pola instruksi yang berulang dalam suatu masalah (pengenalan pola).', indikator: 'Menandai bagian yang berulang pada 3 rangkaian instruksi.' },
      { kode: '4.2', cp: 'AP', tp: 'Menyusun perulangan dengan jumlah tetap (ULANGI n KALI).', indikator: 'Menyelesaikan Loop Challenge level 1–3.' },
      { kode: '4.3', cp: 'BK', tp: 'Membandingkan efisiensi program dengan dan tanpa perulangan.', indikator: 'Menghitung jumlah blok sebelum dan sesudah memakai perulangan.' },
      { kode: '4.4', cp: 'AP', tp: 'Menjelaskan perulangan bersyarat (ULANGI SELAMA) dan bahaya perulangan tanpa akhir.', indikator: 'Menentukan kapan sebuah perulangan bersyarat berhenti.' }
    ],
    pertemuan: [
      { judul: 'Pola berulang dan ULANGI n KALI', tp: ['4.1', '4.2', '4.3'],
        pendahuluan: ['Salam, doa, presensi.', 'Pertanyaan pemantik: bagaimana menyuruh temanmu bertepuk tangan 20 kali dengan singkat?', 'Guru menyampaikan tujuan pembelajaran.'],
        inti: ['Siswa membaca materi pola, ULANGI n KALI, dan efisiensi.', 'Gerak berirama: siswa menirukan pola gerakan lalu menuliskannya sebagai blok ULANGI.', 'Siswa memainkan Loop Challenge level 1–2 dan membandingkan jumlah blok.', 'Siswa mengerjakan LKPD nomor 1–2.'],
        penutup: ['Menyimpulkan manfaat perulangan.', 'Refleksi singkat.'] },
      { judul: 'Perulangan bersarang dan bersyarat', tp: ['4.2', '4.4'],
        pendahuluan: ['Mengulas ULANGI n KALI.', 'Pertanyaan pemantik: kapan kamu berhenti mengisi gelas dengan air?'],
        inti: ['Siswa membaca materi perulangan bersarang, bersyarat, dan penghitung.', 'Guru mencontohkan perulangan tanpa akhir dan cara menghentikannya.', 'Siswa memainkan Loop Challenge level 3.', 'Siswa mengerjakan LKPD nomor 3–4.'],
        penutup: ['Umpan balik pada pola yang terlewat.', 'Cek cepat dan refleksi.'] }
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

/* ============ BANK SOAL GAME ============ */
const QBANK = {
  var: [
    { type: 'input', q: 'Berapa nilai hasil?', code: 'a = 5\nb = 3\nhasil = a + b', a: '8', why: '5 + 3 = 8.' },
    { type: 'input', q: 'Berapa nilai x sekarang?', code: 'x = 10\nx = x - 4', a: '6', why: 'x diganti dengan nilai lamanya dikurangi 4, yaitu 10 − 4 = 6.' },
    { q: 'Apa tipe data dari variabel nama?', code: 'nama = "Dina"', opts: ['Teks', 'Angka', 'Benar/Salah', 'Tidak ada tipe'], a: 0, why: 'Nilai yang diapit tanda kutip adalah teks.' },
    { type: 'input', q: 'Berapa nilai hasil?', code: 'n = 7\nn = n + 3\nhasil = n * 2', a: '20', why: 'n menjadi 10, lalu hasil = 10 × 2 = 20.' },
    { type: 'input', q: 'Berapa nilai hasil?', code: 'hasil = 2 + 3 * 4', a: '14', why: 'Perkalian dikerjakan lebih dulu: 3 × 4 = 12, lalu 2 + 12 = 14.' },
    { type: 'input', q: 'Berapa nilai sisa?', code: 'a = 17\nb = 5\nsisa = a % b', a: '2', why: 'Tanda % memberi sisa bagi. 17 = 3 × 5 + 2, jadi sisanya 2.' }
  ],
  if: [
    { q: 'Apa yang ditampilkan?', code: 'nilai = 68\nJIKA nilai >= 75 MAKA\n    tampilkan "Lulus"\nLAINNYA\n    tampilkan "Remedial"', opts: ['Remedial', 'Lulus', 'Tidak ada', 'Keduanya'], a: 0, why: '68 tidak >= 75, kondisi salah, jadi jalur LAINNYA dijalankan.' },
    { q: 'Apa yang terjadi?', code: 'suhu = 34\nJIKA suhu > 30 MAKA\n    nyalakan kipas\nLAINNYA\n    matikan kipas', opts: ['Kipas dimatikan', 'Kipas dinyalakan', 'Tidak terjadi apa-apa', 'Kipas rusak'], a: 1, why: '34 > 30 benar, sehingga kipas dinyalakan.' },
    { q: 'Apa yang ditampilkan?', code: 'skor = 85\nJIKA skor >= 90 MAKA tampilkan "A"\nLAINNYA JIKA skor >= 80 MAKA tampilkan "B"\nLAINNYA tampilkan "C"', opts: ['A', 'B', 'C', 'A dan B'], a: 1, why: '85 tidak >= 90, tetapi >= 80, sehingga yang tampil "B".' },
    { q: 'Apa yang ditampilkan?', code: 'umur = 15\ntinggi = 135\nJIKA umur >= 12 DAN tinggi >= 140 MAKA\n    tampilkan "Boleh naik"\nLAINNYA\n    tampilkan "Belum boleh"', opts: ['Boleh naik', 'Belum boleh', 'Error', 'Tidak ada'], a: 1, why: 'DAN menuntut kedua kondisi benar. Umur terpenuhi, tetapi tinggi 135 < 140.' },
    { q: 'Apa yang ditampilkan?', code: 'hari = "Minggu"\nJIKA hari == "Sabtu" ATAU hari == "Minggu" MAKA\n    tampilkan "Libur"\nLAINNYA\n    tampilkan "Sekolah"', opts: ['Sekolah', 'Libur', 'Sabtu', 'Error'], a: 1, why: 'ATAU cukup satu kondisi benar. hari == "Minggu" benar.' },
    { q: 'Robot harus berhenti bila ada tembok di depannya. Aturan mana yang tepat?', opts: ['JIKA ada_tembok_di_depan MAKA berhenti', 'JIKA tidak_ada_tembok MAKA berhenti', 'LAINNYA berhenti', 'JIKA berhenti MAKA ada_tembok'], a: 0, why: 'Kondisi harus menggambarkan penyebabnya (ada tembok), dan tindakannya adalah berhenti.' }
  ]
};

/* ============ KUIS EVALUASI ============ */
const QUIZ = [
  { topic: 'algo', q: 'Ciri algoritma yang baik adalah...', opts: ['Langkahnya runtut, jelas, dan ada akhirnya', 'Langkahnya boleh diacak', 'Langkahnya tidak terbatas', 'Hanya boleh ditulis dengan bahasa pemrograman'], a: 0, why: 'Algoritma harus jelas, berurutan, dan berhingga.' },
  { topic: 'algo', q: 'Simbol belah ketupat pada flowchart dipakai untuk...', opts: ['Keputusan atau kondisi', 'Mulai dan selesai', 'Proses', 'Input dan output'], a: 0, why: 'Belah ketupat menandai percabangan, yaitu keputusan.' },
  { topic: 'var', q: 'Berapa nilai a pada akhir program?', code: 'a = 6\nb = 4\na = a + b', opts: ['10', '6', '4', '24'], a: 0, why: 'a diganti dengan 6 + 4 = 10.' },
  { topic: 'var', q: 'Operator % menghasilkan...', opts: ['Sisa hasil bagi', 'Persentase', 'Hasil kali', 'Hasil bagi'], a: 0, why: 'Operator % menghitung sisa bagi, misalnya 17 % 5 = 2.' },
  { topic: 'if', q: 'Apa yang ditampilkan?', code: 'suhu = 25\nJIKA suhu > 30 MAKA tampilkan "Panas"\nLAINNYA tampilkan "Sejuk"', opts: ['Sejuk', 'Panas', 'Hangat', 'Tidak ada'], a: 0, why: '25 tidak lebih dari 30, jadi jalur LAINNYA dipilih.' },
  { topic: 'if', q: 'Kondisi "A DAN B" bernilai benar jika...', opts: ['A dan B keduanya benar', 'Salah satu benar', 'Keduanya salah', 'A salah, B benar'], a: 0, why: 'DAN menuntut kedua kondisi benar.' },
  { topic: 'loop', q: 'Berapa kali "Hai" muncul?', code: 'ULANGI 3 KALI\n    tampilkan "Hai"', opts: ['3', '1', '2', '4'], a: 0, why: 'Isi blok diulang sebanyak 3 kali.' },
  { topic: 'loop', q: 'Manfaat utama perulangan adalah...', opts: ['Menyederhanakan instruksi yang berulang', 'Membuat program lebih panjang', 'Menghapus variabel', 'Mengganti kondisi'], a: 0, why: 'Loop membuat instruksi berulang cukup ditulis sekali.' }
];
