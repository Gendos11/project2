import { useState } from 'react'
import Button from '../../../components/Button'
import Input from '../../../components/Input'
import Select from '../../../components/Select'

const CategoryForm = ({ onSubmit }) => {
  const [form, setForm] = useState({
    name: '',
    type: 'expense',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name) {
      return
    }
    onSubmit(form)
    setForm({ name: '', type: 'expense' })
  }

  return (
    <form className="form-inline" onSubmit={handleSubmit}>
      <Input
        label="Category name"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Coffee"
      />
      <Select
        label="Type"
        name="type"
        value={form.type}
        onChange={handleChange}
        options={[
          { value: 'income', label: 'Income' },
          { value: 'expense', label: 'Expense' },
        ]}
      />
      <Button type="submit">Add category</Button>
    </form>
  )
}

export default CategoryForm
