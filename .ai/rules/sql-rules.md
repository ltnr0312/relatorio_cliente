# SQL Rules

Project: Meta Analytics

Version: 1.0

---

# Purpose

This document defines every database convention used in the Meta Analytics platform.

It is the single source of truth for:

- PostgreSQL
- Supabase
- Migrations
- Row Level Security
- Indexes
- Constraints
- Naming
- Performance
- Multi-tenancy

Every AI and developer must read this document before creating or modifying database objects.

---

# Database Philosophy

The database is one of the most valuable assets of the project.

Data integrity is always more important than development speed.

Never sacrifice consistency for convenience.

Schema changes must always be explicit, reversible whenever possible and documented.

---

# General Principles

Priorities:

1. Data Integrity

2. Security

3. Simplicity

4. Scalability

5. Performance

6. Maintainability

Never optimize prematurely.

---

# PostgreSQL Version

Always use the PostgreSQL version supported by Supabase.

Avoid features not supported by Supabase.

---

# Naming Convention

All names must use:

snake_case

Examples

users

organization_members

provider_connections

daily_insights

Never use:

camelCase

PascalCase

Spaces

Abbreviations that are not obvious.

---

# Tables

Table names must be plural.

Examples

users

organizations

clients

reports

campaigns

Never

user

organization

client

report

---

# Columns

Always use snake_case.

Examples

created_at

updated_at

organization_id

provider_id

access_token

Never abbreviate.

Good

organization_id

Bad

org_id

---

# Primary Keys

Every table must use

UUID

Example

id UUID PRIMARY KEY DEFAULT gen_random_uuid()

Never use SERIAL.

Never use BIGINT unless there is a measurable reason.

---

# Foreign Keys

Always create foreign keys.

Always name them.

Example

fk_clients_organization

Never rely only on application logic.

---

# Required Columns

Every business table must contain

id

created_at

updated_at

created_by

updated_by

organization_id

If soft delete is supported

deleted_at

deleted_by

---

# Audit Fields

Use

created_at

updated_at

deleted_at

created_by

updated_by

deleted_by

Never overwrite historical data.

---

# Timestamps

Always use

TIMESTAMPTZ

Never TIMESTAMP.

Default

NOW()

---

# UUID Generation

Use

gen_random_uuid()

Never generate UUIDs inside the frontend.

---

# Soft Delete

Never physically delete business data.

Use

deleted_at

deleted_by

Queries must ignore deleted rows by default.

---

# Enums

Prefer PostgreSQL ENUM only when values are stable.

Examples

Role

Provider

Status

If values change frequently

Use lookup tables instead.

---

# Constraints

Always create constraints.

Examples

NOT NULL

CHECK

UNIQUE

FOREIGN KEY

Avoid validation only in frontend.

---

# Constraint Naming

pk_

Primary Key

fk_

Foreign Key

idx_

Index

uq_

Unique

ck_

Check

Examples

pk_clients

fk_clients_organization

idx_campaigns_status

uq_users_email

ck_budget_positive

---

# Index Rules

Every foreign key must be indexed.

Every frequently filtered column must be indexed.

Examples

organization_id

status

provider

created_at

Avoid indexing:

Low-cardinality columns without query evidence.

---

# Composite Indexes

Create only after query analysis.

Example

organization_id

created_at

Never create indexes "just in case."

---

# Unique Constraints

Prefer UNIQUE constraints over application validation.

Examples

email

organization_slug

provider_external_id

---

# Text Fields

Prefer

TEXT

instead of VARCHAR(n)

Only limit size when there is a business rule.

---

# Monetary Values

Never use FLOAT.

Use

NUMERIC

Example

NUMERIC(12,2)

---

# Percentages

Use

NUMERIC

Never FLOAT.

---

# Boolean Fields

Always default explicitly.

Examples

DEFAULT TRUE

DEFAULT FALSE

Never allow ambiguous NULL booleans.

---

# JSON

Use JSONB.

Never JSON.

Index JSON only when justified.

---

# Arrays

Avoid arrays.

Prefer normalized tables.

Use arrays only when truly appropriate.

---

# Relationships

Always enforce referential integrity.

Never simulate relationships in application code.

---

# Multi-Tenant Rules

Every business table must contain

organization_id

Every query must respect tenant isolation.

Every table must have RLS enabled.

---

# Row Level Security

Mandatory.

Never disable RLS.

Policies must follow least privilege.

Users must never access another organization.

---

# Authentication

Never trust frontend identity.

Always use auth.uid().

Never receive user_id from frontend.

---

# Triggers

Use only when necessary.

Examples

updated_at automation

audit logging

Avoid business logic inside triggers.

---

# Functions

Prefer SQL functions over PL/pgSQL when possible.

Functions must:

Be documented.

Have clear names.

Return predictable results.

---

# Views

Views should be:

Read-only whenever possible.

Documented.

Used to simplify reporting.

Never bypass RLS.

---

# Materialized Views

Use only after performance measurements.

Document refresh strategy.

---

# Migrations

Never modify executed migrations.

Create a new migration.

One logical change per migration.

Every migration must be idempotent whenever possible.

---

# Rollback

Every migration must include:

Rollback strategy

Data loss analysis

Deployment notes

---

# Performance Rules

Avoid

SELECT *

Always specify columns.

Avoid N+1 queries.

Prefer indexed searches.

Review EXPLAIN ANALYZE for heavy queries.

---

# Query Style

Prefer explicit joins.

Alias only when improving readability.

Keep queries readable.

---

# Security Rules

Never store:

Plain passwords

API secrets

Private keys

Sensitive tokens unencrypted

Always encrypt sensitive credentials.

---

# Provider Tokens

Access tokens

Refresh tokens

Secrets

Must always be encrypted before storage.

Never expose them to frontend.

---

# Naming Examples

Tables

organizations

clients

provider_connections

campaigns

daily_insights

Columns

organization_id

created_at

provider_type

access_token

Indexes

idx_clients_org

idx_reports_created

Unique

uq_users_email

Checks

ck_budget_positive

---

# SQL Formatting

Keywords

UPPERCASE

Identifiers

snake_case

One clause per line.

Indent consistently.

Always terminate statements with semicolons.

---

# AI Rules

Before writing SQL ask:

Does this violate multi-tenancy?

Is RLS enabled?

Is an index required?

Can this break production?

Is rollback documented?

Does this follow naming conventions?

If any answer is "No"

Stop.

Fix before continuing.

---

# Final Checklist

Before approving a migration verify:

✓ UUID primary keys

✓ Foreign keys

✓ Indexes

✓ Constraints

✓ Audit columns

✓ Soft delete

✓ RLS enabled

✓ Policies created

✓ Rollback documented

✓ Documentation updated

✓ No destructive operations

✓ Multi-tenant compliant

Only after every item is satisfied may a migration be considered production-ready.
