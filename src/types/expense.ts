export type Expense = {
  id: string
  amount: number
  category: string
  description: string
  date: string
}

export type ExpenseInput = {
  amount: number
  category: string
  description: string
}

export type ExpenseFormValues = {
  amount: string
  category: string
  description: string
}
