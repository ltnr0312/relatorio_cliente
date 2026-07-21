# Contributing Guide

Project: Meta Analytics

Version: 1.0

Last Updated: YYYY-MM-DD

---

# Purpose

This document defines how developers, architects, QA engineers, designers and AI assistants should contribute to the Meta Analytics project.

Its goal is to ensure that every contribution follows the project's engineering standards and maintains long-term quality, consistency and scalability.

Every contribution should improve the project without increasing unnecessary complexity.

---

# Before You Start

Before making any change, review:

- PROJECT_RULES.md
- PROJECT_STRUCTURE.md
- PROJECT_GLOSSARY.md
- ARCHITECTURE.md

Also review the AI documentation:

- .ai/memory/context.md
- .ai/memory/decisions.md
- .ai/rules/coding-rules.md
- .ai/rules/sql-rules.md
- .ai/rules/api-rules.md
- .ai/rules/ui-rules.md
- .ai/rules/testing-rules.md
- .ai/rules/git-rules.md

Never start implementation without understanding the existing architecture.

---

# Development Workflow

Every feature should follow this lifecycle.

Feature Request

↓

Architecture Review

↓

Planning

↓

Sprint Planning

↓

Implementation

↓

Testing

↓

Code Review

↓

Pull Request

↓

Release

↓

Production Monitoring

---

# Branch Strategy

Follow GitHub Flow.

Examples

feature/meta-oauth

feature/dashboard-v2

bugfix/token-refresh

hotfix/login-timeout

refactor/provider-service

docs/project-glossary

---

# Commit Convention

Use Conventional Commits.

Examples

feat(auth): implement OAuth flow

fix(sync): retry failed jobs

docs(api): update provider endpoints

refactor(repository): simplify query builder

test(dashboard): add widget tests

---

# Pull Requests

Every Pull Request must:

- Have a clear objective.
- Be as small as reasonably possible.
- Include tests when applicable.
- Update documentation when necessary.
- Pass CI before review.

Use the official Pull Request template.

---

# Code Review

Every review should verify:

Architecture

Security

Performance

Readability

Maintainability

Testing

Documentation

Never approve code that violates project standards.

---

# Documentation

Documentation is part of the deliverable.

Whenever necessary update:

Architecture

API Specification

Database Schema

Sprint Notes

Changelog

Glossary

Rules

ADR

README

---

# Testing

Every contribution should include appropriate testing.

Possible test levels:

- Unit
- Integration
- Component
- End-to-End
- Manual Validation

Choose the appropriate level according to the change.

---

# Database Changes

Every database modification must:

Use migrations.

Support rollback whenever possible.

Respect RLS.

Avoid breaking changes.

Be documented.

---

# API Changes

When changing APIs:

Maintain consistency.

Validate input.

Handle errors.

Document endpoints.

Review authentication.

Review authorization.

Avoid breaking changes whenever possible.

---

# UI Changes

New interfaces should:

Follow UI guidelines.

Be responsive.

Support accessibility.

Reuse existing components.

Avoid duplicate patterns.

---

# Security

Always verify:

Authentication

Authorization

Secrets

Permissions

Input validation

Output validation

Sensitive information

Organization isolation

Security is never optional.

---

# AI Contributions

When using AI:

Review generated code.

Validate architecture.

Validate security.

Avoid blind copy-and-paste.

AI suggestions must be treated as proposals, not final implementations.

---

# Quality Principles

Prefer:

Simple solutions.

Reusable components.

Small functions.

Small components.

Clear naming.

Consistent architecture.

Avoid:

Premature optimization.

Unnecessary abstractions.

Duplicated logic.

Large pull requests.

Hidden business rules.

---

# Communication

When proposing significant changes:

Explain the business motivation.

Explain architectural impact.

Describe trade-offs.

Document assumptions.

If uncertain, ask before implementing.

---

# Done Criteria

A contribution is considered complete only when:

- Implementation is complete.
- Tests pass.
- Documentation is updated.
- Code review is approved.
- CI passes.
- No critical issues remain.
- Changelog updated (when applicable).
- Sprint Notes updated (when applicable).

---

# Guiding Principles

Every contribution should leave the project in a better state than it was before.

Favor long-term maintainability over short-term speed.

Consistency is more valuable than cleverness.

Readable code is better than complex code.

Architecture should evolve intentionally, never accidentally.

When in doubt, choose the solution that future developers—and future AI assistants—will understand most easily.
