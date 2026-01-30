import DeleteButton from '../../../components/DeleteButton'
import EmptyState from '../../../components/EmptyState'
import { formatCurrency } from '../../../utils/format'

const AccountList = ({ accounts, balances, onRemove }) => {
  if (!accounts.length) {
    return (
      <EmptyState
        title="No accounts yet"
        description="Add a cash wallet or bank card to track balances."
      />
    )
  }

  return (
    <div className="account-list">
      {accounts.map((account) => (
        <article key={account.id} className="account-item">
          <div>
            <h4>{account.name}</h4>
            <p>{account.type.toUpperCase()} · {account.currency}</p>
          </div>
          <div className="account-meta">
            <strong>{formatCurrency(balances[account.id] || 0, account.currency)}</strong>
            <span>Current balance</span>
          </div>
          <DeleteButton onClick={() => onRemove(account.id)} />
        </article>
      ))}
    </div>
  )
}

export default AccountList
