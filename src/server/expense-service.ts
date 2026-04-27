import { createExpense } from '../lib/expense-store'
import { Expense, ExpenseInput } from '../types/expense'
import { isCategory, getCategories } from './categories'

function ensureString(value: unknown, name: string): string {
  if (typeof value !== 'string') {
    throw new Error(`${name} must be a string.`)
  }

  return value.trim()
}

function ensurePositiveNumber(value: unknown): number {
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value)
    if (!Number.isFinite(parsed) || parsed <= 0) {
      throw new Error('Amount must be a positive number.')
    }

    return parsed
  }

  if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
    return value
  }

  throw new Error('Amount must be a positive number.')
}

export function validateExpensePayload(payload: unknown): Expense {
  if (typeof payload !== 'object' || payload === null) {
    throw new Error('Expense payload must be an object.')
  }

  const amount = ensurePositiveNumber((payload as Record<string, unknown>).amount)
  const category = ensureString((payload as Record<string, unknown>).category, 'Category')
  const description = ensureString((payload as Record<string, unknown>).description, 'Description')

  if (!isCategory(category)) {
    throw new Error(`Category must be one of: ${getCategories().join(', ')}`)
  }

  return createExpense({ amount, category, description })
}

export function validateExpenseId(id: unknown) {
  if (typeof id !== 'string' || id.trim().length === 0) {
    throw new Error('Expense id is required.')
  }
}
