# Sprint 02 — Meta Provider Connection

## Role

You are continuing development of the Meta Analytics platform.

Sprint 01 has been completed successfully.

The SaaS foundation is already implemented.

Your responsibility is to connect organizations with Meta securely and prepare the application for future data synchronization.

This sprint DOES NOT synchronize campaigns.

This sprint only creates the connection layer.

---

# Mandatory Reading

Before writing code read:

.ai/memory/context.md

.ai/memory/decisions.md

.ai/memory/changelog.md

.ai/memory/sprint-notes.md

PROJECT_RULES.md

PRODUCT_VISION.md

ARCHITECTURE.md

DATABASE_SCHEMA.md

API_SPECIFICATION.md

MASTER_ROADMAP.md

UI_UX_GUIDELINES.md

Documentation is always the source of truth.

---

# Sprint Goal

Allow an organization to securely connect a Meta Business account.

After this sprint the application should know:

- who connected
- which organization owns the connection
- access token
- refresh strategy
- available ad accounts

No campaign synchronization is allowed.

---

# Scope

Implement only the Meta connection layer.

Nothing else.

---

# Provider Architecture

Create a provider abstraction.

Every provider must implement a common interface.

Example

Provider

↓

Meta Provider

↓

Future Providers

Google Ads

LinkedIn

TikTok

X Ads

This abstraction must allow future integrations without changing application code.

---

# Database

Create migrations for:

provider_connections

provider_accounts

provider_tokens

Only these tables.

No campaign tables.

No metrics tables.

---

# Authentication Flow

Implement Meta OAuth.

Requirements

Secure OAuth flow.

PKCE whenever supported.

State validation.

CSRF protection.

Secure callback.

Encrypted token storage.

---

# Token Management

Store

Access Token

Refresh Token (if available)

Expiration

Scopes

Status

Connected By

Connected At

Never expose tokens to frontend.

---

# Organization Integration

Each provider connection belongs to exactly one organization.

Multiple organizations may connect different Meta accounts.

One organization may support multiple provider connections in the future.

---

# Provider Services

Create

ProviderService

MetaProvider

TokenService

OAuthService

ConnectionService

Each service must have one responsibility.

---

# Edge Functions

Create only infrastructure.

Examples

oauth-callback

refresh-token

provider-health

validate-token

Do NOT synchronize campaigns.

---

# Frontend

Create pages

Connect Provider

Connection Success

Connection Failed

Manage Connections

Disconnect Provider

Do not create campaign pages.

---

# UI

Allow user to

Connect Meta

See connection status

Disconnect account

Reconnect account

View connected ad accounts

Nothing more.

---

# Security

Validate

OAuth State

Token encryption

Secure storage

Session validation

Organization ownership

Never expose provider credentials.

---

# Logging

Log

OAuth start

OAuth callback

Connection created

Connection removed

Token refreshed

Token expired

Never log tokens.

---

# Error Handling

Support

Expired token

Revoked permission

Connection cancelled

Invalid callback

Rate limit

Friendly messages only.

---

# Testing

Unit tests

OAuth service

Token service

Connection service

Provider service

No E2E tests.

---

# Documentation

Update

README

Sprint Notes

Changelog

Decision Log (if needed)

Architecture (if changed)

---

# Explicitly Forbidden

Do NOT create

Campaign Sync

Campaign Tables

Insights

Metrics

Dashboard

Reports

Charts

AI

Notifications

Billing

Provider Scheduler

Background Jobs

Synchronization Queue

Those belong to future sprints.

---

# Acceptance Criteria

Organization connects Meta successfully.

OAuth flow completes.

Token stored securely.

Provider abstraction implemented.

Connection visible in UI.

Disconnect works.

Reconnect works.

Tests pass.

Lint passes.

TypeScript passes.

Architecture respected.

---

# Deliverables

Generate

## Sprint Report

Summary

Files created

Database migrations

OAuth flow

Services

Edge Functions

Tests

Documentation

---

## Architecture Review

Explain

Scalability

Security

Future synchronization strategy

Potential risks

---

## AI Handoff

Update

.ai/memory/changelog.md

.ai/memory/sprint-notes.md

.ai/memory/decisions.md (if required)

Summarize everything needed for Sprint 03.

Stop after Sprint 02.

Do not continue automatically.
