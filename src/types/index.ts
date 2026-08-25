export type SubjectId = 
  | 'especifica' 
  | 'portugues' 
  | 'matematica' 
  | 'tecnologia' 
  | 'gerais';

export type OptionLetter = 'A' | 'B' | 'C' | 'D' | 'E';

export type Difficulty = 'Fácil' | 'Médio' | 'Difícil';

export interface QuestionOption {
  id: OptionLetter;
  text: string;
}

export interface Question {
  id: number;
  subject: SubjectId;
  topic: string;
  statement: string;
  options: QuestionOption[];
  correctAnswer: OptionLetter;
  explanation: string;
  difficulty: Difficulty;
  year: number;
  banca: string;
}

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  color: string;
  totalQuestions: number;
  topics: string[];
}

export type ViewState = 
  | 'dashboard' 
  | 'simulado' 
  | 'questoes' 
  | 'caderno_erros' 
  | 'favoritas'
  | 'estatisticas' 
  | 'impressao' 
  | 'edital';

export interface SimuladoConfig {
  mode: 'prova' | 'estudo';
  subject: SubjectId | 'all';
  questionCount: number;
  timeLimitMinutes: number | null;
  shuffleQuestions: boolean;
  filterDifficulties: Difficulty[];
  topic?: string;
}

export interface SimuladoState {
  config: SimuladoConfig;
  questions: Question[];
  currentIndex: number;
  userAnswers: Record<number, OptionLetter>;
  flaggedQuestions: number[];
  startTime: number;
  timeRemainingSeconds: number;
  isFinished: boolean;
}

export interface SimuladoHistoryItem {
  id: string;
  date: string;
  subject: SubjectId | 'all';
  mode: 'prova' | 'estudo';
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  scorePercentage: number;
  timeSpentSeconds: number;
  bySubject: Record<SubjectId, { total: number; correct: number; wrong: number }>;
}

export interface UserStats {
  totalAnswered: number;
  totalCorrect: number;
  totalWrong: number;
  bySubject: Record<SubjectId, { total: number; correct: number; wrong: number }>;
  byDifficulty: Record<Difficulty, { total: number; correct: number; wrong: number }>;
  recentSimulados: SimuladoHistoryItem[];
  wrongQuestionIds: number[];
  favoriteQuestionIds: number[];
}
