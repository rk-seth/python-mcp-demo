import type { ExpenseInput, Expense } from '../types/expense'
import { validateExpensePayload } from './expense-service'

export async function validateExpenseAction(values: ExpenseInput): Promise<Expense> {
  'use server'
  return validateExpensePayload(values)
}
