import { Question } from '../types';
import imgWawancara from '../assets/images/bindo_wawancara_pengamatan_1796186710260.jpg';
import imgSejarah from '../assets/images/bindo_narasi_sejarah_1796186710032.jpg';
import imgLegenda from '../assets/images/bindo_legenda_nusantara_1796186710425.jpg';
import imgPanelSurya from '../assets/images/bindo_eksplanasi_energi_surya_1796186711381.jpg';
import imgLestarikanBumi from '../assets/images/bindo_lestarikan_bumi_1796186711870.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // PILIHAN GANDA (20 SOAL: No. 1 - 20)
  // =========================================================================

  // --- Materi 1: Makna kata, sinonim, dan antonim (Soal 1 - 2) ---
  {
    id: 1,
    type: 'pg',
    topic: 'Makna Kata & Sinonim',
    difficulty: 'Mudah',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L1',
    text: 'Bacalah kutipan paragraf berikut!\n\n"Untuk melestarikan kehidupan di bumi, pemerintah bersama masyarakat pesisir melakukan reboisasi hutan bakau di sepanjang pantai. Langkah ini bertujuan mencegah abrasi serta menjaga habitat biota laut."\n\nSinonim yang paling tepat untuk kata "habitat" pada paragraf tersebut adalah...',
    options: [
      { id: 'A', text: 'Tempat tinggal alami' },
      { id: 'B', text: 'Sumber makanan utama' },
      { id: 'C', text: 'Lingkungan buatan manusia' },
      { id: 'D', text: 'Daerah rawan bencana' },
    ],
    correctAnswer: 'A',
    explanation:
      'Dalam Kamus Besar Bahasa Indonesia (KBBI), kata "habitat" bermakna tempat tinggal khas bagi seseorang atau kelompok makhluk hidup (tempat hidup alami bagi tumbuhan dan hewan).',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Makna Kata & Antonim',
    difficulty: 'Mudah',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L1',
    text: 'Bacalah kalimat berikut!\n\n"Di tengah era globalisasi yang serba modern, warga Desa Cupel tetap menjaga kerukunan dan melestarikan tradisi gotong royong secara harmonis."\n\nAntonim (lawan kata) dari kata "harmonis" dalam kalimat di atas adalah...',
    options: [
      { id: 'A', text: 'Selaras' },
      { id: 'B', text: 'Rukun' },
      { id: 'C', text: 'Sumbang' },
      { id: 'D', text: 'Serasi' },
    ],
    correctAnswer: 'C',
    explanation:
      'Kata "harmonis" berarti bersangkut paut dengan keselarasan, keserasian, dan kerukunan. Pilihan A (selaras), B (rukun), dan D (serasi) adalah sinonimnya, sedangkan antonimnya adalah "sumbang" (tidak selaras / tidak serasi).',
  },

  // --- Materi 2: Informasi, Ide Pokok, dan Ide Pendukung (Soal 3 - 4) ---
  {
    id: 3,
    type: 'pg',
    topic: 'Ide Pokok Paragraf',
    difficulty: 'Mudah',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    text: 'Bacalah paragraf berikut dengan saksama!\n\n"Penggunaan transportasi ramah lingkungan kini menjadi solusi cerdas untuk menekan polusi udara di perkotaan. Sepeda listrik dan bus bertenaga surya mulai banyak dimanfaatkan oleh warga. Selain tidak menghasilkan asap knalpot, kendaraan tersebut juga lebih hemat energi. Oleh karena itu, berbagai kota besar terus memperluas jalur khusus kendaraan ramah lingkungan."\n\nIde pokok paragraf tersebut adalah...',
    options: [
      { id: 'A', text: 'Transportasi ramah lingkungan menjadi solusi menekan polusi udara' },
      { id: 'B', text: 'Sepeda listrik dan bus surya mulai dijual bebas di kota besar' },
      { id: 'C', text: 'Kendaraan bermotor konvensional sangat boros bahan bakar' },
      { id: 'D', text: 'Kota besar melarang seluruh kendaraan pribadi beroperasi' },
    ],
    correctAnswer: 'A',
    explanation:
      'Paragraf tersebut bersifat deduktif karena gagasan utamanya terletak pada kalimat pertama: "Penggunaan transportasi ramah lingkungan kini menjadi solusi cerdas untuk menekan polusi udara di perkotaan." Kalimat kedua hingga keempat merupakan ide pendukung.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Informasi & Ide Pendukung',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    text: 'Bacalah paragraf berikut!\n\n"(1) Keberagaman budaya di Indonesia merupakan kekayaan bangsa yang harus dijaga bersama. (2) Setiap daerah memiliki rumah adat, tarian tradisional, dan bahasa daerah yang unik. (3) Misalnya, Bali terkenal dengan Tari Pendet dan rumah adat Bale Manten, sedangkan Sumatra Barat memiliki Rumah Gadang. (4) Perbedaan tersebut justru mempererat persatuan apabila kita saling menghormati."\n\nKalimat yang berfungsi sebagai ide pendukung berupa contoh konkret terdapat pada nomor...',
    options: [
      { id: 'A', text: 'Kalimat (1)' },
      { id: 'B', text: 'Kalimat (2)' },
      { id: 'C', text: 'Kalimat (3)' },
      { id: 'D', text: 'Kalimat (4)' },
    ],
    correctAnswer: 'C',
    explanation:
      'Kalimat (1) adalah kalimat utama yang memuat ide pokok. Kalimat (3) menjelaskan gagasan utama dengan memberikan contoh nyata budaya daerah di Bali dan Sumatra Barat sehingga merupakan ide pendukung berupa contoh konkret.',
  },

  // --- Materi 3: Simpulan Isi Teks (Soal 5 - 6) ---
  {
    id: 5,
    type: 'pg',
    topic: 'Simpulan Isi Teks',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    text: 'Bacalah teks berikut!\n\n"Siswa kelas 6 SDN 2 Cupel berasal dari latar belakang suku, adat, dan agama yang berbeda-beda. Saat mempersiapkan pentas seni akhir tahun, mereka membagi tugas secara adil tanpa membeda-bedakan teman. Ada yang berlatih tari daerah, menyiapkan dekorasi dari bahan daur ulang, dan menyusun naskah drama persahabatan. Berkat kerja sama tersebut, acara pentas seni berlangsung meriah dan sukses."\n\nSimpulan yang paling tepat dari isi paragraf di atas adalah...',
    options: [
      { id: 'A', text: 'Pentas seni sekolah hanya boleh menampilkan tarian daerah tradisional' },
      { id: 'B', text: 'Keberagaman tidak menghalangi siswa bekerja sama menyukseskan pentas seni' },
      { id: 'C', text: 'Dekorasi panggung pentas seni wajib dibuat oleh siswa yang pandai melukis' },
      { id: 'D', text: 'Perbedaan latar belakang membuat pembagian tugas menjadi sulit dilakukan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Simpulan merangkum keseluruhan isi teks secara tepat: meskipun berasal dari latar belakang berbeda, siswa kelas 6 mampu bekerja sama dengan baik sehingga pentas seni berhasil sukses.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Simpulan Sebab-Akibat Teks',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L3',
    text: 'Bacalah bacaan berikut!\n\n"Sampah plastik sekali pakai membutuhkan waktu ratusan tahun untuk terurai di dalam tanah. Jika dibuang sembarangan ke sungai, sampah plastik akan menyumbat aliran air dan mencemari ekosistem laut. Sebagai gantinya, masyarakat dapat membawa tas belanja kain serta botol minum isi ulang saat beraktivitas."\n\nSimpulan yang tepat berdasarkan teks tersebut adalah...',
    options: [
      { id: 'A', text: 'Sampah plastik harus dibakar setiap hari agar cepat hilang dari lingkungan' },
      { id: 'B', text: 'Penggunaan tas kain dan botol isi ulang membantu mengurangi bahaya sampah plastik' },
      { id: 'C', text: 'Ekosistem laut hanya tercemar oleh limbah pabrik tekstil di perkotaan' },
      { id: 'D', text: 'Plastik sekali pakai aman dibuang ke sungai karena mudah terbawa arus' },
    ],
    correctAnswer: 'B',
    explanation:
      'Teks menjelaskan bahaya sampah plastik yang sulit terurai dan mencemari perairan, lalu menawarkan solusi penggunaan tas kain dan botol minum isi ulang untuk menguranginya.',
  },

  // --- Materi 4: Teks laporan hasil pengamatan dan wawancara (Soal 7 [BERGAMBAR] - 8) ---
  {
    id: 7,
    type: 'pg',
    topic: 'Teks Laporan Wawancara',
    difficulty: 'Mudah',
    elemen: 'Menyimak',
    levelKognitif: 'L2',
    imageUrl: imgWawancara,
    imageCaption: 'Ilustrasi siswa SDN 2 Cupel mewawancarai petugas kebun sekolah mengenai pembuatan kompos',
    text: 'Perhatikan gambar dan kutipan wawancara di bawah ini!\n\nSinta: "Selamat pagi, Pak Made. Bahan apa saja yang Bapak gunakan untuk membuat pupuk kompos di kebun sekolah?"\nPak Made: "Selamat pagi, Nak. Bapak mengumpulkan daun kering yang gugur serta sisa sayuran dari kantin, lalu mencampurnya dengan cairan pengurai alami."\nSinta: "Berapa lama waktu yang dibutuhkan hingga kompos siap dipakai, Pak?"\nPak Made: "Sekitar empat minggu hingga warnanya cokelat kehitaman dan tidak berbau."\n\nBerdasarkan gambar dan dialog tersebut, topik laporan hasil wawancara yang paling tepat adalah...',
    options: [
      { id: 'A', text: 'Cara menanam bibit tomat di rumah kaca' },
      { id: 'B', text: 'Proses pengolahan sampah organik menjadi pupuk kompos' },
      { id: 'C', text: 'Jadwal piket kebersihan kantin sekolah setiap pagi' },
      { id: 'D', text: 'Harga jual sayuran organik di pasar tradisional' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pertanyaan pewawancara (Sinta) dan penjelasan narasumber (Pak Made) fokus membahas bahan dan lama waktu pembuatan pupuk kompos dari daun kering serta sisa sayuran.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Teks Laporan Hasil Pengamatan',
    difficulty: 'Sedang',
    elemen: 'Menulis',
    levelKognitif: 'L2',
    text: 'Bacalah kutipan teks laporan hasil pengamatan berikut!\n\n• Objek Pengamatan : Taman Hidroponik Sekolah\n• Waktu Pengamatan  : Senin, 14 September 2026\n• Lokasi            : Halaman belakang gedung kelas 6\n• Hasil Pengamatan  : [...]\n\nKalimat yang paling tepat dan sesuai kaidah fakta untuk melengkapi bagian "Hasil Pengamatan" adalah...',
    options: [
      { id: 'A', text: 'Sepertinya tanaman selada di sana tumbuh cukup subur karena sering disiram air hujan.' },
      { id: 'B', text: 'Terdapat 48 lubang tanam berisi tanaman sawi dan selada yang berdaun hijau segar dengan air nutrisi mengalir lancar.' },
      { id: 'C', text: 'Saya sangat kagum melihat taman hidroponik itu karena warnanya memanjakan mata pengunjung.' },
      { id: 'D', text: 'Sebaiknya petugas sekolah menambah jumlah pipa tanam agar hasil panennya semakin melimpah.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Laporan hasil pengamatan harus berisi data faktual dan objektif hasil pengamatan langsung (jumlah, kondisi fisik, fakta terukur), bukan dugaan ("sepertinya"), opini pribadi ("sangat kagum"), maupun saran ("sebaiknya").',
  },

  // --- Materi 5: Ide pokok dan informasi penting dalam teks narasi sejarah (Soal 9 [BERGAMBAR] - 10) ---
  {
    id: 9,
    type: 'pg',
    topic: 'Ide Pokok Teks Narasi Sejarah',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    imageUrl: imgSejarah,
    imageCaption: 'Ilustrasi suasana bersejarah pengibaran bendera Merah Putih pada 17 Agustus 1945',
    text: 'Perhatikan gambar dan bacalah penggalan teks narasi sejarah berikut!\n\n"Pada tanggal 17 Agustus 1945 pukul 10.00 WIB, suasana di Jalan Pegangsaan Timur Nomor 56 Jakarta dipenuhi warga yang penuh harap. Ir. Soekarno dengan didampingi Drs. Mohammad Hatta membacakan naskah Proklamasi Kemerdekaan Indonesia. Setelah pembacaan teks proklamasi, bendera Merah Putih yang dijahit oleh Ibu Fatmawati dikibarkan dengan iringan lagu Indonesia Raya. Peristiwa bersejarah ini menandai lahirnya negara Indonesia yang merdeka dan berdaulat."\n\nInformasi penting berupa jawaban atas pertanyaan "Mengapa peristiwa tersebut sangat bersejarah bagi bangsa Indonesia?" adalah...',
    options: [
      { id: 'A', text: 'Karena bendera Merah Putih dijahit langsung menggunakan kain sutera terbaik' },
      { id: 'B', text: 'Karena pembacaan proklamasi dihadiri seluruh pemimpin negara sahabat' },
      { id: 'C', text: 'Karena peristiwa itu menandai lahirnya negara Indonesia yang merdeka dan berdaulat' },
      { id: 'D', text: 'Karena dilaksanakan tepat pada pukul 10.00 WIB di Jalan Pegangsaan Timur' },
    ],
    correctAnswer: 'C',
    explanation:
      'Kata tanya "mengapa" menanyakan alasan/sebab pentingnya suatu peristiwa. Pada kalimat terakhir dijelaskan secara tersurat bahwa peristiwa itu menandai lahirnya negara Indonesia yang merdeka dan berdaulat.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Informasi Penting Teks Narasi Sejarah',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    text: 'Bacalah teks narasi sejarah berikut!\n\n"Menjelang Kongres Pemuda II pada 28 Oktober 1928 di Batavia, para pemuda dari berbagai organisasi kedaerahan seperti Jong Java, Jong Sumatranen Bond, dan Jong Celebes berkumpul dengan satu tekad. Mereka menyadari bahwa perjuangan yang bersifat kedaerahan mudah dipatahkan oleh penjajah. Melalui musyawarah yang penuh semangat persatuan, mereka mengikrarkan Sumpah Pemuda: satu tanah air, satu bangsa, dan menjunjung bahasa persatuan bahasa Indonesia."\n\nIde pokok teks narasi sejarah tersebut adalah...',
    options: [
      { id: 'A', text: 'Organisasi pemuda daerah berasal dari Jawa, Sumatra, dan Sulawesi' },
      { id: 'B', text: 'Para pemuda bersatu mengikrarkan Sumpah Pemuda pada Kongres Pemuda II' },
      { id: 'C', text: 'Kota Batavia menjadi pusat perdagangan utama pada masa penjajahan' },
      { id: 'D', text: 'Bahasa Indonesia berasal dari perpaduan berbagai bahasa di Nusantara' },
    ],
    correctAnswer: 'B',
    explanation:
      'Keseluruhan paragraf narasi sejarah tersebut menceritakan bersatunya para pemuda dari berbagai daerah dalam Kongres Pemuda II untuk mengikrarkan Sumpah Pemuda demi persatuan bangsa.',
  },

  // --- Materi 6: Menulis dan mempresentasikan teks narasi (Soal 11 - 12) ---
  {
    id: 11,
    type: 'pg',
    topic: 'Menulis Teks Narasi',
    difficulty: 'Sedang',
    elemen: 'Menulis',
    levelKognitif: 'L2',
    text: 'Perhatikan kalimat-kalimat acak berikut untuk menyusun sebuah teks narasi yang runtut!\n\n(1) Sesampainya di lokasi, kami langsung bekerja sama memungut botol plastik dan memilahnya ke dalam karung.\n(2) Pagi itu, udara pantai Cupel terasa sejuk ketika rombongan siswa kelas 6 tiba.\n(3) Menjelang siang, pantai tampak bersih kembali dan kami merasa bangga telah menjaga alam.\n(4) Ibu Yuliati terlebih dahulu memberikan pengarahan singkat tentang keselamatan dan pembagian kelompok.\n\nUrutan kalimat yang tepat agar menjadi paragraf narasi yang padu adalah...',
    options: [
      { id: 'A', text: '(2) - (4) - (1) - (3)' },
      { id: 'B', text: '(2) - (1) - (4) - (3)' },
      { id: 'C', text: '(4) - (2) - (1) - (3)' },
      { id: 'D', text: '(1) - (2) - (4) - (3)' },
    ],
    correctAnswer: 'A',
    explanation:
      'Urutan kronologis teks narasi yang logis dimulai dari pengenalan latar waktu dan tempat (2), pengarahan sebelum kegiatan (4), aksi pelaksanaan membersihkan pantai (1), dan diakhiri hasil serta perasaan tokoh (3).',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Mempresentasikan Teks Narasi',
    difficulty: 'Mudah',
    elemen: 'Berbicara dan Mempresentasikan',
    levelKognitif: 'L2',
    text: 'Dina mendapat giliran mempresentasikan teks narasi tentang pengalaman persahabatan di depan kelas. Agar pendengar dapat memahami alur cerita dengan jelas dan tertarik menyimak hingga selesai, sikap yang paling tepat dilakukan Dina saat presentasi adalah...',
    options: [
      { id: 'A', text: 'Membaca naskah dengan sangat cepat sambil menunduk agar tidak gugup' },
      { id: 'B', text: 'Mengucapkan kalimat dengan lafal jelas, intonasi bervariasi sesuai suasana cerita, serta sesekali menatap pendengar' },
      { id: 'C', text: 'Menggunakan suara pelan dan datar dari awal hingga akhir cerita' },
      { id: 'D', text: 'Menghafal seluruh teks lalu menyampaikannya tanpa jeda antarkalimat' },
    ],
    correctAnswer: 'B',
    explanation:
      'Presentasi teks narasi yang efektif membutuhkan artikulasi/lafal yang jelas, intonasi yang ekspresif mengikuti alur cerita (senang, tegang, haru), jeda yang tepat, serta kontak mata dengan audiens.',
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
    imageCaption: 'Ilustrasi danau luas di antara perbukitan hijau yang sering dikisahkan dalam cerita rakyat Nusantara',
    text: 'Perhatikan gambar dan bacalah penggalan cerita rakyat berikut!\n\n"Konon, dahulu kala terdapat seorang pemuda bernama Toba yang menikahi seorang putri jelmaan ikan mas dengan syarat tidak pernah mengungkit asal-usul istrinya. Suatu hari, karena marah kepada anaknya, ia melanggar janji itu. Seketika langit menjadi gelap, hujan turun amat deras tanpa henti, dan lembah tempat tinggal mereka tergenang menjadi danau luas yang kini dikenal sebagai Danau Toba."\n\nBerdasarkan ciri isinya, penggalan cerita di atas termasuk jenis teks...',
    options: [
      { id: 'A', text: 'Laporan pengamatan ilmiah' },
      { id: 'B', text: 'Legenda' },
      { id: 'C', text: 'Catatan perjalanan modern' },
      { id: 'D', text: 'Berita faktual harian' },
    ],
    correctAnswer: 'B',
    explanation:
      'Legenda adalah cerita prosa rakyat yang dianggap oleh pemilik cerita sebagai sesuatu yang pernah terjadi dan biasanya menjelaskan asal-usul terjadinya suatu tempat atau kenampakan alam (seperti asal-usul Danau Toba).',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Membedakan Mitos dan Fakta',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L3',
    text: 'Perhatikan empat pernyataan berikut!\n\n(1) Gerhana bulan terjadi karena raksasa bernama Kala Rau menelan bulan.\n(2) Gerhana bulan total terjadi ketika posisi bumi berada di antara matahari dan bulan sehingga bayangan bumi menutupi bulan.\n(3) Jika duduk di depan pintu rumah, seseorang akan sulit mendapat rezeki.\n(4) Sungai yang dipenuhi sampah plastik berisiko meluap dan menyebabkan banjir saat hujan deras.\n\nPasangan pernyataan yang merupakan MITOS dan FAKTA secara berurutan adalah...',
    options: [
      { id: 'A', text: 'Mitos: (1) dan (3) | Fakta: (2) dan (4)' },
      { id: 'B', text: 'Mitos: (2) dan (4) | Fakta: (1) dan (3)' },
      { id: 'C', text: 'Mitos: (1) dan (2) | Fakta: (3) dan (4)' },
      { id: 'D', text: 'Mitos: (3) dan (4) | Fakta: (1) dan (2)' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pernyataan (1) dan (3) adalah mitos karena merupakan kepercayaan tradisional yang tidak dapat dibuktikan secara ilmiah. Pernyataan (2) dan (4) adalah fakta karena terbukti secara ilmiah dan nyata.',
  },

  // --- Materi 8: Majas Metafora, Personifikasi, Hiperbola, Simile (Soal 15 - 16) ---
  {
    id: 15,
    type: 'pg',
    topic: 'Majas Personifikasi & Simile',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    text: 'Bacalah kutipan puisi alam berikut!\n\n"Pagi menyapa dengan senyum hangat,\nOmbak di pantai menari-nari mengejar tepian,\nNyiur melambai seolah memanggil para nelayan pulang."\n\nMajas yang paling dominan digunakan pada ketiga larik puisi tersebut adalah...',
    options: [
      { id: 'A', text: 'Majas Hiperbola' },
      { id: 'B', text: 'Majas Metafora' },
      { id: 'C', text: 'Majas Personifikasi' },
      { id: 'D', text: 'Majas Simile' },
    ],
    correctAnswer: 'C',
    explanation:
      'Majas personifikasi memberikan sifat atau perilaku manusia kepada benda mati atau unsur alam, terlihat pada frasa "pagi menyapa dengan senyum", "ombak menari-nari", dan "nyiur melambai".',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Majas Metafora, Hiperbola, & Simile',
    difficulty: 'Sukar',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L3',
    text: 'Perhatikan kalimat-kalimat bermajas berikut!\n\n(1) Suaranya menggelegar membelah angkasa saat membacakan puisi kemerdekaan.\n(2) Raka dikenal sebagai bintang kelas karena prestasinya yang gemilang.\n(3) Wajahnya bersinar bagaikan rembulan di malam purnama.\n\nJenis majas pada kalimat (1), (2), dan (3) berturut-turut adalah...',
    options: [
      { id: 'A', text: 'Hiperbola, Metafora, Simile' },
      { id: 'B', text: 'Metafora, Simile, Hiperbola' },
      { id: 'C', text: 'Personifikasi, Hiperbola, Metafora' },
      { id: 'D', text: 'Simile, Metafora, Personifikasi' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kalimat (1) menggunakan majas hiperbola (melebih-lebihkan: "membelah angkasa"). Kalimat (2) menggunakan majas metafora (kiasan langsung: "bintang kelas"). Kalimat (3) menggunakan majas simile karena membandingkan dengan kata penghubung "bagaikan".',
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
    imageCaption: 'Skema pemanfaatan panel surya di atap gedung sekolah pada era inovasi energi bersih',
    text: 'Perhatikan gambar skema di atas dan bacalah teks eksplanasi berikut!\n\n"Panel surya merupakan inovasi teknologi ramah lingkungan di era globalisasi untuk menghasilkan energi listrik. Ketika cahaya matahari menyinari permukaan sel surya berbahan silikon, elektron di dalamnya bergerak sehingga menghasilkan arus listrik searah (DC). Selanjutnya, arus tersebut dialirkan ke alat inverter agar berubah menjadi arus bolak-balik (AC) yang siap menyalakan lampu dan kipas angin di ruang kelas."\n\nBagian struktur teks eksplanasi ilmiah yang ditunjukkan oleh penjelasan proses perubahan cahaya matahari menjadi listrik pada paragraf di atas adalah...',
    options: [
      { id: 'A', text: 'Orientasi dan tokoh' },
      { id: 'B', text: 'Deretan penjelas (rangkaian proses sebab-akibat)' },
      { id: 'C', text: 'Koda atau pesan moral' },
      { id: 'D', text: 'Resolusi penyelesaian konflik' },
    ],
    correctAnswer: 'B',
    explanation:
      'Struktur teks eksplanasi ilmiah terdiri atas pernyataan umum, deretan penjelas (sebab-akibat proses ilmiah), dan interpretasi/penutup. Penjelasan cara kerja sel surya hingga menyalakan lampu merupakan bagian deretan penjelas.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Teks Catatan Perjalanan',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    text: 'Bacalah kutipan teks berikut!\n\n"Sabtu pagi pukul 06.30 WITA, rombongan kami berangkat dari SDN 2 Cupel menuju Taman Nasional Bali Barat. Sepanjang perjalanan, kami melewati deretan sawah hijau yang terbentang rapi. Setibanya di pos pengamatan pukul 08.15 WITA, pemandu mengajak kami mengamati burung Jalak Bali di habitat aslinya. Pengalaman melihat satwa langka itu secara langsung membuat kami semakin sadar pentingnya menjaga kelestarian alam."\n\nBerdasarkan isinya, teks tersebut termasuk jenis...',
    options: [
      { id: 'A', text: 'Teks eksplanasi ilmiah karena menjelaskan proses geologi' },
      { id: 'B', text: 'Teks catatan perjalanan karena menceritakan pengalaman berkunjung secara kronologis' },
      { id: 'C', text: 'Teks legenda rakyat karena mengisahkan asal-usul nama desa' },
      { id: 'D', text: 'Teks iklan layanan masyarakat karena menawarkan paket wisata' },
    ],
    correctAnswer: 'B',
    explanation:
      'Catatan perjalanan berisi rekaman pengalaman pribadi atau rombongan ketika mengunjungi suatu tempat, ditulis secara runtut berdasarkan urutan waktu (kronologis) dan memuat kesan penulis.',
  },

  // --- Materi 10: Ringkasan isi teks eksplanasi ilmiah (Soal 19) ---
  {
    id: 19,
    type: 'pg',
    topic: 'Ringkasan Teks Eksplanasi Ilmiah',
    difficulty: 'Sukar',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L3',
    text: 'Bacalah dua paragraf teks eksplanasi ilmiah berikut!\n\nParagraf 1: "Pemanasan global adalah meningkatnya suhu rata-rata permukaan bumi akibat menumpuknya gas rumah kaca di atmosfer. Gas-gas seperti karbon dioksida berasal dari pembakaran bahan bakar fosil dan berkurangnya lahan hutan."\n\nParagraf 2: "Akibat pemanasan global, es di kutub mencair lebih cepat sehingga permukaan air laut naik. Selain itu, pola cuaca menjadi tidak menentu dan memicu kekeringan maupun banjir di berbagai belahan dunia."\n\nRingkasan yang paling tepat dan sesuai urutan gagasan kedua paragraf tersebut adalah...',
    options: [
      { id: 'A', text: 'Pemanasan global terjadi akibat gas rumah kaca di atmosfer, yang berdampak pada mencairnya es kutub, naiknya permukaan laut, dan perubahan cuaca ekstrem.' },
      { id: 'B', text: 'Gas karbon dioksida hanya dihasilkan oleh kendaraan bermotor sehingga manusia harus menutup seluruh pabrik industri.' },
      { id: 'C', text: 'Mencairnya es di kutub terjadi setiap musim panas tanpa ada hubungannya dengan gas rumah kaca dan hutan.' },
      { id: 'D', text: 'Cuaca ekstrem berupa banjir dan kekeringan membuat seluruh es di bumi membeku kembali.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ringkasan yang baik memadukan gagasan utama Paragraf 1 (penyebab pemanasan global) dan gagasan utama Paragraf 2 (dampak pemanasan global) secara singkat, padat, dan tetap mempertahankan urutan isi teks.',
  },

  // --- Materi 11: Menulis dan mempresentasikan teks eksplanasi ilmiah (Soal 20) ---
  {
    id: 20,
    type: 'pg',
    topic: 'Menulis & Mempresentasikan Teks Eksplanasi',
    difficulty: 'Sedang',
    elemen: 'Menulis',
    levelKognitif: 'L2',
    text: 'Kelompok belajar Bayu sedang menyusun dan bersiap mempresentasikan teks eksplanasi ilmiah tentang "Proses Terjadinya Hujan Buatan". Kaidah kebahasaan dan alat bantu yang paling tepat digunakan kelompok Bayu adalah...',
    options: [
      { id: 'A', text: 'Menggunakan kata kiasan puitis serta majas hiperbola agar terdengar seperti dongeng' },
      { id: 'B', text: 'Menggunakan kosakata baku, konjungsi sebab-akibat (seperti "karena", "sehingga"), serta bagan alur proses saat presentasi' },
      { id: 'C', text: 'Menuliskan pendapat pribadi penulis tanpa data ilmiah dan menyampaikannya tanpa gambar' },
      { id: 'D', text: 'Menggunakan bahasa gaul sehari-hari agar suasana kelas terasa seperti obrolan santai' },
    ],
    correctAnswer: 'B',
    explanation:
      'Teks eksplanasi ilmiah ditulis menggunakan kosakata baku dan istilah ilmiah, kalimat efektif dengan konjungsi kausalitas/kronologis (sehingga, karena, kemudian), serta sangat terbantu dengan diagram/bagan alur saat dipresentasikan.',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS / PGK (3 SOAL: No. 21 - 23)
  // Ketentuan: Setiap soal memiliki 3 pilihan jawaban, kemungkinan > 1 benar
  // =========================================================================

  {
    id: 21,
    type: 'pgk',
    topic: 'Ide Pokok, Sinonim, & Simpulan (Pelestarian Bumi)',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    imageUrl: imgLestarikanBumi,
    imageCaption: 'Ilustrasi aksi siswa menanam bibit pohon dan memilah sampah di tepi sungai yang bersih',
    text: 'Perhatikan gambar dan bacalah teks berikut!\n\n"Menjaga kelestarian bumi dapat dimulai dari lingkungan sekolah dan rumah. Penanaman pohon di tepi sungai berfungsi memperkuat struktur tanah agar tidak longsor dan menjaga kejernihan air. Selain itu, pemilahan sampah organik, anorganik, dan kertas memudahkan proses daur ulang. Apabila kebiasaan baik ini dilakukan secara konsisten, keseimbangan ekosistem akan tetap terjaga bagi generasi mendatang."\n\nPilihlah SEMUA pernyataan yang BENAR sesuai isi teks di atas! (Jawaban benar lebih dari satu)',
    options: [
      { id: 'A', text: 'Sinonim kata "konsisten" dalam teks tersebut adalah tetap dan berkelanjutan' },
      { id: 'B', text: 'Penanaman pohon di tepi sungai dan pemilahan sampah membantu menjaga keseimbangan ekosistem' },
      { id: 'C', text: 'Proses daur ulang akan semakin sulit apabila sampah organik dan anorganik dipisahkan sejak awal' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '- Opsi A benar: "konsisten" bersinonim dengan ajek, tetap, dan berkelanjutan.\n- Opsi B benar: Sesuai dengan gagasan utama dan simpulan teks bahwa menanam pohon dan memilah sampah menjaga keseimbangan ekosistem.\n- Opsi C salah: Teks menyatakan pemilahan sampah justru memudahkan proses daur ulang.',
  },
  {
    id: 22,
    type: 'pgk',
    topic: 'Majas & Teks Narasi',
    difficulty: 'Sukar',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L3',
    text: 'Bacalah penggalan teks narasi berikut!\n\n"Mentari pagi tersenyum cerah mengiringi langkah Tari menuju panggung festival budaya. Hatinya berdebar sekencang deru ombak di samudra karena ia harus berhadapan dengan peserta dari berbagai provinsi. Namun, Tari teringat pesan ibunya bahwa keberanian adalah kunci pembuka pintu kesuksesan."\n\nPilihlah SEMUA pernyataan yang TEPAT mengenai majas dalam teks narasi tersebut! (Jawaban benar lebih dari satu)',
    options: [
      { id: 'A', text: 'Frasa "mentari pagi tersenyum cerah" merupakan contoh majas personifikasi' },
      { id: 'B', text: 'Kalimat "keberanian adalah kunci pembuka pintu kesuksesan" menggunakan majas simile' },
      { id: 'C', text: 'Perbandingan "berdebar sekencang deru ombak di samudra" mengandung unsur majas hiperbola dan perbandingan' },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      '- Opsi A benar: Mentari diberi sifat manusia ("tersenyum"), yaitu majas personifikasi.\n- Opsi B salah: "Keberanian adalah kunci..." merupakan majas metafora (tanpa kata pembanding seperti "bagai/laksana"), bukan simile.\n- Opsi C benar: "Sekencang deru ombak di samudra" melebih-lebihkan sekaligus membandingkan debaran hati dengan deru ombak.',
  },
  {
    id: 23,
    type: 'pgk',
    topic: 'Teks Eksplanasi Ilmiah & Ringkasan',
    difficulty: 'Sukar',
    elemen: 'Menulis',
    levelKognitif: 'L3',
    text: 'Perhatikan pernyataan-pernyataan tentang teks eksplanasi ilmiah berikut! Pilihlah SEMUA pernyataan yang BENAR mengenai ciri, ringkasan, dan penyajian teks eksplanasi ilmiah! (Jawaban benar lebih dari satu)',
    options: [
      { id: 'A', text: 'Teks eksplanasi ilmiah berisi cerita khayalan tokoh hewan agar pembaca merasa terhibur' },
      { id: 'B', text: 'Ringkasan teks eksplanasi ilmiah disusun dari gabungan gagasan pokok tiap paragraf tanpa mengubah urutan sebab-akibatnya' },
      { id: 'C', text: 'Penulisan teks eksplanasi ilmiah harus memuat fakta objektif, kosakata baku, dan hubungan sebab-akibat fenomena alam atau sosial' },
    ],
    correctAnswer: ['B', 'C'],
    explanation:
      '- Opsi A salah: Cerita khayalan tokoh hewan adalah fabel, bukan teks eksplanasi ilmiah.\n- Opsi B benar: Ringkasan dibuat dengan merangkai gagasan utama setiap paragraf secara runtut.\n- Opsi C benar: Eksplanasi ilmiah wajib bersifat faktual, objektif, berbahasa baku, dan menjelaskan proses sebab-akibat.',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS KATEGORI BENAR/SALAH (2 SOAL: No. 24 - 25)
  // Ketentuan: Setiap soal memiliki 2 deskripsi pernyataan yang harus dijawab
  // =========================================================================

  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'Legenda, Mitos, & Fakta',
    difficulty: 'Sedang',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    text: 'Bacalah kutipan informasi berikut dengan cermat!\n\n"Masyarakat di beberapa pesisir Nusantara mengenal legenda terjadinya Selat Bali yang dikisahkan berasal dari goresan tongkat sakti Sidhimantra agar putranya tidak menyeberang ke pulau seberang. Secara ilmiah, para ahli geologi menjelaskan bahwa Selat Bali terbentuk akibat proses tektonik serta kenaikan permukaan air laut sejak ribuan tahun silam."\n\nTentukan apakah masing-masing pernyataan di bawah ini BENAR atau SALAH berdasarkan bacaan dan pengetahuan tentang legenda, mitos, serta fakta!',
    statements: [
      {
        id: 's1',
        text: 'Kisah terbentuknya Selat Bali dari goresan tongkat Sidhimantra merupakan contoh legenda karena menceritakan asal-usul tempat berdasarkan cerita rakyat.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Penjelasan ahli geologi mengenai proses tektonik dan naiknya permukaan air laut termasuk kategori mitos yang tidak memiliki dasar ilmiah.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Pernyataan 1 BENAR: Cerita rakyat tentang asal-usul terbentuknya suatu tempat atau wilayah (seperti Selat Bali) disebut legenda.\n2. Pernyataan 2 SALAH: Penjelasan ahli geologi berdasarkan bukti ilmiah merupakan FAKTA ilmiah, bukan mitos.',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Laporan Pengamatan, Wawancara, & Narasi Sejarah',
    difficulty: 'Sukar',
    elemen: 'Berbicara dan Mempresentasikan',
    levelKognitif: 'L3',
    text: 'Bacalah dua kutipan teks berikut!\n\nTeks A (Laporan Wawancara): "Pada Jumat, 16 Oktober 2026, siswa kelas 6 mewawancarai pengrajin anyaman bambu di Desa Cupel. Narasumber menjelaskan bahwa bambu tali dipilih karena lentur dan tahan lama saat dianyam menjadi keranjang ramah lingkungan."\n\nTeks B (Narasi Sejarah): "Pada 10 November 1945 di Surabaya, rakyat bersama para pejuang mempertahankan kemerdekaan dengan semangat pantang menyerah melawan tentara sekutu. Peristiwa heroik tersebut kini diperingati setiap tahun sebagai Hari Pahlawan."\n\nTentukan nilai kebenaran (BENAR atau SALAH) untuk kedua pernyataan evaluasi berikut!',
    statements: [
      {
        id: 's1',
        text: 'Pada Teks A, alasan pemilihan bambu tali yang lentur dan tahan lama merupakan informasi fiktif yang dikarang siswa tanpa bertanya kepada narasumber.',
        correctAnswer: false,
      },
      {
        id: 's2',
        text: 'Pada Teks B, informasi penting mengenai waktu, tempat, dan makna peristiwa Hari Pahlawan tersaji secara jelas dalam bentuk teks narasi sejarah.',
        correctAnswer: true,
      },
    ],
    explanation:
      '1. Pernyataan 1 SALAH: Alasan pemilihan bambu tali diperoleh langsung dari keterangan narasumber saat wawancara sehingga bersifat faktual, bukan karangan fiktif.\n2. Pernyataan 2 BENAR: Teks B memuat unsur penting narasi sejarah (Kapan: 10 November 1945, Di mana: Surabaya, Apa/Mengapa: pertempuran mempertahankan kemerdekaan yang diperingati sebagai Hari Pahlawan).',
  },
];
