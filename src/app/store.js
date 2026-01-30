import { configureStore } from '@reduxjs/toolkit'
import accountsReducer from '../features/accounts/model/accountsSlice'
import categoriesReducer from '../features/categories/model/categoriesSlice'
import transactionsReducer from '../features/transactions/model/transactionsSlice'
import budgetsReducer from '../features/budgets/model/budgetsSlice'

export const store = configureStore({
  reducer: {
    accounts: accountsReducer,
    categories: categoriesReducer,
    transactions: transactionsReducer,
    budgets: budgetsReducer,
  },
})
