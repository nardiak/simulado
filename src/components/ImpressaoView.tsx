import React, { useState } from 'react';
import type { SubjectId, Question } from '../types';
import { ALL_QUESTIONS, getQuestionsBySubject, generateSimuladoQuestions } from '../data/questions';
import { SUBJECTS } from '../data/subjects';
import { Printer } from 'lucide-react';

export const ImpressaoView: React.FC = () => {
  const [selectedType, setSelectedType] = useState<'oficial_50' | 'materia_150' | 'todas_750'>('oficial_50');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('especifica');
  const [includeGabarito, setIncludeGabarito] = useState(true);
  const [includeExplanations, setIncludeExplanations] = useState(true);

  // Generate questions based on selections
  const questionsToPrint: Question[] = React.useMemo(() => {
    if (selectedType === 'oficial_50') {
      return generateSimuladoQuestions({
        mode: 'prova',
        subject: 'all',
        questionCount: 50,
        timeLimitMinutes: 240,
        shuffleQuestions: false,
        filterDifficulties: []
      });
    } else if (selectedType === 'materia_150') {
      return getQuestionsBySubject(selectedSubject);
    } else {
      return ALL_QUESTIONS;
    }
  }, [selectedType, selectedSubject]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      {/* Configuration Panel (Hidden when printing) */}
      <div className="no-print bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6 animate-fadeIn">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-700">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Printer className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Gerador de Caderno de Prova Impresso / PDF
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Gere um simulado diagramado no formato de concurso público oficial para imprimir ou salvar em PDF.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          {/* Preset Selector */}
          <div>
            <label className="block font-bold uppercase tracking-wider text-slate-500 mb-2">
              1. Formato do Caderno
            </label>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setSelectedType('oficial_50')}
                className={`w-full p-3 rounded-xl border text-left font-semibold transition-all ${
                  selectedType === 'oficial_50'
                    ? 'border-indigo-500 bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                🏆 Caderno Oficial Fundação FAFIPA (50 Questões Ponderadas)
              </button>

              <button
                type="button"
                onClick={() => setSelectedType('materia_150')}
                className={`w-full p-3 rounded-xl border text-left font-semibold transition-all ${
                  selectedType === 'materia_150'
                    ? 'border-indigo-500 bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                📚 Caderno Temático por Disciplina (150 Questões)
              </button>

              <button
                type="button"
                onClick={() => setSelectedType('todas_750')}
                className={`w-full p-3 rounded-xl border text-left font-semibold transition-all ${
                  selectedType === 'todas_750'
                    ? 'border-indigo-500 bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                📦 Livro Completo de Provas (Todas as 750 Questões)
              </button>
            </div>
          </div>

          {/* Subject selection (if 150) and Options */}
          <div className="space-y-4">
            {selectedType === 'materia_150' && (
              <div>
                <label className="block font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Disciplina Selecionada
                </label>
                <select
                  value={selectedSubject}
                  onChange={e => setSelectedSubject(e.target.value as SubjectId)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-medium"
                >
                  {SUBJECTS.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.icon} {s.name} (150 Qs)
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Opções da Folha Final
              </label>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeGabarito}
                    onChange={e => setIncludeGabarito(e.target.checked)}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Incluir Gabarito Oficial Resumido no final</span>
                </label>

                <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeExplanations}
                    onChange={e => setIncludeExplanations(e.target.checked)}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Incluir Resoluções Comentadas Passo a Passo</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Print Button */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Total a ser impresso: <strong>{questionsToPrint.length} questões</strong>
          </span>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white shadow-lg shadow-indigo-900/30 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir / Salvar em PDF (Ctrl + P)</span>
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* PRINTABLE DOCUMENT (Styled for screen preview and print page) */}
      {/* ============================================================ */}
      <div className="bg-white text-black p-8 sm:p-12 rounded-3xl shadow-xl border border-slate-200 print:border-none print:shadow-none print:p-0 print:m-0">
        {/* Cover Header */}
        <div className="border-4 border-black p-6 mb-8 text-center space-y-2">
          <div className="text-xs uppercase font-extrabold tracking-widest text-slate-600">
            CONCURSO PÚBLICO &bull; BANCA FUNDAÇÃO FAFIPA
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-black">
            CADERNO DE QUESTÕES &bull; ENGENHARIA AMBIENTAL
          </h1>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
            {selectedType === 'oficial_50'
              ? 'SIMULADO OFICIAL FUNDAÇÃO FAFIPA &bull; 50 QUESTÕES'
              : selectedType === 'materia_150'
              ? `CADERNO TEMÁTICO &bull; ${selectedSubject.toUpperCase()} &bull; 150 QUESTÕES`
              : 'COLETÂNEA COMPLETA &bull; 750 QUESTÕES COMENTADAS'}
          </div>

          <div className="pt-4 border-t border-black text-[11px] grid grid-cols-2 text-left leading-relaxed">
            <div>
              <p><strong>CANDIDATO(A):</strong> __________________________________________________</p>
              <p><strong>INSCRIÇÃO:</strong> ______________________ <strong>SALA:</strong> _________</p>
            </div>
            <div className="text-right">
              <p><strong>DURAÇÃO DA PROVA:</strong> 4 HORAS</p>
              <p><strong>LEIA ATENTAMENTE AS INSTRUÇÕES NO VERSO</strong></p>
            </div>
          </div>
        </div>

        {/* General Instructions Box */}
        <div className="border border-slate-400 p-4 rounded-lg mb-8 text-[11px] space-y-1 bg-slate-50 print:bg-transparent">
          <div className="font-bold uppercase mb-1">INSTRUÇÕES GERAIS:</div>
          <p>1. Verifique se este caderno contém a quantidade de questões indicada.</p>
          <p>2. Cada questão apresenta 5 (cinco) alternativas (A, B, C, D, E), sendo apenas uma correta.</p>
          <p>3. Utilize caneta esferográfica de tinta preta ou azul para preenchimento da folha de respostas.</p>
          <p>4. Não é permitida a consulta a qualquer material bibliográfico ou aparelho eletrônico.</p>
        </div>

        {/* Questions Section */}
        <div className="space-y-6">
          {questionsToPrint.map((q, idx) => (
            <div key={q.id} className="text-xs leading-relaxed border-b border-slate-200 pb-4 print:break-inside-avoid">
              <div className="font-bold text-sm mb-1.5 flex items-start gap-2">
                <span className="bg-black text-white px-1.5 py-0.2 text-xs rounded">
                  Q{idx + 1}
                </span>
                <span>({q.banca}) {q.statement}</span>
              </div>

              <div className="space-y-1 pl-4 mt-2">
                {q.options.map(opt => (
                  <div key={opt.id} className="flex items-start gap-2">
                    <span className="font-bold">({opt.id})</span>
                    <span>{opt.text}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Official Answer Key at the end */}
        {includeGabarito && (
          <div className="mt-12 pt-8 border-t-4 border-black print:page-break-before-always">
            <h2 className="text-lg font-black uppercase text-center mb-6">
              GABARITO OFICIAL
            </h2>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 text-center text-xs">
              {questionsToPrint.map((q, idx) => (
                <div key={q.id} className="border border-black p-1 rounded">
                  <span className="font-bold block text-[10px] text-slate-500">Q{idx + 1}</span>
                  <span className="text-sm font-black">{q.correctAnswer}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Commented Explanations at the end */}
        {includeExplanations && (
          <div className="mt-12 pt-8 border-t-4 border-black print:page-break-before-always space-y-4">
            <h2 className="text-lg font-black uppercase text-center mb-6">
              RESOLUÇÃO E GABARITO COMENTADO
            </h2>
            <div className="space-y-4 text-xs">
              {questionsToPrint.map((q, idx) => (
                <div key={q.id} className="border-b border-slate-200 pb-3 print:break-inside-avoid">
                  <div className="font-bold text-slate-900 mb-1">
                    Questão {idx + 1} &bull; Gabarito: ({q.correctAnswer}) &bull; Tópico: {q.topic}
                  </div>
                  <p className="text-slate-700 leading-relaxed">{q.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
