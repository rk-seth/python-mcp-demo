# Quickstart: Basic Expense Tracker

## Setup

1. Open a terminal in the repository root.
2. Install dependencies:

```bash
npm install
```

3. Start the Next.js development server:

```bash
npm run dev
```

4. Open the app at `http://localhost:3000`.

## How to Use

- Add an expense by entering an amount, selecting a category, and typing a description.
- The expense list updates immediately and shows the most recent entries.
- The dashboard displays the total amount of all saved expenses.
- Delete an expense using the delete control in the list, and the total updates instantly.

## Persistence

- Expense data is stored in browser local storage, so entries persist across refreshes on the same device.
- If you clear browser site data, the expense list will reset.

## Implementation Notes

- UI components are expected in `src/components/`.
- Local storage persistence logic lives in `src/lib/storage.ts` and `src/lib/expense-store.ts`.
- Server-side business logic and validation are contained in `src/server/`.
- The app uses Next.js App Router and server actions for create/delete operations while keeping data persistence client-side.
