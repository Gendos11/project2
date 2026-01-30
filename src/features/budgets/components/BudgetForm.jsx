import { useState } from 'react'
import Button from '../../../components/Button'
import Input from '../../../components/Input'
import Select from '../../../components/Select'

const BudgetForm = ({ categories, onSubmit }) => {
  const expenseCategories = categories.filter((category) => category.type === 'expense')
  const [form, setForm] = useState({
    categoryId: expenseCategories[0]?.id || '',
    amount: '',
  })

  const resolvedCategoryId = form.categoryId || expenseCategories[0]?.id || ''

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!resolvedCategoryId || !form.amount) {
      return
    }
    onSubmit({
      categoryId: resolvedCategoryId,
      amount: Number(form.amount),
    })
    setForm((prev) => ({ ...prev, amount: '' }))
  }

  return (
    <form className="form-inline" onSubmit={handleSubmit}>
      <Select
        label="Category"
        name="categoryId"
        value={resolvedCategoryId}
        onChange={handleChange}
        options={expenseCategories.map((category) => ({
          value: category.id,
          label: category.name,
        }))}
      />
      <Input
        label="Monthly limit"
        name="amount"
        type="number"
        min="0"
        step="0.01"
        value={form.amount}
        onChange={handleChange}
      />
      <Button type="submit">Add budget</Button>
    </form>
  )
}

export default BudgetForm
