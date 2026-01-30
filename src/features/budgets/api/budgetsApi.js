import { withLatency } from '../../../services/api/client'
import { readStorage, writeStorage } from '../../../services/storage/storage'
import { DEFAULT_BUDGETS, STORAGE_KEYS } from '../../../shared/config/constants'
import { createId } from '../../../utils/id'

const getSeededBudgets = () => {
  const stored = readStorage(STORAGE_KEYS.budgets, null)
  if (stored === null) {
    writeStorage(STORAGE_KEYS.budgets, DEFAULT_BUDGETS)
    return DEFAULT_BUDGETS
  }
  return stored
}

export const fetchBudgets = () =>
  withLatency(() => {
    return getSeededBudgets()
  })

export const createBudget = (payload) =>
  withLatency(() => {
    const budgets = getSeededBudgets()
    const newBudget = {
      id: createId('bud'),
      categoryId: payload.categoryId,
      amount: Number(payload.amount || 0),
      period: payload.period || 'monthly',
    }
    const next = [...budgets, newBudget]
    writeStorage(STORAGE_KEYS.budgets, next)
    return newBudget
  })

export const deleteBudget = (id) =>
  withLatency(() => {
    const budgets = getSeededBudgets()
    const next = budgets.filter((budget) => budget.id !== id)
    writeStorage(STORAGE_KEYS.budgets, next)
    return id
  })
