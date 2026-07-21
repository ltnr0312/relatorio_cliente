# Pull Request

---

# Title

Provide a concise title using Conventional Commits.

Example

feat(auth): implement Meta OAuth connection

---

# Summary

Briefly describe:

- What was implemented
- Why it was implemented
- Expected outcome

Keep this section concise.

---

# Related Issue

Reference the related:

Issue

Task

Sprint

ADR

Examples

Sprint 02

ADR-004

Issue #123

---

# Type of Change

Select all that apply.

- [ ] Feature
- [ ] Bug Fix
- [ ] Hotfix
- [ ] Refactor
- [ ] Documentation
- [ ] Performance
- [ ] Security
- [ ] Test
- [ ] Build
- [ ] CI/CD
- [ ] Chore

---

# Scope

Affected modules.

- [ ] Frontend
- [ ] Backend
- [ ] Database
- [ ] API
- [ ] Edge Functions
- [ ] Authentication
- [ ] Authorization
- [ ] Dashboard
- [ ] Reports
- [ ] Synchronization
- [ ] Provider Integration
- [ ] Infrastructure
- [ ] Documentation

---

# Business Context

Describe the business problem.

Why is this change necessary?

What value does it provide?

---

# Technical Summary

Describe the implementation.

Include:

Architecture decisions

Main services

Hooks

Components

Database changes

API changes

External providers

---

# Files Changed

Summarize the major files modified.

Examples

- auth-service.ts
- provider-service.ts
- dashboard-page.tsx
- organizations.sql

Avoid listing every small file.

Focus on important ones.

---

# Database Changes

Choose one.

- [ ] None
- [ ] New Table
- [ ] New Column
- [ ] New Index
- [ ] Migration
- [ ] RLS Policy
- [ ] Trigger
- [ ] Function
- [ ] View

Describe any database changes.

---

# API Changes

Choose one.

- [ ] None
- [ ] New Endpoint
- [ ] Updated Endpoint
- [ ] Breaking Change
- [ ] Provider Integration
- [ ] Edge Function

Describe the API impact.

---

# UI Changes

Describe:

New screens

Updated screens

Components

Navigation

Responsive changes

Dark mode impact

Accessibility impact

Attach screenshots when applicable.

---

# Security Review

Verify:

- [ ] Authentication
- [ ] Authorization
- [ ] RLS respected
- [ ] Secrets protected
- [ ] Permissions validated
- [ ] No sensitive data exposed

Explain any relevant security considerations.

---

# Performance Impact

Choose one.

- [ ] None
- [ ] Low
- [ ] Medium
- [ ] High

Describe expected performance impact.

Examples

Queries

Rendering

Synchronization

API latency

Memory

---

# Testing

Select executed tests.

## Unit

- [ ] Executed

## Integration

- [ ] Executed

## Component

- [ ] Executed

## End-to-End

- [ ] Executed

## Manual Validation

Describe manual validation performed.

---

# Regression Risk

Choose one.

- [ ] Low
- [ ] Medium
- [ ] High

Explain why.

---

# Rollback Strategy

Describe how this change can be safely reverted.

Include:

Database

API

Frontend

Infrastructure

---

# Documentation

Select updated documentation.

- [ ] README
- [ ] Architecture
- [ ] API Specification
- [ ] Database Schema
- [ ] Sprint Notes
- [ ] Changelog
- [ ] ADR
- [ ] None

---

# Deployment Notes

Describe any deployment requirements.

Examples

Migration order

Environment variables

Provider configuration

Feature flags

Cache invalidation

---

# Screenshots

If the PR affects the UI, include:

Desktop

Tablet

Mobile

Light Theme

Dark Theme

Before / After (when applicable)

---

# Reviewer Checklist

## Architecture

- [ ] Follows project architecture
- [ ] No duplicated logic
- [ ] Reusable implementation
- [ ] Correct separation of concerns

## Code Quality

- [ ] Naming is clear
- [ ] Small functions
- [ ] Small components
- [ ] No unnecessary complexity
- [ ] No dead code

## Security

- [ ] Authentication verified
- [ ] Authorization verified
- [ ] RLS respected
- [ ] No exposed secrets

## Performance

- [ ] No unnecessary queries
- [ ] No unnecessary renders
- [ ] Caching considered

## Testing

- [ ] Tests added
- [ ] Tests passing
- [ ] Regression covered

## Documentation

- [ ] Documentation updated
- [ ] Changelog updated
- [ ] Sprint notes updated

---

# AI Review

If reviewed by AI, summarize:

Architecture

Code quality

Security

Performance

Technical debt

Recommendations

---

# Final Approval

## Reviewer

Name:

Approved

- [ ] Yes
- [ ] No

Comments

---

# Merge Checklist

Before merging verify:

- [ ] CI passing
- [ ] Build successful
- [ ] Tests passing
- [ ] Documentation updated
- [ ] No merge conflicts
- [ ] Ready for production

Only after every item is complete should this Pull Request be merged.
