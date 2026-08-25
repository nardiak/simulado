import type { Question, SubjectId, SimuladoConfig } from '../types';
import { ESPECIFICA_QUESTIONS } from './especifica';
import { PORTUGUES_QUESTIONS } from './portugues';
import { MATEMATICA_QUESTIONS } from './matematica';
import { TECNOLOGIA_QUESTIONS } from './tecnologia';
import { GERAIS_QUESTIONS } from './gerais';

export const ALL_QUESTIONS: Question[] = [
  ...ESPECIFICA_QUESTIONS,
  ...PORTUGUES_QUESTIONS,
  ...MATEMATICA_QUESTIONS,
  ...TECNOLOGIA_QUESTIONS,
  ...GERAIS_QUESTIONS
];

export function getQuestionsBySubject(subjectId: SubjectId): Question[] {
  return ALL_QUESTIONS.filter(q => q.subject === subjectId);
}

export function getQuestionById(id: number): Question | undefined {
  return ALL_QUESTIONS.find(q => q.id === id);
}

export function getTopicsForSubject(subjectId: SubjectId): string[] {
  const subjectQuestions = getQuestionsBySubject(subjectId);
  const topicSet = new Set<string>();
  subjectQuestions.forEach(q => topicSet.add(q.topic));
  return Array.from(topicSet);
}

export function getSubjectStats() {
  return {
    especifica: ESPECIFICA_QUESTIONS.length,
    portugues: PORTUGUES_QUESTIONS.length,
    matematica: MATEMATICA_QUESTIONS.length,
    tecnologia: TECNOLOGIA_QUESTIONS.length,
    gerais: GERAIS_QUESTIONS.length,
    total: ALL_QUESTIONS.length
  };
}

function shuffleArray<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateSimuladoQuestions(config: SimuladoConfig): Question[] {
  let selectedQuestions: Question[] = [];

  if (config.subject === 'all') {
    // Prova Completa / Simulado Oficial FAFIPA
    const ratio = {
      especifica: 0.30,
      portugues: 0.20,
      matematica: 0.20,
      tecnologia: 0.15,
      gerais: 0.15
    };

    const countEsp = Math.round(config.questionCount * ratio.especifica);
    const countPort = Math.round(config.questionCount * ratio.portugues);
    const countMat = Math.round(config.questionCount * ratio.matematica);
    const countTec = Math.round(config.questionCount * ratio.tecnologia);
    const countGer = config.questionCount - (countEsp + countPort + countMat + countTec);

    const poolEsp = config.filterDifficulties && config.filterDifficulties.length > 0 
      ? ESPECIFICA_QUESTIONS.filter(q => config.filterDifficulties.includes(q.difficulty))
      : ESPECIFICA_QUESTIONS;
    const poolPort = config.filterDifficulties && config.filterDifficulties.length > 0 
      ? PORTUGUES_QUESTIONS.filter(q => config.filterDifficulties.includes(q.difficulty))
      : PORTUGUES_QUESTIONS;
    const poolMat = config.filterDifficulties && config.filterDifficulties.length > 0 
      ? MATEMATICA_QUESTIONS.filter(q => config.filterDifficulties.includes(q.difficulty))
      : MATEMATICA_QUESTIONS;
    const poolTec = config.filterDifficulties && config.filterDifficulties.length > 0 
      ? TECNOLOGIA_QUESTIONS.filter(q => config.filterDifficulties.includes(q.difficulty))
      : TECNOLOGIA_QUESTIONS;
    const poolGer = config.filterDifficulties && config.filterDifficulties.length > 0 
      ? GERAIS_QUESTIONS.filter(q => config.filterDifficulties.includes(q.difficulty))
      : GERAIS_QUESTIONS;

    selectedQuestions = [
      ...shuffleArray(poolPort).slice(0, countPort),
      ...shuffleArray(poolMat).slice(0, countMat),
      ...shuffleArray(poolTec).slice(0, countTec),
      ...shuffleArray(poolGer).slice(0, countGer),
      ...shuffleArray(poolEsp).slice(0, countEsp)
    ];
  } else {
    // Matéria específica
    let pool = getQuestionsBySubject(config.subject);
    if (config.topic) {
      pool = pool.filter(q => q.topic === config.topic);
    }
    if (config.filterDifficulties && config.filterDifficulties.length > 0) {
      pool = pool.filter(q => config.filterDifficulties.includes(q.difficulty));
    }
    selectedQuestions = shuffleArray(pool).slice(0, Math.min(config.questionCount, pool.length));
  }

  if (config.shuffleQuestions) {
    selectedQuestions = shuffleArray(selectedQuestions);
  }

  return selectedQuestions;
}
