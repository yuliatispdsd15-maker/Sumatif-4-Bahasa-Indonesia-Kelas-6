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

// Peta acuan default 25 butir soal Kurikulum Merdeka (Bahasa Indonesia Kelas 6 - Rendah & Sedang)
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat memahami makna kosakata baru dan menentukan sinonim kata dalam kalimat sederhana.',
    indikatorSoal:
      'Disajikan kalimat singkat bertema pelestarian pantai, peserta didik dapat menentukan sinonim kata "habitat" dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan antonim (lawan kata) suatu kata sifat dalam kalimat sederhana.',
    indikatorSoal:
      'Disajikan kalimat singkat tentang kerukunan warga, peserta didik dapat menentukan antonim kata "rukun" dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi ide pokok dari paragraf singkat.',
    indikatorSoal:
      'Disajikan paragraf singkat dua kalimat tentang manfaat bersepeda, peserta didik dapat menentukan ide pokok paragraf.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan kalimat utama dan ide pendukung dalam teks singkat.',
    indikatorSoal:
      'Disajikan tiga kalimat bernomor tentang tarian daerah, peserta didik dapat menunjukkan kalimat ide pendukung.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menyimpulkan isi teks pendek bertema kerja sama dalam keberagaman.',
    indikatorSoal:
      'Disajikan teks singkat tentang kerja sama siswa kelas 6, peserta didik dapat menentukan simpulan isi teks.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan simpulan sederhana dari kalimat bertema pengurangan sampah plastik.',
    indikatorSoal:
      'Disajikan dua kalimat tentang penggunaan tas kain dan botol minum sendiri, peserta didik dapat menentukan simpulan yang sesuai.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Menyimak',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali topik dari kutipan wawancara singkat berdasarkan gambar.',
    indikatorSoal:
      'Disajikan gambar dan dialog singkat dua baris antara siswa dan petugas kebun, peserta didik dapat menentukan topik wawancara.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik dapat melengkapi bagian hasil pengamatan dengan kalimat fakta sederhana.',
    indikatorSoal:
      'Disajikan kerangka singkat laporan pengamatan taman sekolah, peserta didik dapat memilih kalimat fakta yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menemukan informasi tersurat (tokoh) dalam teks narasi sejarah singkat.',
    indikatorSoal:
      'Disajikan gambar dan satu kalimat narasi sejarah Proklamasi 1945, peserta didik dapat menyebutkan tokoh pembaca proklamasi.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan ide pokok dalam teks narasi sejarah singkat.',
    indikatorSoal:
      'Disajikan dua kalimat narasi sejarah Kongres Pemuda 1928, peserta didik dapat menentukan ide pokok bacaan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik dapat menyusun kalimat acak menjadi paragraf narasi yang runtut.',
    indikatorSoal:
      'Disajikan tiga kalimat acak tentang membersihkan pantai, peserta didik dapat mengurutkan menjadi paragraf runtut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Berbicara dan Mempresentasikan',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali sikap yang baik saat mempresentasikan teks narasi di kelas.',
    indikatorSoal:
      'Disajikan pernyataan tentang kegiatan presentasi cerita, peserta didik dapat memilih sikap penyampaian yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi jenis cerita rakyat legenda.',
    indikatorSoal:
      'Disajikan gambar dan satu kalimat kisah asal-usul Danau Toba, peserta didik dapat mengidentifikasi jenis teks legenda.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan pernyataan fakta dengan mitos dalam kehidupan sehari-hari.',
    indikatorSoal:
      'Disajikan empat kalimat pilihan, peserta didik dapat memilih kalimat yang termasuk fakta ilmiah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali majas personifikasi dalam kalimat sederhana.',
    indikatorSoal:
      'Disajikan satu kalimat bermajas tentang daun kelapa di pantai, peserta didik dapat menentukan jenis majas personifikasi.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi majas simile berdasarkan kata pembanding.',
    indikatorSoal:
      'Disajikan satu kalimat dengan kata pembanding "bagaikan", peserta didik dapat menentukan jenis majas simile.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali pengertian dan ciri teks eksplanasi ilmiah.',
    indikatorSoal:
      'Disajikan gambar panel surya dan satu kalimat penjelasannya, peserta didik dapat mengidentifikasi jenis teks eksplanasi ilmiah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali contoh kutipan teks catatan perjalanan.',
    indikatorSoal:
      'Disajikan dua kalimat pengalaman berkunjung ke Taman Nasional Bali Barat, peserta didik dapat mengidentifikasi catatan perjalanan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan ringkasan singkat dari teks eksplanasi ilmiah.',
    indikatorSoal:
      'Disajikan teks dua kalimat tentang pemanasan global, peserta didik dapat memilih ringkasan yang sesuai.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik dapat memilih penggunaan bahasa baku dan media bantu saat menulis/mempresentasikan eksplanasi ilmiah.',
    indikatorSoal:
      'Disajikan topik presentasi proses hujan, peserta didik dapat memilih penggunaan bahasa baku dan bagan alur.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan sinonim dan isi bacaan singkat tentang pelestarian bumi.',
    indikatorSoal:
      'Disajikan gambar dan dua kalimat tentang menanam pohon serta 3 opsi, peserta didik memilih pernyataan yang benar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi majas personifikasi dan hiperbola pada kalimat singkat.',
    indikatorSoal:
      'Disajikan dua kalimat bermajas singkat dan 3 opsi pernyataan, peserta didik dapat memilih semua pernyataan yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali ciri dan cara meringkas teks eksplanasi ilmiah.',
    indikatorSoal:
      'Disajikan 3 pernyataan tentang teks eksplanasi ilmiah, peserta didik dapat memilih semua pernyataan yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan legenda dan fakta ilmiah dari bacaan singkat.',
    indikatorSoal:
      'Disajikan dua kalimat tentang Selat Bali dan 2 pernyataan, peserta didik dapat menentukan Benar atau Salah.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Berbicara dan Mempresentasikan',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali peran narasumber wawancara dan informasi tanggal pada narasi sejarah.',
    indikatorSoal:
      'Disajikan dua kalimat singkat wawancara dan narasi sejarah beserta 2 pernyataan, peserta didik menentukan Benar atau Salah.',
    levelKognitif: 'L2',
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
      : `Disajikan stimulus bacaan singkat tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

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
