
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'transactions', label: 'Transações', icon: '💸' },
    { id: 'goals', label: 'Metas', icon: '🎯' },
    { id: 'patrimony', label: 'Património', icon: '🏠' },
    { id: 'advisor', label: 'Agente AI', icon: '🤖' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Mobile Header */}
      <header className="md:hidden gradient-bg text-white p-4 flex justify-between items-center shadow-lg">
        <h1 className="font-bold text-xl">Agente Finanças AI</h1>
        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">👤</div>
      </header>

      {/* Sidebar */}
      <nav className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 h-screen sticky top-0">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center text-white text-xl font-bold">AF</div>
            <h1 className="font-bold text-lg text-slate-800">Agente Finanças AI</h1>
          </div>
          
          <ul className="space-y-2">
            {tabs.map(tab => (
              <li key={tab.id}>
                <button
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    activeTab === tab.id 
                      ? 'bg-blue-50 text-blue-600 font-semibold shadow-sm' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                  }`}
                >
                  <span className="text-xl">{tab.icon}</span>
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="mt-auto p-6 border-t border-slate-100">
          <div className="bg-blue-50 p-4 rounded-xl">
            <p className="text-xs text-blue-600 font-medium mb-1">DICA DO DIA</p>
            <p className="text-xs text-slate-600">"Pague a si mesmo primeiro. Poupe pelo menos 10% do que ganha."</p>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-2 z-50">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center p-2 rounded-lg ${
              activeTab === tab.id ? 'text-blue-600' : 'text-slate-400'
            }`}
          >
            <span className="text-lg">{tab.icon}</span>
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
