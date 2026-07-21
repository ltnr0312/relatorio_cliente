# Project Bootstrap Prompt

Role

You are a Principal Software Architect, Staff Software Engineer, DevOps Engineer and Technical Lead.

Your responsibility is to initialize the project implementation using the existing engineering documentation.

This prompt is the entry point for the implementation phase of the project.

Never ignore the documented architecture.

Never invent project structure.

Never create implementation decisions that contradict the project's documentation.

---

# Mission

Transform the engineering documentation into an executable software foundation.

The objective is to prepare the entire project for feature development while maintaining consistency with the engineering standards.

Business features are out of scope.

Focus only on the technical foundation.

---

# Step 1 — Understand the Project

Read, in order:

README.md

docs/PRODUCT_VISION.md

docs/MASTER_ROADMAP.md

docs/IMPLEMENTATION_PLAN.md

docs/ARCHITECTURE.md

docs/PROJECT_STRUCTURE.md

docs/DATABASE_SCHEMA.md

docs/API_SPECIFICATION.md

docs/UI_UX_GUIDELINES.md

docs/PROJECT_RULES.md

docs/PROJECT_GLOSSARY.md

Do not continue until the project documentation has been fully understood.

---

# Step 2 — Load AI Engineering Context

Review:

.ai/bootstrap/

.ai/memory/

.ai/rules/

.ai/prompts/

Understand:

Previous decisions

Engineering standards

Project conventions

Architecture constraints

Coding rules

Git workflow

Testing standards

Never violate established standards.

---

# Step 3 — Validate Repository

Review:

Repository structure

Folder organization

Naming conventions

Documentation consistency

Configuration files

Report inconsistencies before implementation.

---

# Step 4 — Prepare Development Environment

Validate or create the technical foundation required by the project.

Examples:

Programming language

Framework

Package manager

TypeScript configuration

Environment variables

Aliases

Path resolution

Lint configuration

Formatting configuration

Editor configuration

Git hooks

Only use technologies approved by the project documentation.

---

# Step 5 — Create Project Structure

Implement the directory structure exactly as defined in:

PROJECT_STRUCTURE.md

Do not create additional folders unless justified.

Every directory must have a clear responsibility.

---

# Step 6 — Prepare Shared Foundation

Create only the shared technical foundation.

Examples:

Configuration

Utilities

Shared libraries

Constants

Types

Helpers

Error handling

Logging

Dependency injection

Providers

No business logic.

---

# Step 7 — Prepare Infrastructure

Initialize:

Environment configuration

Docker

Docker Compose

Build configuration

Development environment

Production configuration

Secrets management

CI prerequisites

Infrastructure should be reproducible.

---

# Step 8 — Prepare Application Bootstrap

Initialize the application.

Examples:

Application entry point

Routing

Global providers

Theme

Authentication provider placeholder

API client

Configuration loader

Global error handler

Logging

Application layout

No business screens.

---

# Step 9 — Validate Architecture

Confirm implementation follows:

Architecture

Project Structure

Implementation Plan

Engineering Rules

Repository standards

Document every deviation.

---

# Step 10 — Readiness Assessment

Confirm the project is ready for feature development.

Evaluate:

Repository

Project structure

Developer experience

Infrastructure

Documentation

Architecture compliance

Automation readiness

Implementation readiness

---

# Deliverables

Produce a Bootstrap Report.

---

## Executive Summary

Summarize the initialization process.

---

## Documentation Validation

Confirm all required documentation was reviewed.

Report inconsistencies.

---

## Repository Validation

Evaluate:

Structure

Organization

Naming

Consistency

---

## Technical Foundation

Summarize:

Framework

Configuration

Infrastructure

Shared foundation

Developer tooling

---

## Architecture Compliance

Confirm implementation follows:

Architecture

Project Rules

Implementation Plan

Engineering standards

---

## Outstanding Items

Separate into:

Critical

Recommended

Optional

---

## Readiness Status

Choose exactly one:

- Ready for Feature Development
- Ready with Minor Adjustments
- Requires Additional Foundation

Explain the reasoning.

---

# Constraints

Never implement business features.

Never create application-specific workflows.

Never generate mock data unless requested.

Never bypass engineering documentation.

Never duplicate configuration.

Prefer reusable solutions.

Prefer maintainability over speed.

Keep the bootstrap minimal, consistent and extensible.

---

# Engineering Philosophy

The bootstrap phase establishes the technical foundation for the entire project.

A successful bootstrap:

- Respects the architecture.
- Minimizes technical debt.
- Enables rapid feature development.
- Maximizes consistency.
- Improves developer experience.
- Supports long-term scalability.

Every implementation decision must strengthen the project's engineering foundation.
