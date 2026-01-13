export type Language = 'en' | 'ar';
export type View =
  | 'dashboard'
  | 'transactions'
  | 'budgeting'
  | 'projects'
  | 'reports'
  | 'settings'
  | 'notifications';

export interface Tag {
  id: string;
  name: string;
}

export interface Alert {
  id: string;
  level: 'critical' | 'warning' | 'info';
  payload: string;
  read: boolean;
  createdAt: string;
}

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  date: string;
  note: string;
  tags?: Tag[];
  receiptAttached?: boolean;
}

export interface Category {
  id: string;
  name: string;
}

export interface Budget {
  id: string;
  categoryName: string;
  type: 'fixed' | 'percentage';
  limit: number; // The amount for 'fixed', or the percentage value for 'percentage'
  spent: number;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
}

export interface Translation {
  [key: string]: unknown; // Use unknown instead of any for safety
}
