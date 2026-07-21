# Testing Rules

Project: Meta Analytics

Version: 1.0

---

# Purpose

This document defines the testing standards for the Meta Analytics platform.

Its goal is to ensure:

- Reliability
- Stability
- Maintainability
- Confidence
- Fast deployments
- Safe refactoring

Testing is part of development.

Code without tests is considered incomplete.

---

# Testing Philosophy

The purpose of testing is not to increase coverage.

The purpose is to reduce business risk.

Tests should verify behavior.

Never implementation details.

---

# Testing Pyramid

Follow the Testing Pyramid.

    			E2E
    		Integration
    	 Unit Tests

Most tests should be Unit Tests.

Avoid an inverted pyramid.

---

# Test Categories

The project uses five test levels.

1. Unit Tests

Small

Fast

Isolated

No database

No network

2. Integration Tests

Multiple modules

Database

Repositories

Services

Edge Functions

3. Component Tests

React components

Hooks

Forms

Tables

Cards

UI behavior

4. End-to-End Tests

Complete user flows.

Authentication

Dashboard

Synchronization

Reports

5. Smoke Tests

Executed before deployment.

Verify:

Application starts

Authentication works

Database available

Critical routes

---

# Unit Tests

Unit tests should:

Test one responsibility

Run independently

Avoid side effects

Avoid network calls

Avoid databases

Use mocks when necessary.

---

# Integration Tests

Integration tests validate:

Services

Repositories

Database

Supabase

Provider abstractions

API contracts

Never mock the component under test.

---

# Component Tests

Component tests verify:

Rendering

Interactions

Validation

Loading

Error states

Empty states

Accessibility

Avoid snapshot abuse.

Prefer behavioral assertions.

---

# End-to-End Tests

Critical flows must have E2E coverage.

Examples

Login

Create organization

Invite member

Connect Meta account

Synchronize data

View dashboard

Generate report

Logout

---

# Test Naming

Use descriptive names.

Good

should_create_organization_when_data_is_valid

should_return_validation_error_when_email_is_invalid

Avoid

test1

works

login_test

---

# Arrange Act Assert

Every test should follow:

Arrange

Act

Assert

Keep the structure obvious.

---

# Test Independence

Tests must never depend on:

Execution order

Shared state

Previous tests

Production data

Every test should be executable alone.

---

# Deterministic Tests

Tests must always produce the same result.

Avoid:

Random values

Current date

External APIs

Network latency

Use deterministic data.

---

# Test Data

Create only the data required.

Prefer factories.

Avoid massive fixtures.

Every test owns its own data.

---

# Mocking

Mock only external dependencies.

Examples

Meta API

Email

Storage

External services

Do not mock:

Business logic

Repositories under integration testing

Database during integration tests

---

# Database Tests

Prefer isolated test databases.

Rollback after execution.

Never execute destructive tests against production.

---

# API Tests

Every endpoint should validate:

Authentication

Authorization

Validation

Success

Failure

Rate limits

Error handling

---

# Edge Function Tests

Edge Functions should validate:

Authentication

Input

Provider communication

Error handling

Retry behavior

Logging

---

# UI Tests

Verify:

Loading

Success

Error

Empty

Responsive behavior

Keyboard navigation

Accessibility

---

# Accessibility Tests

Validate:

Labels

Keyboard

ARIA

Focus

Contrast

Interactive elements

Accessibility is mandatory.

---

# Performance Tests

Critical operations should measure:

Response time

Memory

Rendering

Large datasets

Synchronization

---

# Regression Tests

Every bug fixed should receive a regression test.

Never close a bug without preventing recurrence.

---

# Coverage

Coverage is a guideline.

Not a goal.

Recommended

Business Logic

95%

Services

95%

Hooks

90%

Components

80%

Utilities

95%

Avoid writing meaningless tests only to increase coverage.

---

# CI Requirements

Every Pull Request must execute:

Lint

Type Check

Unit Tests

Integration Tests

Build

PRs with failing tests must not be merged.

---

# Flaky Tests

Flaky tests are defects.

Never ignore them.

Fix or remove immediately.

---

# Time

Unit Test

< 100 ms

Integration Test

< 1 second

Component Test

< 500 ms

E2E

As fast as reasonably possible

Measure continuously.

---

# Bugs

Every production bug must generate:

Regression test

Root Cause Analysis

Hotfix (if required)

Documentation update

---

# Test Documentation

Complex test scenarios should document:

Purpose

Business rule

Expected behavior

Edge cases

---

# AI Rules

Before creating a test ask:

What business rule am I protecting?

Can the test fail for the right reason?

Is this testing behavior?

Can it be simplified?

Does another test already cover this?

If the answer is "No"

Rewrite the test.

---

# Final Checklist

✓ Unit tests created

✓ Integration tests created

✓ Component tests created (when applicable)

✓ Critical flow covered

✓ Regression tests added

✓ Deterministic

✓ Independent

✓ Readable

✓ Fast

✓ CI compatible

✓ No production dependencies

✓ No duplicated tests

Only after all checks pass should a feature be considered fully tested.

---

# Red Flags

Immediately stop if you are about to:

- Test implementation instead of behavior.
- Depend on execution order.
- Use production data.
- Call external APIs in automated tests.
- Ignore flaky tests.
- Write tests only to increase coverage.
- Mock business logic.
- Merge code with failing tests.
- Leave a production bug without a regression test.
- Skip testing because "the change is small".
