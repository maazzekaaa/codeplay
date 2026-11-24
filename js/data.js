'use strict';
/* ============ KONTEN CODEPLAY ============ */

const CP_PAYUNG = 'Peserta didik mampu memahami konsep dasar algoritma dan logika pemrograman, menerapkan pemikiran komputasional untuk menyelesaikan permasalahan sederhana, serta memanfaatkan teknologi digital secara kreatif, aman, dan bertanggung jawab.';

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

const TOPICS = [
  {
    id: 'algo', no: 1, color: 'violet', icon: 'compass',
    name: 'Algoritma dan Urutan Instruksi', short: 'Algoritma',
    fokus: 'Menyusun langkah-langkah logis untuk menyelesaikan masalah.',
    game: 'Logic Maze', gameDesc: 'Susun instruksi arah agar robot sampai ke bendera tujuan.',
    produk: 'Urutan instruksi atau flowchart sederhana.',
    tujuan: 'Peserta didik mampu menjelaskan konsep algoritma, menyusun langkah penyelesaian masalah sederhana secara runtut, dan merepresentasikannya dalam bentuk instruksi atau flowchart.',
    kompetensiAwal: 'Siswa pernah mengikuti urutan kegiatan sehari-hari (resep, rute ke sekolah) dan dapat membaca petunjuk sederhana.',
    bermakna: 'Setiap masalah dapat dipecahkan dengan langkah yang runtut dan jelas, sehingga bisa diikuti siapa pun, termasuk komputer.',
    pemantik: [
      'Apa yang terjadi jika langkah membuat mi instan diurutkan secara acak?',
      'Bagaimana kamu menjelaskan rute ke kelas kepada teman yang baru pindah?'
    ],
    materi: [
      { h: 'Apa itu algoritma?', p: 'Algoritma adalah urutan langkah yang jelas dan runtut untuk menyelesaikan suatu masalah. Komputer hanya bisa bekerja jika diberi langkah yang tepat dan berurutan.' },
      { h: 'Ciri algoritma yang baik', p: 'Langkahnya jelas (tidak membingungkan), berurutan, berhingga (ada akhirnya), dan menghasilkan tujuan yang diinginkan.' },
      { h: 'Contoh: membuat teh', p: 'Perhatikan bahwa jika urutannya diubah, hasilnya bisa gagal.', code: '1. Mulai\n2. Ambil gelas\n3. Masukkan teh celup\n4. Tuang air panas\n5. Tunggu 3 menit\n6. Angkat teh celup\n7. Selesai' },
      { h: 'Flowchart', p: 'Flowchart menggambarkan algoritma dengan simbol: oval untuk mulai/selesai, persegi panjang untuk proses, belah ketupat untuk keputusan, dan jajaran genjang untuk input/output, dihubungkan dengan panah.' }
    ],
    python: '# Algoritma membuat teh\nprint("Ambil gelas")\nprint("Masukkan teh celup")\nprint("Tuang air panas")\nprint("Tunggu 3 menit")',
    rangkuman: ['Algoritma = langkah runtut untuk menyelesaikan masalah.', 'Urutan langkah sangat menentukan hasil.', 'Flowchart membantu menggambarkan algoritma secara visual.'],
    langkah: [
      'Guru menyampaikan tujuan, lalu bertanya: bagaimana memberi petunjuk jalan kepada sebuah robot?',
      'Siswa membaca materi Algoritma di website (definisi, ciri, flowchart).',
      'Siswa memainkan Logic Maze level 1–3 untuk menyusun urutan arah.',
      'Siswa mengerjakan LKPD: menulis algoritma kegiatan sehari-hari dan flowchart sederhana.',
      'Guru memberi umpan balik pada urutan langkah yang keliru.',
      'Siswa mengerjakan kuis evaluasi.',
      'Refleksi: bagaimana strategimu menemukan urutan yang tepat?'
    ],
    lkpd: [
      'Tulis algoritma "mencuci tangan" minimal 6 langkah yang berurutan.',
      'Ubah algoritma tersebut menjadi flowchart sederhana (mulai – proses – selesai).',
      'Tuliskan urutan panah rute Logic Maze level 2 versi kamu dan jelaskan mengapa memilih jalur itu.'
    ],
    asesmen: {
      diagnostik: 'Pertanyaan pemantik: urutan kegiatan apa yang pernah kamu ikuti sehari-hari?',
      formatif: 'Observasi strategi siswa saat bermain Logic Maze dan pengerjaan LKPD.',
      sumatif: 'Logic Maze level 3 dan kuis evaluasi.'
    },
    remedial: 'Latihan menyusun kartu langkah (acak → urut) dengan contoh kegiatan sehari-hari.',
    pengayaan: 'Membuat labirin sendiri di kertas berpetak dan menantang teman menyusun rutenya.',
    refleksi: 'Bagian mana dari menyusun urutan yang paling sulit? Apa yang akan kamu lakukan berbeda?'
  },
  {
    id: 'var', no: 2, color: 'teal', icon: 'box',
    name: 'Variabel dan Operator', short: 'Variabel',
    fokus: 'Memahami nilai, variabel, serta operasi dasar.',
    game: 'Variable Challenge', gameDesc: 'Tebak nilai variabel setelah operasi dijalankan.',
    produk: 'Latihan menentukan nilai variabel dan hasil operasi.',
    tujuan: 'Peserta didik mampu mengenali variabel dan operator dasar, menentukan nilai variabel, serta menyelesaikan operasi sederhana menggunakan aturan yang tepat.',
    kompetensiAwal: 'Siswa mengenal bilangan dan operasi hitung dasar (tambah, kurang, kali, bagi).',
    bermakna: 'Komputer menyimpan dan mengubah data lewat variabel; hasil akhir bergantung pada aturan operasi yang dipakai.',
    pemantik: [
      'Jika saldo tabunganmu berubah tiap hari, bagaimana komputer "mengingat" nilai terbarunya?',
      'Mengapa 2 + 3 × 4 hasilnya tidak sama dengan 20?'
    ],
    materi: [
      { h: 'Variabel = kotak bernama', p: 'Variabel adalah tempat menyimpan nilai yang diberi nama. Nilainya boleh berubah selama program berjalan.', code: 'umur = 12\numur = umur + 1   # sekarang umur bernilai 13' },
      { h: 'Tipe data', p: 'Angka (12, 3.5), teks ("Dina"), dan benar/salah (True/False). Tipe data menentukan operasi apa yang boleh dilakukan.' },
      { h: 'Operator dasar', p: 'Tambah (+), kurang (−), kali (*), bagi (/), dan sisa bagi (%). Perkalian dan pembagian dikerjakan lebih dulu daripada penjumlahan dan pengurangan.', code: '2 + 3 * 4   # 14, bukan 20\n17 % 5      # 2, sisa dari 17 dibagi 5' }
    ],
    python: 'a = 5\nb = 3\nhasil = a + b\nprint(hasil)   # 8',
    rangkuman: ['Variabel menyimpan nilai dan nilainya bisa diubah.', 'Tanda "=" artinya menyimpan nilai ke variabel, bukan sama dengan di matematika.', 'Ingat urutan operasi: kali/bagi dulu, baru tambah/kurang.'],
    langkah: [
      'Guru menyampaikan tujuan dan bertanya tentang contoh nilai yang berubah (skor game, saldo).',
      'Siswa membaca materi Variabel dan Operator di website.',
      'Siswa memainkan Variable Challenge dan menebak nilai akhir variabel.',
      'Siswa mengerjakan LKPD: menelusuri nilai variabel langkah demi langkah.',
      'Guru memberi umpan balik, khususnya pada urutan operasi dan perubahan nilai.',
      'Siswa mengerjakan kuis evaluasi.',
      'Refleksi: bagian mana yang membuatmu salah menebak, dan mengapa?'
    ],
    lkpd: [
      'Tentukan nilai akhir: a = 8; b = 2; a = a / b; hasil = a + 5.',
      'Buat 3 variabel tentang dirimu (nama, umur, tinggi) dan tuliskan tipe datanya.',
      'Susun operasi dari angka 3, 4, dan 2 dengan operator kali atau tambah yang hasilnya 24.'
    ],
    asesmen: {
      diagnostik: 'Kuis awal: hasil dari 2 + 3 × 4 dan arti "menyimpan nilai".',
      formatif: 'Observasi cara siswa menelusuri nilai variabel saat Variable Challenge dan LKPD.',
      sumatif: 'Skor Variable Challenge dan kuis evaluasi.'
    },
    remedial: 'Penelusuran nilai dengan tabel (variabel di kolom, langkah di baris) pada contoh yang lebih pendek.',
    pengayaan: 'Membuat 3 soal tebak nilai sendiri untuk ditukar dengan teman.',
    refleksi: 'Kesalahan apa yang paling sering kamu buat saat menebak nilai variabel?'
  },
  {
    id: 'if', no: 3, color: 'coral', icon: 'branch',
    name: 'Percabangan (IF–ELSE)', short: 'Percabangan',
    fokus: 'Mengambil keputusan berdasarkan kondisi.',
    game: 'Decision Challenge', gameDesc: 'Tentukan hasil keputusan berdasarkan kondisi yang diberikan.',
    produk: 'Diagram keputusan atau solusi kondisi sederhana.',
    tujuan: 'Peserta didik mampu memahami kondisi, menentukan hasil dari suatu keputusan, dan menyusun logika percabangan untuk menyelesaikan situasi sederhana.',
    kompetensiAwal: 'Siswa memahami operasi variabel dan perbandingan bilangan (lebih besar, lebih kecil).',
    bermakna: 'Program dapat memilih tindakan berbeda tergantung kondisi, sama seperti manusia mengambil keputusan.',
    pemantik: [
      'Apa yang kamu lakukan jika hujan, dan apa jika cerah? Bagaimana menuliskannya sebagai aturan?',
      'Bagaimana lampu lalu lintas "tahu" kapan harus berganti warna?'
    ],
    materi: [
      { h: 'Kondisi benar atau salah', p: 'Kondisi adalah pernyataan yang hasilnya benar atau salah, misalnya nilai >= 75. Program memilih jalur sesuai hasil kondisi tersebut.' },
      { h: 'JIKA – MAKA – LAINNYA', p: 'Jika kondisi benar, jalankan tindakan pertama. Jika salah, jalankan tindakan LAINNYA (else).', code: 'JIKA nilai >= 75 MAKA\n    tampilkan "Lulus"\nLAINNYA\n    tampilkan "Remedial"' },
      { h: 'Operator pembanding dan logika', p: 'Pembanding: > < >= <= == (sama dengan) != (tidak sama). DAN: keduanya harus benar. ATAU: cukup salah satu benar.' }
    ],
    python: 'nilai = 80\nif nilai >= 75:\n    print("Lulus")\nelse:\n    print("Remedial")',
    rangkuman: ['Percabangan memilih tindakan berdasarkan kondisi.', 'Kondisi selalu bernilai benar atau salah.', 'DAN menuntut keduanya benar; ATAU cukup salah satu.'],
    langkah: [
      'Guru menyampaikan tujuan dan mengajak siswa menyebut keputusan sehari-hari yang bergantung pada kondisi.',
      'Siswa membaca materi Percabangan di website.',
      'Siswa memainkan Decision Challenge dan memilih hasil sesuai kondisi.',
      'Siswa mengerjakan LKPD: menulis aturan IF–ELSE dan menggambar diagram keputusan.',
      'Guru memberi umpan balik, khususnya pada penggunaan DAN dan ATAU.',
      'Siswa mengerjakan kuis evaluasi.',
      'Refleksi: kondisi mana yang paling membingungkan, dan bagaimana kamu memeriksanya?'
    ],
    lkpd: [
      'Tulis aturan JIKA–MAKA–LAINNYA untuk meminjam buku (kartu aktif DAN tidak ada denda).',
      'Gambar diagram keputusan untuk memilih pakaian saat hujan atau cerah.',
      'Ubah satu kondisi pada soal Decision Challenge sehingga hasilnya berbeda, lalu jelaskan alasannya.'
    ],
    asesmen: {
      diagnostik: 'Pertanyaan pemantik tentang keputusan sehari-hari yang bergantung pada kondisi.',
      formatif: 'Observasi ketepatan siswa menentukan kondisi saat bermain dan menyusun diagram keputusan.',
      sumatif: 'Skor Decision Challenge dan kuis evaluasi.'
    },
    remedial: 'Latihan kondisi tunggal dengan kartu "jika–maka" sebelum memakai DAN/ATAU.',
    pengayaan: 'Menulis aturan bertingkat (JIKA – LAINNYA JIKA – LAINNYA) untuk kasus nyata, misalnya konversi nilai ke huruf.',
    refleksi: 'Bagaimana kamu memastikan kondisi yang kamu pilih benar?'
  },
  {
    id: 'loop', no: 4, color: 'amber', icon: 'repeat',
    name: 'Perulangan (Looping)', short: 'Perulangan',
    fokus: 'Instruksi berulang dan mengenali pola untuk menyederhanakan langkah.',
    game: 'Loop Challenge', gameDesc: 'Pakai blok ULANGI agar robot sampai tujuan dengan instruksi sesingkat mungkin.',
    produk: 'Rangkaian instruksi loop yang efisien.',
    tujuan: 'Peserta didik mampu mengenali instruksi yang berulang, menjelaskan manfaat perulangan, dan menyusun instruksi berulang untuk menyelesaikan tantangan sederhana.',
    kompetensiAwal: 'Siswa memahami urutan instruksi (algoritma) dan mampu mengenali pola sederhana.',
    bermakna: 'Pola yang berulang dapat ditulis sekali lalu diulang, sehingga program lebih singkat dan rapi.',
    pemantik: [
      'Bagaimana cara singkat memerintahkan temanmu bertepuk tangan 20 kali?',
      'Pola apa yang berulang dalam kegiatan harianmu?'
    ],
    materi: [
      { h: 'Mengapa perlu perulangan?', p: 'Menulis instruksi yang sama berkali-kali itu melelahkan dan rawan salah. Perulangan membuat instruksi lebih singkat dan mudah diubah.' },
      { h: 'ULANGI n KALI', p: 'Tulis bagian yang berulang sekali, lalu tentukan berapa kali diulang.', code: 'ULANGI 4 KALI\n    maju\n    belok kanan' },
      { h: 'Mencari pola', p: 'Sebelum membuat loop, cari bagian mana yang berulang. Pada rute tangga, pola "kanan, bawah" berulang beberapa kali, sehingga cukup ditulis satu kali di dalam blok ULANGI.' }
    ],
    python: 'for i in range(4):\n    print("Maju")\n    print("Belok kanan")',
    rangkuman: ['Perulangan mengulang instruksi tanpa menulisnya berkali-kali.', 'Temukan pola yang berulang, lalu jadikan isi blok.', 'Program yang lebih pendek lebih mudah dibaca dan diperbaiki.'],
    langkah: [
      'Guru menyampaikan tujuan dan meminta siswa memberi perintah singkat untuk gerakan berulang.',
      'Siswa membaca materi Perulangan di website.',
      'Siswa memainkan Loop Challenge dan berusaha memakai blok sesedikit mungkin.',
      'Siswa mengerjakan LKPD: menyederhanakan instruksi menjadi loop.',
      'Guru memberi umpan balik pada pola yang terlewat atau isi blok yang kurang tepat.',
      'Siswa mengerjakan kuis evaluasi.',
      'Refleksi: bagaimana kamu menemukan pola yang berulang?'
    ],
    lkpd: [
      'Tulis blok ULANGI untuk menggambar persegi (4 sisi).',
      'Sederhanakan: maju, kanan, maju, kanan, maju, kanan, maju, kanan menjadi satu blok ULANGI.',
      'Rancang rute Loop Challenge level 3 dengan blok sesedikit mungkin dan jelaskan polanya.'
    ],
    asesmen: {
      diagnostik: 'Pertanyaan pemantik tentang pola berulang dan cara menyingkatnya.',
      formatif: 'Observasi cara siswa menemukan pola dan efisiensi program di Loop Challenge.',
      sumatif: 'Bintang Loop Challenge level 1–3 dan kuis evaluasi.'
    },
    remedial: 'Mengenali pola berulang pada deret gambar dan gerakan sebelum menulis blok ULANGI.',
    pengayaan: 'Menyusun loop di dalam loop (bersarang) untuk membuat pola yang lebih rumit.',
    refleksi: 'Apakah programmu bisa dibuat lebih pendek lagi? Bagaimana caranya?'
  }
];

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
    { q: 'Apa yang ditampilkan?', code: 'umur = 13\ntinggi = 135\nJIKA umur >= 12 DAN tinggi >= 140 MAKA\n    tampilkan "Boleh naik"\nLAINNYA\n    tampilkan "Belum boleh"', opts: ['Boleh naik', 'Belum boleh', 'Error', 'Tidak ada'], a: 1, why: 'DAN menuntut kedua kondisi benar. Umur terpenuhi, tetapi tinggi 135 < 140.' },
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
