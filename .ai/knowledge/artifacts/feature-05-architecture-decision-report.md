# Architecture Decision Report - Feature 5

Version: 1.0.0
Status: Proposed
Owner: Architect
Date: 2026-07-20

## Problem Statement

Action-level authorization exists, but service-layer adoption is not yet default across domain-sensitive operations. This creates risk of uneven enforcement as domain services evolve.

## Option A - Manual Checks per Service Method

Developers add authorization checks ad hoc in each sensitive service method.

### Advantages

- Fast local iteration.
- Minimal upfront design work.

### Disadvantages

- Inconsistent implementation quality.
- High duplication and review overhead.
- Greater risk of missed checks.

## Option B - Guarded Service Convention (Recommended)

Create a standard guarded service pattern where sensitive operations declare required actions and validate permissions before business execution.

### Advantages

- Consistent enforcement model.
- Better readability and auditability.
- Stronger default security posture.

### Disadvantages

- Requires onboarding and coding discipline.
- Initial implementation overhead.

## Option C - Full Central Policy Engine for All Service Calls

Introduce a full policy middleware/engine layer for all domain services now.

### Advantages

- Maximum consistency and extensibility.
- Centralized policy instrumentation opportunities.

### Disadvantages

- High complexity for current maturity stage.
- Potential delivery slowdown.

## Decision

Choose Option B (Guarded Service Convention).

## Rationale

Option B provides the right balance of consistency, delivery speed, and maintainability while building directly on Feature 4 contracts.

## Impact Assessment

- Frontend: service method wrappers/conventions and tests.
- Backend/API: no immediate interface change; alignment checks required.
- Database: no schema changes.
- Documentation: architecture and authorization guidance updates required.

## Risks

- Medium: policy drift from backend semantics.
- Medium: partial rollout in rapidly changing domains.

## Constraints

- Preserve feature-first boundaries.
- Keep shared helpers generic and non-feature-coupled.
- Maintain deterministic error behavior for denied actions.

## Recommendation

Approved with constraints, pending explicit implementation approval.
