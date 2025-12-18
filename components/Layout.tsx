
import React from 'react';
import { ViewState } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewState;
  onViewChange: (view: ViewState) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, onViewChange }) => {
  const navItems: { label: string; view: ViewState; icon: string }[] = [
    { label: 'Inicio', view: 'home', icon: '🏠' },
    { label: 'Colocaciones', view: 'collocations', icon: '📚' },
    { label: 'Verbos', view: 'verbs', icon: '🔗' },
    { label: 'Práctica', view: 'practice', icon: '✍️' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-5 flex justify-between items-center">
          <button 
            onClick={() => onViewChange('home')}
            className="flex items-center space-x-3 group"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200 transition-transform group-hover:scale-110">
              <span className="text-xl font-black">H</span>
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-xl font-black tracking-tighter text-slate-900 uppercase">HispaLingua</span>
              <span className="text-[10px] font-black text-indigo-600 tracking-[0.2em] uppercase pl-0.5">Nivel B2</span>
            </div>
          </button>
          
          <nav className="hidden md:flex items-center space-x-1 p-1 bg-slate-100/50 rounded-2xl border border-slate-200/50">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => onViewChange(item.view)}
                className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl text-sm font-black transition-all ${
                  activeView === item.view
                    ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200'
                    : 'text-slate-500 hover:text-indigo-500 hover:bg-white/40'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-6 sm:px-10 py-12 w-full">
        {children}
      </main>

      {/* Mobile Nav */}
      <footer className="bg-white/90 backdrop-blur-lg border-t border-slate-200 md:hidden sticky bottom-0 z-50 shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
        <div className="flex justify-around py-4 px-2">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => onViewChange(item.view)}
              className="flex flex-col items-center space-y-1 w-20 transition-all active:scale-90"
            >
              <span className={`text-2xl transition-all ${activeView === item.view ? 'scale-125 -translate-y-1 drop-shadow-md' : 'grayscale opacity-60 opacity-100 grayscale-0'}`}>{item.icon}</span>
              <span className={`text-[10px] font-black tracking-tighter uppercase ${activeView === item.view ? 'text-indigo-600' : 'text-slate-400'}`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
};

export default Layout;
