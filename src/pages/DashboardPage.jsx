import { Link } from 'react-router-dom'
import Header from '../components/Header'
import StatCard from '../components/StatCard'
import Card from '../components/Card'
import Button from '../components/Button'
import TransactionList from '../features/transactions/components/TransactionList'
import { useAppSelector } from '../app/hooks'
import {
  selectRecentTransactions,
  selectSpendingByCategory,
  selectTotals,
  selectTransactions,
} from '../features/transactions/lib/transactionsSelectors'
import { formatCurrency, formatMonthLabel } from '../utils/format'

const DashboardPage = () => {
  const accounts = useAppSelector((state) => state.accounts.items)
  const categories = useAppSelector((state) => state.categories.items)
  const transactions = useAppSelector(selectTransactions)
  const totals = useAppSelector(selectTotals)
  const spending = useAppSelector(selectSpendingByCategory)
  const recent = useAppSelector(selectRecentTransactions)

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

  const spendingRows = categories
    .filter((category) => category.type === 'expense')
    .map((category) => ({
      id: category.id,
      name: category.name,
      amount: spending[category.id] || 0,
    }))
    .filter((row) => row.amount > 0)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5)

  const totalBalance = Object.values(balances).reduce((sum, value) => sum + value, 0)

  return (
    <div className="page">
      <Header
        title="Overview"
        subtitle={`Summary for ${formatMonthLabel()}`}
        action={
          <Button as={Link} to="/transactions" variant="primary">
            New transaction
          </Button>
        }
      />

      <div className="stats-grid">
        <StatCard
          title="Total balance"
          value={formatCurrency(totalBalance)}
          trend="Across all accounts"
          tone="neutral"
        />
        <StatCard
          title="Income"
          value={formatCurrency(totals.income)}
          trend="All time"
          tone="positive"
        />
        <StatCard
          title="Expenses"
          value={formatCurrency(totals.expense)}
          trend="All time"
          tone="negative"
        />
      </div>

      <div className="dashboard-grid">
        <Card title="Accounts" action={<span className="chip">Live balance</span>}>
          <div className="account-cards">
            {accounts.map((account) => (
              <div key={account.id} className="account-card">
                <div>
                  <h4>{account.name}</h4>
                  <span>{account.type.toUpperCase()}</span>
                </div>
                <strong>{formatCurrency(balances[account.id] || 0, account.currency)}</strong>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Spending by category">
          <div className="category-spend">
            {spendingRows.length ? (
              spendingRows.map((row) => (
                <div key={row.id} className="category-spend-row">
                  <span>{row.name}</span>
                  <strong>{formatCurrency(row.amount)}</strong>
                </div>
              ))
            ) : (
              <p className="muted">No expenses yet. Add a transaction to see insights.</p>
            )}
          </div>
        </Card>

        <Card
          title="Recent activity"
          action={
            <Button as={Link} to="/transactions" variant="ghost" size="sm">
              View all
            </Button>
          }
        >
          <TransactionList
            transactions={recent}
            categories={categories}
            accounts={accounts}
            onDelete={() => {}}
            compact
          />
        </Card>
      </div>
    </div>
  )
}

export default DashboardPage
