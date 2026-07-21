# Discovery Report - Feature 4 (Action-Level Authorization and Access Contracts)

Version: 1.0.0
Status: Draft
Owner: Planner
Workflow: Feature Development
Date: 2026-07-20

## Objective

Prepare Feature 4 scope to evolve authorization from route-level baseline into action-level controls, with explicit access contracts and verification strategy.

## Current State Summary

- Feature 3 completed with route policy expansion and performance hardening.
- Authorization currently blocks/permits navigation by route.
- Action/service operations still do not have a standardized permission contract.

## Dependency Analysis

### Functional Dependencies

- Existing role resolution from Supabase metadata.
- Current route policy matrix in auth access helper.
- Feature modules that will consume action checks.

### Technical Dependencies

- Auth helper and RouteGuard contracts.
- Service methods that execute domain-sensitive actions.
- Test stack (Vitest + Testing Library) for policy validation.

### Governance Dependencies

- Plan approval gate before implementation.
- Review and knowledge sync artifacts at cycle end.

## Impacted Modules

- src/features/auth/types/access.ts
- src/features/auth/types/access.test.ts
- src/routes/RouteGuard.tsx
- src/features/auth/services/*
- src/features/_/services/_ (where action checks are introduced)
- docs/ARCHITECTURE.md
- docs/auth-related docs

## Candidate Scope Boundaries

### In Scope

- Define action-level permission primitives.
- Add centralized access contract helper(s).
- Cover core actions with policy tests.
- Ensure route-level and action-level rules remain consistent.

### Out of Scope

- Backend schema migrations.
- Full RBAC rewrite across all modules.
- Organization membership redesign.

## Key Risks

- Divergence between frontend assumptions and backend authorization semantics.
- Policy duplication between route and action checks.
- Regression risk in service operations if checks are inconsistently applied.

## Initial Recommendation

Adopt layered authorization contracts that reuse role model and allow deterministic checks for both route and action contexts.

## Status

Discovery complete. Awaiting approval of Execution Plan and Architecture Decision.
