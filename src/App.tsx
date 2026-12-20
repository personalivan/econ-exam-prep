import { useEffect, useState } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { BottomNav } from './components/BottomNav';
import { Icon } from './components/Icon';
import { HomePage } from './features/home/HomePage';
import { TopicsPage } from './features/topics/TopicsPage';
import { TopicPage } from './features/topic/TopicPage';
import { TrainerPage } from './features/trainer/TrainerPage';
import { ExamPage } from './features/exam/ExamPage';
import { LiteraturePage } from './features/literature/LiteraturePage';
import { FormulasPage } from './features/formulas/FormulasPage';
import { ProgressPage } from './features/progress/ProgressPage';
import { MorePage } from './features/more/MorePage';

function ThemeToggle() {
  const [theme, setTheme] = useState(() => localStorage.getItem('eep-theme') ?? 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('eep-theme', theme);
  }, [theme]);
  return (
    <button
      className="icon-btn"
      aria-label="Переключить тему"
      title="Светлая/тёмная тема"
      onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
    >
      <Icon name={theme === 'light' ? 'moon' : 'sun'} size={19} />
    </button>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="app">
        <header className="topbar">
          <img src="./favicon.svg" alt="" className="logo" />
          <h1>Экономика и управление</h1>
          <ThemeToggle />
        </header>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/temy" element={<TopicsPage />} />
          <Route path="/tema/:id" element={<TopicPage />} />
          <Route path="/trener" element={<TrainerPage />} />
          <Route path="/ekzamen" element={<ExamPage />} />
          <Route path="/literatura" element={<LiteraturePage />} />
          <Route path="/formuly" element={<FormulasPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/esche" element={<MorePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
        <BottomNav />
      </div>
    </HashRouter>
  );
}
