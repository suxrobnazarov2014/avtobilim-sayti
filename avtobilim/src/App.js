import React, { useState } from 'react';
import './styles/App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ExamPage from './pages/ExamPage';
import MarathonPage from './pages/MarathonPage';
import RandomPage from './pages/RandomPage';
import LessonsPage from './pages/LessonsPage';
import BiletsPage from './pages/BiletsPage';
import MistakesPage from './pages/MistakesPage';
import StatsPage from './pages/StatsPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  const [currentPage, setCurrentPage] = useState('/');

  const handleNavigation = (path) => {
    setCurrentPage(path);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch(currentPage) {
      case '/exam':
        return <ExamPage onNavigate={handleNavigation} />;
      case '/marathon':
        return <MarathonPage onNavigate={handleNavigation} />;
      case '/random':
        return <RandomPage onNavigate={handleNavigation} />;
      case '/lessons':
        return <LessonsPage onNavigate={handleNavigation} />;
      case '/bilets':
        return <BiletsPage onNavigate={handleNavigation} />;
      case '/mistakes':
        return <MistakesPage onNavigate={handleNavigation} />;
      case '/stats':
        return <StatsPage onNavigate={handleNavigation} />;
      case '/settings':
        return <SettingsPage onNavigate={handleNavigation} />;
      case '/':
      default:
        return <HomePage onNavigate={handleNavigation} />;
    }
  };

  return (
    <div>
      <Header onNavigate={handleNavigation} />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
