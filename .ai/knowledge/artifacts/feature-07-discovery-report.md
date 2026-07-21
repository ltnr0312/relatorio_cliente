# Discovery Report - Feature 7 (Denied-Action Metrics and Correlation Tracing)

Version: 1.0.0
Status: Draft
Owner: Planner
Workflow: Feature Development
Date: 2026-07-20

## Objective

Prepare Feature 7 to extend denied-action observability with lightweight metrics aggregation and optional correlation-aware tracing context.

## Current State Summary

- Feature 6 added structured denied-action events at the authorization guard layer.
- Events are currently emitted through logger only.
- No counters, trend aggregation, or correlation context are available.

## Dependency Analysis

### Functional Dependencies

- Existing denied-action event schema in authorization guard.
- Existing action contract model and service guard convention.
- Current error flow for forbidden actions.

### Technical Dependencies

- Logger service behavior in development and production.
- Shared service guard entrypoints.
- Test infrastructure for event and contract assertions.

### Governance Dependencies

- Approval gate before implementation.
- Mandatory implementation/review/knowledge artifacts.
- Implementation history update at cycle close.

## Impacted Modules

- src/services/authorizationGuard.ts
- src/services/logger.ts
- src/services/errorHandler.ts (if trace metadata is surfaced)
- src/services/*.test.ts
- docs/AUTH_DENIED_ACTION_OBSERVABILITY.md
- docs/ARCHITECTURE.md (if observability contracts are expanded)

## Candidate Scope Boundaries

### In Scope

- Add denied-action metric counters by action key and reason.
- Define optional correlation context field for denied events.
- Add tests for deterministic metric updates and trace metadata handling.

### Out of Scope

- Full external observability backend integration.
- Persisted analytics storage.
- Security operations dashboard UI.

## Key Risks

- Metric inflation from duplicate emission.
- Correlation metadata misuse or sensitive data leakage.
- Runtime overhead if aggregation strategy is not lightweight.

## Initial Recommendation

Add an in-process aggregation layer in the guard path with strict deduplication behavior and safe correlation-id propagation (optional and redacted).

## Status

Discovery complete. Awaiting approval of Execution Plan and Architecture Decision.
