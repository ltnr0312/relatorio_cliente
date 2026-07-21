# Discovery Report - Feature 5 (Domain Service Expansion with Default Action Authorization)

Version: 1.0.0
Status: Draft
Owner: Planner
Workflow: Feature Development
Date: 2026-07-20

## Objective

Prepare Feature 5 to expand domain services with action-level authorization enforced by default in sensitive operations.

## Current State Summary

- Feature 4 delivered centralized action-level authorization contracts.
- Action-level checks are currently concentrated in auth-sensitive service methods.
- Domain features (clients/reports/settings) still need service-level authorization integration as they grow.

## Dependency Analysis

### Functional Dependencies

- Existing action policy model in auth access helper.
- Current role extraction and fallback behavior.
- Existing route-level protections and role matrix.

### Technical Dependencies

- Service layer patterns in src/services and feature service modules.
- Error contract using AppError and FORBIDDEN_ERROR.
- Test stack for policy and service behavior validation.

### Governance Dependencies

- Plan approval required before implementation.
- Mandatory implementation/review/knowledge artifacts after delivery.
- Implementation history update required at cycle close.

## Impacted Modules

- src/features/auth/types/access.ts
- src/features/**/services/*.ts (as domain services are introduced or expanded)
- src/services/apiClient.ts
- src/services/storage.ts
- src/features/**/types/*.ts (if action contracts are specialized)
- docs/ARCHITECTURE.md
- docs/auth and authorization docs

## Candidate Scope Boundaries

### In Scope

- Define default authorization integration strategy for sensitive service actions.
- Introduce ergonomic guard utilities to reduce duplicated assertions.
- Apply action-level checks to initial set of domain-sensitive operations.
- Add denied-path tests for domain service actions.

### Out of Scope

- Backend authorization redesign.
- Database schema changes.
- Full policy engine migration.

## Key Risks

- Inconsistent adoption across newly created services.
- Frontend action contracts diverging from backend access rules.
- Overly strict defaults blocking legitimate workflows.

## Initial Recommendation

Adopt a service integration convention where sensitive domain operations must declare and validate required actions before execution, with tests mandatory for denied scenarios.

## Status

Discovery complete. Awaiting approval of Execution Plan and Architecture Decision.
