# Blameless Postmortem

Project: Meta Analytics

Version: 1.0

---

# Incident Reference

Incident ID:

Incident Report:

Severity

- P0
- P1
- P2
- P3
- P4

Date:

Prepared By:

Review Date:

Status

- Draft
- In Review
- Approved
- Closed

---

# Executive Summary

Summarize:

- What happened
- Business impact
- Resolution
- Main lessons learned

Maximum: 2–3 paragraphs.

---

# Incident Overview

Describe the incident from beginning to end.

Include:

What users experienced

How the issue evolved

How the service was restored

Avoid assigning blame.

---

# Business Impact

Describe the impact.

Examples

Revenue

Customers

Organizations

Support

Operations

Reputation

Compliance

---

# Technical Impact

Affected components.

Examples

Authentication

Dashboard

Synchronization

API

Database

Edge Functions

Infrastructure

Meta Provider

Background Jobs

---

# Timeline

Record the full timeline.

| Time  | Event                 |
| ----- | --------------------- |
| HH:MM | Issue introduced      |
| HH:MM | Detection             |
| HH:MM | Investigation         |
| HH:MM | Root cause identified |
| HH:MM | Mitigation            |
| HH:MM | Recovery              |
| HH:MM | Monitoring            |
| HH:MM | Closure               |

---

# Root Cause Analysis

Describe the true root cause.

Separate:

Immediate Cause

Contributing Factors

Underlying System Weakness

Human Error (if applicable)

Automation Failure

Monitoring Failure

Process Failure

Architecture Limitation

Focus on systems, not individuals.

---

# Five Whys

Why did the incident happen?

Why?

↓

Why?

↓

Why?

↓

Why?

↓

Why?

Document the complete chain.

---

# Contributing Factors

List every contributing factor.

Examples

Insufficient validation

Missing monitoring

Missing tests

Provider limitation

Architecture decision

Configuration error

Deployment issue

Documentation gap

Technical debt

---

# What Went Well

Describe everything that helped resolve the incident.

Examples

Monitoring

Documentation

Fast rollback

Clear ownership

Good communication

Automation

---

# What Went Poorly

Describe:

Confusing processes

Missing tooling

Documentation gaps

Slow detection

Slow communication

Manual intervention

Missing tests

---

# Detection Analysis

How was the incident detected?

Could it have been detected earlier?

Should monitoring improve?

Which alerts were missing?

---

# Response Analysis

Was the response appropriate?

Were responsibilities clear?

Were the correct people involved?

Was communication effective?

---

# Recovery Analysis

Describe:

Recovery strategy

Rollback

Validation

Verification

Monitoring

Recovery confidence

---

# Customer Communication

Was communication adequate?

Were updates timely?

Should communication improve?

---

# Testing Analysis

Would better tests have prevented the incident?

Examples

Unit

Integration

E2E

Load

Regression

Security

Accessibility

---

# Monitoring Analysis

Which monitoring failed?

Which metrics were missing?

Which alerts should be added?

Which dashboards should improve?

---

# Architecture Analysis

Did architecture contribute?

Examples

Coupling

Complexity

Scalability

Provider dependency

Caching

Synchronization

Database

API

Infrastructure

---

# Technical Debt

Did technical debt contribute?

Describe:

Existing debt

New debt

Recommended removal

Priority

---

# Preventive Actions

List concrete actions.

Each action should include:

Description

Priority

Owner

Target Date

Status

Categories

Architecture

Code

Infrastructure

Monitoring

Testing

Documentation

Security

Operations

---

# Documentation Updates

Select required updates.

- Architecture
- API
- Database
- ADR
- Sprint Notes
- Changelog
- Coding Rules
- API Rules
- Testing Rules
- Runbooks
- Monitoring
- None

---

# Metrics

Time to Detect

Time to Mitigate

Time to Resolve

Downtime

Organizations Impacted

Users Impacted

Support Tickets

Revenue Impact (if known)

---

# Lessons Learned

Engineering

Operations

Product

Support

Infrastructure

Monitoring

Automation

Communication

---

# Long-Term Improvements

List strategic improvements.

Examples

Refactor synchronization engine

Improve provider abstraction

Introduce circuit breaker

Expand automated monitoring

Increase test coverage

Improve deployment process

---

# Validation

How will we verify that the incident cannot easily happen again?

Examples

Regression tests

Load tests

Monitoring

Chaos testing

Operational review

---

# Review

Review Participants

Engineering

Architecture

Product

Operations

Security

Support

Record important observations.

---

# Approval

Engineering Lead

Approved

Yes / No

Architecture

Approved

Yes / No

Operations

Approved

Yes / No

---

# Final Summary

Root Cause

Summarize in one paragraph.

Main Lesson

Summarize in one paragraph.

Most Important Action

Identify the highest-priority improvement.

Expected Outcome

Describe how the platform will become more reliable after implementing the preventive actions.

---

# Blameless Statement

This document exists to improve the system.

Its purpose is to identify weaknesses in architecture, processes, tooling, monitoring and documentation.

It must never be used to assign blame to individuals.

Every incident is an opportunity to strengthen the platform.
