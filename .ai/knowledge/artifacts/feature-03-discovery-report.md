# Discovery Report - Feature 3 (Authorization Expansion and Performance Hardening)

Version: 1.0.0
Status: Draft
Owner: Planner
Workflow: Feature Development
Date: 2026-07-20

## Objective

Prepare Feature 3 scope without implementation, focusing on:

- broader role-based authorization coverage
- auth service reliability tests
- route-level performance optimization (code splitting)

## Current State Summary

- Feature 2 completed and validated.
- Role checks currently limited to selected route policies.
- Password recovery implemented.
- Build still reports chunk-size warning.

## Dependency Analysis

### Functional Dependencies

- RouteGuard behavior and route topology.
- Auth role extraction strategy from Supabase metadata.
- Existing feature route ownership (dashboard, clients, reports, settings).

### Technical Dependencies

- React Router route definitions.
- Auth service and hook contracts.
- Vitest/Testing Library test stack.
- Vite build chunking constraints.

### Governance Dependencies

- Kernel workflow gates.
- Review and knowledge sync artifacts.

## Impacted Modules

- src/routes/index.tsx
- src/routes/RouteGuard.tsx
- src/features/auth/types/access.ts
- src/features/auth/services/authService.ts
- src/features/auth/hooks/useAuthSession.ts
- src/layouts/components/Header.tsx
- src/features/**/pages/*.tsx (if route policy mapping expands)
- tests under src/routes and src/features/auth

## Candidate Scope Boundaries

### In Scope

- Extend route policy coverage to all protected routes.
- Add test scenarios for auth service failure paths.
- Introduce route lazy loading/code splitting strategy.

### Out of Scope

- New business features beyond auth/authorization/performance hardening.
- Backend schema changes.
- Non-auth UI redesign.

## Key Risks

- Incorrect role matrix may block valid users or allow invalid access.
- Lazy loading can introduce navigation regressions if route boundaries are not tested.
- Role metadata assumptions may diverge from backend truth.

## Initial Recommendation

Proceed as Feature 3 with architecture-first policy mapping and test-first validation for authorization matrix.

## Status

Discovery complete. Awaiting approval of Execution Plan and Architecture Decision.
