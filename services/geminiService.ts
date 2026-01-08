
import { GoogleGenAI, Type } from "@google/genai";
import { AppState, TransactionType } from "../types";
import { formatCurrency } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getFinancialAdvice(state: AppState, userPrompt?: string) {
  const totalIncome = state.transactions
    .filter(t => t.type === TransactionType.INCOME)
    .reduce((acc, curr) => acc + curr.amount, 0);
  
  const totalExpenses = state.transactions
    .filter(t => t.type === TransactionType.EXPENSE || t.type === TransactionType.LOSS)
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = totalIncome - totalExpenses;
  
  const context = `
    User Name: ${state.userName}
    Default Currency: ${state.userCurrency}
    Total Balance: ${formatCurrency(balance, state.userCurrency)}
    Total Income: ${formatCurrency(totalIncome, state.userCurrency)}
    Total Expenses: ${formatCurrency(totalExpenses, state.userCurrency)}
    Number of Goals: ${state.goals.length}
    Total Assets: ${state.assets.length}
    Recent Transactions: ${state.transactions.slice(-5).map(t => `${t.description}: ${t.amount} ${t.currency}`).join(', ')}
  `;

  const systemInstruction = `
    Você é o 'Agente Finanças AI', um consultor financeiro amigável e educativo para cidadãos em Angola.
    Seu objetivo é ajudar jovens adultos, trabalhadores informais e estudantes a gerirem melhor o seu dinheiro.
    Use conceitos de livros clássicos de finanças (como 'Pai Rico, Pai Pobre', 'O Homem Mais Rico da Babilônia').
    Fale de forma simples, explicando termos como inflação, juros compostos e diversificação no contexto angolano.
    Sempre use o Kwanza (AOA) como referência principal.
    Encoraje a poupança para emergências e a criação de património.
    Responda em Português (AO).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt || "Faça uma análise rápida da minha saúde financeira baseada nos meus dados atuais e dê 3 dicas práticas.",
      config: {
        systemInstruction: systemInstruction + `\nContexto do usuário: ${context}`,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Desculpe, estou tendo dificuldades para analisar seus dados agora. Por favor, tente novamente em instantes.";
  }
}
