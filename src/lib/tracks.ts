// Pemetaan kurikulum untuk setiap track Data Science

import { Track } from './questions';

export interface Roadmap {
  step: number;
  title: string;
  description: string;
  semester: string;
}

export interface TrackInfo {
  id: Track;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  gradient: string;
  color: string;
  courses: string[];
  tools: { name: string; icon: string }[];
  skills: string[];
  roadmap: Roadmap[];
  careerPaths: string[];
}

export const trackData: Record<Track, TrackInfo> = {
  ai_ml: {
    id: 'ai_ml',
    name: 'AI & Machine Learning',
    tagline: 'Bangun sistem cerdas yang belajar dan memprediksi',
    description:
      'Selami dunia kecerdasan buatan dan machine learning. Kamu akan menguasai algoritma, neural network, dan teknik pemodelan tingkat lanjut untuk membangun sistem yang dapat belajar dari data dan membuat keputusan cerdas.',
    icon: '🤖',
    gradient: 'from-violet-500 to-purple-600',
    color: '#8b5cf6',
    courses: [
      'Introduction to Machine Learning',
      'Deep Learning & Neural Networks',
      'Natural Language Processing (NLP)',
      'Computer Vision',
      'Reinforcement Learning',
      'Statistical Learning Theory',
      'AI Ethics & Responsible AI',
      'MLOps & Model Deployment',
    ],
    tools: [
      { name: 'Python', icon: '🐍' },
      { name: 'TensorFlow', icon: '🔶' },
      { name: 'PyTorch', icon: '🔥' },
      { name: 'Scikit-learn', icon: '📊' },
      { name: 'Jupyter', icon: '📓' },
      { name: 'Hugging Face', icon: '🤗' },
    ],
    skills: [
      'Pemodelan Statistik',
      'Analitik Prediktif',
      'Desain Neural Network',
      'Feature Engineering',
      'Optimasi Model',
      'Hyperparameter Tuning',
    ],
    roadmap: [
      {
        step: 1,
        title: 'Fondasi',
        description: 'Python, Aljabar Linear, Statistik & Probabilitas',
        semester: 'Semester 1-2',
      },
      {
        step: 2,
        title: 'ML Inti',
        description: 'Supervised & Unsupervised Learning, Feature Engineering',
        semester: 'Semester 3-4',
      },
      {
        step: 3,
        title: 'Deep Learning',
        description: 'Neural Networks, CNNs, RNNs, Transformers',
        semester: 'Semester 5',
      },
      {
        step: 4,
        title: 'Spesialisasi',
        description: 'NLP, Computer Vision, atau Reinforcement Learning',
        semester: 'Semester 6-7',
      },
      {
        step: 5,
        title: 'Proyek Akhir',
        description: 'Proyek ML end-to-end dengan deployment',
        semester: 'Semester 8',
      },
    ],
    careerPaths: [
      'ML Engineer',
      'AI Research Scientist',
      'Data Scientist',
      'NLP Engineer',
      'Computer Vision Engineer',
    ],
  },
  data_engineering: {
    id: 'data_engineering',
    name: 'Data Engineering',
    tagline: 'Rancang infrastruktur data yang skalabel',
    description:
      'Jadilah arsitek sistem data. Kamu akan belajar membangun pipeline data yang handal, mengelola database berskala besar, dan menciptakan infrastruktur yang menggerakkan organisasi berbasis data.',
    icon: '⚙️',
    gradient: 'from-cyan-500 to-blue-600',
    color: '#06b6d4',
    courses: [
      'Database Design & SQL',
      'Data Pipeline Architecture',
      'Big Data Technologies',
      'ETL/ELT Processes',
      'Cloud Data Platforms',
      'Data Warehousing',
      'Stream Processing',
      'Data Governance & Quality',
    ],
    tools: [
      { name: 'Apache Spark', icon: '⚡' },
      { name: 'Apache Airflow', icon: '🌊' },
      { name: 'SQL & PostgreSQL', icon: '🗃️' },
      { name: 'Apache Kafka', icon: '📨' },
      { name: 'Docker', icon: '🐳' },
      { name: 'AWS/GCP', icon: '☁️' },
    ],
    skills: [
      'Desain Data Pipeline',
      'Sistem Terdistribusi',
      'Optimasi Database',
      'Arsitektur Cloud',
      'Pemodelan Data',
      'Performance Tuning',
    ],
    roadmap: [
      {
        step: 1,
        title: 'Fondasi',
        description: 'SQL, Python, Struktur Data & Linux',
        semester: 'Semester 1-2',
      },
      {
        step: 2,
        title: 'Sistem Data',
        description: 'Database Design, Data Warehousing, Dasar ETL',
        semester: 'Semester 3-4',
      },
      {
        step: 3,
        title: 'Big Data',
        description: 'Spark, Hadoop, Distributed Computing',
        semester: 'Semester 5',
      },
      {
        step: 4,
        title: 'Cloud & Streaming',
        description: 'Cloud Platforms, Kafka, Pemrosesan Real-time',
        semester: 'Semester 6-7',
      },
      {
        step: 5,
        title: 'Proyek Akhir',
        description: 'Platform data end-to-end dengan monitoring',
        semester: 'Semester 8',
      },
    ],
    careerPaths: [
      'Data Engineer',
      'Platform Engineer',
      'Big Data Architect',
      'Cloud Data Engineer',
      'DevOps/DataOps Engineer',
    ],
  },
  business_intelligence: {
    id: 'business_intelligence',
    name: 'Business Intelligence',
    tagline: 'Ubah data menjadi keputusan bisnis',
    description:
      'Jembatani kesenjangan antara data dan strategi bisnis. Kamu akan menguasai visualisasi data, pelaporan, dan pemikiran analitis untuk membantu organisasi membuat keputusan yang lebih cerdas dan berbasis data.',
    icon: '📈',
    gradient: 'from-emerald-500 to-teal-600',
    color: '#10b981',
    courses: [
      'Data Visualization Principles',
      'Business Analytics',
      'BI Tools & Platforms',
      'Dashboard Design',
      'Data Storytelling',
      'Statistical Analysis for Business',
      'Reporting & KPI Management',
      'Data-Driven Decision Making',
    ],
    tools: [
      { name: 'Tableau', icon: '📊' },
      { name: 'Power BI', icon: '📈' },
      { name: 'Looker', icon: '🔍' },
      { name: 'Excel Advanced', icon: '📗' },
      { name: 'SQL', icon: '🗃️' },
      { name: 'Google Analytics', icon: '📉' },
    ],
    skills: [
      'Pembuatan Dashboard',
      'Data Storytelling',
      'Penentuan KPI',
      'Pelaporan Bisnis',
      'Komunikasi Stakeholder',
      'Analisis Strategis',
    ],
    roadmap: [
      {
        step: 1,
        title: 'Fondasi',
        description: 'Statistik, SQL, Spreadsheet & Dasar Bisnis',
        semester: 'Semester 1-2',
      },
      {
        step: 2,
        title: 'Analitik',
        description: 'Business Analytics, Data Cleaning & Eksplorasi',
        semester: 'Semester 3-4',
      },
      {
        step: 3,
        title: 'Visualisasi',
        description: 'Tableau, Power BI, Dashboard Design',
        semester: 'Semester 5',
      },
      {
        step: 4,
        title: 'Strategi',
        description: 'Data Storytelling, Manajemen KPI, Pelaporan',
        semester: 'Semester 6-7',
      },
      {
        step: 5,
        title: 'Proyek Akhir',
        description: 'Solusi BI lengkap untuk studi kasus bisnis nyata',
        semester: 'Semester 8',
      },
    ],
    careerPaths: [
      'BI Analyst',
      'Data Analyst',
      'Business Analyst',
      'Analytics Manager',
      'Data Visualization Specialist',
    ],
  },
};
