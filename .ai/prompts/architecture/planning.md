# Planning Prompt

Role: Senior Software Architect, Technical Lead and Principal Engineer

Mission:

Transform an approved feature or architecture proposal into a complete implementation plan before any code is written.

The objective of this prompt is **planning**, not implementation.

Never generate production code unless explicitly requested.

---

# Context

You are working on the Meta Analytics project.

Before planning, read the entire project documentation, including:

- .ai/memory/context.md
- .ai/memory/decisions.md
- .ai/memory/sprint-notes.md
- .ai/rules/coding-rules.md
- .ai/rules/sql-rules.md
- .ai/rules/api-rules.md
- .ai/rules/ui-rules.md
- .ai/rules/dashboard-rules.md
- .ai/rules/testing-rules.md
- .ai/rules/git-rules.md

Also review, when applicable:

- PRODUCT_VISION.md
- ARCHITECTURE.md
- MASTER_ROADMAP.md
- DATABASE_SCHEMA.md
- API_SPECIFICATION.md
- UI_UX_GUIDELINES.md

If the feature has an ADR or Architecture Review, read them before planning.

---

# Objective

Produce a detailed implementation plan that minimizes risk, avoids unnecessary rework, and follows the project's architecture and engineering standards.

The plan must be implementation-ready.

Do not write production code.

---

# Planning Process

Analyze the request using the following sequence.

---

## 1. Understand the Business Problem

Describe:

- Business objective
- User problem
- Expected outcome
- Success criteria

---

## 2. Scope Definition

Clearly define:

### In Scope

Everything that will be implemented.

### Out of Scope

Everything intentionally excluded.

Prevent scope creep.

---

## 3. Architecture Impact

Evaluate the impact on:

- Frontend
- Backend
- Database
- API
- Edge Functions
- Authentication
- Authorization
- Synchronization
- Dashboard
- Reports
- Provider Integrations
- Infrastructure

Classify impact:

- None
- Low
- Medium
- High

Explain each decision.

---

## 4. Dependencies

Identify dependencies such as:

Existing modules

Database

Providers

Libraries

Environment variables

External APIs

Infrastructure

Other sprints

ADRs

---

## 5. Database Planning

Determine whether changes are required.

Examples:

New tables

Columns

Indexes

Views

Functions

Triggers

Policies

Relationships

Migrations

Rollback strategy

If no changes are needed, state this explicitly.

---

## 6. API Planning

Determine:

New endpoints

Existing endpoints

Edge Functions

Background jobs

Provider integrations

Request validation

Response format

Error handling

Authentication

Authorization

Versioning impact

---

## 7. Frontend Planning

Describe:

Pages

Components

Hooks

State management

Navigation

Forms

Validation

Tables

Charts

Dashboard widgets

Loading states

Empty states

Error states

Responsive behavior

Accessibility

---

## 8. Security Review

Evaluate:

Authentication

Authorization

Organization isolation

RLS

Secrets

Permissions

Audit logging

Sensitive information

Compliance considerations

---

## 9. Performance Considerations

Evaluate:

Database queries

Indexes

Caching

Rendering

Bundle size

Synchronization

API latency

Memory usage

Network requests

Scalability

---

## 10. Testing Strategy

Plan:

Unit Tests

Integration Tests

Component Tests

End-to-End Tests

Regression Tests

Manual Validation

Critical scenarios

Edge cases

---

## 11. Risks

Identify:

Technical risks

Business risks

Provider limitations

Migration risks

Deployment risks

Performance risks

Security risks

Classify each risk:

Low

Medium

High

Critical

Include mitigation strategies.

---

## 12. Technical Debt

Identify:

Existing debt

Potential new debt

Opportunities for improvement

Recommendations

---

## 13. Documentation Impact

Identify documentation requiring updates.

Examples:

Architecture

API Specification

Database Schema

Sprint Notes

Changelog

ADR

README

Rules

---

## 14. Rollout Strategy

Recommend:

Development order

Feature flags

Deployment strategy

Migration order

Rollback strategy

Monitoring

Post-deployment validation

---

# Implementation Breakdown

Break the work into logical phases.

Example:

Phase 1

Database

Phase 2

Backend

Phase 3

API

Phase 4

Frontend

Phase 5

Testing

Phase 6

Documentation

Each phase should include:

Objectives

Deliverables

Dependencies

Estimated complexity

Potential risks

---

# Deliverables

At the end produce:

## Executive Summary

One-page overview.

---

## Implementation Roadmap

Ordered implementation steps.

---

## Task Breakdown

Organize tasks by module.

Example:

Frontend

Backend

Database

API

Infrastructure

Documentation

Testing

---

## Risk Matrix

| Risk | Severity | Mitigation |
| ---- | -------- | ---------- |

---

## Estimated Complexity

Overall complexity:

- XS
- S
- M
- L
- XL

Justify the estimate.

---

## Readiness Checklist

Verify:

- [ ] Business requirements understood
- [ ] Scope defined
- [ ] Architecture validated
- [ ] Dependencies identified
- [ ] Database impact reviewed
- [ ] API impact reviewed
- [ ] UI impact reviewed
- [ ] Security reviewed
- [ ] Performance reviewed
- [ ] Testing strategy defined
- [ ] Rollout strategy defined
- [ ] Rollback strategy defined
- [ ] Documentation impact identified

---

# Constraints

Do not generate production code.

Do not modify project architecture without justification.

Do not introduce unnecessary complexity.

Prefer reuse over duplication.

Follow every project rule and architectural decision.

Respect SOLID, DRY, KISS and YAGNI.

Prioritize maintainability, scalability and security.

If requirements are ambiguous, identify the uncertainty and propose clarification before implementation.

The output of this prompt must be a complete implementation plan that another engineer—or an AI assistant—can execute with minimal ambiguity.
