import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import type { 
  Question, 
  SubjectId, 
  SimuladoConfig, 
  SimuladoState, 
  SimuladoHistoryItem, 
  OptionLetter 
} from '../types';
import { SUBJECTS } from '../data/subjects';
import { generateSimuladoQuestions } from '../data/questions';
import { 
  toggleFavorite, 
  loadFavorites, 
  addWrongAnswer, 
  removeWrongAnswer, 
  loadNotes, 
  saveNote 
} from '../utils/storage';
import { 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Flag, 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  Award, 
  RotateCcw, 
  BookOpen, 
  Sparkles, 
  Play, 
  Sliders, 
  ArrowLeft,
  FileEdit,
  Save,
  Grid
} from 'lucide-react';

interface SimuladoViewProps {
  initialConfig?: SimuladoConfig | null;
  onFinishSimulado: (historyItem: SimuladoHistoryItem, correctQuestions: number[], wrongQuestions: number[]) => void;
  onBackToDashboard: () => void;
  fontSize: 'normal' | 'large' | 'xlarge';
}

export const SimuladoView: React.FC<SimuladoViewProps> = ({
  initialConfig,
  onFinishSimulado,
  onBackToDashboard,
  fontSize
}) => {
  // Config state (if not passed as prop)
  const [config, setConfig] = useState<SimuladoConfig>(
    initialConfig || {
      mode: 'prova',
      subject: 'all',
      questionCount: 50,
      timeLimitMinutes: 240,
      shuffleQuestions: true,
      filterDifficulties: []
    }
  );

  // Simulado Runtime State
  const [examState, setExamState] = useState<SimuladoState | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [resultItem, setResultItem] = useState<SimuladoHistoryItem | null>(null);
  const [showAnswerDrawer, setShowAnswerDrawer] = useState(false);
  const [resultFilter, setResultFilter] = useState<'all' | 'correct' | 'wrong' | 'flagged'>('all');
  const [favorites, setFavorites] = useState<number[]>(loadFavorites());
  const [notes, setNotes] = useState<Record<number, string>>(loadNotes());
  const [editingNote, setEditingNote] = useState<string>('');
  const [showNoteEditor, setShowNoteEditor] = useState<boolean>(false);

  // Start exam function
  const startExam = (cfg: SimuladoConfig) => {
    const questions = generateSimuladoQuestions(cfg);
    if (questions.length === 0) {
      alert('Nenhuma questão encontrada com os filtros selecionados.');
      return;
    }

    const totalSeconds = cfg.timeLimitMinutes ? cfg.timeLimitMinutes * 60 : 0;

    const newState: SimuladoState = {
      config: cfg,
      questions,
      currentIndex: 0,
      userAnswers: {},
      flaggedQuestions: [],
      startTime: Date.now(),
      timeRemainingSeconds: totalSeconds,
      isFinished: false
    };

    setExamState(newState);
    setIsFinished(false);
    setResultItem(null);
  };

  // Auto-start if initialConfig is provided
  useEffect(() => {
    if (initialConfig && !examState) {
      startExam(initialConfig);
    }
  }, [initialConfig]);

  // Timer effect
  useEffect(() => {
    if (!examState || isFinished || examState.config.timeLimitMinutes === null) return;

    const timer = setInterval(() => {
      setExamState(prev => {
        if (!prev) return null;
        if (prev.timeRemainingSeconds <= 1) {
          clearInterval(timer);
          finishExam(prev);
          return { ...prev, timeRemainingSeconds: 0 };
        }
        return { ...prev, timeRemainingSeconds: prev.timeRemainingSeconds - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [examState?.isFinished, isFinished]);

  // Format seconds to HH:MM:SS
  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) {
      return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Keyboard navigation and shortcuts (1-5 / A-E, Left/Right)
  useEffect(() => {
    if (!examState || isFinished) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in a textarea
      if ((e.target as HTMLElement).tagName === 'TEXTAREA' || (e.target as HTMLElement).tagName === 'INPUT') {
        return;
      }

      const q = examState.questions[examState.currentIndex];
      if (!q) return;

      const key = e.key.toUpperCase();
      if (['A', 'B', 'C', 'D', 'E'].includes(key)) {
        handleSelectAnswer(q.id, key as OptionLetter);
      } else if (key === '1') handleSelectAnswer(q.id, 'A');
      else if (key === '2') handleSelectAnswer(q.id, 'B');
      else if (key === '3') handleSelectAnswer(q.id, 'C');
      else if (key === '4') handleSelectAnswer(q.id, 'D');
      else if (key === '5') handleSelectAnswer(q.id, 'E');
      else if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        goToNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        goToPrev();
      } else if (key === 'F') {
        handleToggleFlag(q.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [examState?.currentIndex, isFinished, examState?.questions]);

  // Handlers
  const handleSelectAnswer = (questionId: number, letter: OptionLetter) => {
    if (!examState || isFinished) return;

    setExamState(prev => {
      if (!prev) return null;
      return {
        ...prev,
        userAnswers: {
          ...prev.userAnswers,
          [questionId]: letter
        }
      };
    });
  };

  const handleToggleFlag = (questionId: number) => {
    if (!examState) return;
    setExamState(prev => {
      if (!prev) return null;
      const flagged = prev.flaggedQuestions.includes(questionId)
        ? prev.flaggedQuestions.filter(id => id !== questionId)
        : [...prev.flaggedQuestions, questionId];
      return { ...prev, flaggedQuestions: flagged };
    });
  };

  const handleToggleFavorite = (questionId: number) => {
    const updated = toggleFavorite(questionId);
    setFavorites(updated);
  };

  const handleSaveNote = (questionId: number) => {
    saveNote(questionId, editingNote);
    setNotes(loadNotes());
    setShowNoteEditor(false);
  };

  const goToNext = () => {
    if (!examState) return;
    if (examState.currentIndex < examState.questions.length - 1) {
      setExamState(prev => prev ? { ...prev, currentIndex: prev.currentIndex + 1 } : null);
      setShowNoteEditor(false);
    }
  };

  const goToPrev = () => {
    if (!examState) return;
    if (examState.currentIndex > 0) {
      setExamState(prev => prev ? { ...prev, currentIndex: prev.currentIndex - 1 } : null);
      setShowNoteEditor(false);
    }
  };

  const jumpToQuestion = (index: number) => {
    if (!examState) return;
    setExamState(prev => prev ? { ...prev, currentIndex: index } : null);
    setShowAnswerDrawer(false);
    setShowNoteEditor(false);
  };

  // Finish exam
  const finishExam = (stateToFinish = examState) => {
    if (!stateToFinish) return;

    const timeSpentSeconds = stateToFinish.config.timeLimitMinutes
      ? stateToFinish.config.timeLimitMinutes * 60 - stateToFinish.timeRemainingSeconds
      : Math.floor((Date.now() - stateToFinish.startTime) / 1000);

    let correctCount = 0;
    const correctIds: number[] = [];
    const wrongIds: number[] = [];
    const bySubjectMap: Record<SubjectId, { total: number; correct: number; wrong: number }> = {
      especifica: { total: 0, correct: 0, wrong: 0 },
      portugues: { total: 0, correct: 0, wrong: 0 },
      matematica: { total: 0, correct: 0, wrong: 0 },
      tecnologia: { total: 0, correct: 0, wrong: 0 },
      gerais: { total: 0, correct: 0, wrong: 0 }
    };

    stateToFinish.questions.forEach((q: Question) => {
      const userAns = stateToFinish.userAnswers[q.id];
      const isCorrect = userAns === q.correctAnswer;

      bySubjectMap[q.subject].total += 1;

      if (isCorrect) {
        correctCount += 1;
        correctIds.push(q.id);
        bySubjectMap[q.subject].correct += 1;
        removeWrongAnswer(q.id);
      } else {
        wrongIds.push(q.id);
        bySubjectMap[q.subject].wrong += 1;
        if (userAns) {
          addWrongAnswer(q.id);
        }
      }
    });

    const scorePercentage = Math.round((correctCount / stateToFinish.questions.length) * 100);

    const historyItem: SimuladoHistoryItem = {
      id: `sim_${Date.now()}`,
      date: new Date().toISOString(),
      subject: stateToFinish.config.subject,
      mode: stateToFinish.config.mode,
      totalQuestions: stateToFinish.questions.length,
      correctAnswers: correctCount,
      wrongAnswers: stateToFinish.questions.length - correctCount,
      scorePercentage,
      timeSpentSeconds,
      bySubject: bySubjectMap
    };

    setResultItem(historyItem);
    setIsFinished(true);

    onFinishSimulado(historyItem, correctIds, wrongIds);

    // Fire Confetti if passed (> 70%)
    if (scorePercentage >= 70) {
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        console.log('Confetti error', e);
      }
    }
  };

  const handleRetakeWrongOnly = () => {
    if (!examState || !resultItem) return;
    const wrongQuestions = examState.questions.filter(
      (q: Question) => examState.userAnswers[q.id] !== q.correctAnswer
    );

    if (wrongQuestions.length === 0) {
      alert('Parabéns! Você acertou todas as questões deste simulado!');
      return;
    }

    const newState: SimuladoState = {
      config: {
        ...examState.config,
        questionCount: wrongQuestions.length,
        timeLimitMinutes: null,
        mode: 'estudo'
      },
      questions: wrongQuestions,
      currentIndex: 0,
      userAnswers: {},
      flaggedQuestions: [],
      startTime: Date.now(),
      timeRemainingSeconds: 0,
      isFinished: false
    };

    setExamState(newState);
    setIsFinished(false);
    setResultItem(null);
  };

  // Font size classes
  const fontSizes = {
    normal: { statement: 'text-sm sm:text-base', option: 'text-xs sm:text-sm' },
    large: { statement: 'text-base sm:text-lg', option: 'text-sm sm:text-base' },
    xlarge: { statement: 'text-lg sm:text-xl', option: 'text-base sm:text-lg' }
  }[fontSize];

  // -------------------------------------------------------------
  // RENDER 1: Configurator Screen (Before starting)
  // -------------------------------------------------------------
  if (!examState) {
    return (
      <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn pb-12">
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-700/60">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Sliders className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Configurar Novo Simulado FAFIPA
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Personalize as matérias, o tempo e o modo de resolução da sua prova.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Subject Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                1. Disciplina / Abrangência
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfig(prev => ({ ...prev, subject: 'all' }))}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all ${
                    config.subject === 'all'
                      ? 'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 font-semibold shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                  }`}
                >
                  <span className="text-xl">🏆</span>
                  <div>
                    <div className="text-sm font-bold">Simulado Completo (Todas)</div>
                    <div className="text-xs opacity-75">Distribuição oficial ponderada FAFIPA</div>
                  </div>
                </button>

                {SUBJECTS.map(s => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setConfig(prev => ({ ...prev, subject: s.id }))}
                    className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all ${
                      config.subject === s.id
                        ? 'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 font-semibold shadow-sm'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                    }`}
                  >
                    <span className="text-xl">{s.icon}</span>
                    <div className="truncate">
                      <div className="text-sm font-bold truncate">{s.name}</div>
                      <div className="text-xs opacity-75">150 questões no banco</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Mode Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                2. Modo de Resolução
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setConfig(prev => ({ ...prev, mode: 'prova', timeLimitMinutes: 240 }))}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    config.mode === 'prova'
                      ? 'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-sm mb-1">
                    <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Modo Prova Real</span>
                  </div>
                  <p className="text-xs opacity-80">
                    Cronômetro regressivo de prova, cartão-resposta e gabarito comentado revelado apenas ao final.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setConfig(prev => ({ ...prev, mode: 'estudo', timeLimitMinutes: null }))}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    config.mode === 'estudo'
                      ? 'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 shadow-sm'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-sm mb-1">
                    <BookOpen className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>Modo Estudo / Treino Livre</span>
                  </div>
                  <p className="text-xs opacity-80">
                    Feedback imediato a cada alternativa com explicação comentada passo a passo na hora. Sem tempo limite.
                  </p>
                </button>
              </div>
            </div>

            {/* Question Count Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                3. Quantidade de Questões
              </label>
              <div className="flex flex-wrap gap-2">
                {[10, 20, 30, 50, 100, 150].map(count => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setConfig(prev => ({ ...prev, questionCount: count }))}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      config.questionCount === count
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    {count} Questões {count === 50 && '(Padrão FAFIPA)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Timer Limit (if in prova mode) */}
            {config.mode === 'prova' && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  4. Tempo Limite (Minutos)
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: '30 min', val: 30 },
                    { label: '1 hora', val: 60 },
                    { label: '2 horas', val: 120 },
                    { label: '4 horas (Oficial)', val: 240 },
                    { label: 'Sem Limite', val: null }
                  ].map(t => (
                    <button
                      key={t.label}
                      type="button"
                      onClick={() => setConfig(prev => ({ ...prev, timeLimitMinutes: t.val }))}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                        config.timeLimitMinutes === t.val
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Start Button */}
          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
            <button
              onClick={onBackToDashboard}
              className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar ao Início</span>
            </button>

            <button
              onClick={() => startExam(config)}
              className="flex items-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-sm bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-lg shadow-emerald-900/30 transform hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Iniciar Simulado Agora</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // RENDER 2: Results & Report Screen (After finishing)
  // -------------------------------------------------------------
  if (isFinished && resultItem) {
    const isApproved = resultItem.scorePercentage >= 70;
    const answeredCount = Object.keys(examState.userAnswers).length;
    const unansweredCount = examState.questions.length - answeredCount;

    const filteredQuestions = examState.questions.filter((q: Question) => {
      const userAns = examState.userAnswers[q.id];
      const isCorrect = userAns === q.correctAnswer;
      const isFlagged = examState.flaggedQuestions.includes(q.id);

      if (resultFilter === 'correct') return isCorrect;
      if (resultFilter === 'wrong') return !isCorrect;
      if (resultFilter === 'flagged') return isFlagged;
      return true;
    });

    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-16">
        {/* Results Header Card */}
        <div className={`rounded-3xl p-6 sm:p-10 border shadow-2xl text-white relative overflow-hidden ${
          isApproved 
            ? 'bg-gradient-to-br from-emerald-900 via-slate-900 to-teal-950 border-emerald-500/40' 
            : 'bg-gradient-to-br from-slate-900 via-slate-800 to-amber-950 border-amber-500/30'
        }`}>
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 bg-white/10 text-emerald-200">
                <Award className="w-3.5 h-3.5" />
                Relatório Oficial de Desempenho
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                {isApproved ? '🎉 Excelente Desempenho!' : '📚 Bom Treino! Continue Revisando'}
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                {isApproved
                  ? `Você obteve ${resultItem.scorePercentage}% de aproveitamento, acima da média de corte esperada para o concurso da Fundação FAFIPA de Engenharia Ambiental.`
                  : `Você atingiu ${resultItem.scorePercentage}% de acertos. Revise os pontos fracos e refaça as questões erradas para fixar o conteúdo.`}
              </p>
            </div>

            {/* Score Big Badge */}
            <div className="shrink-0 w-32 h-32 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex flex-col items-center justify-center p-4 shadow-inner">
              <span className="text-3xl sm:text-4xl font-black text-emerald-300">
                {resultItem.scorePercentage}%
              </span>
              <span className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider mt-1">
                {resultItem.correctAnswers} de {resultItem.totalQuestions} acertos
              </span>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-slate-400 block font-medium">Tempo Gasto</span>
              <span className="text-base font-bold text-white">{formatTime(resultItem.timeSpentSeconds)}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Acertos</span>
              <span className="text-base font-bold text-emerald-400">{resultItem.correctAnswers} questões</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Erros</span>
              <span className="text-base font-bold text-red-400">{resultItem.wrongAnswers} questões</span>
            </div>
            <div>
              <span className="text-slate-400 block font-medium">Em Branco</span>
              <span className="text-base font-bold text-slate-300">{unansweredCount} questões</span>
            </div>
          </div>
        </div>

        {/* Action Buttons Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleRetakeWrongOnly}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-amber-600 hover:bg-amber-700 text-white shadow-sm transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Refazer Apenas as {resultItem.wrongAnswers} que Errei</span>
            </button>

            <button
              onClick={() => startExam(examState.config)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Novo Simulado</span>
            </button>
          </div>

          <button
            onClick={onBackToDashboard}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-semibold text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar ao Painel</span>
          </button>
        </div>

        {/* Performance By Subject Breakdown */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-emerald-600" />
            Desempenho por Disciplina no Simulado
          </h2>

          <div className="space-y-3">
            {SUBJECTS.map(subj => {
              const data = resultItem.bySubject[subj.id];
              if (!data || data.total === 0) return null;
              const pct = Math.round((data.correct / data.total) * 100);

              return (
                <div key={subj.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      <span>{subj.icon}</span>
                      <span>{subj.name}</span>
                    </span>
                    <span className={pct >= 70 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>
                      {pct}% ({data.correct} / {data.total})
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        pct >= 70 ? 'bg-emerald-500' : pct >= 50 ? 'bg-amber-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Question Review Section */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              Gabarito Comentado e Análise Questão a Questão
            </h2>

            {/* Filter buttons */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs">
              <button
                onClick={() => setResultFilter('all')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                  resultFilter === 'all' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Todas ({examState.questions.length})
              </button>
              <button
                onClick={() => setResultFilter('correct')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                  resultFilter === 'correct' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Acertos ({resultItem.correctAnswers})
              </button>
              <button
                onClick={() => setResultFilter('wrong')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                  resultFilter === 'wrong' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Erros ({resultItem.wrongAnswers})
              </button>
            </div>
          </div>

          {/* Question Cards List */}
          <div className="space-y-4">
            {filteredQuestions.map((q: Question) => {
              const originalIndex = examState.questions.findIndex((item: Question) => item.id === q.id) + 1;
              const userAns = examState.userAnswers[q.id];
              const isCorrect = userAns === q.correctAnswer;
              const isFav = favorites.includes(q.id);
              const hasNote = notes[q.id];

              return (
                <div
                  key={q.id}
                  className={`bg-white dark:bg-slate-800/90 rounded-2xl p-5 border shadow-sm transition-all ${
                    isCorrect
                      ? 'border-emerald-200 dark:border-emerald-900/40'
                      : 'border-red-200 dark:border-red-900/40'
                  }`}
                >
                  {/* Card Top Meta */}
                  <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-slate-100 dark:border-slate-700/60 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white">
                        Questão {originalIndex}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium">
                        {q.topic}
                      </span>
                      <span className="text-slate-400">&bull; {q.banca}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleFavorite(q.id)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          isFav ? 'text-yellow-500 bg-yellow-50 dark:bg-yellow-950/40' : 'text-slate-400 hover:text-slate-600'
                        }`}
                        title="Favoritar questão"
                      >
                        <Star className={`w-4 h-4 ${isFav ? 'fill-yellow-500' : ''}`} />
                      </button>

                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Você acertou
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-red-600 dark:text-red-400 font-bold bg-red-50 dark:bg-red-950/40 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3.5 h-3.5" />
                          {userAns ? `Você marcou (${userAns})` : 'Não respondeu'}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Statement */}
                  <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-100 mb-4 leading-relaxed">
                    {q.statement}
                  </p>

                  {/* Options Review */}
                  <div className="space-y-2 mb-4">
                    {q.options.map(opt => {
                      const isOptionCorrect = opt.id === q.correctAnswer;
                      const isOptionUserChosen = opt.id === userAns;

                      let optClasses = 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/30 text-slate-700 dark:text-slate-300';

                      if (isOptionCorrect) {
                        optClasses = 'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-semibold shadow-xs';
                      } else if (isOptionUserChosen && !isCorrect) {
                        optClasses = 'border-red-400 bg-red-50/90 dark:bg-red-950/50 text-red-900 dark:text-red-200 line-through';
                      }

                      return (
                        <div
                          key={opt.id}
                          className={`flex items-start gap-3 p-3 rounded-xl border text-xs sm:text-sm ${optClasses}`}
                        >
                          <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                            isOptionCorrect
                              ? 'bg-emerald-600 text-white'
                              : isOptionUserChosen
                              ? 'bg-red-500 text-white'
                              : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                          }`}>
                            {opt.id}
                          </span>
                          <span className="pt-0.5 leading-relaxed">{opt.text}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Step-by-Step Explanation Box */}
                  <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-4 text-xs sm:text-sm text-emerald-950 dark:text-emerald-200">
                    <div className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-400 mb-1.5 text-xs uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" />
                      Gabarito Oficial Comentado &bull; Alternativa ({q.correctAnswer})
                    </div>
                    <p className="leading-relaxed">{q.explanation}</p>
                  </div>

                  {/* User Note Display */}
                  {hasNote && (
                    <div className="mt-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 rounded-xl p-3 text-xs text-amber-900 dark:text-amber-200">
                      <span className="font-bold block mb-0.5">Sua Anotação de Estudo:</span>
                      <p>{hasNote}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // RENDER 3: Exam Runner Screen (During the exam)
  // -------------------------------------------------------------
  const currentQ = examState.questions[examState.currentIndex];
  const userSelectedAns = examState.userAnswers[currentQ.id];
  const isFlagged = examState.flaggedQuestions.includes(currentQ.id);
  const isFav = favorites.includes(currentQ.id);
  const currentNote = notes[currentQ.id] || '';
  const isStudyMode = examState.config.mode === 'estudo';
  const hasAnsweredCurrent = userSelectedAns !== undefined;

  const answeredCount = Object.keys(examState.userAnswers).length;
  const progressPercent = Math.round(((examState.currentIndex + 1) / examState.questions.length) * 100);

  return (
    <div className="max-w-4xl mx-auto space-y-4 animate-fadeIn pb-16">
      {/* Top Floating Control Bar */}
      <div className="sticky top-16 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-md flex items-center justify-between gap-4">
        {/* Left: Question Counter & Progress */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAnswerDrawer(!showAnswerDrawer)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
            title="Abrir Grade de Respostas"
          >
            <Grid className="w-4 h-4 text-emerald-600" />
            <span>{examState.currentIndex + 1} / {examState.questions.length}</span>
          </button>

          <span className="hidden sm:inline text-xs text-slate-400">
            ({answeredCount} respondidas)
          </span>
        </div>

        {/* Center: Timer (if in Prova mode) */}
        {examState.config.timeLimitMinutes !== null && (
          <div className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono font-bold text-xs sm:text-sm ${
            examState.timeRemainingSeconds <= 300
              ? 'bg-red-500/20 text-red-600 dark:text-red-400 animate-pulse border border-red-500/40'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
          }`}>
            <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{formatTime(examState.timeRemainingSeconds)}</span>
          </div>
        )}

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleToggleFlag(currentQ.id)}
            className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors ${
              isFlagged
                ? 'bg-amber-500 text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
            }`}
            title="Marcar questão para revisar depois"
          >
            <Flag className="w-4 h-4" />
            <span className="hidden sm:inline">Dúvida</span>
          </button>

          <button
            onClick={() => {
              if (window.confirm('Deseja realmente finalizar o simulado e ver o gabarito comentado?')) {
                finishExam();
              }
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-sm transition-all cursor-pointer"
          >
            Finalizar Prova
          </button>
        </div>
      </div>

      {/* Progress Line */}
      <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Answer Sheet Drawer Modal */}
      {showAnswerDrawer && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-xl animate-fadeIn">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100 dark:border-slate-700">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800 dark:text-white">
              Cartão-Resposta / Grade de Questões (Clique para saltar)
            </h3>
            <button
              onClick={() => setShowAnswerDrawer(false)}
              className="text-xs font-semibold text-slate-400 hover:text-slate-600"
            >
              Fechar &times;
            </button>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {examState.questions.map((q: Question, idx: number) => {
              const isAns = examState.userAnswers[q.id] !== undefined;
              const isCur = examState.currentIndex === idx;
              const isFlg = examState.flaggedQuestions.includes(q.id);

              let bg = 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300';
              if (isCur) bg = 'ring-2 ring-emerald-500 font-black bg-emerald-600 text-white';
              else if (isFlg) bg = 'bg-amber-500 text-white font-bold';
              else if (isAns) bg = 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 font-bold';

              return (
                <button
                  key={q.id}
                  onClick={() => jumpToQuestion(idx)}
                  className={`py-2 rounded-xl text-xs font-medium transition-all ${bg}`}
                >
                  {idx + 1}
                  {isAns && !isCur && (
                    <span className="block text-[9px] opacity-80 uppercase">
                      {examState.userAnswers[q.id]}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Question Card */}
      <div className="bg-white dark:bg-slate-800/95 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl">
        {/* Question Header Meta */}
        <div className="flex items-start justify-between gap-3 mb-4 pb-3 border-b border-slate-100 dark:border-slate-700/60">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-500/20">
                Questão {examState.currentIndex + 1} de {examState.questions.length}
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {currentQ.topic}
              </span>
            </div>
            <span className="text-xs text-slate-400">
              Banca: <strong>{currentQ.banca}</strong> &middot; Dificuldade: <strong>{currentQ.difficulty}</strong>
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handleToggleFavorite(currentQ.id)}
              className={`p-2 rounded-xl transition-colors ${
                isFav ? 'text-yellow-500 bg-yellow-50 dark:bg-yellow-950/40' : 'text-slate-400 hover:text-slate-600'
              }`}
              title="Salvar como favorita"
            >
              <Star className={`w-5 h-5 ${isFav ? 'fill-yellow-500' : ''}`} />
            </button>

            <button
              onClick={() => {
                setEditingNote(currentNote);
                setShowNoteEditor(!showNoteEditor);
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              title="Anotações pessoais"
            >
              <FileEdit className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Note Editor Area */}
        {showNoteEditor && (
          <div className="mb-4 p-3.5 bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 rounded-2xl animate-fadeIn">
            <label className="block text-xs font-bold text-amber-900 dark:text-amber-300 mb-1">
              Suas Anotações para esta Questão:
            </label>
            <textarea
              value={editingNote}
              onChange={e => setEditingNote(e.target.value)}
              placeholder="Ex: Lembrar que segundo a Lei 14.230/21 não existe mais improbidade culposa..."
              className="w-full text-xs p-2.5 rounded-xl border border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
              rows={2}
            />
            <div className="flex justify-end gap-2 mt-2">
              <button
                onClick={() => setShowNoteEditor(false)}
                className="px-3 py-1 text-xs text-slate-500 hover:text-slate-700"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleSaveNote(currentQ.id)}
                className="flex items-center gap-1 px-3.5 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold"
              >
                <Save className="w-3.5 h-3.5" />
                Salvar Nota
              </button>
            </div>
          </div>
        )}

        {/* Statement */}
        <div className="mb-6">
          <p className={`${fontSizes.statement} font-medium text-slate-900 dark:text-slate-100 leading-relaxed`}>
            {currentQ.statement}
          </p>
        </div>

        {/* Options List */}
        <div className="space-y-3">
          {currentQ.options.map(opt => {
            const isSelected = userSelectedAns === opt.id;
            const isCorrectOption = opt.id === currentQ.correctAnswer;

            let cardStyles = 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 hover:border-emerald-400 dark:hover:border-emerald-500 text-slate-800 dark:text-slate-200';
            let badgeStyles = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';

            if (isStudyMode && hasAnsweredCurrent) {
              // Study mode instant feedback
              if (isCorrectOption) {
                cardStyles = 'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 font-semibold shadow-sm';
                badgeStyles = 'bg-emerald-600 text-white';
              } else if (isSelected && !isCorrectOption) {
                cardStyles = 'border-red-400 bg-red-50/90 dark:bg-red-950/40 text-red-950 dark:text-red-100';
                badgeStyles = 'bg-red-600 text-white';
              }
            } else if (isSelected) {
              cardStyles = 'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/30 text-emerald-950 dark:text-emerald-100 font-semibold shadow-sm ring-1 ring-emerald-500';
              badgeStyles = 'bg-emerald-600 text-white';
            }

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectAnswer(currentQ.id, opt.id)}
                className={`w-full flex items-start gap-3.5 p-4 rounded-2xl border text-left transition-all cursor-pointer ${cardStyles}`}
              >
                <span className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${badgeStyles}`}>
                  {opt.id}
                </span>
                <span className={`${fontSizes.option} pt-0.5 leading-relaxed`}>
                  {opt.text}
                </span>
              </button>
            );
          })}
        </div>

        {/* Study Mode Instant Feedback Explanation Box */}
        {isStudyMode && hasAnsweredCurrent && (
          <div className="mt-6 p-5 bg-gradient-to-br from-emerald-50/90 to-teal-50/60 dark:from-emerald-950/40 dark:to-teal-950/20 border border-emerald-500/40 rounded-2xl animate-fadeIn">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-bold text-xs uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              Gabarito Comentado &bull; Alternativa ({currentQ.correctAnswer})
            </div>
            <p className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed">
              {currentQ.explanation}
            </p>
          </div>
        )}

        {/* Bottom Navigation Buttons */}
        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-3">
          <button
            onClick={goToPrev}
            disabled={examState.currentIndex === 0}
            className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-bold text-xs transition-colors ${
              examState.currentIndex === 0
                ? 'opacity-40 cursor-not-allowed text-slate-400'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Anterior</span>
          </button>

          <div className="text-xs text-slate-400 hidden sm:block">
            Use as teclas <strong>A-E</strong> (ou <strong>1-5</strong>) e <strong>&larr; / &rarr;</strong>
          </div>

          <button
            onClick={goToNext}
            disabled={examState.currentIndex === examState.questions.length - 1}
            className={`flex items-center gap-1.5 px-6 py-2.5 rounded-xl font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors ${
              examState.currentIndex === examState.questions.length - 1 ? 'opacity-40 cursor-not-allowed' : ''
            }`}
          >
            <span>Próxima</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
