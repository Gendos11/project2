import { useEffect } from 'react'
import AppRoutes from './routes/AppRoutes'
import { useAppDispatch } from './app/hooks'
import { loadAccounts } from './features/accounts/model/accountsSlice'
import { loadCategories } from './features/categories/model/categoriesSlice'
import { loadTransactions } from './features/transactions/model/transactionsSlice'
import { loadBudgets } from './features/budgets/model/budgetsSlice'

const App = () => {
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(loadAccounts())
    dispatch(loadCategories())
    dispatch(loadTransactions())
    dispatch(loadBudgets())
  }, [dispatch])

  return <AppRoutes />
}

export default App
