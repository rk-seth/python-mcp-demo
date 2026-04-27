import { Expense } from '../types/expense'

const STORAGE_KEY = 'expense-tracker:expenses'

export function loadExpenses(): Expense[] {
  if (typeof window === 'undefined') {
    return []
  }

  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (!raw) {
    return []
  }

  try {
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) {
      return parsed as Expense[]
    }
  } catch {
    // ignore invalid data
  }

  return []
}

export function saveExpenses(expenses: Expense[]) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
}

export function deleteExpenseFromStorage(id: string) {
  if (typeof window === 'undefined') {
    return
  }

  const current = loadExpenses()
  const next = current.filter((expense) => expense.id !== id)
  saveExpenses(next)
}
