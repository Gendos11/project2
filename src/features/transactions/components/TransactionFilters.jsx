import Button from '../../../components/Button'
import Input from '../../../components/Input'
import Select from '../../../components/Select'

const TransactionFilters = ({
  filters,
  categories,
  accounts,
  onChange,
  onReset,
}) => {
  const categoryOptions = [
    { value: 'all', label: 'All categories' },
    ...categories.map((category) => ({ value: category.id, label: category.name })),
  ]
  const accountOptions = [
    { value: 'all', label: 'All accounts' },
    ...accounts.map((account) => ({ value: account.id, label: account.name })),
  ]

  return (
    <div className="filters">
      <Select
        label="Type"
        name="type"
        value={filters.type}
        onChange={onChange}
        options={[
          { value: 'all', label: 'All types' },
          { value: 'income', label: 'Income' },
          { value: 'expense', label: 'Expense' },
        ]}
      />
      <Select
        label="Category"
        name="categoryId"
        value={filters.categoryId}
        onChange={onChange}
        options={categoryOptions}
      />
      <Select
        label="Account"
        name="accountId"
        value={filters.accountId}
        onChange={onChange}
        options={accountOptions}
      />
      <Input
        label="Search note"
        name="search"
        placeholder="Taxi, groceries..."
        value={filters.search}
        onChange={onChange}
      />
      <Button variant="ghost" onClick={onReset}>
        Reset filters
      </Button>
    </div>
  )
}

export default TransactionFilters
