// Mesin persuasi — pesan personal berdasarkan profil pengguna

import { type UserAnswers } from './engine';
import { type Track } from './questions';

export interface PersuasionResult {
  headline: string;
  personalMessage: string;
  concernResponse: string;
  whyDataScience: string[];
  statistics: { label: string; value: string; icon: string }[];
  testimonial: { quote: string; name: string; role: string };
  nextSteps: string[];
}

const activityMessages: Record<string, string> = {
  kuliah: 'Sebagai mahasiswa, kamu punya keuntungan besar — kamu bisa langsung menerapkan ilmu Data Science sambil menyelesaikan kuliahmu. Banyak perusahaan teknologi membuka program magang untuk mahasiswa Data Science, bahkan sebelum lulus!',
  lulus_sma: 'Selamat atas kelulusanmu! Memilih Data Science di awal perjalanan kuliahmu adalah keputusan yang sangat strategis. Kamu akan menjadi bagian dari generasi profesional data yang paling dicari di dunia kerja. Mulai dari nol bukan halangan — justru kamu punya waktu terbaik untuk menguasainya.',
  bekerja: 'Pengalaman kerjamu adalah aset yang sangat berharga! Banyak profesional sukses di Data Science justru berasal dari latar belakang non-teknis. Kemampuanmu memahami proses bisnis akan menjadi keunggulan kompetitif yang tidak dimiliki fresh graduate.',
  cari_kerja: 'Data Science adalah salah satu bidang dengan tingkat permintaan tertinggi saat ini. Dengan menguasai skill Data Science, kamu akan memiliki keunggulan kompetitif yang signifikan di pasar kerja. Investasi waktu belajarmu akan terbayar dengan peluang karir yang luar biasa.',
  wirausaha: 'Sebagai wirausaha, kemampuan Data Science akan menjadi senjata rahasia bisnismu. Kamu bisa membuat keputusan berbasis data, memahami pelanggan lebih dalam, dan mengoptimalkan operasional bisnis. Data-driven business adalah masa depan!',
};

const ageMessages: Record<string, string> = {
  '18-20': 'Di usia ini, kamu memiliki waktu dan energi yang optimal untuk menguasai Data Science secara mendalam.',
  '21-25': 'Ini adalah usia emas untuk membangun fondasi karir. Profesional Data Science di usia 25-an adalah yang paling banyak direkrut.',
  '26-30': 'Banyak Data Scientist sukses memulai di usia ini. Kematangan dan pengalamanmu justru menjadi nilai tambah.',
  '31-35': 'Career switch di usia 30-an semakin umum dan berhasil. Perspektif industri yang kamu bawa sangat dihargai.',
  '36+': 'Tidak ada kata terlambat! Banyak profesional senior berhasil bertransisi ke Data Science dan justru lebih cepat naik karena leadership skill mereka.',
};

const concernResponses: Record<string, string> = {
  no_it: '🎯 Tidak perlu khawatir! Kurikulum Data Science dirancang dari dasar. 60% mahasiswa Data Science terbaik di dunia memulai tanpa background IT. Program ini akan membimbingmu step-by-step dari nol hingga mahir, dengan pendekatan yang ramah bagi pemula.',
  math_hard: '📐 Matematika di Data Science berbeda dengan matematika murni. Kamu akan belajar secara kontekstual — langsung diterapkan pada kasus nyata. Tools modern juga sudah mengotomasi banyak perhitungan kompleks, jadi fokusmu lebih ke pemahaman konsep dan penerapan.',
  cost: '💡 Investasi di pendidikan Data Science memiliki ROI (Return on Investment) tertinggi di dunia pendidikan. Rata-rata gaji Data Scientist di Indonesia 2-3x lebih tinggi dari rata-rata industri. Banyak kampus juga menawarkan beasiswa dan cicilan yang terjangkau.',
  job_prospect: '📊 Data Science adalah profesi #1 paling dicari di LinkedIn selama 5 tahun berturut-turut. Di Indonesia, kebutuhan tenaga Data Science meningkat 45% per tahun, sementara lulusannya masih sangat terbatas. Peluang kerjamu sangat besar!',
  no_concern: '🔥 Semangat yang luar biasa! Kesiapan mental seperti ini adalah modal terbaik untuk sukses di Data Science. Kamu sudah selangkah lebih maju dari yang lain!',
};

