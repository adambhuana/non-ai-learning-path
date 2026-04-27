// Mesin skor berbasis aturan — tanpa AI, murni logika

import { Track, ScoreMap, questions, scoringQuestions, profileQuestions } from './questions';

export interface UserAnswers {
  [questionId: string]: string;
}

export interface TrackScore {
  track: Track;
  score: number;
  percentage: number;
  label: string;
}

export interface ProfileData {
  usia: string;
  kegiatan: string;
  asalSekolah: string;
  pendidikanTerakhir: string;
  domisili: string;
  motivasi: string;
  kekhawatiran: string;
}

/**
 * Mengekstrak data profil dari jawaban pengguna.
 */
export function extractProfile(answers: UserAnswers): ProfileData {
  const findLabel = (qId: string, optId: string) => {
    const q = profileQuestions.find((q) => q.id === qId);
    return q?.options.find((o) => o.id === optId)?.label || '—';
  };

  return {
    usia: findLabel('age_range', answers['age_range']),
    kegiatan: findLabel('current_activity', answers['current_activity']),
    asalSekolah: findLabel('school_origin', answers['school_origin']),
    pendidikanTerakhir: findLabel('last_education', answers['last_education']),
    domisili: findLabel('domicile', answers['domicile']),
    motivasi: findLabel('motivation', answers['motivation']),
    kekhawatiran: findLabel('concern', answers['concern']),
  };
}

/**
 * Menghitung skor untuk setiap track berdasarkan jawaban scoring.
 */
export function calculateScores(answers: UserAnswers): TrackScore[] {
  const totals: ScoreMap = { ai_ml: 0, data_engineering: 0, business_intelligence: 0 };

  for (const question of scoringQuestions) {
    const selectedOptionId = answers[question.id];
    if (!selectedOptionId) continue;
    const selectedOption = question.options.find((o) => o.id === selectedOptionId);
    if (!selectedOption) continue;
    totals.ai_ml += selectedOption.scores.ai_ml;
    totals.data_engineering += selectedOption.scores.data_engineering;
    totals.business_intelligence += selectedOption.scores.business_intelligence;
  }

  const sumAll = totals.ai_ml + totals.data_engineering + totals.business_intelligence || 1;

  const results: TrackScore[] = [
    { track: 'ai_ml', score: totals.ai_ml, percentage: Math.round((totals.ai_ml / sumAll) * 100), label: 'AI & Machine Learning' },
    { track: 'data_engineering', score: totals.data_engineering, percentage: Math.round((totals.data_engineering / sumAll) * 100), label: 'Data Engineering' },
    { track: 'business_intelligence', score: totals.business_intelligence, percentage: Math.round((totals.business_intelligence / sumAll) * 100), label: 'Business Intelligence' },
  ];

  results.sort((a, b) => b.score - a.score);
  return results;
}

/**
 * Mendapatkan track yang direkomendasikan (skor tertinggi).
 */
export function getRecommendedTrack(answers: UserAnswers): Track {
  const scores = calculateScores(answers);
  return scores[0].track;
}
