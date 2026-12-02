import { Question } from '../types';
import imgWawancara from '../assets/images/bindo_wawancara_pengamatan_1796186710260.jpg';
import imgSejarah from '../assets/images/bindo_narasi_sejarah_1796186710032.jpg';
import imgLegenda from '../assets/images/bindo_legenda_nusantara_1796186710425.jpg';
import imgPanelSurya from '../assets/images/bindo_eksplanasi_energi_surya_1796186711381.jpg';
import imgLestarikanBumi from '../assets/images/bindo_lestarikan_bumi_1796186711870.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // PILIHAN GANDA (20 SOAL: No. 1 - 20) — Tingkat Kesulitan Rendah & Sedang
  // =========================================================================

  // --- Materi 1: Makna kata, sinonim, dan antonim (Soal 1 - 2) ---
  {
    id: 1,
    type: 'pg',
    topic: 'Makna Kata & Sinonim',
    difficulty: 'Mudah',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L1',
    text: 'Perhatikan kalimat berikut!\n\n"Penanaman pohon bakau di tepi pantai bertujuan menjaga habitat ikan dan kepiting."\n\nSinonim kata "habitat" pada kalimat di atas adalah...',
    options: [
      { id: 'A', text: 'Tempat tinggal alami' },
      { id: 'B', text: 'Makanan utama' },
      { id: 'C', text: 'Kolam buatan' },
      { id: 'D', text: 'Cuaca pantai' },
    ],
    correctAnswer: 'A',
    explanation:
      'Dalam KBBI, kata "habitat" bermakna tempat tinggal alami bagi tumbuhan dan hewan.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Makna Kata & Antonim',
    difficulty: 'Mudah',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L1',
    text: 'Perhatikan kalimat berikut!\n\n"Warga desa hidup rukun dan saling membantu saat kerja bakti."\n\nAntonim (lawan kata) dari kata "rukun" adalah...',
    options: [
      { id: 'A', text: 'Damai' },
      { id: 'B', text: 'Akur' },
      { id: 'C', text: 'Bertikai' },
      { id: 'D', text: 'Bersatu' },
    ],
    correctAnswer: 'C',
    explanation:
      'Kata "rukun" berarti damai, akur, dan bersatu. Lawan kata (antonim) dari rukun adalah bertikai atau bermusuhan.',
  },

  // --- Materi 2: Informasi, Ide Pokok, dan Ide Pendukung (Soal 3 - 4) ---
  {
    id: 3,
    type: 'pg',
    topic: 'Ide Pokok Paragraf',
    difficulty: 'Mudah',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L1',
    text: 'Bacalah paragraf singkat berikut!\n\n"Bersepeda ke sekolah sangat bermanfaat bagi kesehatan tubuh. Selain menyehatkan jantung, bersepeda juga membantu mengurangi polusi udara."\n\nIde pokok paragraf tersebut adalah...',
    options: [
      { id: 'A', text: 'Manfaat bersepeda ke sekolah' },
      { id: 'B', text: 'Harga sepeda anak yang terjangkau' },
      { id: 'C', text: 'Bahaya asap kendaraan di jalan raya' },
      { id: 'D', text: 'Cara merawat ban sepeda agar awet' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kalimat pertama merupakan kalimat utama yang memuat ide pokok tentang manfaat bersepeda ke sekolah.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Informasi & Ide Pendukung',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    text: 'Bacalah paragraf berikut!\n\n"(1) Indonesia kaya akan tarian daerah. (2) Bali memiliki Tari Pendet dan Tari Kecak. (3) Sumatra Barat terkenal dengan Tari Piring."\n\nKalimat yang berfungsi sebagai ide pendukung berupa contoh tarian adalah nomor...',
    options: [
      { id: 'A', text: '(1) saja' },
      { id: 'B', text: '(1) dan (2)' },
      { id: 'C', text: '(2) dan (3)' },
      { id: 'D', text: '(1) dan (3)' },
    ],
    correctAnswer: 'C',
    explanation:
      'Kalimat (1) adalah kalimat utama (ide pokok), sedangkan kalimat (2) dan (3) menjelaskan dengan contoh tarian daerah sehingga merupakan ide pendukung.',
  },

  // --- Materi 3: Simpulan Isi Teks (Soal 5 - 6) ---
  {
    id: 5,
    type: 'pg',
    topic: 'Simpulan Isi Teks',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    text: 'Bacalah teks singkat berikut!\n\n"Siswa kelas 6 berasal dari suku dan agama yang berbeda. Saat lomba kebersihan kelas, mereka bekerja sama dengan kompak sehingga meraih juara pertama."\n\nSimpulan isi teks tersebut adalah...',
    options: [
      { id: 'A', text: 'Lomba kebersihan hanya diikuti oleh siswa kelas 6' },
      { id: 'B', text: 'Kerja sama dalam keberagaman membawa keberhasilan bersama' },
      { id: 'C', text: 'Setiap siswa harus memilih teman yang satu suku saja' },
      { id: 'D', text: 'Kebersihan kelas menjadi tanggung jawab ketua kelas' },
    ],
    correctAnswer: 'B',
    explanation:
      'Teks menunjukkan bahwa meskipun berbeda suku dan agama, siswa kelas 6 mampu bekerja sama hingga meraih juara.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Simpulan Isi Teks',
    difficulty: 'Mudah',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L1',
    text: 'Bacalah kalimat berikut!\n\n"Sampah plastik sulit hancur di tanah. Oleh sebab itu, biasakan membawa tas kain dan botol minum sendiri saat berbelanja atau ke sekolah."\n\nSimpulan yang sesuai dengan bacaan di atas adalah...',
    options: [
      { id: 'A', text: 'Plastik sebaiknya dibakar setiap sore di halaman' },
      { id: 'B', text: 'Membawa tas kain dan botol sendiri dapat mengurangi sampah plastik' },
      { id: 'C', text: 'Semua toko dilarang menjual minuman kemasan' },
      { id: 'D', text: 'Sampah plastik cepat membusuk jika terkena air hujan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Bacaan mengajak menggunakan tas kain dan botol minum sendiri untuk mengurangi sampah plastik yang sulit hancur.',
  },

  // --- Materi 4: Teks laporan hasil pengamatan dan wawancara (Soal 7 [BERGAMBAR] - 8) ---
  {
    id: 7,
    type: 'pg',
    topic: 'Teks Laporan Wawancara',
    difficulty: 'Mudah',
    elemen: 'Menyimak',
    levelKognitif: 'L1',
    imageUrl: imgWawancara,
    imageCaption: 'Siswa mewawancarai petugas kebun sekolah mengenai pembuatan kompos',
    text: 'Perhatikan gambar dan kutipan wawancara singkat berikut!\n\nSinta: "Pak, bahan apa yang dipakai untuk membuat pupuk kompos ini?"\nPak Made: "Bapak memakai daun kering dan sisa sayuran yang dicampur pengurai alami."\n\nTopik wawancara di atas adalah...',
    options: [
      { id: 'A', text: 'Cara menanam bunga mawar' },
      { id: 'B', text: 'Bahan pembuatan pupuk kompos' },
      { id: 'C', text: 'Jadwal menyiram tanaman pagi' },
      { id: 'D', text: 'Harga sayur di pasar tradisional' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pertanyaan Sinta dan jawaban Pak Made membahas secara langsung bahan-bahan pembuatan pupuk kompos.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Teks Laporan Hasil Pengamatan',
    difficulty: 'Sedang',
    elemen: 'Menulis',
    levelKognitif: 'L2',
    text: 'Perhatikan bagian laporan hasil pengamatan berikut!\n\n• Objek: Taman Sekolah\n• Waktu: Senin pagi\n• Hasil Pengamatan: [...]\n\nKalimat fakta yang tepat untuk melengkapi bagian "Hasil Pengamatan" adalah...',
    options: [
      { id: 'A', text: 'Sepertinya taman itu jarang disiram oleh petugas sekolah.' },
      { id: 'B', text: 'Terdapat lima pot bunga mawar yang sedang mekar dan daunnya tampak segar.' },
      { id: 'C', text: 'Menurut saya, taman sekolah kita paling indah sedunia.' },
      { id: 'D', text: 'Ayo kita rawat taman sekolah agar selalu terlihat rapi!' },
    ],
    correctAnswer: 'B',
    explanation:
      'Laporan pengamatan berisi kalimat fakta yang benar-benar terlihat dan terukur (jumlah pot dan kondisi bunga), bukan dugaan, pendapat pribadi, atau kalimat ajakan.',
  },

  // --- Materi 5: Ide pokok dan informasi penting dalam teks narasi sejarah (Soal 9 [BERGAMBAR] - 10) ---
  {
    id: 9,
    type: 'pg',
    topic: 'Informasi Penting Teks Narasi Sejarah',
    difficulty: 'Mudah',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L1',
    imageUrl: imgSejarah,
    imageCaption: 'Ilustrasi pengibaran bendera Merah Putih pada peristiwa Proklamasi 17 Agustus 1945',
    text: 'Perhatikan gambar dan bacalah teks singkat berikut!\n\n"Pada 17 Agustus 1945, Ir. Soekarno didampingi Drs. Mohammad Hatta membacakan teks Proklamasi Kemerdekaan Indonesia di Jalan Pegangsaan Timur No. 56 Jakarta."\n\nSiapa tokoh yang membacakan teks Proklamasi Kemerdekaan Indonesia sesuai teks tersebut?',
    options: [
      { id: 'A', text: 'Ir. Soekarno' },
      { id: 'B', text: 'Ki Hajar Dewantara' },
      { id: 'C', text: 'Pangeran Diponegoro' },
      { id: 'D', text: 'Bung Tomo' },
    ],
    correctAnswer: 'A',
    explanation:
      'Berdasarkan teks sejarah tersebut, tokoh yang membacakan teks Proklamasi adalah Ir. Soekarno dengan didampingi Drs. Mohammad Hatta.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Ide Pokok Teks Narasi Sejarah',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    text: 'Bacalah teks narasi sejarah berikut!\n\n"Pada 28 Oktober 1928, pemuda dari berbagai daerah berkumpul di Batavia. Mereka mengikrarkan Sumpah Pemuda untuk bersatu demi kemerdekaan Indonesia."\n\nIde pokok teks narasi sejarah tersebut adalah...',
    options: [
      { id: 'A', text: 'Kondisi jalanan kota Batavia pada tahun 1928' },
      { id: 'B', text: 'Ikrar Sumpah Pemuda oleh para pemuda Indonesia untuk bersatu' },
      { id: 'C', text: 'Daftar nama makanan khas peserta kongres pemuda' },
      { id: 'D', text: 'Perjalanan laut para pemuda menuju pulau Jawa' },
    ],
    correctAnswer: 'B',
    explanation:
      'Teks tersebut membahas peristiwa bersatunya para pemuda dari berbagai daerah untuk mengikrarkan Sumpah Pemuda pada 28 Oktober 1928.',
  },

  // --- Materi 6: Menulis dan mempresentasikan teks narasi (Soal 11 - 12) ---
  {
    id: 11,
    type: 'pg',
    topic: 'Menulis Teks Narasi',
    difficulty: 'Sedang',
    elemen: 'Menulis',
    levelKognitif: 'L2',
    text: 'Urutkan kalimat berikut menjadi paragraf narasi yang runtut!\n\n(1) Di pantai, siswa memungut sampah plastik.\n(2) Pagi itu, kelas 6 berangkat ke Pantai Cupel.\n(3) Setelah bersih, mereka pulang dengan gembira.\n\nUrutan kalimat yang benar adalah...',
    options: [
      { id: 'A', text: '(2) - (1) - (3)' },
      { id: 'B', text: '(1) - (2) - (3)' },
      { id: 'C', text: '(3) - (1) - (2)' },
      { id: 'D', text: '(2) - (3) - (1)' },
    ],
    correctAnswer: 'A',
    explanation:
      'Urutan cerita yang runtut dimulai dari keberangkatan (2), kegiatan di pantai (1), lalu pulang setelah selesai (3).',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Mempresentasikan Teks Narasi',
    difficulty: 'Mudah',
    elemen: 'Berbicara dan Mempresentasikan',
    levelKognitif: 'L1',
    text: 'Saat mempresentasikan cerita narasi di depan kelas, agar teman-teman mudah memahami isi cerita, sikap kita sebaiknya...',
    options: [
      { id: 'A', text: 'Membaca dengan suara jelas dan ekspresi yang sesuai' },
      { id: 'B', text: 'Berbicara sangat cepat dengan suara berbisik' },
      { id: 'C', text: 'Menunduk terus sambil menutup wajah dengan buku' },
      { id: 'D', text: 'Membelakangi teman-teman di kelas' },
    ],
    correctAnswer: 'A',
    explanation:
      'Presentasi yang baik menggunakan suara jelas, lafal tepat, intonasi dan ekspresi sesuai cerita, serta menghadap pendengar.',
  },

  // --- Materi 7: Legenda, mitos, fakta (Soal 13 [BERGAMBAR] - 14) ---
  {
    id: 13,
    type: 'pg',
    topic: 'Mengidentifikasi Legenda',
    difficulty: 'Mudah',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L1',
    imageUrl: imgLegenda,
    imageCaption: 'Ilustrasi danau luas di antara perbukitan hijau dalam cerita rakyat Nusantara',
    text: 'Perhatikan gambar dan kutipan cerita rakyat berikut!\n\n"Dahulu kala, sebuah lembah tergenang air hujan hingga membentuk danau luas yang kini dikenal sebagai Danau Toba."\n\nCerita rakyat yang mengisahkan asal-usul terjadinya suatu tempat disebut...',
    options: [
      { id: 'A', text: 'Fabel' },
      { id: 'B', text: 'Legenda' },
      { id: 'C', text: 'Berita' },
      { id: 'D', text: 'Laporan pengamatan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Legenda adalah cerita rakyat zaman dahulu yang berkaitan dengan asal-usul terjadinya suatu tempat atau peristiwa alam.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Membedakan Mitos dan Fakta',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    text: 'Manakah di antara kalimat berikut yang merupakan FAKTA (kejadian nyata yang dapat dibuktikan secara ilmiah)?',
    options: [
      { id: 'A', text: 'Gerhana bulan terjadi karena raksasa menelan bulan.' },
      { id: 'B', text: 'Duduk di depan pintu membuat rezeki tidak mau masuk.' },
      { id: 'C', text: 'Air sungai yang tersumbat sampah dapat meluap saat hujan deras.' },
      { id: 'D', text: 'Menyapu pada malam hari akan mengundang kesialan.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pilihan C adalah fakta karena dapat dibuktikan secara nyata dan ilmiah, sedangkan A, B, dan D merupakan mitos.',
  },

  // --- Materi 8: Majas Metafora, Personifikasi, Hiperbola, Simile (Soal 15 - 16) ---
  {
    id: 15,
    type: 'pg',
    topic: 'Majas Personifikasi',
    difficulty: 'Mudah',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L1',
    text: 'Perhatikan kalimat bermajas berikut!\n\n"Daun kelapa di pantai melambai-lambai menyapa pengunjung."\n\nKalimat tersebut menggunakan majas...',
    options: [
      { id: 'A', text: 'Personifikasi' },
      { id: 'B', text: 'Hiperbola' },
      { id: 'C', text: 'Simile' },
      { id: 'D', text: 'Metafora' },
    ],
    correctAnswer: 'A',
    explanation:
      'Majas personifikasi memberikan sifat manusia kepada benda mati atau tumbuhan, seperti daun kelapa yang "melambai-lambai" dan "menyapa".',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Majas Metafora, Hiperbola, & Simile',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    text: 'Perhatikan kalimat berikut!\n\n"Wajah adik bersinar cerah bagaikan matahari pagi."\n\nKarena menggunakan kata pembanding "bagaikan", kalimat tersebut termasuk majas...',
    options: [
      { id: 'A', text: 'Hiperbola' },
      { id: 'B', text: 'Simile' },
      { id: 'C', text: 'Personifikasi' },
      { id: 'D', text: 'Metafora' },
    ],
    correctAnswer: 'B',
    explanation:
      'Majas simile (perumpamaan) membandingkan dua hal secara langsung menggunakan kata hubung pembanding seperti "bagai", "bagaikan", "seperti", atau "laksana".',
  },

  // --- Materi 9: Teks eksplanasi ilmiah dan catatan perjalanan (Soal 17 [BERGAMBAR] - 18) ---
  {
    id: 17,
    type: 'pg',
    topic: 'Teks Eksplanasi Ilmiah',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    imageUrl: imgPanelSurya,
    imageCaption: 'Skema pemanfaatan panel surya di atap gedung sekolah',
    text: 'Perhatikan gambar skema dan bacaan singkat berikut!\n\n"Panel surya menyerap cahaya matahari lalu mengubahnya menjadi energi listrik untuk menyalakan lampu di sekolah."\n\nTeks yang menjelaskan proses terjadinya suatu fenomena alam atau kerja teknologi secara ilmiah disebut teks...',
    options: [
      { id: 'A', text: 'Dongeng rakyat' },
      { id: 'B', text: 'Eksplanasi ilmiah' },
      { id: 'C', text: 'Puisi lama' },
      { id: 'D', text: 'Iklan niaga' },
    ],
    correctAnswer: 'B',
    explanation:
      'Teks eksplanasi ilmiah adalah teks yang menjelaskan proses terjadinya atau cara kerja suatu fenomena alam, sosial, maupun teknologi berdasarkan fakta ilmiah.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Teks Catatan Perjalanan',
    difficulty: 'Mudah',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L1',
    text: 'Bacalah kutipan berikut!\n\n"Sabtu pukul 07.00 WITA, kami berangkat ke Taman Nasional Bali Barat. Di sana kami melihat burung Jalak Bali yang indah."\n\nKutipan tersebut merupakan bagian dari teks...',
    options: [
      { id: 'A', text: 'Catatan perjalanan' },
      { id: 'B', text: 'Mitos daerah' },
      { id: 'C', text: 'Resep masakan' },
      { id: 'D', text: 'Teks pidato' },
    ],
    correctAnswer: 'A',
    explanation:
      'Catatan perjalanan menceritakan pengalaman berkunjung ke suatu tempat sesuai urutan waktu dan kesan penulis.',
  },

  // --- Materi 10: Ringkasan isi teks eksplanasi ilmiah (Soal 19) ---
  {
    id: 19,
    type: 'pg',
    topic: 'Ringkasan Teks Eksplanasi Ilmiah',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    text: 'Bacalah teks eksplanasi singkat berikut!\n\n"Pemanasan global terjadi karena gas rumah kaca menumpuk di udara. Akibatnya, suhu bumi meningkat dan es di kutub perlahan mencair."\n\nRingkasan yang tepat dari isi teks tersebut adalah...',
    options: [
      { id: 'A', text: 'Penumpukan gas rumah kaca menyebabkan suhu bumi naik dan es di kutub mencair.' },
      { id: 'B', text: 'Es di kutub selalu mencair setiap hari tanpa ada penyebabnya.' },
      { id: 'C', text: 'Rumah kaca banyak dibangun di daerah kutub yang dingin.' },
      { id: 'D', text: 'Suhu bumi menurun drastis akibat banyaknya pepohonan.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ringkasan menggabungkan sebab (penumpukan gas rumah kaca) dan akibat (suhu bumi naik dan es mencair) secara singkat dan tepat.',
  },

  // --- Materi 11: Menulis dan mempresentasikan teks eksplanasi ilmiah (Soal 20) ---
  {
    id: 20,
    type: 'pg',
    topic: 'Menulis & Mempresentasikan Teks Eksplanasi',
    difficulty: 'Sedang',
    elemen: 'Menulis',
    levelKognitif: 'L2',
    text: 'Saat menulis dan mempresentasikan teks eksplanasi ilmiah tentang "Proses Terjadinya Hujan", bahasa dan media yang paling tepat digunakan adalah...',
    options: [
      { id: 'A', text: 'Bahasa baku dengan bagan alur proses hujan' },
      { id: 'B', text: 'Bahasa gaul tanpa gambar atau bagan' },
      { id: 'C', text: 'Bahasa kiasan dongeng agar terdengar lucu' },
      { id: 'D', text: 'Kalimat singkat tanpa data ilmiah sama sekali' },
    ],
    correctAnswer: 'A',
    explanation:
      'Teks eksplanasi ilmiah menggunakan kata baku serta akan lebih mudah dipahami saat presentasi jika dibantu bagan alur proses.',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS / PGK (3 SOAL: No. 21 - 23)
  // Ketentuan: Setiap soal memiliki 3 pilihan jawaban, kemungkinan > 1 benar
  // =========================================================================

  {
    id: 21,
    type: 'pgk',
    topic: 'Ide Pokok, Sinonim, & Simpulan (Pelestarian Bumi)',
    difficulty: 'Mudah',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L1',
    imageUrl: imgLestarikanBumi,
    imageCaption: 'Siswa menanam bibit pohon dan memilah sampah di tepi sungai',
    text: 'Perhatikan gambar dan bacaan singkat berikut!\n\n"Menanam pohon dan memilah sampah secara rutin dapat menjaga kelestarian bumi. Kebiasaan ini membuat lingkungan tetap bersih dan asri."\n\nPilihlah SEMUA pernyataan yang BENAR sesuai bacaan di atas! (Jawaban benar lebih dari satu)',
    options: [
      { id: 'A', text: 'Sinonim kata "rutin" adalah teratur atau terus-menerus' },
      { id: 'B', text: 'Menanam pohon dan memilah sampah membantu menjaga lingkungan tetap bersih' },
      { id: 'C', text: 'Membuang sampah sembarangan membuat lingkungan menjadi asri' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '- Opsi A benar: "Rutin" memiliki arti yang sama (sinonim) dengan teratur.\n- Opsi B benar: Sesuai isi teks, menanam pohon dan memilah sampah menjaga kebersihan lingkungan.\n- Opsi C salah: Bertentangan dengan isi teks.',
  },
  {
    id: 22,
    type: 'pgk',
    topic: 'Majas dalam Teks Narasi',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    text: 'Perhatikan dua kalimat berikut!\n\n(1) "Angin pagi berbisik lembut di telingaku."\n(2) "Suaranya menggelegar membelah angkasa."\n\nPilihlah SEMUA pernyataan yang BENAR tentang kedua kalimat tersebut! (Jawaban benar lebih dari satu)',
    options: [
      { id: 'A', text: 'Kalimat (1) menggunakan majas personifikasi karena angin seolah-olah bisa berbisik' },
      { id: 'B', text: 'Kalimat (2) adalah contoh ungkapan fakta biasa tanpa kiasan' },
      { id: 'C', text: 'Kalimat (2) menggunakan majas hiperbola karena melebih-lebihkan suara' },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      '- Opsi A benar: Angin diberi sifat manusia ("berbisik"), yaitu majas personifikasi.\n- Opsi B salah: "Membelah angkasa" bukan fakta biasa melainkan gaya bahasa berlebihan.\n- Opsi C benar: "Membelah angkasa" termasuk majas hiperbola.',
  },
  {
    id: 23,
    type: 'pgk',
    topic: 'Teks Eksplanasi Ilmiah & Ringkasan',
    difficulty: 'Sedang',
    elemen: 'Menulis',
    levelKognitif: 'L2',
    text: 'Pilihlah SEMUA pernyataan yang BENAR tentang ciri dan cara meringkas teks eksplanasi ilmiah! (Jawaban benar lebih dari satu)',
    options: [
      { id: 'A', text: 'Teks eksplanasi ilmiah berisi cerita khayalan tentang hewan yang bisa berbicara' },
      { id: 'B', text: 'Ringkasan teks disusun dengan menggabungkan ide pokok tiap paragraf secara singkat' },
      { id: 'C', text: 'Teks eksplanasi ilmiah menjelaskan suatu proses secara nyata berdasarkan fakta' },
    ],
    correctAnswer: ['B', 'C'],
    explanation:
      '- Opsi A salah: Cerita khayalan hewan disebut fabel, bukan eksplanasi ilmiah.\n- Opsi B benar: Meringkas dilakukan dengan memadukan ide pokok setiap paragraf.\n- Opsi C benar: Eksplanasi ilmiah selalu berdasarkan fakta dan proses nyata.',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS KATEGORI BENAR/SALAH (2 SOAL: No. 24 - 25)
  // Ketentuan: Setiap soal memiliki 2 deskripsi pernyataan yang harus dijawab
  // =========================================================================

  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Legenda, Mitos, & Fakta',
    difficulty: 'Mudah',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L1',
    text: 'Bacalah informasi singkat berikut!\n\n"Dalam cerita rakyat, Selat Bali dikisahkan terbentuk dari goresan tongkat sakti. Secara ilmiah, selat terbentuk karena pergerakan lempeng bumi dan naiknya air laut."\n\nTentukan BENAR atau SALAH untuk setiap pernyataan di bawah ini!',
    statements: [
      {
        id: 's1',
        text: 'Cerita rakyat tentang asal-usul terbentuknya Selat Bali termasuk contoh legenda.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Penjelasan ilmiah tentang pergerakan lempeng bumi termasuk mitos yang tidak terbukti.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Pernyataan 1 BENAR: Cerita rakyat asal-usul suatu tempat disebut legenda.\n2. Pernyataan 2 SALAH: Penjelasan ilmiah tentang lempeng bumi adalah fakta, bukan mitos.',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Laporan Wawancara & Narasi Sejarah',
    difficulty: 'Sedang',
    elemen: 'Berbicara dan Mempresentasikan',
    levelKognitif: 'L2',
    text: 'Bacalah dua kalimat singkat berikut!\n\n• Teks A: "Siswa mewawancarai pengrajin anyaman bambu di Desa Cupel."\n• Teks B: "Setiap 10 November bangsa Indonesia memperingati Hari Pahlawan atas jasa pejuang di Surabaya."\n\nTentukan BENAR atau SALAH untuk kedua pernyataan berikut!',
    statements: [
      {
        id: 's1',
        text: 'Pada Teks A, pengrajin anyaman bambu berperan sebagai narasumber dalam wawancara.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Pada Teks B, peringatan Hari Pahlawan jatuh pada tanggal 17 Agustus.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Pernyataan 1 BENAR: Orang yang diwawancarai dan memberi informasi disebut narasumber.\n2. Pernyataan 2 SALAH: Sesuai Teks B, Hari Pahlawan diperingati setiap 10 November, bukan 17 Agustus.',
  },
];
