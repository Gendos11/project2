import Header from '../components/Header'
import Card from '../components/Card'
import BudgetForm from '../features/budgets/components/BudgetForm'
import BudgetList from '../features/budgets/components/BudgetList'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { addBudget, removeBudget } from '../features/budgets/model/budgetsSlice'
import { selectBudgetsWithUsage } from '../features/budgets/lib/budgetSelectors'

const BudgetsPage = () => {
  const dispatch = useAppDispatch()
  const categories = useAppSelector((state) => state.categories.items)
  const budgets = useAppSelector(selectBudgetsWithUsage)

  const handleAdd = (payload) => {
    dispatch(addBudget(payload))
  }

  const handleRemove = (id) => {
    dispatch(removeBudget(id))
  }

  return (
    <div className="page">
      <Header
        title="Budgets"
        subtitle="Plan monthly limits and track your progress in real time."
      />

      <Card title="Create budget">
        <BudgetForm categories={categories} onSubmit={handleAdd} />
      </Card>

      <Card title={`Budgets (${budgets.length})`}>
        <BudgetList budgets={budgets} categories={categories} onRemove={handleRemove} />
      </Card>
    </div>
  )
}

export default BudgetsPage
