
import React from 'react';
import { AppState, TransactionType } from '../types';
import { formatCurrency } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  state: AppState;
  onAddTransaction: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ state, onAddTransaction }) => {
  const incomes = state.transactions
    .filter(t => t.type === TransactionType.INCOME)
    .reduce((acc, curr) => acc + curr.amount, 0);
  
  const expenses = state.transactions
    .filter(t => t.type === TransactionType.EXPENSE || t.type === TransactionType.LOSS)
    .reduce((acc, curr) => acc + curr.amount, 0);

  const debts = state.transactions
    .filter(t => t.type === TransactionType.DEBT)
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = incomes - expenses;
  const netWorth = state.assets.reduce((acc, curr) => acc + curr.value, 0) - debts;

  const chartData = [
    { name: 'Entradas', value: incomes, color: '#10b981' },
    { name: 'Saídas', value: expenses, color: '#ef4444' },
    { name: 'Dívidas', value: debts, color: '#f59e0b' },
  ];

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Olá, {state.userName}!</h2>
          <p className="text-slate-500 text-sm">Bem-vindo ao seu resumo financeiro de hoje.</p>
        </div>
        <button 
          onClick={onAddTransaction}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-md flex items-center gap-2"
        >
          <span className="text-xl">+</span> Adicionar
        </button>
      </header>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm font-medium mb-1">Saldo Atual</p>
          <p className="text-2xl font-bold text-slate-900">{formatCurrency(balance, state.userCurrency)}</p>
          <div className="mt-2 flex items-center text-xs font-medium text-emerald-600">
            <span>Disponível para uso</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm font-medium mb-1">Ganhos Totais</p>
          <p className="text-2xl font-bold text-emerald-600">{formatCurrency(incomes, state.userCurrency)}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm font-medium mb-1">Gastos Totais</p>
          <p className="text-2xl font-bold text-rose-500">{formatCurrency(expenses, state.userCurrency)}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm font-medium mb-1">Património Líquido</p>
          <p className="text-2xl font-bold text-blue-600">{formatCurrency(netWorth, state.userCurrency)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts Section */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Movimentações</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={60}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Quick Insight */}
        <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden flex flex-col justify-between">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">💡</span>
              <h3 className="font-bold">Dica Inteligente</h3>
            </div>
            <p className="text-blue-50 text-sm leading-relaxed">
              {balance > 0 
                ? "Ótimo trabalho! Você tem um saldo positivo. Considere colocar 20% disso numa conta de poupança para imprevistos." 
                : "Atenção: Seus gastos estão superando seus ganhos. Tente identificar despesas não essenciais que podem ser cortadas este mês."}
            </p>
          </div>
          <button className="mt-6 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all backdrop-blur-md">
            Ver análise completa
          </button>
          
          {/* Decorative circles */}
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full"></div>
          <div className="absolute -left-4 -top-4 w-24 h-24 bg-white/5 rounded-full"></div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-800">Transações Recentes</h3>
          <button className="text-blue-600 text-sm font-semibold hover:underline">Ver todas</button>
        </div>
        <div className="divide-y divide-slate-50">
          {state.transactions.length === 0 ? (
            <div className="p-10 text-center text-slate-400">
              Nenhuma transação registrada ainda.
            </div>
          ) : (
            state.transactions.slice(-5).reverse().map((t) => (
              <div key={t.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                    t.type === TransactionType.INCOME ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                  }`}>
                    {t.type === TransactionType.INCOME ? '↑' : '↓'}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">{t.description}</p>
                    <p className="text-xs text-slate-500">{t.category} • {t.date}</p>
                  </div>
                </div>
                <p className={`font-bold ${
                  t.type === TransactionType.INCOME ? 'text-emerald-600' : 'text-rose-600'
                }`}>
                  {t.type === TransactionType.INCOME ? '+' : '-'} {formatCurrency(t.amount, t.currency)}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
