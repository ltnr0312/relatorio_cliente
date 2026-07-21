# Coding Rules

Project: Meta Analytics

Version: 1.0

---

# Purpose

This document defines the coding standards for the Meta Analytics project.

Its purpose is to ensure:

- Consistency
- Maintainability
- Readability
- Scalability
- Testability
- Predictability

Every AI and developer must follow these rules.

If a rule conflicts with personal preference, this document wins.

---

# Engineering Philosophy

Always optimize for:

1. Readability

2. Maintainability

3. Simplicity

4. Reusability

5. Scalability

Performance comes only after correctness.

Code is written for humans first.

---

# General Principles

Always follow:

SOLID

DRY

KISS

YAGNI

Composition over inheritance

Single Responsibility Principle

Least Surprise Principle

Fail Fast

Never violate these principles without documented justification.

---

# TypeScript

Strict mode is mandatory.

Never disable it.

Forbidden

any

ts-ignore

ts-expect-error (unless documented)

Implicit any

Unsafe casting

Preferred

unknown

Generics

Type narrowing

Type inference

Reusable interfaces

---

# Naming

Names must describe intent.

Variables

camelCase

Functions

camelCase

Components

PascalCase

Interfaces

PascalCase

Enums

PascalCase

Constants

UPPER_SNAKE_CASE

Files

kebab-case

Folders

kebab-case

Types

PascalCase

Hooks

useSomething

Services

SomethingService

Providers

SomethingProvider

---

# Functions

Functions should:

Do one thing.

Be small.

Be predictable.

Return consistent values.

Avoid side effects.

Preferred size

Less than 40 lines.

Maximum

80 lines.

---

# Components

React components should:

Render UI only.

Contain minimal logic.

Receive typed props.

Be reusable.

Preferred size

Under 150 lines.

Maximum

300 lines.

Large components should be split.

---

# Hooks

Hooks contain behavior.

Components contain presentation.

Business logic belongs in hooks or services.

Never duplicate hooks.

Naming

useAuth

useOrganization

usePermissions

---

# Services

Services contain business rules.

Services never render UI.

Services never manipulate JSX.

Services should be stateless whenever possible.

One responsibility per service.

---

# State Management

React Query

Server state

React Context

Global application state

useState

Local UI state

Never store server state inside Context.

Never duplicate server state.

---

# Error Handling

Never ignore errors.

Never use empty catch blocks.

Always create meaningful messages.

Errors should be typed whenever possible.

Unexpected errors should be logged.

---

# Logging

Never leave console.log.

Allowed

logger.info()

logger.warn()

logger.error()

Console logging only in development.

---

# Comments

Prefer self-documenting code.

Comments explain

WHY

Never

WHAT

Avoid obvious comments.

Bad

// Increment i

Good

// Prevent duplicate synchronization jobs

---

# Conditionals

Avoid deep nesting.

Prefer early returns.

Prefer guard clauses.

Bad

if (...)

    if (...)

        if (...)

Good

if (!user)

    return

---

# Loops

Prefer

map

filter

reduce

find

some

every

Avoid unnecessary for loops.

---

# Async Code

Prefer

async/await

Avoid nested promises.

Always handle errors.

Never ignore rejected promises.

---

# Imports

Order

1 External libraries

2 Internal modules

3 Relative imports

Keep imports sorted alphabetically.

Avoid circular dependencies.

---

# Constants

Avoid magic numbers.

Avoid magic strings.

Extract reusable constants.

---

# Validation

Always validate external input.

Use

Zod

Never trust frontend input.

---

# Environment Variables

Never access process.env directly.

Use centralized env helpers.

Validate every variable during startup.

---

# Dates

Always use UTC internally.

Convert to local timezone only for display.

Never compare formatted strings.

---

# Numbers

Never use float for money.

Always use decimal types.

Avoid implicit conversions.

---

# Security

Never trust client input.

Never expose secrets.

Never store tokens in localStorage unless explicitly approved.

Validate permissions before executing business actions.

---

# React Rules

Prefer functional components.

Never use class components.

Prefer composition.

Avoid prop drilling.

Use memoization only when measurable.

---

# Performance

Measure before optimizing.

Avoid premature optimization.

Optimize readability first.

---

# Accessibility

Every interactive element must be accessible.

Buttons must be buttons.

Labels must exist.

Keyboard navigation must work.

---

# Testing

Every service must be testable.

Pure functions are preferred.

Business logic should never depend on UI.

---

# Documentation

Public functions must have clear names.

Complex logic should be documented.

Architecture decisions belong in ADRs.

---

# AI Rules

Before generating code ask:

Is this reusable?

Can this be simpler?

Does this duplicate logic?

Does this follow SOLID?

Will another developer understand it in one minute?

If the answer is "No"

Rewrite it.

---

# Red Flags

Immediately stop and reconsider if you are about to:

- Copy and paste code.
- Introduce duplicate business logic.
- Create a component larger than 300 lines.
- Create a service with multiple responsibilities.
- Use any.
- Use ts-ignore.
- Disable RLS.
- Access external APIs directly from React components.
- Store business logic inside JSX.
- Add a dependency without clear justification.

---

# Final Checklist

Before considering any code complete:

✓ Strict TypeScript

✓ No any

✓ No duplicated logic

✓ Small functions

✓ Small components

✓ Reusable services

✓ Reusable hooks

✓ No console.log

✓ Clear naming

✓ Architecture respected

✓ Documentation updated if required

Only after all checks pass should code be considered production-ready.
