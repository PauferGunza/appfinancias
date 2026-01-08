
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Goals from './components/Goals';
import AIAdvisor from './components/AIAdvisor';
import { AppState, Currency, Transaction, TransactionType, Goal, Asset } from './types';

const INITIAL_STATE: AppState = {
  transactions: [
    { id: '1', description: 'Salário Mensal', amount: 250000, currency: Currency.AOA, type: TransactionType.INCOME, category: 'Salário', date: '2023-11-01' },
    { id: '2', description: 'Renda de Casa', amount: 80000, currency: Currency.AOA, type: TransactionType.EXPENSE, category: 'Renda', date: '2023-11-05' },
    { id: '3', description: 'Compras Candando', amount: 35000, currency: Currency.AOA, type: TransactionType.EXPENSE, category: 'Alimentação', date: '2023-11-10' },
  ],
  goals: [
    { id: '1', name: 'Fundo de Emergência', targetAmount: 1000000, currentAmount: 450000, currency: Currency.AOA, deadline: 'Dez 2024' },
    { id: '2', name: 'Comprar Computador', targetAmount: 650000, currentAmount: 120000, currency: Currency.AOA },
  ],
  assets: [
    { id: '1', name: 'Conta Poupança BAI', value: 450000, currency: Currency.AOA, category: 'Money' },
    { id: '2', name: 'Terreno em Talatona', value: 15000000, currency: Currency.AOA, category: 'Physical' },
  ],
  userCurrency: Currency.AOA,
  userName: 'Amigo',
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('agente_financas_state');
    return saved ? JSON.parse(saved) : INITIAL_STATE;
  });

  useEffect(() => {
    localStorage.setItem('agente_financas_state', JSON.stringify(state));
  }, [state]);

  const addTransaction = () => {
    const desc = window.prompt("Descrição da transação:");
    if (!desc) return;
    const amount = window.prompt("Valor:");
    if (!amount) return;
    const type = window.confirm("É um ganho? (OK para Ganho, Cancelar para Gasto)") ? TransactionType.INCOME : TransactionType.EXPENSE;

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      description: desc,
      amount: parseFloat(amount),
      currency: state.userCurrency,
      type: type,
      category: 'Outros',
      date: new Date().toISOString().split('T')[0]
    };

    setState(prev => ({
      ...prev,
      transactions: [...prev.transactions, newTransaction]
    }));
  };

  const addGoal = () => {
    const name = window.prompt("Nome da meta:");
    if (!name) return;
    const target = window.prompt("Valor do objetivo:");
    if (!target) return;

    const newGoal: Goal = {
      id: Date.now().toString(),
      name,
      targetAmount: parseFloat(target),
      currentAmount: 0,
      currency: state.userCurrency
    };

    setState(prev => ({
      ...prev,
      goals: [...prev.goals, newGoal]
    }));
  };

  const updateGoalProgress = (goalId: string, amount: number) => {
    setState(prev => ({
      ...prev,
      goals: prev.goals.map(g => g.id === goalId ? { ...g, currentAmount: g.currentAmount + amount } : g)
    }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard state={state} onAddTransaction={addTransaction} />;
      case 'goals':
        return <Goals state={state} onAddGoal={addGoal} onUpdateGoalProgress={updateGoalProgress} />;
      case 'advisor':
        return <AIAdvisor state={state} />;
      case 'transactions':
        return (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 min-h-[400px]">
            <h2 className="text-xl font-bold mb-6">Histórico de Transações</h2>
            <div className="space-y-4">
              {state.transactions.map(t => (
                <div key={t.id} className="flex justify-between items-center p-3 border-b border-slate-50">
                  <div>
                    <p className="font-medium">{t.description}</p>
                    <p className="text-xs text-slate-400">{t.date} • {t.category}</p>
                  </div>
                  <span className={`font-bold ${t.type === TransactionType.INCOME ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {t.type === TransactionType.INCOME ? '+' : '-'} {new Intl.NumberFormat('pt-AO', { style: 'currency', currency: t.currency }).format(t.amount)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      case 'patrimony':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Gestão de Património</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {state.assets.map(asset => (
                <div key={asset.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{asset.category}</p>
                    <h3 className="text-lg font-bold">{asset.name}</h3>
                  </div>
                  <p className="text-xl font-bold text-blue-600">
                    {new Intl.NumberFormat('pt-AO', { style: 'currency', currency: asset.currency }).format(asset.value)}
                  </p>
                </div>
              ))}
              <button 
                onClick={() => alert("Funcionalidade em desenvolvimento...")}
                className="bg-slate-50 border-2 border-dashed border-slate-200 p-6 rounded-2xl flex items-center justify-center text-slate-400 hover:border-blue-300 hover:text-blue-500 transition-all"
              >
                + Registrar Novo Ativo
              </button>
            </div>
          </div>
        );
      default:
        return <Dashboard state={state} onAddTransaction={addTransaction} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
