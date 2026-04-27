'use client'

import type { Expense } from '../types/expense'

type Props = {
  expenses: Expense[]
  onDelete: (id: string) => Promise<void>
}

export default function ExpenseList({ expenses, onDelete }: Props) {
  return (
    <div className="card">
      <h2>Recent Expenses</h2>
      {expenses.length === 0 ? (
        <p>No expenses recorded yet.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Expense</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td>
                  <div className="expense-row">
                    <div className="expense-meta">
                      <strong>{expense.description || 'No description'}</strong>
                      <span className="expense-category">{expense.category}</span>
                      <span className="expense-date">{new Date(expense.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </td>
                <td>${expense.amount.toFixed(2)}</td>
                <td>
                  <button type="button" className="secondary" onClick={() => onDelete(expense.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
