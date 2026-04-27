import { describe, it, expect } from 'vitest'
import { calculateTotal, createExpense, getRecentExpenses } from '../../src/lib/expense-store'

describe('expense-store utilities', () => {
  it('creates an expense with a valid id and timestamp', () => {
    const result = createExpense({ amount: 12.5, category: 'Food', description: 'Lunch' })

    expect(result.id).toBeDefined()
    expect(result.amount).toBe(12.5)
    expect(result.category).toBe('Food')
    expect(result.description).toBe('Lunch')
    expect(new Date(result.date).toString()).not.toBe('Invalid Date')
  })

  it('calculates the total amount correctly', () => {
    const total = calculateTotal([
      { id: '1', amount: 10, category: 'Food', description: 'Coffee', date: new Date().toISOString() },
      { id: '2', amount: 20.5, category: 'Shopping', description: 'Books', date: new Date().toISOString() },
    ])

    expect(total).toBe(30.5)
  })

  it('returns the most recent expenses with a limit', () => {
    const expenses = [
      { id: '1', amount: 5, category: 'Food', description: 'A', date: '2026-04-10T10:00:00.000Z' },
      { id: '2', amount: 10, category: 'Food', description: 'B', date: '2026-04-11T10:00:00.000Z' },
      { id: '3', amount: 15, category: 'Food', description: 'C', date: '2026-04-12T10:00:00.000Z' },
    ]

    const recent = getRecentExpenses(expenses, 2)
    expect(recent.length).toBe(2)
    expect(recent[0].id).toBe('3')
    expect(recent[1].id).toBe('2')
  })
})
