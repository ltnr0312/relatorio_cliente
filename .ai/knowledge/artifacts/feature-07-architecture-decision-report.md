# Architecture Decision Report - Feature 7

Version: 1.0.0
Status: Proposed
Owner: Architect
Date: 2026-07-20

## Problem Statement

Denied-action events exist but provide limited operational value without aggregate metrics and correlation context for cross-layer troubleshooting.

## Option A - Add Metrics in Each Service

Each service tracks denied metrics locally where errors are handled.

### Advantages

- Simple local ownership.
- Minimal shared-module changes.

### Disadvantages

- Inconsistent counters and schema drift.
- High duplication and maintenance overhead.
- Hard to aggregate reliably.

## Option B - Central Guard Aggregation (Recommended)

Maintain central denied-event emission and add aggregation/tracing enrichment at authorization guard.

### Advantages

- Single source of observability truth.
- Consistent metric dimensions and schema.
- Lower duplication and better governance.

### Disadvantages

- Shared guard changes affect all guarded flows.
- Requires careful lightweight design.

## Option C - External Metrics Backend First

Integrate with external telemetry system now and aggregate off-process.

### Advantages

- Immediate analytics scalability.
- Better long-term observability tooling.

### Disadvantages

- Higher operational complexity.
- Premature coupling for current stage.

## Decision

Choose Option B (Central Guard Aggregation).

## Rationale

Option B builds directly on Feature 6 architecture, keeps behavior deterministic, and enables consistent metrics/tracing with low incremental complexity.

## Impact Assessment

- Frontend: authorization guard and logger integration updates.
- Backend/API: no contract change.
- Database: no schema change.
- Operations: improved denied-action diagnostics.
- Documentation: observability docs and architecture notes update.

## Risks

- Medium: noisy counters if single-denial semantics are not preserved.
- Medium: trace metadata drift if contracts are not enforced by tests.

## Constraints

- Preserve existing authorization decisions and thrown errors.
- Maintain redaction-first payload policy.
- Keep additional overhead lightweight and bounded.

## Recommendation

Approved with constraints, pending explicit implementation approval.
