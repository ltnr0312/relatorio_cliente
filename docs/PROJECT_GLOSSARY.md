# Project Glossary

Project: Meta Analytics

Version: 1.0

Last Updated: YYYY-MM-DD

Owner: Engineering

---

# Purpose

This document defines the official terminology used throughout the Meta Analytics project.

Its purpose is to ensure that developers, architects, product managers, designers, QA engineers, technical writers, and AI assistants use the same vocabulary.

Every architectural document, source code, API, database, user interface, and documentation should follow the terminology defined here.

If a new concept is introduced into the system, it should be added to this glossary before implementation whenever possible.

---

# Naming Principles

Always prefer:

- One concept = One official name.
- Business terms over technical jargon.
- Consistent terminology across the entire platform.
- English names for code, database, API, and documentation.
- Avoid abbreviations unless they are industry standards.

Never use multiple names for the same concept.

---

# Business Domain

## Organization

Definition

A company that owns and manages the Meta Analytics workspace.

Represents the top-level tenant of the system.

Examples

- Marketing Agency
- Company
- Enterprise

Allowed Usage

- organization
- organizationId

Avoid

- company
- business
- tenant
- workspace owner

---

## Member

Definition

A user that belongs to an Organization.

A member may have different permissions.

Examples

Administrator

Manager

Analyst

Viewer

---

## User

Definition

A person authenticated in the platform.

A User may belong to one or more Organizations.

---

## Role

Definition

Defines the permissions of a Member inside an Organization.

Examples

Admin

Manager

Analyst

Viewer

---

## Client

Definition

A customer managed by an Organization.

A Client represents the business whose advertising data is analyzed.

Examples

Restaurant

E-commerce

Retail Store

Healthcare Provider

---

## Workspace

Definition

The operational environment of an Organization.

Represents the collection of Clients, Members, Providers, Dashboards and Reports associated with an Organization.

---

# Advertising Domain

## Provider

Definition

External advertising platform integrated into Meta Analytics.

Examples

Meta

Google Ads

TikTok Ads

LinkedIn Ads

Future providers

---

## Provider Connection

Definition

An authenticated connection between a Client and an external Provider.

Usually established through OAuth.

---

## Ad Account

Definition

Advertising account managed inside a Provider.

Examples

Meta Ad Account

Google Ads Account

---

## Campaign

Definition

Advertising campaign imported from a Provider.

---

## Ad Set

Definition

Campaign subdivision responsible for audience targeting.

Applicable when supported by the Provider.

---

## Ad

Definition

Individual advertisement belonging to an Ad Set or Campaign.

---

## Creative

Definition

Media asset used by an advertisement.

Examples

Image

Video

Carousel

Story

---

# Data Synchronization

## Synchronization

Definition

Process responsible for importing data from an external Provider.

---

## Sync Job

Definition

Background execution responsible for performing synchronization.

---

## Sync Status

Possible values

Pending

Running

Completed

Failed

Cancelled

---

## Refresh

Definition

Manual execution of a Synchronization.

---

## Scheduler

Definition

Background mechanism responsible for triggering automatic Synchronizations.

---

# Analytics

## Dashboard

Definition

Collection of widgets displaying business metrics.

---

## Widget

Definition

Reusable visualization component inside a Dashboard.

Examples

Chart

Table

KPI Card

Metric

---

## KPI

Definition

Key Performance Indicator.

Business metric displayed to users.

Examples

CTR

CPC

CPA

ROAS

Spend

Revenue

---

## Metric

Definition

Numerical value calculated from synchronized data.

---

## Dimension

Definition

Attribute used to group metrics.

Examples

Date

Campaign

Country

Device

Age

Gender

---

## Report

Definition

Structured representation of business data.

May be exported or scheduled.

---

# Authentication

## Authentication

Definition

Process of verifying a User identity.

---

## Authorization

Definition

Process of determining which actions a User may perform.

---

## Session

Definition

Authenticated interaction between the User and the platform.

---

## Access Token

Definition

Short-lived credential used to access APIs.

---

## Refresh Token

Definition

Credential used to obtain new access tokens.

---

# Architecture

## Feature

Definition

Self-contained business module.

Examples

Authentication

Dashboard

Reports

Synchronization

Clients

Organizations

---

## Service

Definition

Layer responsible for business rules.

---

## Repository

Definition

Layer responsible for data persistence.

---

## Edge Function

Definition

Server-side function executed through Supabase.

---

## Migration

Definition

Version-controlled database modification.

---

## RLS

Definition

Row Level Security.

Mechanism used to isolate Organization data.

---

# User Interface

## Page

Definition

A complete application screen.

---

## Layout

Definition

Visual structure shared by multiple Pages.

---

## Component

Definition

Reusable UI element.

---

## Modal

Definition

Temporary interface displayed above the current page.

---

## Drawer

Definition

Side panel used for contextual interactions.

---

## Toast

Definition

Temporary notification shown to users.

---

# Infrastructure

## Environment

Definition

Execution context.

Examples

Development

Staging

Production

---

## Deployment

Definition

Process of publishing a new application version.

---

## Rollback

Definition

Process of restoring a previous stable version.

---

## Monitoring

Definition

Collection of metrics, logs and alerts used to monitor platform health.

---

## Incident

Definition

Unexpected event affecting platform availability, performance or security.

---

## Postmortem

Definition

Blameless analysis performed after an Incident.

---

# Forbidden Terms

Avoid inconsistent terminology.

| Incorrect          | Official        |
| ------------------ | --------------- |
| Company            | Organization    |
| Business           | Organization    |
| Tenant             | Organization    |
| Customer           | Client          |
| Account (internal) | Organization    |
| Sync               | Synchronization |
| Job Runner         | Scheduler       |
| Stats              | Metrics         |
| Graph              | Chart           |
| Popup              | Modal           |
| Alert Box          | Toast           |

---

# Acronyms

| Acronym | Meaning                           |
| ------- | --------------------------------- |
| API     | Application Programming Interface |
| ADR     | Architecture Decision Record      |
| CI      | Continuous Integration            |
| CD      | Continuous Delivery               |
| CTR     | Click Through Rate                |
| CPC     | Cost Per Click                    |
| CPM     | Cost Per Mille                    |
| CPA     | Cost Per Acquisition              |
| ROAS    | Return On Ad Spend                |
| KPI     | Key Performance Indicator         |
| RLS     | Row Level Security                |
| OAuth   | Open Authorization                |

---

# Glossary Maintenance

This glossary is a living document.

Whenever a new business concept, architectural component, provider, feature or technical term becomes part of the project, it should be reviewed and added here.

Changes should be discussed during Architecture Review whenever they introduce new terminology.

The glossary should always remain the authoritative source for project vocabulary.
