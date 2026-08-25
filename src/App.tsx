import React, { useState, useEffect } from 'react';
import type { ViewState, SubjectId, SimuladoConfig, SimuladoHistoryItem, UserStats } from './types';
import { Navbar } from './components/Navbar';
import { Dashboard } from './components/Dashboard';
import { SimuladoView } from './components/SimuladoView';
import { QuestoesExplorer } from './components/QuestoesExplorer';
import { CadernoErros } from './components/CadernoErros';
import { EstatisticasView } from './components/EstatisticasView';
import { ImpressaoView } from './components/ImpressaoView';
import { EditalInfoView } from './components/EditalInfoView';
import { 
  loadUserStats, 
  saveUserStats, 
  loadFavorites, 
  loadWrongAnswers, 
  addHistoryItem, 
  resetAllData 
} from './utils/storage';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [stats, setStats] = useState<UserStats>(loadUserStats());
  const [favorites, setFavorites] = useState<number[]>(loadFavorites());
  const [wrongAnswers, setWrongAnswers] = useState<number[]>(loadWrongAnswers());
  const [activeSimuladoConfig, setActiveSimuladoConfig] = useState<SimuladoConfig | null>(null);
  const [explorerSubject, setExplorerSubject] = useState<SubjectId | null>(null);
  const [explorerFavoritesOnly, setExplorerFavoritesOnly] = useState<boolean>(false);

  // Dark mode state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('simulado_fafipa_theme_v1');
    return saved ? saved === 'dark' : true;
  });

  // Font size state
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>(() => {
    const saved = localStorage.getItem('simulado_fafipa_font_size_v1');
    return (saved as any) || 'normal';
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('simulado_fafipa_theme_v1', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('simulado_fafipa_theme_v1', 'light');
    }
  }, [darkMode]);

  const handleToggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const handleChangeFontSize = (size: 'normal' | 'large' | 'xlarge') => {
    setFontSize(size);
    localStorage.setItem('simulado_fafipa_font_size_v1', size);
  };

  // Refresh counts
  const refreshStorageCounts = () => {
    setFavorites(loadFavorites());
    setWrongAnswers(loadWrongAnswers());
    setStats(loadUserStats());
  };

  // Start a new simulado from any screen
  const handleStartSimulado = (config: SimuladoConfig) => {
    setActiveSimuladoConfig(config);
    setCurrentView('simulado');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Explore subject directly
  const handleExploreSubject = (subjectId: SubjectId) => {
    setExplorerSubject(subjectId);
    setExplorerFavoritesOnly(false);
    setCurrentView('questoes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Navigate to favorites
  const handleNavigate = (view: ViewState) => {
    if (view === 'favoritas') {
      setExplorerFavoritesOnly(true);
      setExplorerSubject(null);
      setCurrentView('questoes');
    } else if (view === 'questoes') {
      setExplorerFavoritesOnly(false);
      setExplorerSubject(null);
      setCurrentView('questoes');
    } else if (view === 'simulado') {
      setActiveSimuladoConfig(null);
      setCurrentView('simulado');
    } else {
      setCurrentView(view);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Simulado finished
  const handleFinishSimulado = (
    historyItem: SimuladoHistoryItem,
    _correctQuestions: number[],
    _wrongQuestions: number[]
  ) => {
    addHistoryItem(historyItem);

    // Update global stats
    const currentStats = loadUserStats();
    const updatedStats: UserStats = {
      ...currentStats,
      totalAnswered: currentStats.totalAnswered + historyItem.totalQuestions,
      totalCorrect: currentStats.totalCorrect + historyItem.correctAnswers,
      totalWrong: currentStats.totalWrong + historyItem.wrongAnswers,
      recentSimulados: [historyItem, ...(currentStats.recentSimulados || [])].slice(0, 50)
    };

    // Update bySubject
    Object.entries(historyItem.bySubject).forEach(([subj, val]) => {
      const s = subj as SubjectId;
      if (updatedStats.bySubject[s]) {
        updatedStats.bySubject[s].total += val.total;
        updatedStats.bySubject[s].correct += val.correct;
        updatedStats.bySubject[s].wrong += val.wrong;
      }
    });

    saveUserStats(updatedStats);
    setStats(updatedStats);
    refreshStorageCounts();
  };

  // Reset stats
  const handleResetStats = () => {
    resetAllData();
    setStats(loadUserStats());
    setFavorites([]);
    setWrongAnswers([]);
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      {/* Top Navigation */}
      <Navbar
        currentView={currentView === 'questoes' && explorerFavoritesOnly ? 'favoritas' : currentView}
        onNavigate={handleNavigate}
        totalAnswered={stats.totalAnswered}
        totalCorrect={stats.totalCorrect}
        favoriteCount={favorites.length}
        wrongCount={wrongAnswers.length}
        darkMode={darkMode}
        onToggleDarkMode={handleToggleDarkMode}
        fontSize={fontSize}
        onChangeFontSize={handleChangeFontSize}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {currentView === 'dashboard' && (
          <Dashboard
            stats={stats}
            onStartSimulado={handleStartSimulado}
            onExploreSubject={handleExploreSubject}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'simulado' && (
          <SimuladoView
            initialConfig={activeSimuladoConfig}
            onFinishSimulado={handleFinishSimulado}
            onBackToDashboard={() => setCurrentView('dashboard')}
            fontSize={fontSize}
          />
        )}

        {currentView === 'questoes' && (
          <QuestoesExplorer
            initialSubject={explorerSubject}
            initialFavoritesOnly={explorerFavoritesOnly}
            fontSize={fontSize}
          />
        )}

        {currentView === 'caderno_erros' && (
          <CadernoErros
            onStartSimulado={handleStartSimulado}
            fontSize={fontSize}
          />
        )}

        {currentView === 'estatisticas' && (
          <EstatisticasView
            stats={stats}
            onResetStats={handleResetStats}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'impressao' && (
          <ImpressaoView />
        )}

        {currentView === 'edital' && (
          <EditalInfoView
            onExploreSubject={handleExploreSubject}
            onNavigate={handleNavigate}
          />
        )}
      </main>
    </div>
  );
};

export default App;
