import Header from '../components/Header'
import Card from '../components/Card'
import TransactionForm from '../features/transactions/components/TransactionForm'
import TransactionList from '../features/transactions/components/TransactionList'
import TransactionFilters from '../features/transactions/components/TransactionFilters'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import {
  addTransaction,
  removeTransaction,
  resetFilters,
  setFilters,
} from '../features/transactions/model/transactionsSlice'
import {
  selectFilteredTransactions,
  selectTransactionFilters,
} from '../features/transactions/lib/transactionsSelectors'

const TransactionsPage = () => {
  const dispatch = useAppDispatch()
  const accounts = useAppSelector((state) => state.accounts.items)
  const categories = useAppSelector((state) => state.categories.items)
  const filters = useAppSelector(selectTransactionFilters)
  const transactions = useAppSelector(selectFilteredTransactions)

  const handleAdd = (payload) => {
    dispatch(addTransaction(payload))
  }

  const handleRemove = (id) => {
    dispatch(removeTransaction(id))
  }

  const handleFilterChange = (event) => {
    const { name, value } = event.target
    dispatch(setFilters({ [name]: value }))
  }

  return (
    <div className="page">
      <Header
        title="Transactions"
        subtitle="Track every expense and income entry in one place."
      />

      <Card title="Add transaction">
        <TransactionForm categories={categories} accounts={accounts} onSubmit={handleAdd} />
      </Card>

      <Card title="Filters">
        <TransactionFilters
          filters={filters}
          categories={categories}
          accounts={accounts}
          onChange={handleFilterChange}
          onReset={() => dispatch(resetFilters())}
        />
      </Card>

      <Card title={`Transactions (${transactions.length})`}>
        <TransactionList
          transactions={transactions}
          categories={categories}
          accounts={accounts}
          onDelete={handleRemove}
        />
      </Card>
    </div>
  )
}

export default TransactionsPage
