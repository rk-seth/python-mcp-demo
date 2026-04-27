import { Expense, ExpenseInput } from '../types/expense'

export function createExpense(input: ExpenseInput): Expense {
  const id = typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`

  return {
    id,
    amount: Number(input.amount),
    category: input.category,
    description: input.description.trim(),
    date: new Date().toISOString(),
  }
}

export function calculateTotal(expenses: Expense[]) {
  return expenses.reduce((sum, expense) => sum + expense.amount, 0)
}

export function getRecentExpenses(expenses: Expense[], limit = 5) {
  return [...expenses]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit)
}
