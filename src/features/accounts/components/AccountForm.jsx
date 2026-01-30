import { useState } from 'react'
import Button from '../../../components/Button'
import Input from '../../../components/Input'
import Select from '../../../components/Select'
import { ACCOUNT_TYPES } from '../../../shared/config/constants'

const AccountForm = ({ onSubmit }) => {
  const [form, setForm] = useState({
    name: '',
    type: 'cash',
    currency: 'USD',
    openingBalance: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.name || !form.openingBalance) {
      return
    }
    onSubmit({
      ...form,
      openingBalance: Number(form.openingBalance),
    })
    setForm({
      name: '',
      type: 'cash',
      currency: 'USD',
      openingBalance: '',
    })
  }

  return (
    <form className="form-inline" onSubmit={handleSubmit}>
      <Input
        label="Account name"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Cash wallet"
      />
      <Select
        label="Type"
        name="type"
        value={form.type}
        onChange={handleChange}
        options={ACCOUNT_TYPES}
      />
      <Input
        label="Currency"
        name="currency"
        value={form.currency}
        onChange={handleChange}
        placeholder="USD"
      />
      <Input
        label="Opening balance"
        name="openingBalance"
        type="number"
        min="0"
        step="0.01"
        value={form.openingBalance}
        onChange={handleChange}
      />
      <Button type="submit">Add account</Button>
    </form>
  )
}

export default AccountForm
