// Data pertanyaan dengan bobot skor untuk setiap track Data Science

export type Track = 'ai_ml' | 'data_engineering' | 'business_intelligence';

export interface ScoreMap {
  ai_ml: number;
  data_engineering: number;
  business_intelligence: number;
}

export interface Option {
  id: string;
  label: string;
  icon: string;
  description: string;
  scores: ScoreMap;
}

export interface Question {
  id: string;
  step: number;
  type: 'profile' | 'scoring';
  category: string;
  question: string;
  subtitle: string;
  options: Option[];
}

const zero: ScoreMap = { ai_ml: 0, data_engineering: 0, business_intelligence: 0 };

export const questions: Question[] = [
  // ===================== PROFIL (1-7) =====================
  {
    id: 'age_range',
    step: 1,
    type: 'profile',
    category: 'Usia',
    question: 'Berapa usia kamu saat ini?',
    subtitle: 'Usia minimal 18 tahun untuk mengikuti program ini',
    options: [
      { id: '18-20', label: '18–20 tahun', icon: '🎓', description: 'Baru lulus SMA atau sedang awal perkuliahan', scores: zero },
      { id: '21-25', label: '21–25 tahun', icon: '🚀', description: 'Usia produktif awal, masa emas membangun karir', scores: zero },
      { id: '26-30', label: '26–30 tahun', icon: '💼', description: 'Sudah berpengalaman, siap upgrade skill', scores: zero },
      { id: '31-35', label: '31–35 tahun', icon: '🏆', description: 'Profesional berpengalaman, saatnya career switch', scores: zero },
      { id: '36+', label: '36 tahun ke atas', icon: '🌟', description: 'Tidak pernah terlambat untuk belajar hal baru', scores: zero },
    ],
  },
  {
    id: 'current_activity',
    step: 2,
    type: 'profile',
    category: 'Kegiatan Saat Ini',
    question: 'Apa yang sedang kamu lakukan saat ini?',
    subtitle: 'Ini membantu kami menyesuaikan rekomendasi dengan situasimu',
    options: [
      { id: 'kuliah', label: 'Sedang Kuliah', icon: '📖', description: 'Masih menempuh pendidikan di perguruan tinggi', scores: zero },
      { id: 'lulus_sma', label: 'Baru Lulus SMA/Sederajat', icon: '🎒', description: 'Sedang mencari jurusan atau kampus yang tepat', scores: zero },
      { id: 'bekerja', label: 'Sedang Bekerja', icon: '💻', description: 'Sudah bekerja dan ingin upgrade skill atau pindah karir', scores: zero },
      { id: 'cari_kerja', label: 'Sedang Mencari Kerja', icon: '🔍', description: 'Belum bekerja dan ingin meningkatkan daya saing', scores: zero },
      { id: 'wirausaha', label: 'Wirausaha / Freelance', icon: '🏢', description: 'Menjalankan bisnis sendiri dan ingin memanfaatkan data', scores: zero },
    ],
  },
  {
    id: 'school_origin',
    step: 3,
    type: 'profile',
    category: 'Asal Sekolah',
    question: 'Dari mana asal sekolah menengahmu?',
    subtitle: 'Semua latar belakang pendidikan bisa sukses di Data Science',
    options: [
      { id: 'sma', label: 'SMA', icon: '🏫', description: 'Sekolah Menengah Atas (IPA/IPS)', scores: zero },
      { id: 'smk', label: 'SMK', icon: '🔧', description: 'Sekolah Menengah Kejuruan', scores: zero },
      { id: 'ma', label: 'Madrasah Aliyah', icon: '🕌', description: 'Madrasah Aliyah / Tsanawiyah', scores: zero },
      { id: 'pesantren', label: 'Pesantren', icon: '📿', description: 'Pondok Pesantren Modern/Salaf', scores: zero },
      { id: 'pt', label: 'Perguruan Tinggi', icon: '🎓', description: 'Sudah pernah menempuh pendidikan tinggi', scores: zero },
    ],
  },
  {
    id: 'last_education',
    step: 4,
    type: 'profile',
    category: 'Pendidikan Terakhir',
    question: 'Apa pendidikan terakhir yang kamu selesaikan?',
    subtitle: 'Data Science terbuka untuk semua jenjang pendidikan',
    options: [
      { id: 'sma_sederajat', label: 'SMA / Sederajat', icon: '📜', description: 'Lulusan SMA, SMK, MA, atau sederajat', scores: zero },
      { id: 'd1_d3', label: 'D1 – D3 (Diploma)', icon: '📋', description: 'Lulusan program Diploma', scores: zero },
      { id: 's1', label: 'S1 (Sarjana)', icon: '🎓', description: 'Lulusan program Sarjana', scores: zero },
      { id: 's2', label: 'S2 (Magister)', icon: '🏅', description: 'Lulusan program Magister', scores: zero },
      { id: 's3', label: 'S3 (Doktor)', icon: '👨‍🔬', description: 'Lulusan program Doktoral', scores: zero },
    ],
  },
  {
    id: 'domicile',
    step: 5,
    type: 'profile',
    category: 'Domisili',
    question: 'Di mana kamu tinggal saat ini?',
    subtitle: 'Lokasi membantu kami memberikan informasi yang relevan',
    options: [
      { id: 'jabodetabek', label: 'Jabodetabek', icon: '🏙️', description: 'Jakarta, Bogor, Depok, Tangerang, Bekasi', scores: zero },
      { id: 'luar_jabodetabek', label: 'Luar Jabodetabek', icon: '🌏', description: 'Kota-kota lain di seluruh Indonesia', scores: zero },
    ],
  },
  {
    id: 'motivation',
    step: 6,
    type: 'profile',
    category: 'Motivasi',
    question: 'Apa motivasi utamamu tertarik dengan Data Science?',
    subtitle: 'Motivasi yang kuat adalah fondasi kesuksesan belajar',
    options: [
      { id: 'gaji', label: 'Peluang Gaji Tinggi', icon: '💰', description: 'Data Science termasuk bidang dengan gaji tertinggi di dunia', scores: zero },
      { id: 'passion', label: 'Passion di Teknologi & Data', icon: '❤️', description: 'Memang tertarik dan menikmati bekerja dengan data', scores: zero },
      { id: 'karir', label: 'Prospek Karir Cerah', icon: '📈', description: 'Permintaan tenaga kerja Data Science terus meningkat', scores: zero },
      { id: 'switch', label: 'Ingin Pindah Karir', icon: '🔄', description: 'Ingin beralih dari bidang saat ini ke bidang data', scores: zero },
      { id: 'bisnis', label: 'Mengembangkan Bisnis', icon: '🏢', description: 'Ingin memanfaatkan data untuk keputusan bisnis yang lebih baik', scores: zero },
    ],
  },
  {
    id: 'concern',
    step: 7,
    type: 'profile',
    category: 'Kekhawatiran',
    question: 'Apa kekhawatiran terbesarmu tentang belajar Data Science?',
    subtitle: 'Kami akan membantu menjawab kekhawatiranmu di hasil akhir',
    options: [
      { id: 'no_it', label: 'Tidak Punya Background IT', icon: '😰', description: 'Khawatir karena belum pernah belajar pemrograman', scores: zero },
      { id: 'math_hard', label: 'Matematika Terasa Sulit', icon: '🤯', description: 'Merasa kemampuan matematika belum cukup kuat', scores: zero },
      { id: 'cost', label: 'Biaya Pendidikan', icon: '💸', description: 'Khawatir tentang biaya kuliah dan investasi waktu', scores: zero },
      { id: 'job_prospect', label: 'Tidak Yakin Prospek Kerja', icon: '🤔', description: 'Belum yakin apakah mudah mendapat kerja setelah lulus', scores: zero },
      { id: 'no_concern', label: 'Tidak Ada Kekhawatiran', icon: '😊', description: 'Sudah yakin dan siap memulai perjalanan', scores: zero },
    ],
  },

  // ===================== PENILAIAN TRACK (8-13) =====================
  {
    id: 'career_goal',
    step: 8,
    type: 'scoring',
    category: 'Tujuan Karir',
    question: 'Apa yang ingin kamu capai dengan Data Science?',
    subtitle: 'Pilih arah karir yang paling menarik buat kamu',
    options: [
      { id: 'build_ai', label: 'Membangun Model AI', icon: '🤖', description: 'Membuat sistem cerdas yang dapat belajar dan memprediksi', scores: { ai_ml: 3, data_engineering: 0, business_intelligence: 0 } },
      { id: 'analyze_data', label: 'Menganalisis Data', icon: '📊', description: 'Mengekstrak wawasan dan pola dari kumpulan data kompleks', scores: { ai_ml: 1, data_engineering: 0, business_intelligence: 2 } },
      { id: 'create_dashboards', label: 'Membuat Dashboard Bisnis', icon: '📈', description: 'Memvisualisasikan data untuk mendukung keputusan bisnis', scores: { ai_ml: 0, data_engineering: 0, business_intelligence: 3 } },
      { id: 'build_pipelines', label: 'Membangun Data Pipeline', icon: '⚙️', description: 'Merancang infrastruktur data yang skalabel dan efisien', scores: { ai_ml: 0, data_engineering: 3, business_intelligence: 0 } },
    ],
  },
  {
    id: 'background',
    step: 9,
    type: 'scoring',
    category: 'Pengetahuan Dasar',
    question: 'Bagaimana level kamu saat ini di bidang pemrograman atau data?',
    subtitle: 'Jujurlah — ini membantu kami menentukan titik awal yang tepat',
    options: [
      { id: 'beginner', label: 'Pemula', icon: '🌱', description: 'Baru mengenal konsep pemrograman dan data', scores: { ai_ml: 0, data_engineering: 0, business_intelligence: 1 } },
      { id: 'intermediate', label: 'Menengah', icon: '🚀', description: 'Sudah nyaman dengan coding dasar dan analisis data', scores: { ai_ml: 1, data_engineering: 1, business_intelligence: 1 } },
      { id: 'advanced', label: 'Mahir', icon: '💎', description: 'Berpengalaman dengan algoritma, database, atau analitik', scores: { ai_ml: 2, data_engineering: 2, business_intelligence: 1 } },
    ],
  },
  {
    id: 'math_ability',
    step: 10,
    type: 'scoring',
    category: 'Matematika & Statistik',
    question: 'Seberapa nyaman kamu dengan matematika dan statistik?',
    subtitle: 'Ini menentukan kedalaman teknis yang paling cocok untukmu',
    options: [
      { id: 'low', label: 'Masih Belajar', icon: '📐', description: 'Aljabar dasar dan statistik deskriptif', scores: { ai_ml: 0, data_engineering: 1, business_intelligence: 2 } },
      { id: 'medium', label: 'Cukup Nyaman', icon: '📏', description: 'Aljabar linear, probabilitas, dan statistik inferensial', scores: { ai_ml: 1, data_engineering: 1, business_intelligence: 1 } },
      { id: 'high', label: 'Sangat Percaya Diri', icon: '🧮', description: 'Kalkulus, optimasi, dan pemodelan statistik', scores: { ai_ml: 3, data_engineering: 1, business_intelligence: 0 } },
    ],
  },
  {
    id: 'interest_area',
    step: 11,
    type: 'scoring',
    category: 'Preferensi Keahlian',
    question: 'Aktivitas mana yang paling membuatmu bersemangat?',
    subtitle: 'Pilih yang bisa membuatmu menghabiskan waktu berjam-jam',
    options: [
      { id: 'ml_modeling', label: 'Machine Learning Modeling', icon: '🧠', description: 'Melatih model, tuning hyperparameter, mengevaluasi akurasi', scores: { ai_ml: 3, data_engineering: 0, business_intelligence: 0 } },
      { id: 'data_cleaning', label: 'Data Cleaning & Preprocessing', icon: '🧹', description: 'Mengolah data mentah menjadi format yang bersih dan siap pakai', scores: { ai_ml: 1, data_engineering: 2, business_intelligence: 1 } },
      { id: 'data_viz', label: 'Data Visualization', icon: '🎨', description: 'Membuat grafik, chart, dan dashboard interaktif', scores: { ai_ml: 0, data_engineering: 0, business_intelligence: 3 } },
      { id: 'backend_dev', label: 'System & Backend Development', icon: '🔧', description: 'Membangun API, database, dan sistem terdistribusi', scores: { ai_ml: 0, data_engineering: 3, business_intelligence: 0 } },
    ],
  },
  {
    id: 'problem_type',
    step: 12,
    type: 'scoring',
    category: 'Orientasi Masalah',
    question: 'Jenis masalah apa yang ingin kamu selesaikan?',
    subtitle: 'Ini mengungkap dampak nyata yang ingin kamu berikan',
    options: [
      { id: 'prediction', label: 'Prediksi & Peramalan', icon: '🔮', description: 'Memprediksi tren masa depan, perilaku pelanggan, atau hasil', scores: { ai_ml: 3, data_engineering: 0, business_intelligence: 1 } },
      { id: 'business_insights', label: 'Wawasan Bisnis', icon: '💡', description: 'Membantu perusahaan membuat keputusan strategis berbasis data', scores: { ai_ml: 0, data_engineering: 0, business_intelligence: 3 } },
      { id: 'big_data', label: 'Big Data Processing', icon: '🗄️', description: 'Menangani dataset masif dengan komputasi terdistribusi', scores: { ai_ml: 0, data_engineering: 3, business_intelligence: 0 } },
      { id: 'automation', label: 'Sistem Otomasi', icon: '⚡', description: 'Mengotomasi alur kerja data dan proses cerdas', scores: { ai_ml: 1, data_engineering: 2, business_intelligence: 0 } },
    ],
  },
  {
    id: 'learning_style',
    step: 13,
    type: 'scoring',
    category: 'Gaya Belajar',
    question: 'Bagaimana cara belajar yang kamu sukai?',
    subtitle: 'Kami akan menyesuaikan roadmap sesuai gaya belajarmu',
    options: [
      { id: 'hands_on', label: 'Proyek Langsung', icon: '🛠️', description: 'Belajar dengan membangun proyek nyata dari awal', scores: { ai_ml: 1, data_engineering: 2, business_intelligence: 1 } },
      { id: 'theory_first', label: 'Teori Terlebih Dahulu', icon: '📚', description: 'Memahami konsep secara mendalam sebelum menerapkannya', scores: { ai_ml: 2, data_engineering: 1, business_intelligence: 0 } },
      { id: 'case_studies', label: 'Studi Kasus', icon: '🔍', description: 'Belajar dari masalah bisnis nyata dan solusinya', scores: { ai_ml: 0, data_engineering: 0, business_intelligence: 2 } },
    ],
  },
];

export const profileQuestions = questions.filter((q) => q.type === 'profile');
export const scoringQuestions = questions.filter((q) => q.type === 'scoring');
