import { withLatency } from '../../../services/api/client'
import { readStorage, writeStorage } from '../../../services/storage/storage'
import { DEFAULT_ACCOUNTS, STORAGE_KEYS } from '../../../shared/config/constants'
import { createId } from '../../../utils/id'

const getSeededAccounts = () => {
  const stored = readStorage(STORAGE_KEYS.accounts, null)
  if (stored === null) {
    writeStorage(STORAGE_KEYS.accounts, DEFAULT_ACCOUNTS)
    return DEFAULT_ACCOUNTS
  }
  return stored
}

export const fetchAccounts = () =>
  withLatency(() => {
    return getSeededAccounts()
  })

export const createAccount = (payload) =>
  withLatency(() => {
    const accounts = getSeededAccounts()
    const newAccount = {
      id: createId('acc'),
      name: payload.name,
      type: payload.type,
      currency: payload.currency || 'USD',
      openingBalance: Number(payload.openingBalance || 0),
    }
    const next = [...accounts, newAccount]
    writeStorage(STORAGE_KEYS.accounts, next)
    return newAccount
  })

export const updateAccount = (payload) =>
  withLatency(() => {
    const accounts = getSeededAccounts()
    const next = accounts.map((account) =>
      account.id === payload.id ? { ...account, ...payload } : account
    )
    writeStorage(STORAGE_KEYS.accounts, next)
    return payload
  })

export const deleteAccount = (id) =>
  withLatency(() => {
    const accounts = getSeededAccounts()
    const next = accounts.filter((account) => account.id !== id)
    writeStorage(STORAGE_KEYS.accounts, next)
    return id
  })
