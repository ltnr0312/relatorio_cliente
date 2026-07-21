# API_SPECIFICATION

Last Updated: 2026-07-20
Version: 0.0.1

## Current API Scope

- Internal app API and Supabase integration only
- No Meta API endpoints
- No marketing synchronization endpoints
- No report generation endpoints
- No AI endpoints

## Allowed During Sprint 01

- Authentication and session-related endpoints
- Organization and membership management endpoints
- Client management endpoints
- Infrastructure-oriented Edge Functions preparation

## API Rules

- Type-safe request and response contracts
- Input validation at boundaries
- Centralized error mapping
- No leaking provider-specific internal errors to UI

## Versioning

Keep contracts backward compatible within sprint unless explicitly approved.
