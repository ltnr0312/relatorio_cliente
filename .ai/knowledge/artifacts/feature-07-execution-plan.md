# Execution Plan - Feature 7 (Denied-Action Metrics and Correlation Tracing)

Version: 1.0.0
Status: Draft
Owner: Planner
Workflow: Feature Development
Date: 2026-07-20

## Goal

Introduce deterministic denied-action aggregation metrics and optional correlation-aware tracing metadata, preserving current authorization behavior.

## Scope

- Implement denied-action counters grouped by action/reason.
- Extend denied event schema with optional correlation metadata.
- Keep redaction-first event payload guarantees.
- Add automated test coverage for aggregation and tracing behavior.

## Phases

### Phase 1 - Metrics Contract

- Define aggregate dimensions (action, reason, source).
- Define retrieval/reset strategy for metrics snapshots.
- Output: metrics contract artifact.

### Phase 2 - Correlation Metadata Design

- Define optional correlation id field and propagation rules.
- Restrict payload to non-sensitive metadata.
- Output: tracing contract artifact.

### Phase 3 - Guard Integration

- Update guard to increment denied counters and emit enriched events.
- Ensure single increment/event per denied path.
- Output: guard integration report.

### Phase 4 - Test Expansion

- Add tests for:
  - counter increments
  - no duplicate increments for single denial
  - correlation field presence/absence handling
  - redaction invariants
- Output: observability coverage report.

### Phase 5 - Documentation and Knowledge Sync

- Update docs and governance artifacts.
- Append implementation history entry.

## Acceptance Criteria

- Denied metrics contract implemented and documented.
- Optional correlation metadata supported safely.
- Existing authorization behavior unchanged.
- Lint/typecheck/test/build pass.
- Governance artifacts and changelog updated.

## Complexity Estimate

- Overall: Medium
- Metrics layer: Medium
- Correlation integration: Low-Medium
- Tests and docs: Medium

## Risks

- Counter drift due to duplicate pathways.
- Correlation id misuse across contexts.
- Event schema drift without test enforcement.

## Rollback Strategy

- Keep Feature 6 emission-only model recoverable.
- Disable metrics/correlation enrichment if regressions occur.
- Re-run full quality gates post-rollback.

## Approval Gate

Implementation must not start without explicit approval of this plan.
