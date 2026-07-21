# AI_ARCHITECTURE_DECISIONS

Project: Meta Analytics
Version: 1.0
Last Updated: 2026-07-20

---

## Purpose

This document records every important architectural decision made during the project.

The objective is to preserve architectural consistency over time.

Every AI working on this repository must consult this document before proposing architectural changes.

When a new significant decision is made, append a new ADR (Architecture Decision Record).

Never rewrite previous decisions.

Never delete historical decisions.

If a decision changes, create a new ADR referencing the previous one.

---

## Decision Status

Possible statuses:

- Accepted
- Superseded
- Deprecated
- Rejected
- Proposed

---

## ADR-001

Status

Accepted

Title

Use Supabase as the Backend Platform

Context

The project requires authentication, PostgreSQL, storage, serverless functions, and an easy deployment workflow compatible with Lovable.

Decision

Supabase is the official backend.

Consequences

Benefits

- Native Lovable integration
- PostgreSQL
- Built-in Auth
- Edge Functions
- Storage
- RLS

Trade-offs

- Vendor lock-in
- PostgreSQL extensions limited to Supabase support

---

## ADR-002

Status

Accepted

Title

Feature First Architecture

Context

The project will grow to dozens of modules.

Decision

Organize code by feature instead of technology.

Example

features/

dashboard/

clients/

reports/

meta/

Benefits

- Better scalability
- Easier maintenance
- Clear ownership
- Lower coupling

---

## ADR-003

Status

Accepted

Title

React Query for Server State

Context

The application communicates frequently with Supabase.

Decision

TanStack Query is the only library responsible for server state.

React Context is reserved for application state.

Redux will not be used.

Benefits

- Automatic cache
- Background refetch
- Retry
- Pagination
- Optimistic updates

---

## ADR-004

Status

Accepted

Title

No Business Logic Inside React Components

Decision

React components are presentation only.

Business logic belongs in:

- Services
- Hooks
- Edge Functions

Never inside JSX.

Reason

- Testability
- Maintainability
- Reuse

---

## ADR-005

Status

Accepted

Title

Supabase Edge Functions Are the Only Gateway to External APIs

Decision

The frontend never communicates directly with external providers.

React

-> Edge Function

-> Provider

-> Database

Reason

- Security
- Auditability
- Centralized logging

---

## ADR-006

Status

Accepted

Title

Dashboard Reads Only Local Database

Context

Meta APIs have latency and rate limits.

Decision

Dashboard reads only synchronized PostgreSQL data.

Never query Meta while rendering UI.

Benefits

- Fast
- Reliable
- Offline-friendly
- Scalable

---

## ADR-007

Status

Accepted

Title

Multi-Tenant Architecture From Day One

Decision

Every business entity belongs to an Organization.

No shared customer data.

All business tables include organization_id.

Reason

- Security
- Future SaaS scalability
- White-label readiness

---

## ADR-008

Status

Accepted

Title

Strict TypeScript

Decision

TypeScript strict mode is mandatory.

Rules

- No any
- No ts-ignore
- Strong typing everywhere

Reason

- Reliability
- Maintainability
- Developer experience

---

## ADR-009

Status

Accepted

Title

Supabase Auth Is the Official Authentication Provider

Decision

Authentication uses only Supabase Auth.

Custom authentication is forbidden.

Future providers:

- Facebook
- Google
- SSO

must integrate through Supabase whenever possible.

---

## ADR-010

Status

Accepted

Title

Documentation First Development

Decision

Documentation precedes implementation.

Every sprint starts by consulting the documentation.

Documentation has higher priority than prompts.

Reason

- Consistency
- Maintainability
- AI collaboration

---

## ADR-011

Status

Accepted

Title

Sprint-Based Development

Decision

Development is organized into controlled sprints.

Every sprint:

- Implements only planned scope
- Performs architecture review
- Updates documentation
- Stops for approval

No sprint automatically starts the next one.

---

## ADR-012

Status

Accepted

Title

No Premature Optimization

Decision

Optimize architecture first.

Optimize performance only when measurements justify it.

Avoid unnecessary abstractions.

Reason

- Reduce complexity
- Improve readability

---

## ADR-013

Status

Accepted

Title

Reusable Components Before New Components

Decision

Before creating a new component, verify whether an existing component can be reused or extended.

Reason

- Consistency
- Lower maintenance cost
- Design system integrity

---

## ADR-014

Status

Accepted

Title

Security Before Convenience

Decision

Never sacrifice security for development speed.

Examples

- No secrets in frontend
- No access tokens in React state
- No hardcoded credentials
- RLS mandatory
- Audit logs required

---

## ADR-015

Status

Accepted

Title

Artificial Intelligence Consumes Local Data Only

Decision

Future AI modules must consume synchronized PostgreSQL data.

Never query Meta APIs directly from AI features.

Reason

- Performance
- Cost
- Consistency
- Predictability

---

## Pending Decisions

The following architectural decisions are expected in future sprints:

- Authentication Strategy for Meta OAuth
- Provider Abstraction Layer
- Synchronization Queue Strategy
- Report Generation Engine
- Notification System
- Billing Provider
- AI Provider
- Monitoring Stack
- Observability Platform
- Feature Flags Strategy

---

## Decision Template

Use this template for every future decision.

---

### ADR-XXX

Status

Accepted | Proposed | Rejected | Superseded | Deprecated

Title

Context

Decision

Alternatives Considered

Benefits

Trade-offs

Consequences

References

Related ADRs

---

## AI Rules

Before proposing any architectural change, verify whether an ADR already exists.

Never silently modify an accepted decision.

If a better solution exists:

1. Create a new ADR.
2. Explain why the previous decision should change.
3. Describe migration impact.
4. Wait for approval.

Architecture evolves through documented decisions, not through accidental code changes.
