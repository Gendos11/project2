import DeleteButton from '../../../components/DeleteButton'
import EmptyState from '../../../components/EmptyState'
import { formatCurrency } from '../../../utils/format'

const BudgetList = ({ budgets, categories, onRemove }) => {
  const categoryMap = Object.fromEntries(categories.map((item) => [item.id, item]))

  if (!budgets.length) {
    return (
      <EmptyState
        title="No budgets yet"
        description="Create a monthly limit to keep spending on track."
      />
    )
  }

  return (
    <div className="budget-list">
      {budgets.map((budget) => {
        const category = categoryMap[budget.categoryId]
        const percent = Math.min(Math.round(budget.ratio * 100), 100)
        return (
          <article key={budget.id} className="budget-item">
            <div>
              <h4>{category?.name || 'Unknown category'}</h4>
              <p>
                Spent {formatCurrency(budget.spent)} of {formatCurrency(budget.amount)}
              </p>
            </div>
            <div className="budget-meter">
              <div className="budget-track">
                <span
                  className={`budget-fill ${budget.overBy ? 'over' : ''}`}
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="budget-percent">{percent}%</span>
            </div>
            <DeleteButton onClick={() => onRemove(budget.id)} />
          </article>
        )
      })}
    </div>
  )
}

export default BudgetList
