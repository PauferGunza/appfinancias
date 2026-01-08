
import React, { useState, useRef, useEffect } from 'react';
import { AppState } from '../types';
import { getFinancialAdvice } from '../services/geminiService';

interface Message {
  role: 'user' | 'ai';
  content: string;
}

interface AIAdvisorProps {
  state: AppState;
}

const AIAdvisor: React.FC<AIAdvisorProps> = ({ state }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', content: `Olá ${state.userName}! Eu sou o seu Agente de Finanças AI. Como posso ajudar com suas finanças hoje?` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await getFinancialAdvice(state, userMessage);
      setMessages(prev => [...prev, { role: 'ai', content: response || "Desculpe, não consegui processar sua solicitação." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', content: "Ocorreu um erro técnico. Por favor, verifique sua conexão." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col pb-20 md:pb-0">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Agente Financeiro AI</h2>
        <p className="text-slate-500 text-sm">Conselhos personalizados baseados no seu perfil e princípios financeiros mundiais.</p>
      </header>

      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
        {/* Chat Messages */}
        <div 
          ref={scrollRef}
          className="flex-1 p-6 overflow-y-auto space-y-4 scroll-smooth"
        >
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] md:max-w-[70%] p-4 rounded-2xl text-sm leading-relaxed ${
                m.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200'
              }`}>
                {m.content.split('\n').map((line, idx) => (
                  <p key={idx} className={idx > 0 ? 'mt-2' : ''}>{line}</p>
                ))}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none border border-slate-200 flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
                <span className="text-xs text-slate-500 font-medium">Analisando dados...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-slate-100 bg-slate-50">
          <div className="flex gap-2 bg-white p-2 rounded-xl border border-slate-200 shadow-sm focus-within:ring-2 focus-within:ring-blue-500 transition-all">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Pergunte sobre poupança, investimentos ou seus gastos..."
              className="flex-1 bg-transparent border-none focus:outline-none px-2 text-sm text-slate-800"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className={`p-2 rounded-lg transition-all ${
                isLoading || !input.trim() ? 'text-slate-300' : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            </button>
          </div>
          <div className="mt-3 flex gap-2 flex-wrap">
            <button 
              onClick={() => setInput("Como posso economizar 10.000 AOA por mês?")}
              className="text-[10px] bg-white border border-slate-200 text-slate-500 px-3 py-1 rounded-full hover:border-blue-300 hover:text-blue-500 transition-all"
            >
              Dica para poupar
            </button>
            <button 
              onClick={() => setInput("O que é inflação e como me afeta?")}
              className="text-[10px] bg-white border border-slate-200 text-slate-500 px-3 py-1 rounded-full hover:border-blue-300 hover:text-blue-500 transition-all"
            >
              Explicar inflação
            </button>
            <button 
              onClick={() => setInput("Analise meus gastos recentes")}
              className="text-[10px] bg-white border border-slate-200 text-slate-500 px-3 py-1 rounded-full hover:border-blue-300 hover:text-blue-500 transition-all"
            >
              Analisar gastos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAdvisor;
