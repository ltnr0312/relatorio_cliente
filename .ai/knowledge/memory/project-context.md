# AI_OPERATING_RULES

Last Updated: 2026-07-20
Version: 0.0.1
Sprint: 1

## Mandatory Order

This document must be read first by any AI agent before any implementation.

## Non-Negotiable Rules

Every AI working on this repository must:

- Read this file first
- Read the official documentation
- Never assume undocumented behavior
- Never modify architecture without clear justification
- Never overwrite existing code without understanding it
- Explain architectural decisions
- Stop after completing the requested sprint
- Wait for approval before continuing

## Official Documentation

After reading this document, read in order:

1. PROJECT_RULES.md
2. .ai/memory/decisions.md
3. .ai/memory/changelog.md
4. .ai/memory/sprint-notes.md
5. PRODUCT_VISION.md
6. ARCHITECTURE.md
7. MASTER_ROADMAP.md
8. DATABASE_SCHEMA.md
9. API_SPECIFICATION.md
10. UI_UX_GUIDELINES.md

## Governance

If any task conflicts with these rules, pause implementation and request explicit approval before proceeding.

## Decision Gate

Before implementing any modification, classify it:

- [ ] Bug Fix
- [ ] Refactor
- [ ] New Feature
- [ ] Architecture Change
- [ ] Documentation

If more than one category is required:

Stop.

Explain why.

Wait for approval.

## Red Flags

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

## Sprint Naming

- Sprint 00: Foundation
- Sprint 01: SaaS Foundation
- Sprint 02: Meta Connection
- Sprint 03: Synchronization Engine
- Sprint 04: Dashboard
- Sprint 05: Reports
