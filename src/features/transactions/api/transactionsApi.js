import { withLatency } from '../../../services/api/client'
import { readStorage, writeStorage } from '../../../services/storage/storage'
import { DEFAULT_TRANSACTIONS, STORAGE_KEYS } from '../../../shared/config/constants'
import { createId } from '../../../utils/id'

const getSeededTransactions = () => {
  const stored = readStorage(STORAGE_KEYS.transactions, null)
  if (stored === null) {
    writeStorage(STORAGE_KEYS.transactions, DEFAULT_TRANSACTIONS)
    return DEFAULT_TRANSACTIONS
  }
  return stored
}

export const fetchTransactions = () =>
  withLatency(() => {
    return getSeededTransactions()
  })

export const createTransaction = (payload) =>
  withLatency(() => {
    const transactions = getSeededTransactions()
    const newTransaction = {
      id: createId('txn'),
      type: payload.type,
      categoryId: payload.categoryId,
      accountId: payload.accountId,
      amount: Number(payload.amount || 0),
      date: payload.date,
      note: payload.note || '',
    }
    const next = [newTransaction, ...transactions]
    writeStorage(STORAGE_KEYS.transactions, next)
    return newTransaction
  })

export const deleteTransaction = (id) =>
  withLatency(() => {
    const transactions = getSeededTransactions()
    const next = transactions.filter((transaction) => transaction.id !== id)
    writeStorage(STORAGE_KEYS.transactions, next)
    return id
  })
