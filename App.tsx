import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Alerts from './pages/Alerts';
import About from './pages/About';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.LANDING);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case Page.LANDING:
        return <Landing setPage={setCurrentPage} />;
      case Page.DASHBOARD:
        return <Dashboard />;
      case Page.ANALYTICS:
        return <Analytics />;
      case Page.ALERTS:
        return <Alerts />;
      case Page.ABOUT:
        return <About />;
      default:
        return <Landing setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="flex bg-wild-black min-h-screen text-slate-200 font-sans selection:bg-wild-accent selection:text-wild-black">
      {/* Sidebar is hidden on Landing to maximize immersive effect, or we can overlay it. 
          Based on the "National Geographic" style, we usually want the landing to be pure.
          However, for navigation continuity, let's keep it but perhaps transparent on Landing.
      */}
      <Sidebar 
        currentPage={currentPage} 
        setPage={setCurrentPage} 
        isMobileOpen={isMobileOpen} 
        setIsMobileOpen={setIsMobileOpen} 
      />
      
      <main className={`flex-1 transition-all duration-300 ${currentPage === Page.LANDING ? 'ml-0' : 'md:ml-20'}`}>
        {renderPage()}
      </main>
    </div>
  );
};

export default App;