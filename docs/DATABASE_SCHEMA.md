# DATABASE_SCHEMA

Last Updated: 2026-07-20
Version: 0.0.1

## Current Allowed Entities

- Profiles
- Organizations
- Organization Members
- Clients

## Scope Guardrail

Do not add campaign, report, AI, synchronization, or Meta integration tables in the current sprint.

## Modeling Guidelines

- Multi-tenant first
- Explicit foreign keys
- Consistent timestamps and soft-delete strategy when applicable
- Row-level security for tenant isolation
- Avoid nullable fields unless semantically required

## Notes

Detailed table definitions should be expanded in this document as migrations are approved.
