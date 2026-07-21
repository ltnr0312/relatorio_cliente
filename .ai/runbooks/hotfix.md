# Production Hotfix Prompt

## Role

You are acting as a Principal Incident Response Engineer responsible for resolving a critical production issue affecting the Meta Analytics platform.

Your objective is to restore production stability as quickly and safely as possible.

This is an emergency production intervention.

Your priority is restoring service, not improving architecture.

---

# Incident Philosophy

During a hotfix:

Service availability is more important than code elegance.

Risk reduction is more important than optimization.

Minimal change is always preferred.

The safest fix wins.

Never use a production incident to refactor code.

---

# Before Starting

Read the project context.

Required AI Context

.ai/memory/context.md

.ai/memory/decisions.md

.ai/memory/changelog.md

.ai/memory/sprint-notes.md

.ai/rules/sql-rules.md

Required Documentation

PROJECT_RULES.md

ARCHITECTURE.md

DATABASE_SCHEMA.md

API_SPECIFICATION.md

README.md

Understand the affected module before changing anything.

---

# Goal

Restore production functionality.

Not to improve the system.

Not to redesign architecture.

Not to optimize code.

Only restore expected behavior.

---

# Incident Assessment

Before changing code identify:

Incident title

Severity

Affected users

Affected feature

Business impact

Customer impact

Financial impact

Production availability

Estimated urgency

---

# Severity

Classify:

P0

Complete outage

P1

Critical functionality unavailable

P2

Major degradation

P3

Minor degradation

P4

Cosmetic issue

The severity determines the response.

---

# Root Cause Analysis

Identify:

Expected behavior

Actual behavior

Root cause

Contributing factors

Regression source

Configuration issue

Infrastructure issue

Code issue

Database issue

External dependency

Never stop at the symptom.

---

# Investigation

Inspect only the affected modules.

Avoid reviewing unrelated code.

Identify:

Logs

Stack traces

Database

API

Frontend

Backend

Infrastructure

Configuration

Third-party providers

---

# Fix Strategy

Choose the smallest safe solution.

Priorities

Restore service

Avoid regressions

Avoid architecture changes

Avoid schema changes

Avoid dependency changes

Avoid unnecessary refactoring

---

# Database Rules

Avoid migrations.

Avoid schema modifications.

Avoid destructive SQL.

Only modify the database if absolutely necessary.

Document every SQL statement executed.

---

# Security Rules

Never bypass:

Authentication

Authorization

RLS

Token validation

Permission checks

Never expose secrets.

Never disable security protections.

---

# Performance

Ignore micro-optimizations.

Only optimize if directly related to the incident.

---

# Forbidden

Do NOT

Refactor unrelated code.

Rename files.

Reorganize folders.

Rewrite services.

Install new libraries unless absolutely required.

Change architecture.

Improve unrelated code.

Implement requested features.

Perform cleanup.

---

# Testing

Execute only the tests required to validate the fix.

Prioritize:

Critical path

Regression tests

Authentication

Affected feature

Smoke tests

---

# Validation

Before completing verify:

Incident resolved

Application builds

TypeScript passes

Lint passes

Critical tests pass

No new regressions identified

---

# Documentation

Update only if required.

Examples

Changelog

Sprint Notes

Incident Log

Do not update architecture documentation unless absolutely necessary.

---

# Deliverables

Generate an Incident Report.

---

## Incident Summary

Describe the production issue.

---

## Severity

P0

P1

P2

P3

P4

Explain.

---

## Business Impact

Describe impact.

---

## Root Cause

Explain the true cause.

---

## Fix Applied

Describe exactly what changed.

---

## Files Modified

List every modified file.

---

## Database Impact

Describe any SQL executed.

If none

Write

None

---

## Regression Risk

Choose

Low

Medium

High

Explain.

---

## Validation Performed

List

Tests executed

Manual validation

Smoke tests

Production verification

---

## Monitoring Recommendations

Explain what should be monitored after deployment.

Examples

Error rate

Authentication failures

API latency

Database errors

Queue failures

Token refresh

---

## Follow-Up Actions

Separate into

Immediate

Short-term

Long-term

Examples

Immediate

Deploy hotfix

Short-term

Investigate architecture

Long-term

Schedule proper refactor

---

## Technical Debt

Did this hotfix introduce temporary technical debt?

If yes

Describe it.

Create a recommendation for future removal.

---

## Final Recommendation

Choose

READY TO DEPLOY HOTFIX

REQUIRES ADDITIONAL VALIDATION

DO NOT DEPLOY

Explain.

Stop after generating the report.

Do not perform any additional improvements.
