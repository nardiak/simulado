import React from 'react';
import type { UserStats, ViewState } from '../types';
import { SUBJECTS } from '../data/subjects';
import { 
  BarChart3, 
  Clock, 
  Trash2, 
  Target
} from 'lucide-react';

interface EstatisticasViewProps {
  stats: UserStats;
  onResetStats: () => void;
  onNavigate: (view: ViewState) => void;
}

export const EstatisticasView: React.FC<EstatisticasViewProps> = ({
  stats,
  onResetStats,
  onNavigate
}) => {
  const totalQuestions = 750;
  const accuracy = stats.totalAnswered > 0
    ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100)
    : 0;

  const coveragePercent = Math.min(100, Math.round((stats.totalAnswered / totalQuestions) * 100));

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
  };

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn pb-16">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            Painel Analítico de Desempenho
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Acompanhe a sua evolução por matéria, taxa de precisão e histórico de simulados realizados.
          </p>
        </div>

        <button
          onClick={() => {
            if (window.confirm('Tem certeza que deseja apagar todo o seu histórico e zerar as estatísticas?')) {
              onResetStats();
            }
          }}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors self-start sm:self-auto"
        >
          <Trash2 className="w-4 h-4" />
          <span>Resetar Histórico</span>
        </button>
      </div>

      {/* Global Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Questões Resolvidas
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              {stats.totalAnswered}
            </span>
            <span className="text-xs text-slate-400">/ 750</span>
          </div>
          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold block mt-1">
            {coveragePercent}% do edital coberto
          </span>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Precisão Média
          </span>
          <div className="flex items-baseline gap-2">
            <span className={`text-2xl sm:text-3xl font-black ${
              accuracy >= 70 ? 'text-emerald-500' : accuracy >= 50 ? 'text-amber-500' : 'text-slate-700 dark:text-slate-300'
            }`}>
              {accuracy}%
            </span>
          </div>
          <span className="text-[11px] text-slate-400 block mt-1">
            {stats.totalCorrect} acertos &bull; {stats.totalWrong} erros
          </span>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Simulados Concluídos
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-teal-600 dark:text-teal-400">
              {stats.recentSimulados.length}
            </span>
            <span className="text-xs text-slate-400">provas</span>
          </div>
          <span className="text-[11px] text-slate-400 block mt-1">
            Último há pouco
          </span>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Caderno de Erros
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-amber-500">
              {stats.wrongQuestionIds?.length || 0}
            </span>
            <span className="text-xs text-slate-400">pendentes</span>
          </div>
          <button
            onClick={() => onNavigate('caderno_erros')}
            className="text-[11px] text-amber-600 dark:text-amber-400 font-bold block mt-1 hover:underline text-left cursor-pointer"
          >
            Revisar erros &rarr;
          </button>
        </div>
      </div>

      {/* Performance by Subject Bars */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Target className="w-5 h-5 text-emerald-600" />
            Aproveitamento por Disciplina
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Diagnóstico detalhado dos seus pontos fortes e áreas que necessitam de mais treino.
          </p>
        </div>

        <div className="space-y-4">
          {SUBJECTS.map(subj => {
            const data = stats.bySubject[subj.id];
            const answered = data?.total || 0;
            const correct = data?.correct || 0;
            const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
            const totalInBank = subj.totalQuestions;

            return (
              <div key={subj.id} className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                  <span className="flex items-center gap-2 text-slate-900 dark:text-white">
                    <span className="text-lg">{subj.icon}</span>
                    <span>{subj.name}</span>
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400 font-normal">
                      {answered} de {totalInBank} feitas
                    </span>
                    <span className={`font-bold ${pct >= 70 ? 'text-emerald-500' : pct >= 50 ? 'text-amber-500' : 'text-slate-400'}`}>
                      {pct}% ({correct} acertos)
                    </span>
                  </div>
                </div>

                <div className="w-full h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      pct >= 70
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                        : pct >= 50
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-500'
                        : answered > 0
                        ? 'bg-red-500'
                        : 'bg-slate-300 dark:bg-slate-600'
                    }`}
                    style={{ width: `${Math.max(5, pct)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* History of Completed Exams Table */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-emerald-600" />
          Histórico dos Últimos Simulados
        </h2>

        {stats.recentSimulados.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-400">
            Nenhum simulado registrado ainda. Inicie um simulado para registrar suas métricas!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-700 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                  <th className="pb-3">Data / Hora</th>
                  <th className="pb-3">Abrangência</th>
                  <th className="pb-3">Modo</th>
                  <th className="pb-3">Questões</th>
                  <th className="pb-3">Tempo Gasto</th>
                  <th className="pb-3 text-right">Resultado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
                {stats.recentSimulados.slice(0, 15).map(sim => (
                  <tr key={sim.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors">
                    <td className="py-3 text-slate-600 dark:text-slate-300">
                      {formatDate(sim.date)}
                    </td>
                    <td className="py-3 font-semibold text-slate-800 dark:text-slate-100">
                      {sim.subject === 'all' ? '🏆 Prova Completa' : sim.subject}
                    </td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        sim.mode === 'prova' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {sim.mode === 'prova' ? 'Prova Real' : 'Estudo'}
                      </span>
                    </td>
                    <td className="py-3 text-slate-600 dark:text-slate-300">
                      {sim.correctAnswers} / {sim.totalQuestions}
                    </td>
                    <td className="py-3 text-slate-500">
                      {formatTime(sim.timeSpentSeconds)}
                    </td>
                    <td className="py-3 text-right font-bold">
                      <span className={sim.scorePercentage >= 70 ? 'text-emerald-500' : 'text-amber-500'}>
                        {sim.scorePercentage}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
