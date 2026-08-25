import React, { useState, useMemo } from 'react';
import type { Question, SubjectId, OptionLetter, Difficulty } from '../types';
import { ALL_QUESTIONS, getTopicsForSubject } from '../data/questions';
import { SUBJECTS } from '../data/subjects';
import { 
  toggleFavorite, 
  loadFavorites, 
  loadWrongAnswers, 
  addWrongAnswer, 
  removeWrongAnswer,
  loadNotes, 
  saveNote 
} from '../utils/storage';
import { 
  Search, 
  Star, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  FileEdit, 
  Save, 
  RotateCcw,
  BookOpen,
  Eye,
  EyeOff
} from 'lucide-react';

interface QuestoesExplorerProps {
  initialSubject?: SubjectId | null;
  initialFavoritesOnly?: boolean;
  fontSize: 'normal' | 'large' | 'xlarge';
}

export const QuestoesExplorer: React.FC<QuestoesExplorerProps> = ({
  initialSubject = null,
  initialFavoritesOnly = false,
  fontSize
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>(initialSubject || 'all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'favoritas' | 'erradas'>(
    initialFavoritesOnly ? 'favoritas' : 'all'
  );

  // User state per question
  const [userAnswers, setUserAnswers] = useState<Record<number, OptionLetter>>({});
  const [revealedExplanations, setRevealedExplanations] = useState<Record<number, boolean>>({});
  const [favorites, setFavorites] = useState<number[]>(loadFavorites());
  const [wrongAnswers, setWrongAnswers] = useState<number[]>(loadWrongAnswers());
  const [notes, setNotes] = useState<Record<number, string>>(loadNotes());
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);
  const [noteText, setNoteText] = useState('');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 15;

  // Available topics for selected subject
  const availableTopics = useMemo(() => {
    if (selectedSubject === 'all') return [];
    return getTopicsForSubject(selectedSubject);
  }, [selectedSubject]);

  // Filtered questions
  const filteredQuestions = useMemo(() => {
    return ALL_QUESTIONS.filter(q => {
      // Subject filter
      if (selectedSubject !== 'all' && q.subject !== selectedSubject) return false;

      // Topic filter
      if (selectedTopic !== 'all' && q.topic !== selectedTopic) return false;

      // Difficulty filter
      if (selectedDifficulty !== 'all' && q.difficulty !== selectedDifficulty) return false;

      // Status filter
      if (statusFilter === 'favoritas' && !favorites.includes(q.id)) return false;
      if (statusFilter === 'erradas' && !wrongAnswers.includes(q.id)) return false;

      // Search text query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesStatement = q.statement.toLowerCase().includes(query);
        const matchesTopic = q.topic.toLowerCase().includes(query);
        const matchesExplanation = q.explanation.toLowerCase().includes(query);
        const matchesOptions = q.options.some(opt => opt.text.toLowerCase().includes(query));
        if (!matchesStatement && !matchesTopic && !matchesExplanation && !matchesOptions) {
          return false;
        }
      }

      return true;
    });
  }, [selectedSubject, selectedTopic, selectedDifficulty, statusFilter, searchQuery, favorites, wrongAnswers]);

  // Paginated questions
  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / pageSize));
  const currentQuestions = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredQuestions.slice(start, start + pageSize);
  }, [filteredQuestions, currentPage, pageSize]);

  // Handlers
  const handleSelectOption = (question: Question, letter: OptionLetter) => {
    setUserAnswers(prev => ({ ...prev, [question.id]: letter }));
    setRevealedExplanations(prev => ({ ...prev, [question.id]: true }));

    if (letter === question.correctAnswer) {
      removeWrongAnswer(question.id);
      setWrongAnswers(loadWrongAnswers());
    } else {
      addWrongAnswer(question.id);
      setWrongAnswers(loadWrongAnswers());
    }
  };

  const handleToggleExplanation = (questionId: number) => {
    setRevealedExplanations(prev => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const handleToggleFavorite = (questionId: number) => {
    const updated = toggleFavorite(questionId);
    setFavorites(updated);
  };

  const handleSaveNote = (questionId: number) => {
    saveNote(questionId, noteText);
    setNotes(loadNotes());
    setEditingNoteId(null);
  };

  const handleResetAnswer = (questionId: number) => {
    setUserAnswers(prev => {
      const copy = { ...prev };
      delete copy[questionId];
      return copy;
    });
    setRevealedExplanations(prev => ({ ...prev, [questionId]: false }));
  };

  // Font size classes
  const fontSizes = {
    normal: { statement: 'text-sm sm:text-base', option: 'text-xs sm:text-sm' },
    large: { statement: 'text-base sm:text-lg', option: 'text-sm sm:text-base' },
    xlarge: { statement: 'text-lg sm:text-xl', option: 'text-base sm:text-lg' }
  }[fontSize];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-16">
      {/* Search and Filters Header */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-700 shadow-md space-y-4">
        {/* Title and stats */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-700/60">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-600" />
              Banco de Questões Comentadas (750)
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Filtre por matéria, tópico do edital, nível de dificuldade e pesquise por palavras-chave.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
              {filteredQuestions.length} questões encontradas
            </span>
          </div>
        </div>

        {/* Search Input Bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Pesquisar por lei, conceito, termo técnico ou fórmula (ex: CONAMA 237, DBO, PROCV, crase, probabilidade)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-slate-900 dark:text-white text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600"
            >
              Limpar &times;
            </button>
          )}
        </div>

        {/* Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1 text-xs">
          {/* Subject Filter */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              Disciplina
            </label>
            <select
              value={selectedSubject}
              onChange={e => {
                setSelectedSubject(e.target.value as any);
                setSelectedTopic('all');
                setCurrentPage(1);
              }}
              className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
            >
              <option value="all">Todas as 5 Disciplinas (750 Qs)</option>
              {SUBJECTS.map(s => (
                <option key={s.id} value={s.id}>
                  {s.icon} {s.name} (150 Qs)
                </option>
              ))}
            </select>
          </div>

          {/* Topic Filter */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              Tópico do Edital
            </label>
            <select
              value={selectedTopic}
              disabled={selectedSubject === 'all'}
              onChange={e => {
                setSelectedTopic(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium disabled:opacity-50"
            >
              <option value="all">Todos os Tópicos</option>
              {availableTopics.map(t => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty Filter */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              Dificuldade
            </label>
            <select
              value={selectedDifficulty}
              onChange={e => {
                setSelectedDifficulty(e.target.value as any);
                setCurrentPage(1);
              }}
              className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
            >
              <option value="all">Todas as Dificuldades</option>
              <option value="Fácil">Fácil</option>
              <option value="Médio">Médio</option>
              <option value="Difícil">Difícil</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
              Seu Status Pessoal
            </label>
            <select
              value={statusFilter}
              onChange={e => {
                setStatusFilter(e.target.value as any);
                setCurrentPage(1);
              }}
              className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
            >
              <option value="all">Todas as Questões</option>
              <option value="favoritas">⭐ Apenas Favoritas ({favorites.length})</option>
              <option value="erradas">❌ Questões que Errei ({wrongAnswers.length})</option>
            </select>
          </div>
        </div>
      </div>

      {/* Questions List */}
      {currentQuestions.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-12 text-center border border-slate-200 dark:border-slate-700">
          <Sparkles className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
            Nenhuma questão encontrada
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Tente remover alguns filtros ou ajustar a sua pesquisa textual.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {currentQuestions.map(q => {
            const userAns = userAnswers[q.id];
            const hasAnswered = userAns !== undefined;
            const isCorrect = userAns === q.correctAnswer;
            const isFav = favorites.includes(q.id);
            const isExplanationShown = revealedExplanations[q.id];
            const hasNote = notes[q.id];
            const isEditingNote = editingNoteId === q.id;

            return (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-800 rounded-3xl p-5 sm:p-7 border border-slate-200 dark:border-slate-700/80 shadow-sm hover:shadow-md transition-shadow space-y-4"
              >
                {/* Question Header Meta */}
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-700/60">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-900 dark:bg-slate-700 text-white text-xs font-bold">
                      #{q.id.toString().padStart(3, '0')}
                    </span>

                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-500/20">
                      {q.topic}
                    </span>

                    <span className="text-xs text-slate-400">
                      &bull; {q.banca} ({q.year}) &bull; Dificuldade: <strong>{q.difficulty}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleToggleFavorite(q.id)}
                      className={`p-2 rounded-xl transition-colors ${
                        isFav ? 'text-yellow-500 bg-yellow-50 dark:bg-yellow-950/40' : 'text-slate-400 hover:text-slate-600'
                      }`}
                      title="Salvar como favorita"
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'fill-yellow-500' : ''}`} />
                    </button>

                    <button
                      onClick={() => {
                        if (isEditingNote) {
                          setEditingNoteId(null);
                        } else {
                          setEditingNoteId(q.id);
                          setNoteText(hasNote || '');
                        }
                      }}
                      className={`p-2 rounded-xl transition-colors ${
                        hasNote ? 'text-amber-600 bg-amber-50 dark:bg-amber-950/40' : 'text-slate-400 hover:text-slate-600'
                      }`}
                      title="Anotação de estudo"
                    >
                      <FileEdit className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Note Editor Box */}
                {isEditingNote && (
                  <div className="p-3.5 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 rounded-2xl animate-fadeIn">
                    <label className="block text-xs font-bold text-amber-900 dark:text-amber-300 mb-1">
                      Anotação de Estudo para a Questão #{q.id}:
                    </label>
                    <textarea
                      value={noteText}
                      onChange={e => setNoteText(e.target.value)}
                      placeholder="Escreva dicas, pegadinhas ou artigos de lei para fixar..."
                      className="w-full text-xs p-2.5 rounded-xl border border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
                      rows={2}
                    />
                    <div className="flex justify-end gap-2 mt-2">
                      <button
                        onClick={() => setEditingNoteId(null)}
                        className="px-3 py-1 text-xs text-slate-500 hover:text-slate-700"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={() => handleSaveNote(q.id)}
                        className="flex items-center gap-1 px-3.5 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold"
                      >
                        <Save className="w-3.5 h-3.5" />
                        Salvar Anotação
                      </button>
                    </div>
                  </div>
                )}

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
                        onClick={() => handleSelectOption(q, opt.id)}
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

                {/* Card Bottom Controls (Toggle explanation, reset) */}
                <div className="pt-2 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleExplanation(q.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                    >
                      {isExplanationShown ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{isExplanationShown ? 'Ocultar Resolução' : 'Ver Gabarito Comentado'}</span>
                    </button>

                    {hasAnswered && (
                      <button
                        onClick={() => handleResetAnswer(q.id)}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                        title="Limpar resposta"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Refazer</span>
                      </button>
                    )}
                  </div>

                  {hasAnswered && (
                    <div className="flex items-center gap-1 font-bold">
                      {isCorrect ? (
                        <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" /> Correto!
                        </span>
                      ) : (
                        <span className="text-red-600 dark:text-red-400 flex items-center gap-1">
                          <XCircle className="w-4 h-4" /> Resposta incorreta
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Explanation Box */}
                {isExplanationShown && (
                  <div className="mt-3 p-4 bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-500/30 rounded-2xl text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 animate-fadeIn">
                    <div className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-400 mb-1.5 text-xs uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" />
                      Gabarito Comentado &bull; Alternativa ({q.correctAnswer})
                    </div>
                    <p className="leading-relaxed">{q.explanation}</p>
                  </div>
                )}

                {/* Note Display */}
                {hasNote && !isEditingNote && (
                  <div className="p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 rounded-xl text-xs text-amber-900 dark:text-amber-200">
                    <span className="font-bold block mb-0.5">Sua Anotação:</span>
                    <p>{hasNote}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-4 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between gap-4">
          <button
            onClick={() => {
              setCurrentPage(p => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            disabled={currentPage === 1}
            className={`flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              currentPage === 1
                ? 'opacity-40 cursor-not-allowed text-slate-400'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Anterior</span>
          </button>

          <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
            Página {currentPage} de {totalPages} ({filteredQuestions.length} questões)
          </span>

          <button
            onClick={() => {
              setCurrentPage(p => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            disabled={currentPage === totalPages}
            className={`flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors ${
              currentPage === totalPages ? 'opacity-40 cursor-not-allowed' : ''
            }`}
          >
            <span>Próxima</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
