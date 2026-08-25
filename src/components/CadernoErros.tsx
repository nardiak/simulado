import React, { useState } from 'react';
import type { SubjectId, SimuladoConfig, OptionLetter } from '../types';
import { ALL_QUESTIONS } from '../data/questions';
import { SUBJECTS } from '../data/subjects';
import { loadWrongAnswers, removeWrongAnswer, toggleFavorite, loadFavorites } from '../utils/storage';
import { 
  AlertCircle, 
  CheckCircle2, 
  XCircle, 
  Play, 
  Trash2,
  Star,
  Check
} from 'lucide-react';

interface CadernoErrosProps {
  onStartSimulado: (config: SimuladoConfig) => void;
  fontSize: 'normal' | 'large' | 'xlarge';
}

export const CadernoErros: React.FC<CadernoErrosProps> = ({
  onStartSimulado,
  fontSize
}) => {
  const [wrongIds, setWrongIds] = useState<number[]>(loadWrongAnswers());
  const [favorites, setFavorites] = useState<number[]>(loadFavorites());
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>('all');
  const [userAnswers, setUserAnswers] = useState<Record<number, OptionLetter>>({});
  const [resolvedIds, setResolvedIds] = useState<number[]>([]);

  // Get wrong question objects
  const wrongQuestions = ALL_QUESTIONS.filter(q => wrongIds.includes(q.id));

  // Filtered by subject
  const displayedQuestions = wrongQuestions.filter(q => 
    selectedSubject === 'all' ? true : q.subject === selectedSubject
  );

  // Group counts by subject
  const countBySubject = SUBJECTS.map(s => ({
    ...s,
    count: wrongQuestions.filter(q => q.subject === s.id).length
  }));

  const handleSelectOption = (questionId: number, letter: OptionLetter, correctAnswer: OptionLetter) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: letter }));

    if (letter === correctAnswer) {
      if (!resolvedIds.includes(questionId)) {
        setResolvedIds(prev => [...prev, questionId]);
      }
    }
  };

  const handleRemoveFromErrors = (questionId: number) => {
    removeWrongAnswer(questionId);
    setWrongIds(loadWrongAnswers());
    setResolvedIds(prev => prev.filter(id => id !== questionId));
  };

  const handleStartSimuladoFromErrors = () => {
    if (wrongQuestions.length === 0) return;
    onStartSimulado({
      mode: 'estudo',
      subject: 'all',
      questionCount: Math.min(50, wrongQuestions.length),
      timeLimitMinutes: null,
      shuffleQuestions: true,
      filterDifficulties: []
    });
  };

  const handleToggleFavorite = (questionId: number) => {
    const updated = toggleFavorite(questionId);
    setFavorites(updated);
  };

  // Font size classes
  const fontSizes = {
    normal: { statement: 'text-sm sm:text-base', option: 'text-xs sm:text-sm' },
    large: { statement: 'text-base sm:text-lg', option: 'text-sm sm:text-base' },
    xlarge: { statement: 'text-lg sm:text-xl', option: 'text-base sm:text-lg' }
  }[fontSize];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-amber-950 via-slate-900 to-slate-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <AlertCircle className="w-3.5 h-3.5" />
              Treinamento de Recuperação Ativa
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Caderno de Erros &middot; Zerar Dúvidas
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              Todas as questões que você errou nos simulados ficam salvas aqui para revisão orientada. Acerte-as para eliminá-las da lista.
            </p>
          </div>

          <div className="shrink-0 flex flex-col items-center sm:items-end gap-3">
            <div className="text-center sm:text-right">
              <span className="text-3xl sm:text-4xl font-extrabold text-amber-400">
                {wrongQuestions.length}
              </span>
              <span className="block text-xs text-slate-400">questões para revisar</span>
            </div>

            {wrongQuestions.length > 0 && (
              <button
                onClick={handleStartSimuladoFromErrors}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-md transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-slate-950" />
                <span>Simulado Só de Erros ({Math.min(50, wrongQuestions.length)} Qs)</span>
              </button>
            )}
          </div>
        </div>

        {/* Breakdown pills by subject */}
        <div className="mt-6 pt-5 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
          {countBySubject.map(s => (
            <button
              key={s.id}
              onClick={() => setSelectedSubject(s.id === selectedSubject ? 'all' : s.id)}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                selectedSubject === s.id
                  ? 'border-amber-500 bg-amber-500/20 text-amber-200 font-bold'
                  : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{s.icon}</span>
                <span className="font-bold text-amber-400">{s.count}</span>
              </div>
              <div className="truncate text-[11px] mt-1 font-medium">{s.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Questions list */}
      {displayedQuestions.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-12 text-center border border-slate-200 dark:border-slate-700 shadow-sm">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            {wrongQuestions.length === 0 
              ? '🎉 Parabéns! O seu Caderno de Erros está zerado!' 
              : 'Nenhuma questão com erro nesta disciplina selecionada.'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
            {wrongQuestions.length === 0
              ? 'Continue fazendo simulados para identificar novas oportunidades de aprendizado e fixação.'
              : 'Selecione "Todas as Disciplinas" no filtro acima para ver as demais.'}
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {displayedQuestions.map(q => {
            const userAns = userAnswers[q.id];
            const hasAnswered = userAns !== undefined;
            const isCorrect = userAns === q.correctAnswer;
            const isFav = favorites.includes(q.id);
            const isResolved = resolvedIds.includes(q.id);

            return (
              <div
                key={q.id}
                className={`bg-white dark:bg-slate-800 rounded-3xl p-5 sm:p-7 border shadow-sm transition-all space-y-4 ${
                  isResolved
                    ? 'border-emerald-500/50 ring-1 ring-emerald-500/30'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                {/* Meta Header */}
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-700/60">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-900 dark:bg-slate-700 text-white text-xs font-bold">
                      #{q.id.toString().padStart(3, '0')}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-bold border border-amber-500/20">
                      {q.topic}
                    </span>
                    <span className="text-xs text-slate-400">&bull; {q.banca}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleFavorite(q.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isFav ? 'text-yellow-500 bg-yellow-50 dark:bg-yellow-950/40' : 'text-slate-400 hover:text-slate-600'
                      }`}
                      title="Salvar como favorita"
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'fill-yellow-500' : ''}`} />
                    </button>

                    <button
                      onClick={() => handleRemoveFromErrors(q.id)}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                      title="Remover do Caderno de Erros"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remover</span>
                    </button>
                  </div>
                </div>

                {/* Statement */}
                <p className={`${fontSizes.statement} font-medium text-slate-900 dark:text-slate-100 leading-relaxed`}>
                  {q.statement}
                </p>

                {/* Options */}
                <div className="space-y-2.5">
                  {q.options.map(opt => {
                    const isSelected = userAns === opt.id;
                    const isCorrectOpt = opt.id === q.correctAnswer;

                    let cardStyles = 'border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900/40 hover:border-emerald-400 text-slate-800 dark:text-slate-200';
                    let badgeStyles = 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300';

                    if (hasAnswered) {
                      if (isCorrectOpt) {
                        cardStyles = 'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100 font-semibold shadow-xs';
                        badgeStyles = 'bg-emerald-600 text-white';
                      } else if (isSelected && !isCorrectOpt) {
                        cardStyles = 'border-red-400 bg-red-50/90 dark:bg-red-950/40 text-red-950 dark:text-red-100 line-through';
                        badgeStyles = 'bg-red-600 text-white';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectOption(q.id, opt.id, q.correctAnswer)}
                        className={`w-full flex items-start gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${cardStyles}`}
                      >
                        <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${badgeStyles}`}>
                          {opt.id}
                        </span>
                        <span className={`${fontSizes.option} pt-0.5 leading-relaxed`}>
                          {opt.text}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Success / Explanation Feedback */}
                {hasAnswered && (
                  <div className="space-y-3 pt-1">
                    <div className={`p-4 rounded-2xl border text-xs sm:text-sm ${
                      isCorrect 
                        ? 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-500/40 text-emerald-950 dark:text-emerald-100' 
                        : 'bg-red-50/90 dark:bg-red-950/40 border-red-500/40 text-red-950 dark:text-red-100'
                    }`}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold flex items-center gap-1.5 uppercase text-xs tracking-wider">
                          {isCorrect ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <XCircle className="w-4 h-4 text-red-600" />}
                          {isCorrect ? 'Você acertou desta vez!' : 'Ainda incorreto. Veja a resolução:'}
                        </span>

                        {isCorrect && (
                          <button
                            onClick={() => handleRemoveFromErrors(q.id)}
                            className="flex items-center gap-1 px-3 py-1 bg-emerald-600 text-white rounded-lg text-xs font-bold hover:bg-emerald-700 shadow-sm"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Eliminar do Caderno
                          </button>
                        )}
                      </div>
                      <p className="leading-relaxed text-slate-700 dark:text-slate-200 mt-2">
                        <strong>Explicação:</strong> {q.explanation}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
