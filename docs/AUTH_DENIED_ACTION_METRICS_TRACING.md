# Denied Action Metrics and Tracing

## Scope

Feature 7 extends denied-action observability with aggregate metrics and optional correlation-aware tracing metadata.

## Delivered

- In-process denied metrics aggregation in authorization guard.
- Metrics dimensions:
  - totalDenied
  - byAction
  - byReason
  - byActionReason
- Optional `correlationId` support in denied-action event payload.
- Metrics management APIs:
  - `getDeniedActionMetricsSnapshot()`
  - `resetDeniedActionMetrics()`
- Expanded tests validating aggregation and reset behavior.

## Event and Metrics Behavior

- Denied authorization paths still emit `AUTHORIZATION_ACTION_DENIED` events.
- On each denied action, guard updates aggregate metrics and logs event.
- Existing authorization decisions and thrown errors remain unchanged.

## Redaction and Safety

- Sensitive fields remain excluded from denied payloads.
- Correlation metadata is optional and intended for non-sensitive trace identifiers.

## Validation

- Lint: passed
- Typecheck: passed
- Tests: passed (9 files, 44 tests)
- Build: passed

## Remaining Limitations

- Metrics are memory-scoped and non-persistent.
- No external export/alerting pipeline in this cycle.

## Next Steps

- Define metrics export contract.
- Standardize correlation-id propagation source.
- Integrate with observability backend when platform requirements mature.
