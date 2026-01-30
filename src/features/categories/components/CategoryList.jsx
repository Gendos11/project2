import DeleteButton from '../../../components/DeleteButton'
import EmptyState from '../../../components/EmptyState'

const CategoryList = ({ categories, onRemove }) => {
  if (!categories.length) {
    return (
      <EmptyState
        title="No categories"
        description="Create income or expense categories to classify transactions."
      />
    )
  }

  return (
    <div className="category-list">
      {categories.map((category) => (
        <article key={category.id} className="category-item">
          <div>
            <h4>{category.name}</h4>
            <p>{category.type === 'income' ? 'Income' : 'Expense'}</p>
          </div>
          <DeleteButton onClick={() => onRemove(category.id)} />
        </article>
      ))}
    </div>
  )
}

export default CategoryList
