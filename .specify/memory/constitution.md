<!--
Sync Impact Report
Version change: none → 1.0.0
Modified principles: None (initial constitution)
Added sections: Core Principles, Technology Constraints, Development Workflow, Governance
Removed sections: None
Templates requiring updates: ✅ .specify/templates/plan-template.md (aligned, no changes needed)
✅ .specify/templates/spec-template.md (aligned, no changes needed)
✅ .specify/templates/tasks-template.md (aligned, no changes needed)
⚠ .specify/templates/commands/ (no command templates present)
Follow-up TODOs: None
-->

# Speckkittutorial Constitution

## Core Principles

### I. Modular Next.js 15 Design
Every feature MUST be implemented as a clear, independently understandable module that fits the Next.js 15 App Router architecture. Components, routes, and data contracts MUST be organized so they can be reasoned about in isolation, refactored safely, and reused without hidden coupling.

### II. Server-First Rendering Discipline
Rendering and data fetching MUST favor server-side execution and streaming where appropriate, with client-only behavior introduced only when interactive state is required. This principle protects performance, reduces client bundle size, and keeps server boundaries explicit.

### III. Test-First Type Safety
All production logic MUST be backed by automated tests before it is merged. TypeScript strict mode, unit tests for logic, and integration tests for route and page behavior are required to ensure the system is reliable and maintainable.

### IV. Performance, Accessibility, and UX
Every route and UI path MUST meet modern web performance and accessibility expectations. This includes measurable core web vitals, stable layout behavior, semantic markup, and predictable navigation, so the application remains fast and usable for real users.

### V. Observability and Safe Delivery
The codebase MUST include observable error handling, clear runtime diagnostics, and deployment-safe practices. Runtime failures and behavior changes MUST be detectable, traceable, and remediable without guessing.

## Technology Constraints

- Use Next.js 15 App Router and React 19+ patterns as the default architecture.
- Use TypeScript in strict mode for all source code; avoid `any` and implicit type weakening.
- Prefer `app/`, `src/`, and module-based directories for route and component organization.
- Enforce linting, formatting, and build validation on every branch before merge.
- Avoid deprecated or experimental Next.js APIs unless documented, justified, and reviewed.

## Development Workflow

- All changes MUST flow through pull requests with a clear description of how the work satisfies this constitution.
- Every PR MUST include a short compliance summary referencing the applicable principle(s).
- Significant architecture changes or framework decisions MUST be recorded before implementation.
- Use feature branches, peer review, and automated checks to ensure quality and minimize risk.
- Public route/API changes MUST include regression tests and, when applicable, migration notes.

## Governance

This constitution is the authoritative source for architecture, quality, and process decisions in this repository. When a principle conflicts with a specific technical choice, the choice MUST be justified in writing and approved by review.

- Amendments require a documented rationale and review by at least one other contributor.
- The constitution version MUST follow semantic versioning.
- Patch bumps are for wording, clarity, and non-functional refinement.
- Minor bumps are for added principles, new required workflows, or expanded governance.
- Major bumps are for removed principles, redefined governance, or backward-incompatible practice changes.

**Version**: 1.0.0 | **Ratified**: 2026-04-12 | **Last Amended**: 2026-04-12
