import React from 'react';
import type { ViewState } from '../types';
import { 
  BookOpen, 
  Award, 
  HelpCircle, 
  BarChart2, 
  Printer, 
  FileText, 
  AlertCircle, 
  Star, 
  CheckCircle, 
  Moon, 
  Sun,
  Layers,
  Sparkles
} from 'lucide-react';

interface NavbarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  totalAnswered: number;
  totalCorrect: number;
  favoriteCount: number;
  wrongCount: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  fontSize: 'normal' | 'large' | 'xlarge';
  onChangeFontSize: (size: 'normal' | 'large' | 'xlarge') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  totalAnswered,
  totalCorrect,
  favoriteCount,
  wrongCount,
  darkMode,
  onToggleDarkMode,
  fontSize,
  onChangeFontSize
}) => {
  const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const navItems: { id: ViewState; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'dashboard', label: 'Início', icon: <Layers className="w-4 h-4" /> },
    { id: 'simulado', label: 'Fazer Simulado', icon: <Award className="w-4 h-4" /> },
    { id: 'questoes', label: 'Banco 750 Questões', icon: <HelpCircle className="w-4 h-4" /> },
    { id: 'caderno_erros', label: 'Caderno de Erros', icon: <AlertCircle className="w-4 h-4 text-amber-500" />, badge: wrongCount },
    { id: 'favoritas', label: 'Favoritas', icon: <Star className="w-4 h-4 text-yellow-400" />, badge: favoriteCount },
    { id: 'estatisticas', label: 'Desempenho', icon: <BarChart2 className="w-4 h-4" /> },
    { id: 'impressao', label: 'Imprimir / PDF', icon: <Printer className="w-4 h-4" /> },
    { id: 'edital', label: 'Edital FAFIPA', icon: <FileText className="w-4 h-4" /> }
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-white shadow-lg no-print">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            onClick={() => onNavigate('dashboard')} 
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-md shadow-emerald-900/40 group-hover:scale-105 transition-transform">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-white tracking-tight">Simulado FAFIPA</span>
                <span className="text-[10px] uppercase font-extrabold tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                  Eng. Ambiental
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">750 Questões Comentadas &middot; 100% Edital Fundação FAFIPA</p>
            </div>
          </div>

          {/* Quick Stats Pill */}
          <div className="hidden md:flex items-center gap-3 bg-slate-800/80 border border-slate-700/60 rounded-full px-4 py-1.5 text-xs">
            <div className="flex items-center gap-1.5 text-slate-300">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>{totalAnswered} resolvidas</span>
            </div>
            <span className="text-slate-600">|</span>
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span className={`font-semibold ${accuracy >= 70 ? 'text-emerald-400' : accuracy >= 50 ? 'text-amber-400' : 'text-slate-300'}`}>
                {accuracy}% acertos
              </span>
            </div>
          </div>

          {/* Font Controls & Theme Toggle */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700 text-xs">
              <button
                onClick={() => onChangeFontSize('normal')}
                title="Tamanho de fonte normal"
                className={`px-2 py-1 rounded font-medium transition-colors ${fontSize === 'normal' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
              >
                A
              </button>
              <button
                onClick={() => onChangeFontSize('large')}
                title="Fonte média"
                className={`px-2 py-1 rounded font-medium transition-colors ${fontSize === 'large' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
              >
                A+
              </button>
              <button
                onClick={() => onChangeFontSize('xlarge')}
                title="Fonte grande"
                className={`px-2 py-1 rounded font-medium transition-colors ${fontSize === 'xlarge' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
              >
                A++
              </button>
            </div>

            <button
              onClick={onToggleDarkMode}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              title={darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'}
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-300" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <nav className="flex space-x-1 overflow-x-auto scrollbar-none py-1 border-t border-slate-800/60">
          {navItems.map(item => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isActive ? 'bg-white text-emerald-800' : 'bg-slate-700 text-slate-200'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
