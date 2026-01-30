import { useState } from 'react'
import Button from '../../../components/Button'
import Input from '../../../components/Input'
import Select from '../../../components/Select'
import { TRANSACTION_TYPES } from '../../../shared/config/constants'

const TransactionForm = ({ categories, accounts, onSubmit }) => {
  const [form, setForm] = useState({
    type: 'expense',
    categoryId: categories[0]?.id || '',
    accountId: accounts[0]?.id || '',
    amount: '',
    date: new Date().toISOString().slice(0, 10),
    note: '',
  })

  const typeCategories = categories.filter((item) => item.type === form.type)
  const resolvedCategoryId = form.categoryId || typeCategories[0]?.id || ''
  const resolvedAccountId = form.accountId || accounts[0]?.id || ''

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!resolvedCategoryId || !resolvedAccountId || !form.amount) {
      return
    }
    onSubmit({
      ...form,
      categoryId: resolvedCategoryId,
      accountId: resolvedAccountId,
      amount: Number(form.amount),
    })
    setForm((prev) => ({
      ...prev,
      amount: '',
      note: '',
      date: new Date().toISOString().slice(0, 10),
    }))
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <Select
        label="Type"
        name="type"
        value={form.type}
        onChange={(event) => {
          const nextType = event.target.value
          const nextCategories = categories.filter((item) => item.type === nextType)
          setForm((prev) => ({
            ...prev,
            type: nextType,
            categoryId: nextCategories[0]?.id || '',
          }))
        }}
        options={TRANSACTION_TYPES}
      />
      <Select
        label="Category"
        name="categoryId"
        value={resolvedCategoryId}
        onChange={handleChange}
        options={typeCategories.map((item) => ({ value: item.id, label: item.name }))}
      />
      <Select
        label="Account"
        name="accountId"
        value={resolvedAccountId}
        onChange={handleChange}
        options={accounts.map((item) => ({ value: item.id, label: item.name }))}
      />
      <Input
        label="Amount"
        name="amount"
        type="number"
        min="0"
        step="0.01"
        value={form.amount}
        onChange={handleChange}
      />
      <Input
        label="Date"
        name="date"
        type="date"
        value={form.date}
        onChange={handleChange}
      />
      <Input
        label="Note"
        name="note"
        placeholder="Optional"
        value={form.note}
        onChange={handleChange}
      />
      <Button type="submit" variant="primary">
        Add transaction
      </Button>
    </form>
  )
}

export default TransactionForm
