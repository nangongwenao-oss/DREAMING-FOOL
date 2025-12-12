import React, { useState, useEffect } from 'react';
import { View, User, THEME } from './types';
import Login from './views/Login';
import QiwuLun from './views/QiwuLun';
import Dreamscape from './views/Dreamscape';
import DreamForge from './views/DreamForge';
import EthicalDrill from './views/EthicalDrill';
import Humility from './views/Humility';
import { LayoutDashboard, Brain, Feather, ShieldAlert, Activity, User as UserIcon } from 'lucide-react';

// Background Component
const InkBackground = () => (
  <div className="ink-bg">
    <div className="ink-blob" style={{ top: '20%', left: '20%', width: '400px', height: '400px', animationDelay: '0s' }}></div>
    <div className="ink-blob" style={{ top: '60%', right: '10%', width: '300px', height: '300px', animationDelay: '2s' }}></div>
    <div className="ink-blob" style={{ top: '10%', right: '30%', width: '200px', height: '200px', animationDelay: '4s' }}></div>
  </div>
);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.LOGIN);
  const [user, setUser] = useState<User | null>(null);

  // Global Humility Score Management
  const updateHumility = (points: number) => {
    if (user) {
      setUser(prev => prev ? ({
        ...prev,
        humilityScore: Math.min(100, Math.max(0, prev.humilityScore + points))
      }) : null);
    }
  };

  const renderView = () => {
    switch (currentView) {
      case View.LOGIN:
        return <Login onLoginSuccess={(u) => { setUser(u); setCurrentView(View.QIWU_LUN); }} />;
      case View.QIWU_LUN:
        return <QiwuLun />;
      case View.DREAMSCAPE:
        return <Dreamscape onEmpathyGiven={() => updateHumility(5)} />;
      case View.DREAM_FORGE:
        return <DreamForge />;
      case View.ETHICAL_DRILL:
        return <EthicalDrill onVote={() => updateHumility(2)} />;
      case View.HUMILITY:
        return <Humility user={user} />;
      default:
        return <QiwuLun />;
    }
  };

  const NavItem = ({ view, icon: Icon, label }: { view: View; icon: any; label: string }) => {
    const isActive = currentView === view;
    return (
      <button
        onClick={() => setCurrentView(view)}
        className={`flex flex-col items-center justify-center p-2 w-full transition-all duration-300 ${isActive ? 'text-[#DAA520]' : 'text-gray-500 hover:text-gray-300'}`}
      >
        <Icon size={24} className={isActive ? 'drop-shadow-[0_0_8px_rgba(218,165,32,0.5)]' : ''} />
        <span className="text-[10px] mt-1 font-serif-sc tracking-widest">{label}</span>
      </button>
    );
  };

  return (
    <div className="min-h-screen text-[#E5E5E5] flex flex-col relative overflow-hidden">
      <InkBackground />
      
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 md:pb-0 md:pl-24 relative z-10 custom-scrollbar">
        {user || currentView === View.LOGIN ? renderView() : <Login onLoginSuccess={(u) => { setUser(u); setCurrentView(View.QIWU_LUN); }} />}
      </main>

      {/* Navigation - Bottom on Mobile, Left on Desktop */}
      {user && currentView !== View.LOGIN && (
        <nav className="glass-panel fixed bottom-0 left-0 w-full md:w-24 md:h-full md:flex-col md:border-t-0 md:border-r border-t border-[#DAA520]/20 z-50 flex justify-around md:justify-center md:gap-8 py-2 md:py-0">
           {/* Logo Area for Desktop */}
           <div className="hidden md:flex absolute top-8 w-full justify-center">
              <div className="w-10 h-10 border border-[#DAA520] rounded-full flex items-center justify-center">
                 <span className="font-serif-sc text-[#DAA520] text-xs">道</span>
              </div>
           </div>

          <NavItem view={View.QIWU_LUN} icon={Brain} label="齐物论" />
          <NavItem view={View.DREAMSCAPE} icon={Activity} label="梦境" />
          <NavItem view={View.DREAM_FORGE} icon={Feather} label="造梦府" />
          <NavItem view={View.ETHICAL_DRILL} icon={ShieldAlert} label="演武" />
          <NavItem view={View.HUMILITY} icon={UserIcon} label="谦逊" />
        </nav>
      )}
    </div>
  );
};

export default App;
