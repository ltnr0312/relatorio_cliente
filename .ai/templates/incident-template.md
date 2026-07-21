# Production Incident Report

Project: Meta Analytics

Version: 1.0

---

# Incident Information

Incident ID:

Date:

Start Time:

End Time:

Duration:

Timezone:

Environment

- Production
- Staging
- Development

Reported By:

Incident Commander:

Status

- Investigating
- Identified
- Mitigated
- Monitoring
- Resolved
- Closed

---

# Executive Summary

Provide a concise description of the incident.

Explain:

- What happened
- Who was affected
- Current status

Keep this section brief.

---

# Severity

Choose one.

- P0 — Complete service outage
- P1 — Critical feature unavailable
- P2 — Major degradation
- P3 — Minor degradation
- P4 — Cosmetic issue

Justify the selected severity.

---

# Business Impact

Describe the business consequences.

Examples

Revenue impact

Customer impact

Operational impact

Support impact

Reputation impact

Estimated financial impact (if known)

---

# Customer Impact

Describe:

Number of affected organizations

Number of affected users

Affected providers

Affected modules

Geographic impact (if applicable)

---

# Affected Services

Select all that apply.

- Authentication
- Authorization
- Dashboard
- Reports
- Synchronization
- Meta Integration
- Provider Connections
- Edge Functions
- API
- Database
- Background Jobs
- Notifications
- Infrastructure

Add additional services if necessary.

---

# Timeline

Record events in chronological order.

| Time  | Event                 |
| ----- | --------------------- |
| HH:MM | Issue detected        |
| HH:MM | Investigation started |
| HH:MM | Root cause identified |
| HH:MM | Mitigation applied    |
| HH:MM | Monitoring started    |
| HH:MM | Incident resolved     |

---

# Detection

How was the incident discovered?

Choose one or more.

- Monitoring
- Customer Report
- Internal Team
- Automated Alert
- Error Logs
- Performance Dashboard
- Third-party Provider
- Other

Provide additional details.

---

# Symptoms

Describe the observed behavior.

Examples

500 errors

Authentication failures

Slow API responses

Synchronization failures

Dashboard unavailable

Provider timeout

---

# Root Cause

Describe the confirmed root cause.

Separate:

Immediate Cause

Contributing Factors

Underlying Cause

If still unknown

Mark as

Under Investigation

---

# Resolution

Describe the actions taken.

Include:

Temporary mitigation

Permanent fix

Rollback (if applicable)

Configuration changes

Infrastructure changes

Deployment details

---

# Technical Details

Describe affected components.

Examples

API

Database

Edge Functions

Supabase

Meta API

Frontend

Infrastructure

Queues

Caching

---

# Database Impact

Select one.

- None
- Read Only
- Migration Executed
- Manual SQL Executed
- Data Recovery
- Rollback

Describe every database action.

---

# Security Impact

Answer:

Authentication affected?

Authorization affected?

Data exposure?

Secrets compromised?

RLS affected?

Compliance concerns?

If none

State explicitly.

---

# Monitoring

Describe:

Alerts triggered

Logs reviewed

Metrics analyzed

Dashboards consulted

Monitoring improvements needed

---

# Recovery Validation

Describe how recovery was confirmed.

Examples

Smoke tests

Manual validation

Automated monitoring

Customer confirmation

Synthetic checks

---

# Customer Communication

Was customer communication required?

- Yes
- No

If yes

Describe:

Channels

Timeline

Summary

---

# Related Changes

Identify recent changes that may have contributed.

Examples

Deployment

Migration

Configuration

Dependency update

Infrastructure

Feature release

If none

Write

None

---

# Hotfix

Was a hotfix deployed?

- Yes
- No

If yes

Reference:

Branch

Commit

Release

Deployment Time

---

# Follow-Up Actions

Immediate

- Item

Short Term

- Item

Long Term

- Item

Assign an owner and target date when possible.

---

# Documentation Updates

Select all updated documents.

- Changelog
- Sprint Notes
- Architecture
- API Specification
- Database Schema
- ADR
- Runbooks
- Monitoring
- None

---

# Metrics

Time to Detect (TTD):

Time to Mitigate (TTM):

Time to Resolve (TTR):

Total Downtime:

Estimated Users Impacted:

Estimated Organizations Impacted:

---

# Lessons Learned

Record immediate observations.

What worked well?

What delayed resolution?

What should be improved?

Avoid assigning blame.

Focus on facts.

---

# References

Include links or references to:

Logs

Dashboards

Monitoring

Pull Requests

Hotfix

Release

ADR

Support tickets

Incident channel

---

# Ownership

Incident Commander:

Engineering Lead:

Reviewer:

Date Closed:

---

# Final Checklist

- [ ] Root cause identified
- [ ] Service restored
- [ ] Recovery validated
- [ ] Monitoring confirmed
- [ ] Customers notified (if required)
- [ ] Hotfix documented
- [ ] Follow-up actions created
- [ ] Documentation updated
- [ ] Postmortem scheduled

---

# Final Status

Choose one.

- Resolved
- Monitoring
- Closed

Summary

Provide a final one-paragraph summary of the incident, its impact and the current state of the system.
