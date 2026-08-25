import React from 'react';
import type { SubjectId, UserStats, ViewState, SimuladoConfig } from '../types';
import { SUBJECTS } from '../data/subjects';
import { 
  Award, 
  Sparkles, 
  Play, 
  BookOpen, 
  AlertCircle, 
  Star, 
  Printer, 
  FileText, 
  ChevronRight, 
  Zap
} from 'lucide-react';

interface DashboardProps {
  stats: UserStats;
  onStartSimulado: (config: SimuladoConfig) => void;
  onExploreSubject: (subjectId: SubjectId) => void;
  onNavigate: (view: ViewState) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  stats,
  onStartSimulado,
  onExploreSubject,
  onNavigate
}) => {
  const totalQuestions = 750;
  const progressPercent = Math.min(100, Math.round((stats.totalAnswered / totalQuestions) * 100));
  const accuracy = stats.totalAnswered > 0 
    ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100) 
    : 0;

  const handleStartOficialFAFIPA = () => {
    onStartSimulado({
      mode: 'prova',
      subject: 'all',
      questionCount: 50,
      timeLimitMinutes: 240,
      shuffleQuestions: true,
      filterDifficulties: []
    });
  };

  const handleStartQuickSimulado = () => {
    onStartSimulado({
      mode: 'estudo',
      subject: 'all',
      questionCount: 20,
      timeLimitMinutes: null,
      shuffleQuestions: true,
      filterDifficulties: []
    });
  };

  const handleStartSubjectSimulado = (subjectId: SubjectId) => {
    onStartSimulado({
      mode: 'estudo',
      subject: subjectId,
      questionCount: 30,
      timeLimitMinutes: null,
      shuffleQuestions: true,
      filterDifficulties: []
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 border border-slate-700/80 shadow-2xl p-6 sm:p-10 text-white">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-16 w-80 h-80 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Plataforma de Alta Performance &middot; Banca Fundação FAFIPA
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Preparatório Oficial para <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Engenharia Ambiental</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            Treine com <strong>750 questões completas e comentadas passo a passo</strong> rigorosamente alinhadas ao edital do concurso da <strong>Fundação FAFIPA</strong>. 150 questões de cada matéria.
          </p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              onClick={handleStartOficialFAFIPA}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-lg shadow-emerald-900/40 hover:shadow-emerald-900/60 transform hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Award className="w-5 h-5" />
              <span>Simulado Oficial FAFIPA (50 Questões &bull; 4h)</span>
            </button>

            <button
              onClick={handleStartQuickSimulado}
              className="flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm bg-slate-800/90 hover:bg-slate-700/90 border border-slate-600 text-slate-100 hover:text-white transition-all cursor-pointer shadow-sm"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Treino Rápido (20 Questões &bull; Modo Estudo)</span>
            </button>
          </div>
        </div>

        {/* Global Progress Bar in Hero */}
        <div className="mt-8 pt-6 border-t border-slate-700/60 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-slate-400 block font-medium">Banco Total</span>
            <span className="text-lg font-bold text-white">750 Questões</span>
          </div>
          <div>
            <span className="text-slate-400 block font-medium">Resolvidas</span>
            <span className="text-lg font-bold text-emerald-400">{stats.totalAnswered} / 750 ({progressPercent}%)</span>
          </div>
          <div>
            <span className="text-slate-400 block font-medium">Precisão Geral</span>
            <span className={`text-lg font-bold ${accuracy >= 70 ? 'text-emerald-400' : accuracy >= 50 ? 'text-amber-400' : 'text-slate-300'}`}>
              {accuracy}% de Acertos
            </span>
          </div>
          <div>
            <span className="text-slate-400 block font-medium">Simulados Feitos</span>
            <span className="text-lg font-bold text-teal-300">{stats.recentSimulados.length} Provas</span>
          </div>
        </div>
      </div>

      {/* Grid of 5 Subjects (150 questions each) */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              Disciplinas do Edital FAFIPA (150 Questões por Matéria)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Escolha uma disciplina para treinar no modo estudo ou explorar todas as questões comentadas.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SUBJECTS.map(subj => {
            const subjStats = stats.bySubject[subj.id];
            const answered = subjStats?.total || 0;
            const correct = subjStats?.correct || 0;
            const subjAccuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
            const progress = Math.round((answered / subj.totalQuestions) * 100);

            return (
              <div
                key={subj.id}
                className="group relative bg-white dark:bg-slate-800/90 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/70 shadow-sm hover:shadow-md hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{subj.icon}</span>
                      <div>
                        <h3 className="font-bold text-slate-900 dark:text-white text-base leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                          {subj.name}
                        </h3>
                        <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                          {subj.totalQuestions} Questões Comentadas
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mb-3">
                    {subj.description}
                  </p>

                  {/* Topics List preview */}
                  <div className="bg-slate-50 dark:bg-slate-900/60 rounded-xl p-2.5 mb-4 border border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-1">
                      Principais Tópicos do Edital:
                    </span>
                    <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-0.5">
                      {subj.topics.slice(0, 3).map((t, idx) => (
                        <li key={idx} className="truncate flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-emerald-500 shrink-0" />
                          <span className="truncate">{t}</span>
                        </li>
                      ))}
                      {subj.topics.length > 3 && (
                        <li className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                          + {subj.topics.length - 3} outros tópicos do edital...
                        </li>
                      )}
                    </ul>
                  </div>
                </div>

                {/* Progress Bar & Stats */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5 text-slate-500 dark:text-slate-400">
                    <span>Progresso: {answered}/{subj.totalQuestions}</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden mb-4">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  {answered > 0 && (
                    <div className="flex items-center justify-between text-[11px] bg-slate-100/70 dark:bg-slate-900/80 px-2.5 py-1 rounded-lg mb-3">
                      <span className="text-slate-500 dark:text-slate-400">Taxa de Acerto:</span>
                      <span className={`font-bold ${subjAccuracy >= 70 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                        {subjAccuracy}% ({correct} acertos)
                      </span>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleStartSubjectSimulado(subj.id)}
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Simulado</span>
                    </button>

                    <button
                      onClick={() => onExploreSubject(subj.id)}
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
                    >
                      <span>Ver 150 Qs</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Tools & Shortcuts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => onNavigate('caderno_erros')}
          className="bg-gradient-to-br from-amber-500/10 to-orange-500/5 dark:from-amber-900/20 dark:to-orange-900/10 border border-amber-500/30 rounded-2xl p-5 hover:border-amber-500/60 transition-all cursor-pointer shadow-sm group"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <AlertCircle className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold bg-amber-500/20 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded-full">
              {stats.wrongQuestionIds?.length || 0} pendentes
            </span>
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
            Caderno de Erros
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Refaça apenas as questões que errou até alcançar 100% de domínio.
          </p>
        </div>

        <div 
          onClick={() => onNavigate('favoritas')}
          className="bg-gradient-to-br from-yellow-500/10 to-amber-500/5 dark:from-yellow-900/20 dark:to-amber-900/10 border border-yellow-500/30 rounded-2xl p-5 hover:border-yellow-500/60 transition-all cursor-pointer shadow-sm group"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-xl bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 flex items-center justify-center">
              <Star className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 px-2 py-0.5 rounded-full">
              {stats.favoriteQuestionIds?.length || 0} salvas
            </span>
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors">
            Questões Favoritas
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Revise rapidamente as questões com "pegadinhas" que você favoritou.
          </p>
        </div>

        <div 
          onClick={() => onNavigate('impressao')}
          className="bg-gradient-to-br from-indigo-500/10 to-blue-500/5 dark:from-indigo-900/20 dark:to-blue-900/10 border border-indigo-500/30 rounded-2xl p-5 hover:border-indigo-500/60 transition-all cursor-pointer shadow-sm group"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Printer className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded-full">
              PDF / Impressão
            </span>
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            Caderno de Prova FAFIPA
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Gere cadernos formatados em 2 colunas para imprimir e resolver no papel.
          </p>
        </div>

        <div 
          onClick={() => onNavigate('edital')}
          className="bg-gradient-to-br from-teal-500/10 to-emerald-500/5 dark:from-teal-900/20 dark:to-emerald-900/10 border border-teal-500/30 rounded-2xl p-5 hover:border-teal-500/60 transition-all cursor-pointer shadow-sm group"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold bg-teal-500/20 text-teal-700 dark:text-teal-300 px-2 py-0.5 rounded-full">
              Edital FAFIPA
            </span>
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
            Guia do Edital
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Consulte leis, resoluções CONAMA e todo o conteúdo programático oficial.
          </p>
        </div>
      </div>
    </div>
  );
};
