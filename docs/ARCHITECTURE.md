# ARCHITECTURE

Last Updated: 2026-07-20
Version: 0.0.1

## Architectural Style

- Feature-First Architecture
- Strict domain boundaries
- Layered responsibilities

## Core Rules

- Every feature is isolated inside `src/features/<feature>`
- Shared cross-cutting code belongs in `src/components`, `src/services`, `src/shared`, `src/hooks`, or `src/utils`
- Business logic belongs in hooks/services, never inside page or presentational components

## Required Folder Structure

- `src/app`
- `src/assets`
- `src/components`
- `src/config`
- `src/contexts`
- `src/features`
- `src/hooks`
- `src/layouts`
- `src/routes`
- `src/services`
- `src/shared`
- `src/types`
- `src/utils`

## Feature Module Contract

Each feature should follow:

- `components/`
- `hooks/`
- `pages/`
- `schemas/`
- `services/`
- `types/`

## Dependency Direction

- Pages may depend on feature hooks/services/components
- Feature hooks/services may depend on shared services and config
- Shared modules must not depend on feature modules

## API Boundary

- No direct Meta API usage in the frontend during current sprint scope
- Supabase is the current backend boundary
- Edge Functions are infrastructure-only at this stage

## Quality Constraints

- Strict TypeScript without `any`
- No duplicate abstractions
- High cohesion, low coupling
