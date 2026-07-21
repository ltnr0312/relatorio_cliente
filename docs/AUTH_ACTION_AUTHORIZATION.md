# Auth Action-Level Authorization

## Scope

Feature 4 introduces explicit action-level authorization contracts and aligns route checks with the same policy source.

## Delivered

- Centralized action policy model (`AuthAction`).
- Reusable helpers for action authorization checks:
  - `canPerformAction`
  - `assertCanPerformAction`
- Route authorization now mapped through action contracts.
- Service-level permission checks added to sensitive auth operations:
  - sign out
  - update password
- Expanded test coverage for allow/deny authorization behavior.

## Policy Model

The authorization model defines actions and required role bands. Route checks map each protected prefix to an action key, and service operations assert action permission before executing.

## Architectural Notes

- Feature-first boundaries were preserved.
- Authorization logic remains in auth feature types/helpers.
- Route guard remains the route-level enforcement point.
- Service checks add defense-in-depth for sensitive operations.

## Validation

- Lint: passed
- Typecheck: passed
- Tests: passed (6 files, 32 tests)
- Build: passed

## Remaining Limitations

- Current action-level checks are concentrated in auth service.
- Domain services should adopt action-level checks as they become available.
- Backend membership semantics must remain aligned with frontend role assumptions.

## Next Steps

- Extend action contracts to domain services (clients/reports/settings actions).
- Add denied-action telemetry for auditability.
- Add contract tests against backend role semantics where applicable.
