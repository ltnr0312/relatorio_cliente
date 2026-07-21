# Auth Hardening

## Scope

Feature 2 hardens the authentication layer with password recovery flows and role-aware route authorization.

## Delivered

- Forgot password request flow with validation.
- Reset password flow with validation and password update.
- Role-aware route access checks for sensitive routes.
- Routing updates for recovery pages.
- Expanded automated test coverage for auth schema and authorization rules.

## Architectural Notes

- Feature-first boundaries were preserved.
- Auth logic remains inside auth feature services/hooks/schemas.
- Route-level authorization remains centralized in RouteGuard.

## Current Role Policy

- Protected routes require an authenticated session.
- /settings now requires ADMIN or OWNER role.
- Role is resolved from Supabase user metadata/app metadata, with VIEWER fallback.

## Validation

- Lint: passed
- Typecheck: passed
- Tests: passed (5 files, 16 tests)
- Build: passed (bundle chunk warning remains)

## Remaining Limitations

- Role checks are currently route-level only for settings.
- Feature/service-level authorization still needs expansion.
- Bundle code-splitting is still pending.

## Next Steps

- Extend role policies to feature actions/services.
- Add auth service failure-path tests with Supabase mocks.
- Implement route-level lazy loading to address chunk-size warning.
