import ExpenseApp from '../src/components/ExpenseApp'
import { getCategories } from '../src/server/categories'

export default function Page() {
  const categories = getCategories()

  return (
    <main className="page-shell">
      <div className="page-card">
        <header className="page-header">
          <h1>Personal Expense Tracker</h1>
          <p className="page-subtitle">
            Add, view, and delete personal expenses with data persisted using
            browser local storage.
          </p>
        </header>
        <ExpenseApp categories={categories} />
      </div>
    </main>
  )
}
