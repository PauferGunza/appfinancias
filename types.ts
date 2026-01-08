
export enum Currency {
  AOA = 'AOA',
  USD = 'USD',
  EUR = 'EUR'
}

export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE',
  LOSS = 'LOSS',
  DEBT = 'DEBT'
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  currency: Currency;
  type: TransactionType;
  category: string;
  date: string;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  currency: Currency;
  deadline?: string;
}

export interface Asset {
  id: string;
  name: string;
  value: number;
  currency: Currency;
  category: 'Money' | 'Physical' | 'Investment';
}

export interface AppState {
  transactions: Transaction[];
  goals: Goal[];
  assets: Asset[];
  userCurrency: Currency;
  userName: string;
}
