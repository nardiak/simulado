import React from 'react';
import type { SubjectId, ViewState } from '../types';
import { SUBJECTS } from '../data/subjects';
import { 
  CheckCircle2, 
  Scale, 
  Sparkles, 
  Play
} from 'lucide-react';

interface EditalInfoViewProps {
  onExploreSubject: (subjectId: SubjectId) => void;
  onNavigate?: (view: ViewState) => void;
}

export const EditalInfoView: React.FC<EditalInfoViewProps> = ({
  onExploreSubject
}) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn pb-16">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 rounded-3xl p-6 sm:p-8 border border-slate-700 text-white shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 bg-teal-500/20 text-teal-300 border border-teal-500/30">
          <Scale className="w-3.5 h-3.5" />
          Conteúdo Programático Oficial
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Edital Fundação FAFIPA &middot; Engenharia Ambiental
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
          Guia estruturado com todas as leis federais, resoluções CONAMA, normas técnicas ABNT e conteúdos programáticos exigidos pela banca Fundação FAFIPA, mapeados para o banco de 750 questões.
        </p>
      </div>

      {/* 5 Subjects Detailed Cards */}
      <div className="space-y-6">
        {SUBJECTS.map(subj => (
          <div
            key={subj.id}
            className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{subj.icon}</span>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {subj.name}
                  </h2>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {subj.totalQuestions} Questões Comentadas no Banco
                  </span>
                </div>
              </div>

              <button
                onClick={() => onExploreSubject(subj.id)}
                className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm transition-colors cursor-pointer self-start sm:self-auto"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Estudar 150 Questões</span>
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {subj.description}
            </p>

            {/* Topics Grid */}
            <div className="bg-slate-50 dark:bg-slate-900/60 rounded-2xl p-4 border border-slate-100 dark:border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-3">
                Tópicos Detalhados Cobrados no Edital:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {subj.topics.map((topic, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="leading-snug">{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Strategic Study Tips Box */}
      <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 space-y-4">
        <h2 className="text-base sm:text-lg font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-600" />
          Dicas Estratégicas para Aprovação na Banca Fundação FAFIPA
        </h2>
        <ul className="space-y-2 text-xs sm:text-sm text-emerald-950 dark:text-emerald-100">
          <li className="flex items-start gap-2">
            <span className="font-bold text-emerald-600">&bull;</span>
            <span><strong>Legislação Literal:</strong> A banca Fundação FAFIPA cobra com frequência o texto literal das leis principais (PNMA Lei 6.938/81, Recursos Hídricos Lei 9.433/97 e Lei Estadual PR 12.726/99, PNRS Lei 12.305/10, SNUC Lei 9.985/00 e Crimes Ambientais Lei 9.605/98 e Dec. 6.514/08).</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold text-emerald-600">&bull;</span>
            <span><strong>Parâmetros CONAMA e Normas Técnicas:</strong> Memorize os limites numéricos clássicos (DBO &lt; 120 mg/L ou 60% abatimento na Res. 430; Turbidez &lt; 0,5 uT na Portaria 888; Padrões de Solo na Res. 420; Resíduos na NBR 10.004).</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold text-emerald-600">&bull;</span>
            <span><strong>Improbidade Administrativa Atualizada:</strong> Lembre-se de que a Lei 14.230/2021 revogou a modalidade culposa, exigindo agora dolo específico em todos os tipos.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold text-emerald-600">&bull;</span>
            <span><strong>Gestão do Tempo de Prova:</strong> Treine com o cronômetro oficial de 4 horas para as 50 questões para acostumar o ritmo de leitura e marcação do cartão-resposta.</span>
          </li>
        </ul>
      </div>
    </div>
  );
};
