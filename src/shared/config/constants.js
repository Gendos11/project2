export const STORAGE_KEYS = {
  accounts: 'fintrack.accounts',
  categories: 'fintrack.categories',
  transactions: 'fintrack.transactions',
  budgets: 'fintrack.budgets',
}

export const TRANSACTION_TYPES = [
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expense' },
]

export const ACCOUNT_TYPES = [
  { value: 'cash', label: 'Cash' },
  { value: 'card', label: 'Card' },
  { value: 'bank', label: 'Bank' },
]

export const DEFAULT_ACCOUNTS = [
  { id: 'acc_cash', name: 'Cash Wallet', type: 'cash', currency: 'USD', openingBalance: 250 },
  { id: 'acc_card', name: 'Everyday Card', type: 'card', currency: 'USD', openingBalance: 1200 },
]

export const DEFAULT_CATEGORIES = [
  { id: 'cat_salary', name: 'Salary', type: 'income' },
  { id: 'cat_freelance', name: 'Freelance', type: 'income' },
  { id: 'cat_groceries', name: 'Groceries', type: 'expense' },
  { id: 'cat_transport', name: 'Transport', type: 'expense' },
  { id: 'cat_rent', name: 'Rent', type: 'expense' },
  { id: 'cat_entertainment', name: 'Entertainment', type: 'expense' },
  { id: 'cat_health', name: 'Health', type: 'expense' },
]

export const DEFAULT_TRANSACTIONS = [
  {
    id: 'txn_001',
    type: 'income',
    categoryId: 'cat_salary',
    accountId: 'acc_card',
    amount: 2400,
    date: '2026-01-03',
    note: 'January salary',
  },
  {
    id: 'txn_002',
    type: 'expense',
    categoryId: 'cat_rent',
    accountId: 'acc_card',
    amount: 980,
    date: '2026-01-05',
    note: 'Apartment rent',
  },
  {
    id: 'txn_003',
    type: 'expense',
    categoryId: 'cat_groceries',
    accountId: 'acc_cash',
    amount: 128,
    date: '2026-01-10',
    note: 'Weekly groceries',
  },
  {
    id: 'txn_004',
    type: 'income',
    categoryId: 'cat_freelance',
    accountId: 'acc_card',
    amount: 450,
    date: '2026-01-14',
    note: 'Design project',
  },
  {
    id: 'txn_005',
    type: 'expense',
    categoryId: 'cat_transport',
    accountId: 'acc_card',
    amount: 64,
    date: '2026-01-17',
    note: 'Metro + taxi',
  },
]

export const DEFAULT_BUDGETS = [
  { id: 'bud_001', categoryId: 'cat_groceries', amount: 420, period: 'monthly' },
  { id: 'bud_002', categoryId: 'cat_transport', amount: 160, period: 'monthly' },
  { id: 'bud_003', categoryId: 'cat_entertainment', amount: 200, period: 'monthly' },
]
