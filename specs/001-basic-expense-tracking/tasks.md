# Tasks: Basic Expense Tracking App

**Input**: Design documents from `/specs/001-basic-expense-tracking/`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish the Next.js 15 App Router project structure and base files.

- [ ] T001 Create the Next.js App Router project structure with `app/`, `src/`, and `tests/` directories
- [ ] T002 Initialize `package.json` and install Next.js 15, React 19, React DOM 19, TypeScript, ESLint, Vitest, and React Testing Library dependencies
- [ ] T003 [P] Create `app/page.tsx` and `app/globals.css` placeholders for the main expense tracker shell

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Implement core types, persistence utilities, and server-side business logic required by all user stories.

- [ ] T004 Create `src/types/expense.ts` with the `Expense` type definition
- [ ] T005 Create `src/lib/storage.ts` with browser local storage helpers for reading and writing JSON data
- [ ] T006 Create `src/lib/expense-store.ts` with load/save/delete helpers and summary calculations for expense data
- [ ] T007 Create `src/server/categories.ts` exporting the fixed category dropdown list and normalization helpers
- [ ] T008 Create `src/server/expense-service.ts` with validation and expense processing logic for use by route handlers and server actions
- [ ] T009 Create `app/api/expenses/route.ts` skeleton route handlers for `GET`, `POST`, and `DELETE` operations
- [ ] T010 [P] Create `src/components/EmptyState.tsx` for the no-expenses UI state

**Checkpoint**: Foundation ready - user story implementation can now begin.

---

## Phase 3: User Story 1 - Add an expense (Priority: P1) 🎯 MVP

**Goal**: Enable users to add a new expense with amount, category, and description, and verify it appears in the expense list.

**Independent Test**: Enter an expense, submit it, and confirm it is displayed correctly in the expense list.

- [ ] T011 [US1] Implement `src/components/ExpenseForm.tsx` with amount input, category dropdown, description field, and submit handling
- [ ] T012 [US1] Implement `src/components/ExpenseList.tsx` to render saved expenses and display each entry’s amount, category, description, and date
- [ ] T013 [US1] Implement `app/api/expenses/route.ts` POST handler to validate and save a new expense using `src/server/expense-service.ts` and `src/lib/storage.ts`
- [ ] T014 [US1] Implement `app/page.tsx` to display `ExpenseForm` and `ExpenseList`, submit new expenses, and refresh the list after successful creation
- [ ] T015 [US1] Add amount validation and fixed category support to `src/components/ExpenseForm.tsx`

**Checkpoint**: The add-expense flow should be functional and independently testable.

---

## Phase 4: User Story 2 - View expenses and dashboard summary (Priority: P1)

**Goal**: Show recent expenses and a basic total so users can review spending at a glance.

**Independent Test**: Open the dashboard and verify recent expenses and the total amount are shown.

- [ ] T016 [US2] Implement `src/components/DashboardSummary.tsx` to display the total expense amount and count of recent expenses
- [ ] T017 [US2] Update `app/page.tsx` to render `DashboardSummary` and pass expense summary data from `src/lib/expense-store.ts`
- [ ] T018 [US2] Implement recent expense filtering and total calculation in `src/lib/expense-store.ts`
- [ ] T019 [US2] Display `src/components/EmptyState.tsx` from `app/page.tsx` when no expenses exist

**Checkpoint**: The dashboard summary and recent expenses view should work independently.

---

## Phase 5: User Story 3 - Delete an expense (Priority: P2)

**Goal**: Allow users to remove an expense and update the metric totals accordingly.

**Independent Test**: Delete an expense and confirm it is removed from the list and excluded from the total.

- [ ] T020 [US3] Add a delete action control to `src/components/ExpenseList.tsx` for each expense item
- [ ] T021 [US3] Implement `app/api/expenses/[id]/route.ts` or extend `app/api/expenses/route.ts` to support DELETE by expense ID
- [ ] T022 [US3] Update `app/page.tsx` or `ExpenseList.tsx` to call the delete endpoint and refresh expense and dashboard data
- [ ] T023 [US3] Ensure `DashboardSummary` updates immediately after an expense is deleted

**Checkpoint**: Expense deletion should be functional and independently testable.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improve quality, documentation, and test coverage.

- [ ] T024 [P] Add local storage persistence notes and usage instructions to `specs/001-basic-expense-tracking/quickstart.md`
- [ ] T025 [P] Add `tests/unit/expense-store.test.ts` to validate expense load/save/delete and summary calculations
- [ ] T026 [P] Add `tests/integration/expense-app.test.ts` to verify the add, view, and delete expense flow through the app
- [ ] T027 [P] Review and refactor `src/server/` and `src/lib/` code for clear separation of concerns and TypeScript safety

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies, can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion; blocks user stories
- **User Stories (Phase 3+)**: Depend on Foundational phase completion
- **Polish (Phase 6)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational; no dependency on other stories
- **User Story 2 (P1)**: Can start after Foundational; may reuse US1 components but should remain independently testable
- **User Story 3 (P2)**: Can start after Foundational; may reuse US1/US2 components but should remain independently testable

### Within Each User Story

- Models/foundation before UI
- Services before route handlers/server actions
- Core implementation before integration
- Story complete before moving to the next priority

## Parallel Opportunities

- `T003`, `T010`, and `T024` can run in parallel as they touch different files and do not block story setup
- `T004`, `T005`, `T006`, `T007`, `T008`, and `T010` can proceed in parallel within Phase 2 if the team is available
- User Story phases can proceed in parallel after the foundational phase completes
- Different UI component tasks within the same story can be worked on in parallel if they do not depend on unfinished shared helpers

## Implementation Strategy

### MVP First

1. Complete Phase 1 and Phase 2 foundational work
2. Implement User Story 1 (add expense) and validate independently
3. Add User Story 2 (view/dashboard summary) and validate independently
4. Add User Story 3 (delete expense) and validate independently
5. Finish polish tasks and documentation

### Suggested MVP Scope

- Deliver just User Story 1 first: add expense plus list display
- Then extend to User Story 2 for dashboard summary
- Finally add User Story 3 delete support

## Summary

- Total task count: 27
- Tasks by story:
  - Setup: 3
  - Foundational: 7
  - User Story 1: 5
  - User Story 2: 4
  - User Story 3: 4
  - Polish: 4
- Parallel opportunities: setup tasks, foundational helpers, polish/test work
- Independent test criteria:
  - US1: add expense and confirm list entry
  - US2: view dashboard summary and recent expenses
  - US3: delete expense and confirm list/total update
- MVP scope: start with User Story 1 only
