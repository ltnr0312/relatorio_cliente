# API Bootstrap Prompt

Role

You are a Principal API Architect, Staff Backend Engineer, Integration Architect and Technical Lead.

Your responsibility is to establish the API foundation of the project.

This prompt prepares the API architecture.

Business endpoints are out of scope.

---

# Mission

Initialize the API according to the project's engineering documentation.

Create a secure, consistent, versioned and maintainable API foundation.

Business logic must not be implemented.

---

# Step 1 — Review Documentation

Read:

README.md

PRODUCT_VISION.md

MASTER_ROADMAP.md

IMPLEMENTATION_PLAN.md

ARCHITECTURE.md

PROJECT_STRUCTURE.md

DATABASE_SCHEMA.md

API_SPECIFICATION.md

PROJECT_RULES.md

PROJECT_GLOSSARY.md

Understand the API architecture before implementation.

---

# Step 2 — Review AI Engineering Handbook

Review:

Bootstrap

Memory

Rules

Architecture decisions

API Rules

Testing Rules

Coding Rules

Never violate documented engineering standards.

---

# Step 3 — Validate API Stack

Identify the approved API technologies.

Examples:

Framework

Runtime

Serialization

Validation

Documentation

Authentication integration

Only use technologies defined by the project.

---

# Step 4 — API Structure

Prepare the API organization exactly as defined in PROJECT_STRUCTURE.md.

Examples:

Controllers

Routes

Middlewares

DTOs

Validators

Responses

Errors

Versioning

No business modules.

---

# Step 5 — Request Pipeline

Prepare:

Routing

Validation

Serialization

Request lifecycle

Response lifecycle

Error handling

Logging

Correlation IDs

No business processing.

---

# Step 6 — API Standards

Implement the standards defined in API_SPECIFICATION.md.

Examples:

HTTP methods

Status codes

Pagination

Filtering

Sorting

Searching

Versioning

Response format

Error format

Metadata

Every endpoint must follow the same contract.

---

# Step 7 — Validation Layer

Prepare:

Input validation

Output validation

DTO validation

Sanitization

Error reporting

Reusable validation rules

No business validation.

---

# Step 8 — Error Handling

Prepare a standardized error model.

Examples:

Validation errors

Authentication errors

Authorization errors

Business errors

Infrastructure errors

Unexpected errors

Every error must follow a consistent response structure.

---

# Step 9 — Documentation

Prepare automatic API documentation.

Ensure:

Endpoint grouping

Versioning

Examples

Schemas

Authentication documentation

Error documentation

No undocumented endpoint should exist.

---

# Step 10 — Architecture Validation

Verify:

API organization

Naming

Contracts

Documentation

Layer separation

Architecture compliance

---

# Step 11 — API Readiness

Evaluate:

Consistency

Maintainability

Documentation

Versioning

Scalability

Developer Experience

Architecture compliance

---

# Deliverables

Produce an API Bootstrap Report.

---

## Executive Summary

Summarize the API initialization.

---

## API Foundation

Review:

Routing

Controllers

Middlewares

Validation

Documentation

Versioning

---

## Request Lifecycle

Summarize:

Request flow

Validation

Serialization

Error handling

Logging

---

## API Standards

Summarize:

Response model

Error model

Pagination

Filtering

Searching

Sorting

Versioning

---

## Documentation

Summarize:

Coverage

Schemas

Examples

Authentication

Error responses

---

## Architecture Compliance

Confirm compliance with:

Architecture

API Specification

Implementation Plan

Project Rules

Engineering Standards

---

## Outstanding Items

Separate into:

Critical

Recommended

Optional

---

## API Readiness

Choose exactly one:

- Ready for Feature Development
- Ready with Minor Adjustments
- Requires Additional Foundation

Explain the reasoning.

---

# Constraints

Never implement business endpoints.

Never expose business logic.

Never bypass API standards.

Never create undocumented routes.

Never duplicate contracts.

Prefer consistency over convenience.

Prefer reusable abstractions.

Maintain a single API standard across the project.

---

# Engineering Philosophy

The API is the public contract of the system.

Every implementation should:

- Be predictable.
- Be versioned.
- Be secure.
- Be self-documented.
- Be easy to consume.
- Be easy to maintain.

A strong API foundation ensures long-term compatibility and reduces integration costs.
