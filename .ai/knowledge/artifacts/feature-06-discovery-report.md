# Discovery Report - Feature 6 (Denied-Action Observability and Auditability)

Version: 1.0.0
Status: Draft
Owner: Planner
Workflow: Feature Development
Date: 2026-07-20

## Objective

Prepare Feature 6 to add observability and auditability for denied authorization actions, using the guarded service convention established in Feature 5.

## Current State Summary

- Feature 5 introduced default action-level authorization in sensitive shared services.
- Denied actions currently raise deterministic FORBIDDEN_ERROR.
- There is no explicit telemetry/audit trail for denied actions.

## Dependency Analysis

### Functional Dependencies

- Existing action contract model and role resolution helpers.
- Guarded service helper flow (`authorizationGuard`).
- Error contract via AppError and standardized error codes.

### Technical Dependencies

- Logger service and current production logging strategy.
- Shared services (`apiClient`, `storageService`) already using guarded actions.
- Test stack (Vitest) for denied-path observability assertions.

### Governance Dependencies

- Approval gate before implementation.
- Mandatory implementation/review/knowledge artifacts at cycle end.
- Implementation history update required on completion.

## Impacted Modules

- src/services/authorizationGuard.ts
- src/services/logger.ts
- src/services/errorHandler.ts (if enriched denied metadata is needed)
- src/features/auth/types/access.ts
- src/services/apiClient.ts
- src/services/storage.ts
- src/services/*.test.ts
- docs/auth and architecture documentation

## Candidate Scope Boundaries

### In Scope

- Emit structured telemetry on denied action attempts.
- Define minimal denied-action event schema.
- Add test coverage for denied-action observability behavior.
- Keep functional authorization behavior unchanged.

### Out of Scope

- External telemetry vendor integration (Sentry/DataDog/etc.).
- Backend audit pipeline implementation.
- Full security analytics platform.

## Key Risks

- Logging sensitive user data accidentally.
- Excessive logging noise on repeated denied attempts.
- Inconsistent event metadata between modules.

## Initial Recommendation

Implement a redacted, structured denied-action event in the guard helper as the single emission point, with strict schema and no sensitive payload leakage.

## Status

Discovery complete. Awaiting approval of Execution Plan and Architecture Decision.
