# Expenses API Contract

This document describes the internal route handler contract for the expense tracker feature.

## Purpose

Define request and response shapes for the expense-related route handlers used by the Next.js app.

## Expense Object

- `id`: string
- `amount`: number
- `category`: string
- `description`: string
- `date`: string (ISO 8601)

## Endpoints

### GET /api/expenses

- Response: `200 OK`
- Body:

```json
{
  "expenses": [Expense]
}
```

### POST /api/expenses

- Request body:

```json
{
  "amount": 10.5,
  "category": "Food",
  "description": "Lunch",
  "date": "2026-04-12T12:00:00.000Z"
}
```

- Response: `200 OK`
- Body:

```json
{
  "success": true,
  "expense": Expense
}
```

### DELETE /api/expenses/:id

- Response: `200 OK`
- Body:

```json
{
  "success": true,
  "id": "expense-id"
}
```

## Notes

- The API contract is primarily for internal route handler expectations; persistence remains local storage in the browser for the initial MVP.
- These route handlers support server-side validation and future expansion without changing the client contract.
