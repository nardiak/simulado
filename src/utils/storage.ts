import type { UserStats, SimuladoHistoryItem } from '../types';

const STORAGE_KEYS = {
  STATS: 'simulado_fafipa_stats_v1',
  HISTORY: 'simulado_fafipa_history_v1',
  FAVORITES: 'simulado_fafipa_favorites_v1',
  NOTES: 'simulado_fafipa_notes_v1',
  WRONG_ANSWERS: 'simulado_fafipa_wrong_answers_v1',
  THEME: 'simulado_fafipa_theme_v1',
  FONT_SIZE: 'simulado_fafipa_font_size_v1'
};

export const defaultStats: UserStats = {
  totalAnswered: 0,
  totalCorrect: 0,
  totalWrong: 0,
  bySubject: {
    especifica: { total: 0, correct: 0, wrong: 0 },
    portugues: { total: 0, correct: 0, wrong: 0 },
    matematica: { total: 0, correct: 0, wrong: 0 },
    tecnologia: { total: 0, correct: 0, wrong: 0 },
    gerais: { total: 0, correct: 0, wrong: 0 }
  },
  byDifficulty: {
    Fácil: { total: 0, correct: 0, wrong: 0 },
    Médio: { total: 0, correct: 0, wrong: 0 },
    Difícil: { total: 0, correct: 0, wrong: 0 }
  },
  recentSimulados: [],
  wrongQuestionIds: [],
  favoriteQuestionIds: []
};

export function loadUserStats(): UserStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STATS);
    if (!raw) return defaultStats;
    const parsed = JSON.parse(raw);
    return { ...defaultStats, ...parsed };
  } catch (e) {
    console.error('Error loading stats', e);
    return defaultStats;
  }
}

export function saveUserStats(stats: UserStats): void {
  try {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
  } catch (e) {
    console.error('Error saving stats', e);
  }
}

export function loadFavorites(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FAVORITES);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function toggleFavorite(questionId: number): number[] {
  const current = loadFavorites();
  const index = current.indexOf(questionId);
  let updated: number[];
  if (index >= 0) {
    updated = current.filter(id => id !== questionId);
  } else {
    updated = [...current, questionId];
  }
  localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(updated));
  return updated;
}

export function loadWrongAnswers(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.WRONG_ANSWERS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addWrongAnswer(questionId: number): void {
  const current = loadWrongAnswers();
  if (!current.includes(questionId)) {
    current.push(questionId);
    localStorage.setItem(STORAGE_KEYS.WRONG_ANSWERS, JSON.stringify(current));
  }
}

export function removeWrongAnswer(questionId: number): void {
  const current = loadWrongAnswers();
  const updated = current.filter(id => id !== questionId);
  localStorage.setItem(STORAGE_KEYS.WRONG_ANSWERS, JSON.stringify(updated));
}

export function loadNotes(): Record<number, string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTES);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveNote(questionId: number, note: string): void {
  const current = loadNotes();
  if (note.trim()) {
    current[questionId] = note;
  } else {
    delete current[questionId];
  }
  localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(current));
}

export function loadHistory(): SimuladoHistoryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addHistoryItem(item: SimuladoHistoryItem): void {
  const current = loadHistory();
  const updated = [item, ...current].slice(0, 50); // Keep last 50
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
}

export function resetAllData(): void {
  localStorage.removeItem(STORAGE_KEYS.STATS);
  localStorage.removeItem(STORAGE_KEYS.HISTORY);
  localStorage.removeItem(STORAGE_KEYS.FAVORITES);
  localStorage.removeItem(STORAGE_KEYS.NOTES);
  localStorage.removeItem(STORAGE_KEYS.WRONG_ANSWERS);
}
