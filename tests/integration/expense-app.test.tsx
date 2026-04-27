import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render } from '@testing-library/react'
import { fireEvent, screen } from '@testing-library/dom'
import ExpenseApp from '../../src/components/ExpenseApp'

const categories = ['Food', 'Other']

beforeEach(() => {
  window.localStorage.clear()
  vi.restoreAllMocks()
})

describe('ExpenseApp component', () => {
  it('adds an expense and updates the list', async () => {
    const serverExpense = {
      id: 'test-id',
      amount: 12.5,
      category: 'Food',
      description: 'Coffee',
      date: new Date().toISOString(),
    }

    vi.stubGlobal('fetch', vi.fn(async () => ({
      ok: true,
      json: async () => ({ success: true, expense: serverExpense }),
    })))

    render(<ExpenseApp categories={categories} />)

    const amountInput = await screen.findByLabelText(/amount/i)
    const descriptionInput = screen.getByLabelText(/description/i)
    const addButton = screen.getByRole('button', { name: /add expense/i })

    fireEvent.change(amountInput, { target: { value: '12.5' } })
    fireEvent.change(descriptionInput, { target: { value: 'Coffee' } })
    fireEvent.click(addButton)

    const row = await screen.findByText(/coffee/i)
    expect(row).toBeTruthy()
    const foodMatches = screen.getAllByText(/food/i)
    expect(foodMatches.length).toBeGreaterThan(1)
    expect(foodMatches.some((node) => node.textContent === 'Food')).toBeTruthy()
    const amountMatches = screen.getAllByText(/12\.50/)
    expect(amountMatches.length).toBeGreaterThan(1)
  })

  it('deletes an expense from the list', async () => {
    const expense = {
      id: 'test-id-2',
      amount: 20,
      category: 'Other',
      description: 'Groceries',
      date: new Date().toISOString(),
    }

    window.localStorage.setItem('expense-tracker:expenses', JSON.stringify([expense]))

    vi.stubGlobal('fetch', vi.fn(async () => ({
      ok: true,
      json: async () => ({ success: true, id: expense.id }),
    })))

    render(<ExpenseApp categories={categories} />)

    const deleteButton = await screen.findByRole('button', { name: /delete/i })
    fireEvent.click(deleteButton)

    expect(await screen.findByText(/no expenses recorded yet/i)).toBeTruthy()
  })
})
