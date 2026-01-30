import { createSelector } from '@reduxjs/toolkit'

export const selectTransactions = (state) => state.transactions.items
export const selectTransactionFilters = (state) => state.transactions.filters

const normalize = (value) => value.toLowerCase()

export const selectFilteredTransactions = createSelector(
  [selectTransactions, selectTransactionFilters],
  (transactions, filters) => {
    return transactions.filter((transaction) => {
      if (filters.type !== 'all' && transaction.type !== filters.type) {
        return false
      }
      if (filters.accountId !== 'all' && transaction.accountId !== filters.accountId) {
        return false
      }
      if (filters.categoryId !== 'all' && transaction.categoryId !== filters.categoryId) {
        return false
      }
      if (filters.search) {
        const text = normalize(filters.search)
        const note = normalize(transaction.note || '')
        if (!note.includes(text)) {
          return false
        }
      }
      return true
    })
  }
)

export const selectTotals = createSelector([selectTransactions], (transactions) => {
  return transactions.reduce(
    (acc, transaction) => {
      if (transaction.type === 'income') {
        acc.income += transaction.amount
      } else {
        acc.expense += transaction.amount
      }
      acc.net = acc.income - acc.expense
      return acc
    },
    { income: 0, expense: 0, net: 0 }
  )
})

export const selectSpendingByCategory = createSelector(
  [selectTransactions],
  (transactions) => {
    const totals = {}
    transactions.forEach((transaction) => {
      if (transaction.type !== 'expense') {
        return
      }
      totals[transaction.categoryId] =
        (totals[transaction.categoryId] || 0) + transaction.amount
    })
    return totals
  }
)

export const selectRecentTransactions = createSelector(
  [selectTransactions],
  (transactions) => transactions.slice(0, 5)
)
