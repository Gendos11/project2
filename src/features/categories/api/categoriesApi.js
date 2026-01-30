import { withLatency } from '../../../services/api/client'
import { readStorage, writeStorage } from '../../../services/storage/storage'
import { DEFAULT_CATEGORIES, STORAGE_KEYS } from '../../../shared/config/constants'
import { createId } from '../../../utils/id'

const getSeededCategories = () => {
  const stored = readStorage(STORAGE_KEYS.categories, null)
  if (stored === null) {
    writeStorage(STORAGE_KEYS.categories, DEFAULT_CATEGORIES)
    return DEFAULT_CATEGORIES
  }
  return stored
}

export const fetchCategories = () =>
  withLatency(() => {
    return getSeededCategories()
  })

export const createCategory = (payload) =>
  withLatency(() => {
    const categories = getSeededCategories()
    const newCategory = {
      id: createId('cat'),
      name: payload.name,
      type: payload.type,
    }
    const next = [...categories, newCategory]
    writeStorage(STORAGE_KEYS.categories, next)
    return newCategory
  })

export const deleteCategory = (id) =>
  withLatency(() => {
    const categories = getSeededCategories()
    const next = categories.filter((category) => category.id !== id)
    writeStorage(STORAGE_KEYS.categories, next)
    return id
  })
