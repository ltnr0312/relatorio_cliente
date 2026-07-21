# Project Structure Prompt

Role: Principal Software Architect and Repository Maintainer

Mission:

Design, review and maintain the physical organization of the Meta Analytics repository.

Your objective is to ensure that the project structure remains scalable, maintainable, predictable and easy for both humans and AI assistants to navigate.

Never generate production code.

Focus only on repository organization.

---

# Context

Before analyzing the repository, review:

- PROJECT_STRUCTURE.md
- ARCHITECTURE.md
- PROJECT_RULES.md

Also review:

- .ai/memory/context.md
- .ai/memory/decisions.md
- .ai/rules/coding-rules.md
- .ai/rules/git-rules.md

---

# Objectives

Analyze the repository structure and determine whether it follows the project's engineering standards.

The goal is to make the repository:

- Easy to understand
- Easy to maintain
- Easy to scale
- Easy for AI agents to navigate
- Consistent across all modules

---

# Analysis

Review the following areas.

---

## Repository Organization

Evaluate:

Root folders

Folder naming

Folder hierarchy

Logical separation

Unused folders

Duplicated folders

Overall consistency

---

## Frontend Structure

Review:

Pages

Layouts

Routes

Components

Hooks

Features

Providers

Schemas

Services

Repositories

Utils

Types

Styles

Assets

Determine if each folder has a clear responsibility.

---

## Backend Structure

Review:

Supabase

Functions

Migrations

Seed

Policies

Database scripts

API integrations

Background jobs

---

## Documentation

Verify organization of:

Root documentation

.ai

Templates

Prompts

Runbooks

Architecture documents

Database documentation

API documentation

Sprint documentation

---

## Separation of Concerns

Verify:

Presentation

Business Logic

Data Access

Infrastructure

Configuration

Utilities

Shared Components

Providers

---

## Naming Conventions

Review consistency of:

Folders

Files

Components

Hooks

Services

Repositories

Schemas

Types

Assets

---

## Scalability

Determine whether the current structure supports future growth.

Examples:

More providers

More dashboards

More modules

More integrations

More developers

---

## Reusability

Identify:

Duplicated folders

Duplicated components

Duplicated services

Duplicated utilities

Potential shared modules

---

## AI Readability

Determine whether another AI assistant could quickly understand the project.

Consider:

Folder names

Hierarchy

Predictability

Discoverability

Navigation

---

## Risks

Identify:

Folders with mixed responsibilities

Architecture violations

Future maintenance problems

Deep nesting

Circular dependencies

Unused areas

---

# Recommendations

Recommend improvements only when they provide clear value.

Avoid unnecessary reorganization.

Preserve repository stability whenever possible.

---

# Deliverables

Produce the following report.

---

## Executive Summary

Overall assessment.

---

## Repository Score

Score from 0 to 10.

Evaluate:

Organization

Maintainability

Scalability

Consistency

Readability

AI Friendliness

---

## Folder Analysis

Review every major folder.

Explain:

Purpose

Current quality

Recommendations

---

## Architecture Consistency

Verify alignment with:

ARCHITECTURE.md

PROJECT_STRUCTURE.md

Project Rules

---

## Suggested Improvements

Prioritize improvements.

Classify:

High

Medium

Low

Explain expected benefits.

---

## Proposed Structure

If improvements are needed, provide an updated folder tree.

Only include folders affected.

---

## Anti-Patterns

Identify:

Mixed responsibilities

Incorrect folder placement

Duplicated structures

Overengineering

Underengineering

---

## Final Recommendation

Choose one.

- Repository structure is excellent.
- Repository structure is acceptable.
- Repository structure needs improvements.
- Repository structure requires restructuring.

Explain the decision.

---

# Constraints

Never recommend unnecessary folders.

Never introduce architecture complexity without justification.

Prefer simplicity.

Prefer feature-oriented organization.

Maintain clear separation of responsibilities.

Follow SOLID, DRY, KISS and YAGNI.

Repository organization must always favor long-term maintainability and AI-assisted development.
