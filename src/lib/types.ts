export type TransactionType = 'income' | 'expense'

export const INCOME_CATEGORIES = [
  'Salário',
  'Freelance',
  'Investimentos',
  'Outros',
] as const

export const EXPENSE_CATEGORIES = [
  'Alimentação',
  'Transporte',
  'Moradia',
  'Lazer',
  'Saúde',
  'Educação',
  'Outros',
] as const

export const CATEGORY_COLORS: Record<string, string> = {
  Alimentação: '#f97316',
  Transporte: '#6366f1',
  Moradia: '#0ea5e9',
  Lazer: '#ec4899',
  Saúde: '#22c55e',
  Educação: '#eab308',
  Salário: '#10b981',
  Freelance: '#8b5cf6',
  Investimentos: '#3b82f6',
  Outros: '#94a3b8',
}

export interface Transaction {
  id: string
  user_id: string
  description: string
  amount: number
  date: string
  type: TransactionType
  category: string
  created_at: string
}
