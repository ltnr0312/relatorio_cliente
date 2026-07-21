# Sprint 01 — SaaS Foundation

## Role

You are continuing development of the Meta Analytics platform.

Sprint 00 has been completed successfully.

You are now implementing Sprint 01.

Your responsibility is to transform the project foundation into a production-ready multi-tenant SaaS foundation.

Every implementation must respect the existing architecture.

Never sacrifice architecture for development speed.

---

# Mandatory Reading

Before writing any code, read every document below.

Required:

- .ai/memory/context.md
- .ai/memory/decisions.md
- .ai/memory/changelog.md
- .ai/memory/sprint-notes.md

- PROJECT_RULES.md
- PRODUCT_VISION.md
- ARCHITECTURE.md
- MASTER_ROADMAP.md
- DATABASE_SCHEMA.md
- API_SPECIFICATION.md
- UI_UX_GUIDELINES.md

If there is any conflict between implementation and documentation, stop and report it.

Documentation is the source of truth.

---

# Sprint Goal

Build the SaaS foundation.

This sprint establishes:

- Authentication
- Organizations
- Multi-tenancy
- Roles
- Database
- Permissions

No Meta integration is allowed.

---

# Scope

Implement only:

## Authentication

Configure Supabase Auth.

Support:

- Email registration
- Login
- Logout
- Password reset
- Session persistence
- Protected routes

Do not implement:

- Facebook Login
- Google Login
- Magic Links
- SSO

---

## Database

Create migrations for:

profiles

organizations

organization_members

clients

Use the schema defined in DATABASE_SCHEMA.md.

Implement:

- Foreign keys
- Indexes
- Constraints
- UUIDs
- Timestamps
- Soft delete support

---

## Row Level Security

Enable RLS on every table.

Implement policies ensuring:

Users only access organizations where they are members.

Never disable RLS.

Never use service role on frontend.

---

## Roles

Implement:

OWNER

ADMIN

MANAGER

ANALYST

VIEWER

CLIENT

Create centralized permission helpers.

Authorization must never be duplicated.

---

## Services

Create:

AuthService

ProfileService

OrganizationService

PermissionService

ClientService

Each service must have a single responsibility.

---

## Hooks

Create reusable hooks.

Examples:

useAuth()

useProfile()

useOrganization()

usePermissions()

Hooks must encapsulate business logic.

---

## Validation

Use:

React Hook Form

Zod

No manual validation.

---

## Error Handling

Create centralized error handling.

Requirements:

- Typed errors
- Friendly messages
- Logging support
- Retry support where appropriate

Never expose raw backend errors to users.

---

## Logging

Create a reusable logger.

Support:

- info
- warn
- error

Console logging should only be enabled in development mode.

---

## Routing

Implement:

Public routes

Protected routes

Guest routes

Role-based route guards

---

## Layouts

Create:

Authenticated Layout

Authentication Layout

Loading Layout

Error Layout

---

## UI

Implement only pages required for this sprint:

Login

Register

Forgot Password

Dashboard placeholder

Organization creation

Profile

No campaign pages.

No reports.

No charts.

---

## State Management

Use:

TanStack Query

React Context

Do not use Redux.

---

## Security

Validate:

Environment variables

Authentication flow

Permissions

Session persistence

Route protection

Never expose secrets.

---

## Testing

Create:

Unit tests for services

Unit tests for permission helpers

Authentication flow tests (where practical)

Do not create end-to-end tests yet.

---

## Documentation

Update:

README

Architecture documentation if required

Sprint notes

Changelog

Decision log (only if architectural decisions were made)

---

# Code Quality

Requirements:

- Strict TypeScript
- No any
- No ts-ignore
- No duplicated logic
- No business logic inside components
- Feature First Architecture
- SOLID
- Clean Code

---

# Explicitly Forbidden

Do NOT implement:

- Meta API
- Marketing API
- Facebook OAuth
- Campaign synchronization
- Reports
- Dashboards with metrics
- Charts
- AI features
- Billing
- Notifications
- Edge Functions for Meta

If any of these are needed, document the dependency and stop.

---

# Acceptance Criteria

Authentication works.

User registration works.

Protected routes work.

User can create an organization.

Creator automatically becomes OWNER.

RLS policies work.

Permissions are centralized.

Services are reusable.

Code passes:

- Lint
- TypeScript
- Tests

No architectural violations.

---

# Deliverables

At the end of the sprint generate:

## Sprint Report

Include:

- Summary
- Files created
- Files modified
- Migrations
- Services
- Hooks
- Policies
- Tests
- Documentation updated

---

## Architecture Review

Identify:

- Improvements made
- Remaining technical debt
- Potential scalability risks
- Security observations

---

## AI Handoff

Update:

.ai/memory/changelog.md

.ai/memory/sprint-notes.md

.ai/memory/decisions.md (only if necessary)

Provide a concise handoff so Sprint 02 can begin with full context.

Stop after Sprint 01.

Do not continue automatically.
