import { createSelector } from '@reduxjs/toolkit'
import { selectSpendingByCategory } from '../../transactions/lib/transactionsSelectors'

export const selectBudgets = (state) => state.budgets.items

export const selectBudgetsWithUsage = createSelector(
  [selectBudgets, selectSpendingByCategory],
  (budgets, spending) =>
    budgets.map((budget) => {
      const spent = spending[budget.categoryId] || 0
      const ratio = budget.amount > 0 ? spent / budget.amount : 0
      return {
        ...budget,
        spent,
        ratio: Math.min(ratio, 1),
        overBy: spent > budget.amount ? spent - budget.amount : 0,
      }
    })
)
