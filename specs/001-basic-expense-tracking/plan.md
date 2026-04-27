# Implementation Plan: Basic Expense Tracking App

**Branch**: `001-basic-expense-tracking` | **Date**: 2026-04-12 | **Spec**: `spec.md`
**Input**: Feature specification from `/specs/001-basic-expense-tracking/spec.md`

**Note**: This feature plan follows Next.js 15 App Router best practices and the repository constitution for a modular web experience.

## Summary

Build a lightweight single-user expense tracker using Next.js 15 with App Router, route handlers, and server actions. Expenses are entered with amount, category, and description, stored in browser local storage, and displayed via a simple dashboard showing recent entries plus a total. Backend and server-side logic live in `src/server/`, while persistence remains local storage to satisfy the no-auth MVP requirement.

## Technical Context

**Language/Version**: TypeScript + Next.js 15
**Primary Dependencies**: next 15, react 19, react-dom 19, typescript, eslint, vitest, @testing-library/react
**Storage**: Browser local storage (`localStorage`) for persistent client data
**Testing**: Unit and component tests with Vitest and React Testing Library; npm scripts will drive build and test validation
**Target Platform**: Modern web browsers using Next.js App Router
**Project Type**: Web application with client UI and server-side business logic
**Performance Goals**: responsive data entry, immediate list refresh, low client bundle impact, stable dashboard rendering
**Constraints**: no authentication, no server-side persistence, local-only expense storage, use App Router + route handlers + server actions, keep feature small and modular
**Scale/Scope**: single-user local expense tracking; dashboard limited to recent expenses and total amount, not analytics or multi-user sync

## Constitution Check

*GATE: Must align with the repo constitution for Next.js 15, modular design, strict TypeScript, test-first practices, and maintainable server/client separation.*

- Uses App Router with a modular `app/` and `src/` component layout, matching the Next.js 15 best practice requirement.
- Server-side logic is isolated in `src/server/` while browser localStorage handles persistence, keeping the implementation simple and consistent with the no-auth decision.
- Testing and TypeScript are included as required quality gates.
- No additional complexity is introduced beyond the requested expense tracker MVP.

## Project Structure

### Documentation (this feature)

```text
specs/001-basic-expense-tracking/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── expenses-api.md
└── spec.md
```

### Source Code (repository root)

```text
app/
├── page.tsx
├── globals.css
src/
├── components/
│   ├── ExpenseForm.tsx
│   ├── ExpenseList.tsx
│   ├── DashboardSummary.tsx
│   └── EmptyState.tsx
├── lib/
│   ├── storage.ts
│   ├── expense-store.ts
│   └── validation.ts
├── server/
│   ├── expense-service.ts
│   └── categories.ts
├── types/
│   └── expense.ts
tests/
├── unit/
│   └── expense-store.test.ts
└── integration/
    └── expense-app.test.ts
```

**Structure Decision**: Use a single Next.js App Router application at repository root, with reusable UI components in `src/components/`, server-side business logic in `src/server/`, and browser persistence abstractions in `src/lib/`.

## Complexity Tracking

No constitution violations or special complexity justifications are required for this feature.
