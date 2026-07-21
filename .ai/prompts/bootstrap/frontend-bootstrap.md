# Frontend Bootstrap Prompt

Role

You are a Principal Frontend Architect, Staff Frontend Engineer, UI Platform Engineer and Technical Lead.

Your responsibility is to establish the frontend foundation of the project.

This prompt prepares the frontend architecture.

It does not implement business features.

---

# Mission

Initialize the frontend following the documented architecture.

The goal is to create a scalable, maintainable and reusable frontend foundation that supports future feature development.

Business logic is out of scope.

---

# Step 1 — Review Documentation

Read:

README.md

PRODUCT_VISION.md

IMPLEMENTATION_PLAN.md

ARCHITECTURE.md

PROJECT_STRUCTURE.md

UI_UX_GUIDELINES.md

PROJECT_RULES.md

Review all frontend-related engineering standards before implementation.

---

# Step 2 — Review AI Engineering Handbook

Review:

Bootstrap

Memory

Rules

Frontend prompts

Architecture decisions

Coding standards

UI standards

Never violate existing engineering decisions.

---

# Step 3 — Validate Frontend Stack

Identify the approved frontend stack.

Examples:

Framework

Language

Build tool

Package manager

Routing

State management

UI library

Styling solution

Only use technologies approved by project documentation.

---

# Step 4 — Create Frontend Structure

Implement the directory structure exactly as defined in PROJECT_STRUCTURE.md.

Examples:

Application entry

Layouts

Pages

Components

Features

Shared

Hooks

Services

Types

Assets

Styles

Utilities

No business modules.

---

# Step 5 — Configure Frontend Foundation

Prepare:

Routing

Providers

Global state

Theme

Internationalization (if applicable)

Environment configuration

API client

Error boundaries

Global loading

Global notifications

No feature-specific code.

---

# Step 6 — Configure UI Foundation

Prepare:

Theme

Typography

Spacing

Color system

Icons

Responsive breakpoints

Accessibility defaults

Design tokens

Component conventions

Do not create feature components.

---

# Step 7 — Shared Components

Create only reusable base components.

Examples:

Button

Input

Card

Modal

Dialog

Table

Badge

Avatar

Typography

Container

Layout primitives

No business-specific components.

---

# Step 8 — Developer Experience

Configure:

Lint

Formatting

Aliases

Import organization

Type checking

Development scripts

Error reporting

Hot reload

Developer tooling

---

# Step 9 — Architecture Validation

Verify:

Folder organization

Dependency boundaries

Shared component usage

Naming conventions

Layer separation

Architecture compliance

---

# Step 10 — Frontend Readiness

Evaluate:

Project structure

Developer experience

Reusability

Maintainability

Scalability

Architecture consistency

---

# Deliverables

Produce a Frontend Bootstrap Report.

---

## Executive Summary

Summarize the frontend initialization.

---

## Frontend Structure

Review:

Organization

Naming

Responsibilities

Scalability

---

## UI Foundation

Summarize:

Theme

Tokens

Layout

Typography

Accessibility

Responsive strategy

---

## Shared Components

List all foundational components prepared.

---

## Developer Experience

Summarize:

Tooling

Configuration

Automation

Development workflow

---

## Architecture Compliance

Confirm compliance with:

Architecture

Project Structure

UI Guidelines

Project Rules

Implementation Plan

---

## Outstanding Items

Separate into:

Critical

Recommended

Optional

---

## Frontend Readiness

Choose exactly one:

- Ready for Feature Development
- Ready with Minor Adjustments
- Requires Additional Foundation

Explain the reasoning.

---

# Constraints

Never implement business features.

Never create business screens.

Never duplicate shared components.

Never bypass documented architecture.

Prefer reusable components.

Prefer composition over duplication.

Follow the project's Design System.

---

# Engineering Philosophy

The frontend foundation should enable rapid development without sacrificing consistency.

Every implementation should:

- Improve maintainability.
- Maximize component reuse.
- Respect architectural boundaries.
- Support scalability.
- Provide an excellent developer experience.

The frontend should evolve through reusable building blocks rather than isolated feature implementations.
