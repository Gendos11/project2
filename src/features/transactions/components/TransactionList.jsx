import DeleteButton from '../../../components/DeleteButton'
import EmptyState from '../../../components/EmptyState'
import { formatCurrency, formatDate } from '../../../utils/format'

const TransactionList = ({
  transactions,
  categories,
  accounts,
  onDelete,
  compact = false,
}) => {
  const categoryMap = Object.fromEntries(categories.map((item) => [item.id, item]))
  const accountMap = Object.fromEntries(accounts.map((item) => [item.id, item]))

  if (!transactions.length) {
    return (
      <EmptyState
        title="No transactions yet"
        description="Add your first income or expense to see it here."
      />
    )
  }

  return (
    <div className={`transaction-list ${compact ? 'is-compact' : ''}`}>
      {transactions.map((transaction) => {
        const category = categoryMap[transaction.categoryId]
        const account = accountMap[transaction.accountId]
        const isIncome = transaction.type === 'income'
        return (
          <article key={transaction.id} className="transaction-item">
            <div className={`pill ${isIncome ? 'pill-income' : 'pill-expense'}`}>
              {transaction.type}
            </div>
            <div className="transaction-main">
              <h4>{category?.name || 'Uncategorized'}</h4>
              <p>
                {account?.name || 'Unknown account'} · {formatDate(transaction.date)}
              </p>
            </div>
            <div className="transaction-meta">
              <strong className={isIncome ? 'amount-income' : 'amount-expense'}>
                {isIncome ? '+' : '-'}
                {formatCurrency(transaction.amount)}
              </strong>
              {transaction.note && <span>{transaction.note}</span>}
            </div>
            {!compact && <DeleteButton onClick={() => onDelete(transaction.id)} />}
          </article>
        )
      })}
    </div>
  )
}

export default TransactionList
