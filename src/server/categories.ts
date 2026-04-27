export const categories = [
  'Food',
  'Transportation',
  'Utilities',
  'Shopping',
  'Health',
  'Entertainment',
  'Other',
] as const

export type ExpenseCategory = (typeof categories)[number]

export function getCategories() {
  return [...categories]
}

export function isCategory(value: string): value is ExpenseCategory {
  return categories.includes(value as ExpenseCategory)
}
