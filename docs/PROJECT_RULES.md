# PROJECT_RULES

Last Updated: 2026-07-20
Version: 0.0.1
Sprint: 1

## Scope and Intent

Meta Analytics is a production SaaS platform. This repository is not a demo or prototype.

## Document Precedence

- Read `.ai/memory/context.md` first
- Then read all source-of-truth documents in the defined order
- Consult `.ai/memory/decisions.md` before proposing architectural changes
- In case of conflict, official documentation takes precedence over assumptions

## Foundation First

Until SaaS foundation is complete, do not implement business-facing features such as Meta integrations, campaign sync, reports, AI insights, or advanced dashboards.

## Mandatory Principles

- Maintainability over speed
- No architectural shortcuts
- Avoid overengineering
- Prefer reusable and composable solutions
- Build with a 5-year horizon

## Engineering Standards

- Strict TypeScript
- No `any`
- No `console.log`
- No duplicated hooks, services, or components
- Feature-first architecture only
- Business logic must not live inside React components

## Design and Code Quality

- Follow SOLID, DRY, KISS, and YAGNI
- Keep modules focused and cohesive
- Keep APIs explicit and typed
- Prefer composition over inheritance

## Current Allowed Data Scope

- Profiles
- Organizations
- Organization Members
- Clients

All additional entities are out of scope for Sprint 01 foundation.

## Current Allowed Auth Scope

- Email login
- Password login
- Password reset
- Session persistence
- Protected routes

Not allowed yet:

- Facebook login
- Meta OAuth
- Google login
- Magic link
- SSO

## Delivery Guardrail

Before implementing code, confirm:

- It follows this document
- It respects architecture boundaries
- It does not introduce technical debt
- It can be reused
- It remains valid long-term

At sprint closure, append updates to `.ai/memory/changelog.md` before requesting approval.
At sprint closure, update `.ai/memory/sprint-notes.md` handoff, risks, pending work, and checklist.
