
import React from 'react';
import { AppState, Goal } from '../types';
import { formatCurrency } from '../constants';

interface GoalsProps {
  state: AppState;
  onAddGoal: () => void;
  onUpdateGoalProgress: (goalId: string, amount: number) => void;
}

const Goals: React.FC<GoalsProps> = ({ state, onAddGoal, onUpdateGoalProgress }) => {
  return (
    <div className="space-y-6 pb-20 md:pb-0">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Suas Metas</h2>
          <p className="text-slate-500 text-sm">Transforme seus sonhos em planos concretos.</p>
        </div>
        <button 
          onClick={onAddGoal}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-md flex items-center gap-2"
        >
          <span className="text-xl">+</span> Nova Meta
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {state.goals.length === 0 ? (
          <div className="col-span-full bg-white p-12 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
            <div className="text-6xl mb-4">🎯</div>
            <h3 className="text-xl font-bold text-slate-800">Crie sua primeira meta!</h3>
            <p className="text-slate-500 mt-2 max-w-sm">
              Seja para um fundo de emergência, uma viagem ou comprar sua casa, nós te ajudamos a chegar lá.
            </p>
            <button 
              onClick={onAddGoal}
              className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-blue-700 transition-all"
            >
              Começar agora
            </button>
          </div>
        ) : (
          state.goals.map((goal) => {
            const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
            return (
              <div key={goal.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center text-2xl">
                    {progress >= 100 ? '✅' : '🎯'}
                  </div>
                  <span className="text-xs font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-full">
                    {goal.deadline ? `Até ${goal.deadline}` : 'Sem prazo'}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-slate-800 mb-1">{goal.name}</h3>
                <p className="text-slate-400 text-sm mb-4">
                  Faltam {formatCurrency(goal.targetAmount - goal.currentAmount, goal.currency)}
                </p>

                <div className="mt-auto">
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span className="text-slate-700">{progress.toFixed(0)}% concluído</span>
                    <span className="text-slate-400">{formatCurrency(goal.targetAmount, goal.currency)}</span>
                  </div>
                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-1000 ${progress >= 100 ? 'bg-emerald-500' : 'bg-blue-500'}`}
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                  
                  <div className="mt-6 flex gap-2">
                    <button 
                      onClick={() => {
                        const amount = window.prompt("Quanto você quer adicionar a esta meta?");
                        if (amount) onUpdateGoalProgress(goal.id, parseFloat(amount));
                      }}
                      className="flex-1 bg-slate-800 text-white text-sm font-semibold py-2 rounded-lg hover:bg-slate-900 transition-colors"
                    >
                      Adicionar Fundo
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {state.goals.length > 0 && (
        <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
          <h4 className="font-bold text-emerald-800 mb-2">💡 Dica de Especialista</h4>
          <p className="text-emerald-700 text-sm leading-relaxed">
            Metas de curto prazo (menos de 1 ano) devem ser mantidas em aplicações de baixo risco e alta liquidez no seu banco em Angola. 
            Metas de longo prazo podem se beneficiar de investimentos diversificados.
          </p>
        </div>
      )}
    </div>
  );
};

export default Goals;
