'use client'

import { useEffect, useMemo, useState } from 'react'
import type { Expense, ExpenseFormValues } from '../types/expense'
import { loadExpenses, saveExpenses, deleteExpenseFromStorage } from '../lib/storage'
import { getRecentExpenses } from '../lib/expense-store'
import ExpenseForm from './ExpenseForm'
import ExpenseList from './ExpenseList'
import DashboardSummary from './DashboardSummary'
import EmptyState from './EmptyState'

type Props = {
  categories: string[]
}

export default function ExpenseApp({ categories }: Props) {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setExpenses(loadExpenses())
    setIsLoading(false)
  }, [])

  const recentExpenses = useMemo(() => getRecentExpenses(expenses, 5), [expenses])

  async function handleAddExpense(values: ExpenseFormValues) {
    setError(null)

    const payload = {
      amount: Number(values.amount),
      category: values.category,
      description: values.description,
    }

    const response = await fetch('/api/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    const data = await response.json()
    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Unable to validate expense.')
    }

    const nextExpenses = [data.expense as Expense, ...expenses]
    setExpenses(nextExpenses)
    saveExpenses(nextExpenses)
  }

  async function handleDeleteExpense(id: string) {
    setError(null)
    const response = await fetch(`/api/expenses/${id}`, {
      method: 'DELETE',
    })

    const data = await response.json()
    if (!response.ok || !data.success) {
      setError(data.message || 'Unable to delete expense.')
      return
    }

    const nextExpenses = expenses.filter((expense) => expense.id !== id)
    setExpenses(nextExpenses)
    deleteExpenseFromStorage(id)
  }

  return (
    <div className="content-grid">
      <div>
        <ExpenseForm categories={categories} onAddExpense={handleAddExpense} />
        {isLoading ? null : expenses.length === 0 ? <EmptyState /> : null}
      </div>
      <div className="card">
        <DashboardSummary expenses={expenses} />
        {!isLoading && expenses.length > 0 ? <ExpenseList expenses={recentExpenses} onDelete={handleDeleteExpense} /> : null}
      </div>
      {error ? (
        <div className="card" style={{ borderColor: '#f87171', color: '#b91c1c' }}>
          <p>{error}</p>
        </div>
      ) : null}
    </div>
  )
}
