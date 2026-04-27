# Data Model: Expense Tracker

## Entities

### Expense

- **id**: string
- **amount**: number
- **category**: string
- **description**: string
- **date**: string (ISO 8601 timestamp)

### Dashboard Summary

- **recentExpenses**: Expense[]
- **totalAmount**: number
- **expenseCount**: number

## Storage Model

- Stored as JSON in browser local storage under a dedicated key such as `expense-tracker:expenses`.
- The value is an array of serialized `Expense` objects.
- Client-side persistence is the source of truth for expense data in this MVP.

## Server/Backend Logic

- `src/server/expense-service.ts`
  - Validates `Expense` payloads
  - Normalizes amounts and category values
  - Computes dashboard summaries
- `src/server/categories.ts`
  - Exposes the fixed category list used by the UI

## Validation Rules

- `amount` must be a positive number greater than 0.
- `category` must be one of the supported categories or `Other`.
- `description` may be empty but should be persisted as a string.
- `date` should default to the current timestamp when not supplied.

## State Transitions

- **Create**: add a new expense to local storage and refresh dashboard state.
- **Delete**: remove an expense by `id` from local storage and update totals.
- **Read**: load expenses from local storage when the app initializes.

## UI Relationships

- `ExpenseForm` creates new `Expense` entries.
- `ExpenseList` displays saved expenses.
- `DashboardSummary` aggregates the most recent expenses and the total amount.
