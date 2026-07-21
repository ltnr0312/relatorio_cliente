# API Rules

Project: Meta Analytics

Version: 1.0

---

# Purpose

This document defines the standards for every API, Edge Function and external provider integration used in the Meta Analytics platform.

It guarantees consistency, security, scalability and maintainability.

Every AI and developer must follow these rules.

---

# API Philosophy

APIs exist to expose business capabilities.

They do not contain presentation logic.

They do not contain UI concerns.

They expose predictable, versioned and secure contracts.

---

# General Principles

Every endpoint must be:

Predictable

Idempotent whenever possible

Stateless

Typed

Secure

Documented

Observable

Testable

---

# Architecture

The architecture is always:

Client

↓

Edge Function

↓

Business Service

↓

Repository

↓

Database

React components never communicate directly with external providers.

---

# Provider Architecture

Every provider must implement the same abstraction.

Example

Provider

↓

MetaProvider

↓

GoogleAdsProvider

↓

TikTokProvider

↓

LinkedInProvider

Business logic must never depend on Meta-specific implementations.

---

# API Versioning

Always version public APIs.

Example

/v1/

Future

/v2/

Never introduce breaking changes without versioning.

---

# Endpoint Naming

Use nouns.

Good

GET /organizations

GET /clients

POST /provider-connections

Avoid verbs.

Bad

/getOrganizations

/createClient

/deleteCampaign

---

# HTTP Methods

GET

Read

POST

Create

PUT

Replace

PATCH

Partial update

DELETE

Soft delete whenever possible

Never overload HTTP verbs.

---

# Request Validation

Every request must be validated.

Use

Zod

Reject invalid input immediately.

Never trust client input.

---

# Response Format

Every endpoint should follow the same structure.

Success

{
success: true,
data,
meta
}

Failure

{
success: false,
error: {
code,
message,
details
}
}

Never return inconsistent payloads.

---

# Error Codes

Always use meaningful codes.

Examples

VALIDATION_ERROR

NOT_FOUND

UNAUTHORIZED

FORBIDDEN

CONFLICT

RATE_LIMIT

PROVIDER_ERROR

INTERNAL_ERROR

Never expose stack traces.

---

# Status Codes

200

Success

201

Created

204

No Content

400

Bad Request

401

Unauthorized

403

Forbidden

404

Not Found

409

Conflict

422

Validation

429

Rate Limit

500

Internal Error

---

# Authentication

Use Supabase Auth.

Never trust client identity.

Use auth.uid().

Never receive user_id from frontend.

---

# Authorization

Every request must verify:

Authentication

Organization membership

Role

Permission

RLS is mandatory.

---

# Multi-Tenant Rules

Every request must be scoped by organization.

Never expose data across organizations.

Never bypass tenant isolation.

---

# Pagination

Collections must support:

limit

offset or cursor

sorting

filters

Never return unbounded collections.

---

# Filtering

Filtering must be explicit.

Example

status

provider

date_range

campaign

organization

Avoid free-form SQL filters.

---

# Sorting

Sorting must be explicit.

Example

sort=created_at

order=desc

Never concatenate SQL dynamically.

---

# Rate Limiting

Support rate limiting.

Prioritize:

Authentication endpoints

Provider callbacks

Heavy reports

Synchronization

---

# Timeouts

Every external request must define a timeout.

Never wait indefinitely.

---

# Retries

Retries are allowed only for transient failures.

Use exponential backoff.

Never retry validation errors.

---

# Logging

Every endpoint should log:

Request ID

Organization ID

Authenticated User

Execution Time

Errors

Never log:

Passwords

Access Tokens

Refresh Tokens

Secrets

Personal sensitive information

---

# Observability

Every API should expose:

Execution time

Error rate

Request count

Success rate

Latency

Health status

---

# Edge Functions

Edge Functions should:

Be stateless

Be idempotent whenever possible

Validate input

Handle errors consistently

Return typed responses

Avoid business duplication

---

# External Providers

Provider integrations must:

Validate tokens

Refresh tokens automatically

Handle rate limits

Handle expired permissions

Support retries

Never expose provider secrets.

---

# Background Jobs

Long-running tasks should never block API requests.

Use asynchronous execution.

Return tracking identifiers when appropriate.

---

# Security

Always validate:

JWT

Organization ownership

Role

Permissions

CSRF (when applicable)

Input

Output

Never trust external APIs.

---

# Performance

Prefer:

Batch operations

Pagination

Caching

Indexes

Avoid:

N+1 queries

Repeated provider requests

Large payloads

---

# API Documentation

Every endpoint must document:

Purpose

Method

Path

Authentication

Parameters

Body

Responses

Errors

Examples

---

# AI Rules

Before creating an endpoint ask:

Does this endpoint already exist?

Can it be reused?

Is the response consistent?

Is validation complete?

Does it respect multi-tenancy?

Is it secure?

If the answer is "No"

Do not implement.

---

# Final Checklist

✓ Authentication validated

✓ Authorization validated

✓ RLS respected

✓ Input validated

✓ Typed responses

✓ Consistent errors

✓ Logging

✓ Rate limiting considered

✓ Pagination supported

✓ Documentation updated

✓ Tests created

✓ No sensitive information exposed

Only after all checks pass should an API be considered production-ready.

---

# Red Flags

Immediately stop if you are about to:

- Access external APIs directly from React components.
- Return different response formats for similar endpoints.
- Trust frontend-provided IDs.
- Skip request validation.
- Expose provider tokens.
- Disable RLS.
- Duplicate business logic across Edge Functions.
- Implement provider-specific logic outside the provider abstraction.
