import type { Expense } from '../types/expense'

export default function DashboardSummary({ expenses }: { expenses: Expense[] }) {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const count = expenses.length

  return (
    <div className="card">
      <h2>Dashboard Summary</h2>
      <dl className="stats-grid">
        <div className="stats-card">
          <dt>Total Expenses</dt>
          <dd>${total.toFixed(2)}</dd>
        </div>
        <div className="stats-card">
          <dt>Recorded Items</dt>
          <dd>{count}</dd>
        </div>
      </dl>
    </div>
  )
}
