import Header from '../components/Header'
import Card from '../components/Card'
import AccountForm from '../features/accounts/components/AccountForm'
import AccountList from '../features/accounts/components/AccountList'
import CategoryForm from '../features/categories/components/CategoryForm'
import CategoryList from '../features/categories/components/CategoryList'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { addAccount, removeAccount } from '../features/accounts/model/accountsSlice'
import { addCategory, removeCategory } from '../features/categories/model/categoriesSlice'
import { selectTransactions } from '../features/transactions/lib/transactionsSelectors'

const SettingsPage = () => {
  const dispatch = useAppDispatch()
  const accounts = useAppSelector((state) => state.accounts.items)
  const categories = useAppSelector((state) => state.categories.items)
  const transactions = useAppSelector(selectTransactions)

  const balances = accounts.reduce((acc, account) => {
    acc[account.id] = account.openingBalance
    return acc
  }, {})

  transactions.forEach((transaction) => {
    if (!balances[transaction.accountId]) {
      balances[transaction.accountId] = 0
    }
    balances[transaction.accountId] +=
      transaction.type === 'income' ? transaction.amount : -transaction.amount
  })

  return (
    <div className="page">
      <Header
        title="Settings"
        subtitle="Manage accounts and categories used across your workspace."
      />

      <Card title="Add account">
        <AccountForm onSubmit={(payload) => dispatch(addAccount(payload))} />
      </Card>

      <Card title={`Accounts (${accounts.length})`}>
        <AccountList
          accounts={accounts}
          balances={balances}
          onRemove={(id) => dispatch(removeAccount(id))}
        />
      </Card>

      <Card title="Add category">
        <CategoryForm onSubmit={(payload) => dispatch(addCategory(payload))} />
      </Card>

      <Card title={`Categories (${categories.length})`}>
        <CategoryList
          categories={categories}
          onRemove={(id) => dispatch(removeCategory(id))}
        />
      </Card>
    </div>
  )
}

export default SettingsPage
