# Architecture Decision Report - Feature 6

Version: 1.0.0
Status: Proposed
Owner: Architect
Date: 2026-07-20

## Problem Statement

Authorization denials are enforced but not observable in a structured, auditable way. This limits operational visibility, troubleshooting speed, and policy governance.

## Option A - Log Denials in Each Service

Each service logs denied actions independently where errors are caught.

### Advantages

- Fast incremental rollout.
- Minimal upfront abstraction.

### Disadvantages

- Inconsistent schema and metadata.
- Higher duplication and drift risk.
- Harder centralized analysis.

## Option B - Central Guard Emission (Recommended)

Emit denied-action events centrally in authorization guard as a single source of observability truth.

### Advantages

- Consistent event schema.
- Reduced duplication.
- Easier governance and audit readiness.

### Disadvantages

- Requires careful schema design.
- Shared helper change affects all guarded flows.

## Option C - External Security Telemetry Integration Now

Integrate directly with third-party observability provider in this cycle.

### Advantages

- Immediate external visibility and dashboards.
- Potential long-term security operations acceleration.

### Disadvantages

- Higher integration overhead and operational complexity.
- Premature vendor coupling at current stage.

## Decision

Choose Option B (Central Guard Emission).

## Rationale

Option B delivers deterministic and safe observability with minimal architecture disruption, building directly on Feature 5 guarded-service foundation.

## Impact Assessment

- Frontend: authorization guard, logger contracts, tests.
- Backend/API: no interface change.
- Database: no schema changes.
- Operations: better denied-action visibility.
- Documentation: authorization and architecture docs must be updated.

## Risks

- Medium: schema drift if event contract is not enforced by tests.
- Medium: accidental sensitive context logging.

## Constraints

- Preserve existing authorization decisions and error semantics.
- Enforce redaction-first telemetry payload rules.
- Keep feature-first boundaries and shared helper generic.

## Recommendation

Approved with constraints, pending explicit implementation approval.
