# Architecture Decision Report - Feature 4

Version: 1.0.0
Status: Proposed
Owner: Architect
Date: 2026-07-20

## Problem Statement

Route-level authorization is now broader, but action-level authorization remains implicit. Domain actions need explicit and testable permission contracts to reduce accidental privilege drift.

## Option A - Inline Action Checks in Each Service

Each service defines and evaluates its own role checks.

### Advantages

- Fast local implementation.
- Minimal upfront abstractions.

### Disadvantages

- High duplication risk.
- Inconsistent behavior across features.
- Harder auditability.

## Option B - Central Access Contract Helper (Recommended)

Define action policies in centralized helper(s), consumed by services and optionally route guard utilities.

### Advantages

- Single source of truth for policies.
- Better consistency and testability.
- Easier future evolution to richer policy models.

### Disadvantages

- Requires careful boundary design.
- Slight coordination overhead across modules.

## Option C - External Policy Engine Now

Adopt full policy engine abstraction immediately.

### Advantages

- Long-term extensibility.
- Potentially strongest governance model.

### Disadvantages

- Premature complexity for current project stage.
- Higher delivery risk for near-term cycles.

## Decision

Choose Option B (Central Access Contract Helper).

## Rationale

Option B offers the best balance between maintainability and delivery speed, while preserving current architecture and enabling measurable authorization coverage growth.

## Impact Assessment

- Frontend: authorization helper + selected service integrations + tests.
- Backend/API: no immediate contract change, but semantics alignment required.
- Database: no schema change.
- Documentation: architecture and auth docs need updates.

## Risks

- Medium: policy mismatch with backend membership semantics.
- Medium: partial action coverage if scope is not explicit.

## Constraints

- Preserve feature-first boundaries.
- Avoid feature-specific coupling in shared utilities.
- Keep route authorization stable while action checks are introduced.

## Recommendation

Approved with constraints, pending explicit implementation approval.