export function generatePersuasion(answers: UserAnswers, track: Track): PersuasionResult {
  const age = answers['age_range'] || '21-25';
  const activity = answers['current_activity'] || 'lulus_sma';
  const concern = answers['concern'] || 'no_concern';
  const motivation = answers['motivation'] || 'karir';

  const trackNames: Record<Track, string> = {
    ai_ml: 'AI & Machine Learning',
    data_engineering: 'Data Engineering',
    business_intelligence: 'Business Intelligence',
  };

  const headline = `Kamu sangat cocok di jalur ${trackNames[track]}!`;
  const personalMessage = `${ageMessages[age] || ageMessages['21-25']} ${activityMessages[activity] || activityMessages['lulus_sma']}`;
  const concernResponse = concernResponses[concern] || concernResponses['no_concern'];

  const whyDataScience = [
    '🌍 Data Science adalah profesi dengan pertumbuhan tercepat secara global — kebutuhan meningkat 36% setiap tahun.',
    '💰 Rata-rata gaji Data Scientist di Indonesia berkisar Rp 15–45 juta per bulan, jauh di atas rata-rata industri.',
    '🏢 Hampir semua industri membutuhkan Data Science: perbankan, kesehatan, e-commerce, pemerintahan, hingga startup.',
    '🚀 Indonesia membutuhkan 9 juta talenta digital hingga 2030, dan Data Science menjadi salah satu yang paling kritikal.',
    '🎯 Data Science memberikan keterampilan yang transferable — bisa diterapkan di bidang apapun yang kamu minati.',
  ];

  const statistics = [
    { label: 'Peningkatan Permintaan per Tahun', value: '45%', icon: '📈' },
    { label: 'Rata-rata Gaji Bulanan', value: 'Rp 15-45 Jt', icon: '💰' },
    { label: 'Tingkat Penyerapan Lulusan', value: '94%', icon: '✅' },
    { label: 'Perusahaan yang Butuh Data Talent', value: '78%', icon: '🏢' },
  ];

  const testimonials: Record<Track, { quote: string; name: string; role: string }> = {
    ai_ml: {
      quote: 'Saya memulai tanpa background IT sama sekali. Sekarang saya memimpin tim AI di salah satu unicorn Indonesia. Kuncinya adalah konsistensi dan kurikulum yang terstruktur.',
      name: 'Alumni Data Science',
      role: 'AI/ML Engineer di Tech Company',
    },
    data_engineering: {
      quote: 'Dari lulusan akuntansi, saya bertransisi ke Data Engineering. Ternyata kemampuan analitis saya justru jadi keunggulan. Dalam 2 tahun, gaji saya naik 3x lipat.',
      name: 'Alumni Data Science',
      role: 'Senior Data Engineer',
    },
    business_intelligence: {
      quote: 'BI membuat saya menjadi orang yang paling dicari di perusahaan. Setiap keputusan penting selalu melibatkan saya karena saya bisa mengubah data menjadi insight yang actionable.',
      name: 'Alumni Data Science',
      role: 'BI Manager di Perusahaan FMCG',
    },
  };

  const nextSteps = [
    '✅ Daftarkan diri di program Data Science — kuota terbatas setiap angkatan!',
    '📋 Siapkan dokumen pendaftaran (ijazah, transkrip, KTP)',
    '💬 Hubungi tim admisi untuk konsultasi gratis tentang program yang tepat untukmu',
    '🎯 Mulai persiapan dengan resource gratis yang akan kami kirimkan setelah pendaftaran',
    '🤝 Bergabung dengan komunitas Data Science untuk networking dan dukungan belajar',
  ];

  return {
    headline,
    personalMessage,
    concernResponse,
    whyDataScience,
    statistics,
    testimonial: testimonials[track],
    nextSteps,
  };
}
