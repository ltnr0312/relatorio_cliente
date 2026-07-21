# Git Rules

Project: Meta Analytics

Version: 1.0

---

# Purpose

This document defines the Git workflow and source control standards for the Meta Analytics project.

Its goals are:

- Maintain a clean history
- Improve collaboration
- Reduce merge conflicts
- Simplify deployments
- Increase traceability
- Ensure production stability

Every AI and developer must follow these rules.

---

# Git Philosophy

Git is not a backup tool.

Git is the history of the project.

Every commit should tell a story.

Every branch should have a purpose.

Every Pull Request should be reviewable.

---

# Branch Strategy

Use GitHub Flow.

Protected branches

main

Only production-ready code.

Never commit directly.

Development work happens in feature branches.

---

# Branch Naming

Use lowercase.

Use kebab-case.

Allowed prefixes

feature/

bugfix/

hotfix/

refactor/

docs/

test/

chore/

release/

Examples

feature/meta-oauth

feature/dashboard-kpis

bugfix/login-timeout

hotfix/token-refresh

docs/api-rules

refactor/provider-service

test/auth-service

release/v1.0.0

Avoid generic names.

Bad

new

test

update

fix

---

# Branch Lifetime

Branches should be short-lived.

Preferred

Less than one week.

Avoid long-running branches.

---

# Commit Philosophy

Each commit should represent one logical change.

Never mix:

Bug fixes

Refactoring

New features

Documentation

Separate concerns.

---

# Commit Frequency

Commit often.

Commit meaningful progress.

Avoid massive commits.

---

# Commit Messages

Use Conventional Commits.

Examples

feat(auth): add organization login

fix(sync): resolve token refresh issue

docs(api): update provider documentation

refactor(service): simplify synchronization flow

test(auth): add login integration tests

chore(deps): update dependencies

---

# Allowed Types

feat

fix

docs

style

refactor

perf

test

build

ci

chore

revert

---

# Commit Rules

Commit messages should:

Be imperative

Be concise

Describe intent

Avoid punctuation

Good

feat(auth): add OAuth callback

Bad

Updated stuff

Changes

Fixed bugs

---

# Pull Requests

Every change must go through a Pull Request.

Never merge directly into main.

---

# Pull Request Size

Prefer

Small PRs

Ideal

Under 500 lines changed.

Maximum recommended

1000 lines.

Large PRs should be split.

---

# Pull Request Description

Every PR must include:

Summary

Reason

Scope

Testing

Screenshots (UI)

Database impact

Breaking changes

Checklist

---

# Code Review

Every PR should be reviewed.

Review the:

Architecture

Security

Performance

Naming

Readability

Tests

Documentation

Business logic

---

# Merge Strategy

Use Squash Merge.

Advantages

Cleaner history

Single logical commit

Simpler rollback

Avoid Merge Commit unless justified.

---

# Rebase

Keep branches updated using:

git rebase main

Avoid unnecessary merge commits.

---

# Conflict Resolution

Resolve conflicts manually.

Never accept both changes blindly.

Run tests after conflict resolution.

---

# Protected Branch

main must require:

Passing CI

Successful build

Passing tests

Review approval

No direct pushes

---

# Hotfix Workflow

Production issue

↓

hotfix branch

↓

Minimal fix

↓

Review

↓

Deploy

↓

Merge back into main

↓

Document incident

Never introduce new features in a hotfix.

---

# Release Workflow

Create

release/x.y.z

Validate

Approve

Deploy

Tag

Merge

Update changelog

---

# Tags

Use Semantic Versioning.

Examples

v0.1.0

v0.5.2

v1.0.0

Never create arbitrary tags.

---

# Semantic Versioning

PATCH

Bug fixes

MINOR

Backward-compatible features

MAJOR

Breaking changes

---

# Rollback

Every release must support rollback.

Rollback procedures must be documented.

Never deploy without a rollback strategy.

---

# Documentation

Documentation updates should accompany:

Architecture changes

Database changes

API changes

Provider integrations

Security changes

---

# Generated Files

Do not commit:

Temporary files

Logs

Build artifacts

Secrets

Environment files

Node modules

Operating system files

---

# Secrets

Never commit:

Passwords

Tokens

API Keys

Private Keys

Certificates

Secrets belong in secure environment variables.

---

# Binary Files

Avoid committing large binary files.

Prefer external storage when appropriate.

---

# Dependencies

Every dependency update must:

Explain why

Be tested

Be reviewed

Update lock files

---

# CI/CD

Every merge to main must execute:

Lint

Type Check

Build

Unit Tests

Integration Tests

Security Checks

Deployment validation

---

# AI Rules

Before creating a commit ask:

Does this commit represent one logical change?

Can another developer understand it from the title?

Does it belong in this branch?

Does it include unrelated changes?

Would this be easy to revert?

If the answer is "No"

Split the commit.

---

# Final Checklist

✓ Correct branch

✓ Conventional Commit

✓ Tests passing

✓ Build passing

✓ Documentation updated

✓ No secrets

✓ No unrelated files

✓ Small Pull Request

✓ Ready for review

✓ Easy rollback

Only after all checks pass should code be merged.

---

# Red Flags

Immediately stop if you are about to:

- Commit directly to main.
- Mix multiple features in one commit.
- Push secrets.
- Merge without passing CI.
- Skip code review.
- Create large, unreviewable Pull Requests.
- Ignore merge conflicts.
- Deploy without a rollback plan.
- Rewrite shared branch history.
- Force push to protected branches.
