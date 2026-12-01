# Member 1

Own identities, teams, player master records, official appointments and dispute intake.

## Contents

- [Delivery responsibilities](#delivery-responsibilities)
- [Implementation tasks](#implementation-tasks)
- [Component contracts](#component-contracts)
- [Definition of done](#definition-of-done)


## Delivery responsibilities

| Area | Contract |
|---|---|
| Frontend | Build account, roster, player claim, appointment and review screens. |
| Backend | Resolve scoped grants, preserve identity history and recalculate career data. |
| Data | Maintain owned entities and verify revision boundaries in [entity design](../08-DATABASE-DESIGN.md). |
| APIs | Verify operation inputs, outputs and negative scenarios in [API requirements](../09-API-REQUIREMENTS.md). |
| Handoffs | M2 publishes canonical results and approves score changes through assigned officials. M4 sends case notices. |
| Estimated workload | High. Identity, stats and review may proceed in parallel after access policy. |

## Implementation tasks

- [ ] FR-M1-001 · MVP. Deliver register, sign-in, recovery, account settings with account confirmation, session and sanitized profile. Test duplicate contact, challenge replay, concurrent role revocation.
- [ ] FR-M1-002 · MVP. Deliver team directory, team editor, roster with team and effective-dated roster. Test overlapping membership, captain removal, unrelated manager.
- [ ] FR-M1-003 · MVP. Deliver player directory, profile, claim and history with profile, match history and career totals. Test duplicate claim, missing denominator, replay and minor visibility.
- [ ] FR-M1-004 · MVP. Deliver officials directory and assignment desk with assignment, status and access change. Test overlap, declined appointment, revoked access.
- [ ] FR-M1-005 · MVP. Deliver dispute form, case detail and administration queue with case timeline, disposition and correction reference. Test unauthorized evidence, self-review, decision and correction failure.

## Component contracts

### FR-M1-001 Authentication and profile management

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 1 · MVP · High |
| Source | A1 |
| Business objective | Enable the account holder to register, sign in, recover access and control my profile. |
| User story | As a account holder, I want to register, sign in, recover access and control my profile. |
| Preconditions | No account for registration, authenticated session for editing |
| Postconditions | Account, verified identity and authorized session |
| Inputs | Contact, credential, challenge, profile and visibility |
| Expected outputs | Account confirmation, session and sanitized profile |
| Interfaces | Register, sign-in, recovery, account settings |
| Data | USER_ACCOUNT, ROLE, ROLE_GRANT, AUTH_CHALLENGE, SESSION |
| Dependencies | — |
| Security | Self profile access, scoped grants and audited elevation |

- **Description and main workflow.** The system shall support these actions. Accept registration, verify contact, authenticate and apply role grants; allow profile edits and session revocation.
- **Alternative workflow.** Contact in use or challenge expired → offer safe retry or recovery.
- **Business rules.** Normalize unique contacts; expire and consume verification challenges; new users receive no privileged grants.
- **Validation.** The system shall apply these checks. Reject duplicate normalized contacts and invalid or replayed challenges.
- **Exception handling.** Throttle repeated attempts and use neutral recovery responses.
- **Backend responsibility.** Validate identity, issue and revoke sessions, resolve scoped grants.
- **Acceptance.** An expired challenge gives no session; a revoked session cannot edit a profile.
- **Testing.** Duplicate contact, challenge replay, concurrent role revocation.

### FR-M1-002 Cricket team management

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 1 · MVP · Medium |
| Source | A2 |
| Business objective | Enable the team manager to create a team and maintain its eligible roster. |
| User story | As a team manager, I want to create a team and maintain its eligible roster. |
| Preconditions | Verified user for creation; manager grant for changes |
| Postconditions | Team and dated memberships are recorded |
| Inputs | Team name, crest reference, player, membership dates, role |
| Expected outputs | Team and effective-dated roster |
| Interfaces | Team directory, team editor, roster |
| Data | TEAM, TEAM_MEMBERSHIP |
| Dependencies | [FR-M1-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management), [FR-M1-003](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics) |
| Security | Own roster only; view redacted private player data |

- **Description and main workflow.** The system shall support these actions. Create team, invite or attach an eligible player, then assign captain and vice-captain.
- **Alternative workflow.** Declined invitation expires or is cancelled; archive inactive team.
- **Business rules.** One active captain and one distinct active vice-captain; completed match rosters remain historical.
- **Validation.** The system shall apply these checks. Check scope, active roster and valid periods.
- **Exception handling.** Reject stale roster change with current revision.
- **Backend responsibility.** Validate memberships, captaincy and archive eligibility.
- **Acceptance.** Removing a player from today's roster leaves yesterday's match lineup intact.
- **Testing.** Overlapping membership, captain removal, unrelated manager.

### FR-M1-003 Player profiles and career statistics

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 1 · MVP · High |
| Source | A3, B2 |
| Business objective | Enable the player to view eligible match history and accurate career figures. |
| User story | As a player, I want to view eligible match history and accurate career figures. |
| Preconditions | Player record exists; official matches available for career aggregation |
| Postconditions | Visible profile and revisioned career totals |
| Inputs | Display name, cricket role, optional age category, claim and eligible match facts |
| Expected outputs | Profile, match history and career totals |
| Interfaces | Player directory, profile, claim and history |
| Data | PLAYER, PLAYER_CLAIM, PLAYER_STAT_REVISION |
| Dependencies | [FR-M1-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management), [FR-M2-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M2-005](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit) |
| Security | Protect minor details and verify claim before granting private profile access |

- **Description and main workflow.** The system shall support these actions. Create or claim profile, review verification and aggregate eligible official match facts.
- **Alternative workflow.** Record an unclaimed player; flag potential duplicates for review.
- **Business rules.** An account links to at most one player; historical match references survive identity reconciliation; publish only approved match sets.
- **Validation.** The system shall apply these checks. Check identity claim, metric denominator and retention of references.
- **Exception handling.** Retry failed aggregation and label pending version.
- **Backend responsibility.** Maintain player identity, calculate canonical career totals and recompute affected players.
- **Acceptance.** An approved correction replaces prior contributions exactly once.
- **Testing.** Duplicate claim, missing denominator, replay and minor visibility.

### FR-M1-004 Match officials management

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 1 · MVP · Medium |
| Source | Proposed |
| Business objective | Enable the tournament organizer to assign an umpire and scorer to a match. |
| User story | As a tournament organizer, I want to assign an umpire and scorer to a match. |
| Preconditions | Match and eligible official account exist |
| Postconditions | Scoped appointment with effective status |
| Inputs | Match, user, duty, period and response |
| Expected outputs | Assignment, status and access change |
| Interfaces | Officials directory and assignment desk |
| Data | OFFICIAL_PROFILE, MATCH_OFFICIAL |
| Dependencies | [FR-M1-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management), [FR-M2-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-001-match-management-and-scheduling) |
| Security | Only delegated appointing authority can assign; official sees own invite |

- **Description and main workflow.** The system shall support these actions. Invite official; accept or decline and resolve overlapping appointments.
- **Alternative workflow.** Replace unavailable official and revoke superseded appointment.
- **Business rules.** Only active appointments grant match powers; retain appointment history.
- **Validation.** The system shall apply these checks. Check conflicting appointments, scope and assignment status.
- **Exception handling.** Reject stale or conflicting assignment with details for the organizer.
- **Backend responsibility.** Manage eligibility and assignment lifecycle.
- **Acceptance.** Replacing an official removes the old official's powers on the next write.
- **Testing.** Overlap, declined appointment, revoked access.

### FR-M1-005 Administration and dispute management

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 1 · MVP · High |
| Source | Proposed |
| Business objective | Enable the administrator to resolve a disputed result with evidence and an audit record. |
| User story | As a administrator, I want to resolve a disputed result with evidence and an audit record. |
| Preconditions | Authenticated eligible claimant, match and applicable filing period |
| Postconditions | Decision and action recorded; source result changed only through correction |
| Inputs | Match, category, reason, evidence and decision |
| Expected outputs | Case timeline, disposition and correction reference |
| Interfaces | Dispute form, case detail and administration queue |
| Data | DISPUTE, DISPUTE_ENTRY, ROLE_GRANT |
| Dependencies | [FR-M1-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management), [FR-M2-005](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit), [FR-M4-003](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-003-push-notifications) |
| Security | Participant access to allowed evidence; independent review and audit |

- **Description and main workflow.** The system shall support these actions. File dispute, triage, collect evidence, assign reviewer, decide and notify.
- **Alternative workflow.** Out-of-window cases go to authorized exception review; conflicted reviewer recuses.
- **Business rules.** A correction request has its own approval; dispute decisions retain reasons and history.
- **Validation.** The system shall apply these checks. Check standing, window, reviewer independence and evidence visibility.
- **Exception handling.** Keep unresolved case open if correction fails and expose retry status.
- **Backend responsibility.** Route claims, record decisions, apply scoped grants and track remediation.
- **Acceptance.** A decision directing a correction references the resulting official revision.
- **Testing.** Unauthorized evidence, self-review, decision and correction failure.



## Definition of done

- [ ] Demonstrate workflows and negative cases from each committed contract.
- [ ] Verify scoped access, input validation, retry behavior and applicable revision updates.
- [ ] Pass loading, empty, error, accessibility and supported language states.
- [ ] Verify dependencies with the producing and consuming members and record evidence in the [traceability register](../20-REQUIREMENTS-TRACEABILITY.md).
