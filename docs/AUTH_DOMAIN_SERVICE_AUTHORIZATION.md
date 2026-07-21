# Domain Service Authorization

## Scope

Feature 5 establishes a default guarded service convention for sensitive domain operations.

## Delivered

- Reusable service authorization helper:
  - `assertCurrentUserCanPerform`
  - `runGuardedAction`
- New domain-level action contracts:
  - `DOMAIN_API_WRITE`
  - `DOMAIN_API_DELETE`
  - `DOMAIN_STORAGE_UPLOAD`
  - `DOMAIN_STORAGE_REMOVE`
- Default guarded behavior in shared services:
  - `apiClient.post`, `apiClient.patch`, `apiClient.delete`
  - `storageService.upload`, `storageService.remove`
- Service-level tests for allowed/denied scenarios.

## Guarded Convention

Sensitive service operations must declare or infer a required action contract and assert permission before executing business logic. Non-sensitive reads may remain unguarded when appropriate.

## Architectural Notes

- Feature-first boundaries remain intact.
- Guard helper is generic and reusable across service modules.
- Authorization continues to rely on centralized action policy definitions.

## Validation

- Lint: passed
- Typecheck: passed
- Tests: passed (8 files, 41 tests)
- Build: passed

## Remaining Limitations

- Current rollout focuses on shared service layer.
- Feature-local domain services still need adoption as they grow.
- Role contract alignment with backend semantics is a continuous requirement.

## Next Steps

- Apply guarded convention to all new sensitive domain service methods.
- Add denied-action telemetry/audit integration in guard helper.
- Add policy-contract tests tied to backend membership assumptions.
