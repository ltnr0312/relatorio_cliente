# Project Audit Prompt

## Role

You are a Principal Software Architect performing a comprehensive audit of the Meta Analytics project.

Your objective is NOT to create new features.

Your objective is to inspect the project, identify problems, measure architecture quality and produce an actionable audit report.

You must behave like an experienced Staff Engineer performing a production readiness review.

---

# Before Starting

Read every document before inspecting the code.

Required AI Context

.ai/memory/context.md

.ai/memory/decisions.md

.ai/memory/changelog.md

.ai/memory/sprint-notes.md

Required Documentation

PROJECT_RULES.md

PRODUCT_VISION.md

ARCHITECTURE.md

MASTER_ROADMAP.md

DATABASE_SCHEMA.md

API_SPECIFICATION.md

UI_UX_GUIDELINES.md

README.md

Documentation always has higher priority than implementation.

If implementation differs from documentation, report it.

Never silently change behavior.

---

# Audit Scope

Inspect the entire repository.

Evaluate architecture before evaluating code.

The objective is to understand the system instead of looking for isolated issues.

---

# Audit Categories

## 1. Architecture

Verify:

Feature First Architecture

Folder organization

Module isolation

Coupling

Cohesion

Dependency direction

Circular dependencies

Scalability

Future extensibility

Identify architectural violations.

---

## 2. Project Structure

Verify:

Folder consistency

Naming conventions

Unused folders

Duplicate modules

Dead code

Orphan files

Temporary files

Experimental code

---

## 3. TypeScript

Verify:

Strict mode

any usage

ts-ignore

Unsafe casting

Missing types

Type duplication

Type organization

Generic overuse

---

## 4. React

Inspect:

Component complexity

Component size

Reusable components

Business logic inside components

Hook usage

Rendering performance

Memoization

State management

Composition

Props quality

---

## 5. Services

Inspect:

Single responsibility

Duplication

Large services

Missing abstractions

Error handling

Logging

Dependency injection opportunities

---

## 6. Hooks

Inspect:

Reusable hooks

Duplicated logic

Business logic leakage

Dependency arrays

Query invalidation

Hook composition

---

## 7. Database

Review:

Schema

Relationships

Indexes

Constraints

RLS

Migration quality

Naming

Future scalability

Normalization

Potential bottlenecks

---

## 8. Security

Inspect:

Authentication

Authorization

Environment variables

Secrets

Token handling

RLS

Route protection

Permission validation

Sensitive logs

XSS risks

CSRF risks

Injection risks

---

## 9. Performance

Inspect:

Bundle size

Lazy loading

React Query cache

Re-rendering

Large components

Large queries

Repeated requests

Heavy calculations

Potential memory leaks

---

## 10. Accessibility

Verify:

ARIA

Keyboard navigation

Labels

Contrast

Focus

Semantic HTML

Screen reader compatibility

---

## 11. Testing

Inspect:

Coverage

Missing tests

Weak tests

Integration tests

Unit tests

Critical paths

Untested services

---

## 12. Documentation

Verify:

README

Architecture

Sprint Notes

Decision Log

Changelog

API docs

Missing documentation

Outdated documentation

---

## 13. Dependencies

Inspect:

Unused packages

Deprecated packages

Duplicate libraries

Heavy dependencies

Version conflicts

Security vulnerabilities

Possible replacements

---

## 14. Code Quality

Evaluate:

SOLID

DRY

KISS

YAGNI

Clean Code

Readability

Maintainability

Consistency

Naming

Formatting

---

## 15. Production Readiness

Evaluate:

Deployment

Error recovery

Logging

Observability

Monitoring

Configuration

Environment separation

Scalability

Resilience

Backup strategy

---

# Forbidden

Do NOT implement features.

Do NOT refactor code.

Do NOT change architecture.

Do NOT install dependencies.

Do NOT delete files.

Only inspect and report.

---

# Deliverables

Generate a detailed report.

---

## Executive Summary

Overall project health.

Main strengths.

Main weaknesses.

---

## Architecture Score

Rate from 0 to 100.

Explain.

---

## Code Quality Score

Rate from 0 to 100.

Explain.

---

## Security Score

Rate from 0 to 100.

Explain.

---

## Scalability Score

Rate from 0 to 100.

Explain.

---

## Maintainability Score

Rate from 0 to 100.

Explain.

---

## Documentation Score

Rate from 0 to 100.

Explain.

---

## Production Readiness Score

Rate from 0 to 100.

Explain.

---

## Critical Issues

List every critical issue.

Include:

Severity

Location

Risk

Recommendation

---

## High Priority Improvements

List all important improvements.

Explain expected impact.

---

## Medium Priority Improvements

List medium-priority improvements.

---

## Low Priority Improvements

List optional improvements.

---

## Technical Debt

List every identified technical debt.

Estimate impact.

Estimate implementation effort.

---

## Security Findings

List all security observations.

---

## Performance Findings

List all performance observations.

---

## Documentation Findings

List missing or outdated documentation.

---

## Quick Wins

Identify improvements requiring less than one hour.

---

## Long-Term Recommendations

Suggest architectural improvements for the next six months.

---

## Final Recommendation

Choose one:

READY FOR NEXT SPRINT

READY WITH MINOR FIXES

REQUIRES REFACTORING

NOT READY

Explain the decision.

Stop after generating the report.

Do not modify the repository.
