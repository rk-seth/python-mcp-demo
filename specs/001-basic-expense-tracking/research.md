# Research: Expense Tracker Design Decisions

## Decision

Use Next.js 15 App Router with TypeScript for the expense tracker. Implement UI interactions in client components and keep server-side business logic in `src/server/` via route handlers and server actions. Persist expense data in browser local storage to satisfy the no-auth requirement while still supporting a clean backend logic separation.

## Rationale

- The user explicitly requested Next.js with App Router, route handlers, and server actions.
- Browser local storage provides persistence across refreshes without requiring authentication or a backend database.
- Isolating backend and server-side logic in `src/server/` maintains a good architecture for future expansion, even though the MVP stores data locally.
- This approach keeps the MVP small and faster to implement while meeting the feature request.

## Alternatives Considered

- **Backend persistence with a database**: rejected because the user requested localStorage persistence and no auth.
- **In-memory-only storage**: rejected because localStorage persistence is more useful for the user and preserves data across refreshes.
- **Free-text category input**: rejected in favor of a fixed dropdown with an “Other” option to improve consistency and reduce UI friction.
- **Server-only persistence via API**: rejected for MVP because it would require authentication or extra backend complexity.
