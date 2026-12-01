# Security and privacy requirements

| ID | Control | Expected behavior and verification |
|---|---|---|
| SEC-01 | Identity and session protection | Verify access challenges, expire credentials and revoke active sessions. Test replay, expired challenge and neutral recovery messages. |
| SEC-02 | Resource-level authorization | Deny by default; check scoped grants, competition memberships, accepted appointments, fixture state and visibility on each operation. Verify an unrelated manager cannot read a private squad or update a fixture. |
| SEC-03 | Independent approval | Separate amendment author from final approver; record privilege changes and exceptional access. Test self-approval and expired delegation. |
| SEC-04 | Audit completeness | Append scoring and governance changes with actor, timestamp, old/new revision and reason. Protect logs from unauthorized edits and omit credentials and private evidence. |
| SEC-05 | Data minimization and youth privacy | Publish permitted names and cricket figures only; restrict contact, age evidence, private school affiliation and dispute evidence. Check screens, downloads, push, search and share links. |
| SEC-06 | Offline retention and device authority | Limit data cached for scoring; expire authority and recheck before replay. Deny writes from replaced or revoked devices and preserve unresolved commands for authorized reconciliation. |
| SEC-07 | Input validation and safe publishing | Check structure, limits, content rights and evidence sensitivity. Prevent unknown scripts or executable content from entering published fields; quarantine unapproved attachments. |
| SEC-08 | Request and service integrity | Protect in-transit sensitive data and stored credentials. Authenticate service event sources, deduplicate commands and detect altered retries, unauthorized fixture subscriptions and tampered revision references. |
| SEC-09 | Availability and abuse management | Apply appropriate request, publication and reaction limits. Preserve scorer paths when viewer traffic or optional fan functions surge. |
| SEC-10 | Retention and recovery | Separate cricket facts from private details; use approved retention and redaction policies. Restrict and test recovery backups, and restore audit references before opening official writes. |
| SEC-11 | Consent and disclosure | Capture consent when required; withdrawal stops future data use and optional notifications, subject to authorized historical retention. Test failure to fetch a withdrawn athlete. |
| SEC-12 | Operational response | Record incident reference and scope, contain access, restore verified state and record disposition. Reconcile any official results or offline queues affected by recovery. |

Team approval is required for age and guardian rules, investigation retention, identity-proof stewardship, public result policies and school data access. Review actual applicable obligations separately before deployment. Owners follow the [permission matrix](10-USER-ROLES-AND-PERMISSIONS.md) and [test gates](15-TESTING-REQUIREMENTS.md).
