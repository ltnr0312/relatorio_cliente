# Denied Action Observability

## Scope

Feature 6 introduces centralized observability for denied authorization actions while preserving existing authorization behavior.

## Delivered

- Central guard-level denied-action telemetry emission.
- Structured redacted event schema for denied actions.
- Dedicated tests validating event shape, redaction, and single emission per denial path.

## Event Schema

Event name:

- `AUTHORIZATION_ACTION_DENIED`

Payload fields:

- `action`: authorization action key
- `reason`: `INSUFFICIENT_ROLE` or `ANONYMOUS_USER`
- `actorRole`: resolved organization role
- `hasAuthenticatedUser`: boolean
- `source`: `authorization_guard`

Excluded fields (redaction by design):

- user id
- email
- raw metadata payloads

## Architectural Notes

- Emission is centralized in authorization guard to avoid schema drift.
- Existing `FORBIDDEN_ERROR` behavior is unchanged.
- Shared service guarded convention from Feature 5 remains intact.

## Validation

- Lint: passed
- Typecheck: passed
- Tests: passed (9 files, 43 tests)
- Build: passed

## Remaining Limitations

- Events are currently routed through existing logger only.
- No external sink, aggregation, or alerting configured yet.

## Next Steps

- Add denied-action counters and trend reporting.
- Add optional correlation id support for traceability.
- Integrate with observability backend when platform requirements are ready.
