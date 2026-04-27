'use client'

import { useState, type ChangeEvent, type FormEvent } from 'react'
import type { ExpenseFormValues } from '../types/expense'

type Props = {
  categories: string[]
  onAddExpense: (values: ExpenseFormValues) => Promise<void>
}

export default function ExpenseForm({ categories, onAddExpense }: Props) {
  const [values, setValues] = useState<ExpenseFormValues>({
    amount: '',
    category: categories[0] ?? 'Other',
    description: '',
  })
  const [error, setError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const handleChange =
    (field: keyof ExpenseFormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }))
      setError(null)
    }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (!values.amount || Number(values.amount) <= 0) {
      setError('Amount must be a positive value.')
      return
    }

    try {
      setIsSaving(true)
      await onAddExpense(values)
      setValues({ amount: '', category: categories[0] ?? 'Other', description: '' })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to add expense.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="card">
      <h2>Add Expense</h2>
      <form className="form-group" onSubmit={handleSubmit}>
        <label htmlFor="amount">Amount</label>
        <input
          id="amount"
          name="amount"
          type="number"
          step="0.01"
          min="0"
          value={values.amount}
          onChange={handleChange('amount')}
          placeholder="Enter expense amount"
        />

        <label htmlFor="category">Category</label>
        <select id="category" value={values.category} onChange={handleChange('category')}>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={values.description}
          onChange={handleChange('description')}
          placeholder="Enter a short description"
        />

        {error ? <div style={{ color: '#b91c1c' }}>{error}</div> : null}

        <button type="submit" className="primary" disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Add Expense'}
        </button>
      </form>
    </div>
  )
}
