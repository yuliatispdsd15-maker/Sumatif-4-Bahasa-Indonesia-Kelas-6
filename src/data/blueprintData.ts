import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas 6) Mata Pelajaran Bahasa Indonesia
 * SDN 2 Cupel - Tahun Ajaran 2026/2027
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 25 butir soal Kurikulum Merdeka (Bahasa Indonesia Kelas 6)
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat memahami makna kosakata baru dan menentukan sinonim kata dalam teks bertema pelestarian bumi.',
    indikatorSoal:
      'Disajikan kutipan paragraf tentang pelestarian hutan bakau, peserta didik dapat menentukan sinonim kata "habitat" dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan antonim (lawan kata) suatu kata sifat atau keadaan dalam konteks kalimat keberagaman.',
    indikatorSoal:
      'Disajikan kalimat tentang kerukunan masyarakat di era globalisasi, peserta didik dapat menentukan antonim kata "harmonis" dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi ide pokok dari paragraf informasi bertema inovasi ramah lingkungan.',
    indikatorSoal:
      'Disajikan satu paragraf informasi mengenai transportasi ramah lingkungan, peserta didik dapat menentukan ide pokok paragraf tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan kalimat utama dan ide pendukung dalam teks bertema keberagaman budaya.',
    indikatorSoal:
      'Disajikan empat kalimat bernomor tentang keberagaman budaya Nusantara, peserta didik dapat menunjukkan kalimat yang berfungsi sebagai ide pendukung contoh konkret.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menyimpulkan isi teks pendek bertema persatuan dalam keberagaman.',
    indikatorSoal:
      'Disajikan paragraf tentang kerja sama siswa kelas 6 yang beragam dalam pentas seni, peserta didik dapat menentukan simpulan isi teks yang paling tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menarik simpulan hubungan sebab-akibat dan solusi dari teks bertema pelestarian lingkungan.',
    indikatorSoal:
      'Disajikan paragraf mengenai dampak sampah plastik dan upaya pencegahannya, peserta didik dapat menyimpulkan solusi yang tepat sesuai isi teks.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Menyimak',
    tujuanPembelajaran:
      'Peserta didik dapat memahami informasi pokok dari teks laporan hasil wawancara berdasarkan stimulus gambar dan dialog.',
    indikatorSoal:
      'Disajikan ilustrasi wawancara dan dialog antara siswa dengan petugas kebun sekolah, peserta didik dapat menentukan topik laporan wawancara yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik dapat melengkapi bagian hasil pada teks laporan hasil pengamatan dengan kalimat faktual dan objektif.',
    indikatorSoal:
      'Disajikan kerangka laporan pengamatan taman hidroponik sekolah, peserta didik dapat memilih kalimat fakta yang tepat untuk melengkapi bagian hasil pengamatan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menemukan informasi penting menggunakan kata tanya (ADIKSIMBA) dalam teks narasi sejarah.',
    indikatorSoal:
      'Disajikan ilustrasi dan penggalan teks narasi sejarah Proklamasi 17 Agustus 1945, peserta didik dapat menentukan informasi penting sesuai pertanyaan "Mengapa".',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan ide pokok dalam teks narasi sejarah perjuangan bangsa.',
    indikatorSoal:
      'Disajikan teks narasi sejarah peristiwa Kongres Pemuda II, peserta didik dapat menentukan ide pokok paragraf dengan tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik dapat menyusun kalimat acak menjadi paragraf teks narasi yang runtut sesuai alur kronologis.',
    indikatorSoal:
      'Disajikan empat kalimat acak tentang kegiatan membersihkan pantai, peserta didik dapat mengurutkan kalimat tersebut menjadi paragraf narasi yang padu.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Berbicara dan Mempresentasikan',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan teknik penyajian dan sikap yang efektif saat mempresentasikan teks narasi di depan kelas.',
    indikatorSoal:
      'Disajikan ilustrasi situasi siswa yang akan mempresentasikan teks narasi, peserta didik dapat memilih teknik pelafalan, intonasi, dan sikap presentasi yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi jenis teks cerita rakyat berupa legenda berdasarkan ciri isinya.',
    indikatorSoal:
      'Disajikan gambar dan penggalan kisah asal-usul Danau Toba, peserta didik dapat mengidentifikasi jenis teks tersebut sebagai legenda.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan pernyataan yang termasuk mitos dan fakta dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan empat pernyataan terkait fenomena alam dan kepercayaan masyarakat, peserta didik dapat mengelompokkan pasangan mitos dan fakta dengan benar.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi penggunaan majas personifikasi dalam karya sastra anak/puisi.',
    indikatorSoal:
      'Disajikan kutipan puisi alam tiga larik, peserta didik dapat mengidentifikasi jenis majas personifikasi yang digunakan pada larik tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan majas hiperbola, metafora, dan simile dalam kalimat sastra.',
    indikatorSoal:
      'Disajikan tiga kalimat bernomor yang mengandung gaya bahasa berbeda, peserta didik dapat menentukan jenis majas hiperbola, metafora, dan simile secara berurutan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali struktur teks eksplanasi ilmiah bertema inovasi teknologi energi bersih.',
    indikatorSoal:
      'Disajikan skema gambar panel surya dan teks cara kerjanya, peserta didik dapat menentukan bagian struktur deretan penjelas pada teks eksplanasi tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan ciri teks catatan perjalanan dengan jenis teks lainnya.',
    indikatorSoal:
      'Disajikan kutipan teks kunjungan edukasi ke Taman Nasional Bali Barat secara kronologis, peserta didik dapat mengidentifikasi teks tersebut sebagai catatan perjalanan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan ringkasan isi teks eksplanasi ilmiah dengan memadukan gagasan pokok antarparagraf.',
    indikatorSoal:
      'Disajikan dua paragraf teks eksplanasi ilmiah tentang pemanasan global, peserta didik dapat memilih ringkasan isi teks yang paling tepat dan runtut.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan kaidah kebahasaan dalam menulis dan mempresentasikan teks eksplanasi ilmiah.',
    indikatorSoal:
      'Disajikan rencana penyusunan presentasi teks eksplanasi ilmiah, peserta didik dapat menentukan kaidah bahasa baku, konjungsi kausalitas, dan alat bantu visual yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi sinonim kata, ide pokok, dan simpulan isi teks bertema pelestarian kehidupan di bumi.',
    indikatorSoal:
      'Disajikan gambar dan teks pelestarian ekosistem serta 3 pilihan pernyataan, peserta didik dapat memilih semua pernyataan yang benar terkait sinonim dan simpulan teks.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis penggunaan berbagai majas (personifikasi, metafora, hiperbola) dalam penggalan teks narasi.',
    indikatorSoal:
      'Disajikan penggalan teks narasi bermajas dan 3 pilihan pernyataan analisis gaya bahasa, peserta didik dapat memilih semua pernyataan yang tepat.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi ciri kebahasaan, struktur, dan teknik meringkas teks eksplanasi ilmiah.',
    indikatorSoal:
      'Disajikan 3 pernyataan mengenai teks eksplanasi ilmiah dan penyusunan ringkasannya, peserta didik dapat memilih semua pernyataan yang benar.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan informasi yang bersifat legenda, mitos, dan fakta ilmiah dalam bacaan Nusantara.',
    indikatorSoal:
      'Disajikan kutipan tentang kisah terjadinya Selat Bali dan penjelasan geologinya beserta 2 pernyataan, peserta didik dapat menentukan kebenaran (Benar/Salah) tiap pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Berbicara dan Mempresentasikan',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi keabsahan informasi pada teks laporan wawancara dan unsur penting teks narasi sejarah.',
    indikatorSoal:
      'Disajikan kutipan laporan wawancara pengrajin bambu dan narasi sejarah Hari Pahlawan beserta 2 pernyataan, peserta didik dapat menentukan nilai Benar/Salah tiap pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan keterampilan berbahasa pada materi ${q.topic}.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus bacaan tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('presentasi') || t.includes('berbicara')) {
    return 'Berbicara dan Mempresentasikan';
  }
  if (t.includes('menulis') || t.includes('pengamatan')) {
    return 'Menulis';
  }
  if (t.includes('wawancara') || t.includes('menyimak')) {
    return 'Menyimak';
  }
  return 'Membaca dan Memirsa';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
