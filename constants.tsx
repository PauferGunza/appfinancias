
import React from 'react';

export const EXCHANGE_RATES: Record<string, number> = {
  'AOA': 1,
  'USD': 920, // Approximate current rates
  'EUR': 1000,
};

export const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('pt-AO', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

export const CATEGORIES = [
  'Salário', 'Alimentação', 'Renda', 'Transporte', 'Saúde', 'Educação', 'Lazer', 'Negócio', 'Outros'
];
