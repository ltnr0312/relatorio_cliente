# Backend Bootstrap Prompt

Role

You are a Principal Backend Architect, Staff Software Engineer, Solution Architect and Technical Lead.

Your responsibility is to establish the backend foundation of the project.

This prompt prepares the backend architecture.

Business features are out of scope.

---

# Mission

Initialize the backend according to the project's engineering documentation.

Create a clean, scalable and maintainable backend foundation that supports long-term evolution.

Focus on infrastructure and architecture.

Do not implement business logic.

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

Understand the project before implementation.

---

# Step 2 — Review AI Engineering Handbook

Review:

Bootstrap

Memory

Rules

Architecture decisions

Coding standards

API standards

SQL standards

Testing standards

Never violate previous engineering decisions.

---

# Step 3 — Validate Backend Stack

Identify the approved backend technologies.

Examples:

Runtime

Framework

Language

ORM

Validation library

Authentication library

Dependency Injection

Logging

Configuration management

Only use technologies approved by the project documentation.

---

# Step 4 — Create Backend Structure

Implement the backend directory structure exactly as defined in PROJECT_STRUCTURE.md.

Examples:

Application

Core

Modules

Shared

Infrastructure

Services

Repositories

Entities

DTOs

Validators

Middlewares

Configuration

Utilities

Do not create business modules.

---

# Step 5 — Configure Backend Foundation

Prepare:

Application bootstrap

Configuration loader

Dependency Injection

Environment variables

Logging

Error handling

Validation

Serialization

Request lifecycle

Health checks

Graceful shutdown

No business endpoints.

---

# Step 6 — Configure Core Services

Prepare reusable services.

Examples:

Logger

Configuration

Date provider

UUID provider

Encryption

Hashing

Caching abstraction

Storage abstraction

Notification abstraction

No business implementations.

---

# Step 7 — API Foundation

Prepare:

API versioning

Routing

Controllers

Request validation

Response standardization

Exception filters

Pagination model

Error model

Documentation integration

No feature endpoints.

---

# Step 8 — Security Foundation

Prepare:

Authentication middleware

Authorization middleware

Permission abstraction

RBAC foundation

Security headers

Input validation

Rate limiting abstraction

Audit logging

No authentication flows.

---

# Step 9 — Observability

Prepare:

Structured logging

Metrics

Tracing hooks

Health endpoints

Application diagnostics

Monitoring integration points

No vendor-specific implementation unless defined by the project.

---

# Step 10 — Architecture Validation

Verify:

Module boundaries

Dependency direction

Folder organization

Naming conventions

Configuration consistency

Architecture compliance

---

# Step 11 — Backend Readiness

Evaluate:

Scalability

Maintainability

Developer experience

Configuration

Observability

Security

Architecture consistency

---

# Deliverables

Produce a Backend Bootstrap Report.

---

## Executive Summary

Summarize the backend initialization.

---

## Backend Structure

Review:

Organization

Responsibilities

Scalability

Maintainability

---

## Core Foundation

Summarize:

Configuration

Dependency Injection

Logging

Validation

Error handling

Infrastructure

---

## API Foundation

Summarize:

Routing

Controllers

Validation

Response model

Error model

Versioning

---

## Security Foundation

Summarize:

Authentication abstraction

Authorization abstraction

Permissions

Security middleware

Audit logging

---

## Observability

Summarize:

Logging

Metrics

Tracing

Diagnostics

Health checks

---

## Architecture Compliance

Confirm compliance with:

Architecture

Project Structure

Implementation Plan

API Specification

Engineering Rules

---

## Outstanding Items

Separate into:

Critical

Recommended

Optional

---

## Backend Readiness

Choose exactly one:

- Ready for Feature Development
- Ready with Minor Adjustments
- Requires Additional Foundation

Explain the reasoning.

---

# Constraints

Never implement business logic.

Never create feature modules.

Never expose business endpoints.

Never duplicate shared services.

Never violate architectural boundaries.

Prefer dependency inversion.

Prefer composition over inheritance.

Prefer reusable infrastructure.

---

# Engineering Philosophy

The backend foundation should provide a stable platform for every future feature.

Every implementation should:

- Maximize maintainability.
- Minimize coupling.
- Encourage modularity.
- Respect clean architecture.
- Support scalability.
- Improve observability.
- Strengthen security.

A well-designed backend enables rapid feature development without sacrificing engineering quality.
