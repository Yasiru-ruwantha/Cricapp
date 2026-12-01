# Functional requirements

Evidence codes identify report capabilities. Detailed operating rules and validations are proposed elaborations. Proposed-only entries introduce new capabilities. See [source analysis](02-EXISTING-SYSTEM-ANALYSIS.md).

## Contents

- [FR-M1-001 Authentication and profile management](#fr-m1-001-authentication-and-profile-management)
- [FR-M1-002 Cricket team management](#fr-m1-002-cricket-team-management)
- [FR-M1-003 Player profiles and career statistics](#fr-m1-003-player-profiles-and-career-statistics)
- [FR-M1-004 Match officials management](#fr-m1-004-match-officials-management)
- [FR-M1-005 Administration and dispute management](#fr-m1-005-administration-and-dispute-management)
- [FR-M2-001 Match management and scheduling](#fr-m2-001-match-management-and-scheduling)
- [FR-M2-002 Ball-by-ball live scoring](#fr-m2-002-ball-by-ball-live-scoring)
- [FR-M2-003 Live score distribution](#fr-m2-003-live-score-distribution)
- [FR-M2-004 Pre-match rules and lineups](#fr-m2-004-pre-match-rules-and-lineups)
- [FR-M2-005 Correction and match audit](#fr-m2-005-correction-and-match-audit)
- [FR-M2-006 Offline scoring and synchronization](#fr-m2-006-offline-scoring-and-synchronization)
- [FR-M2-007 Advanced custom and softball rules](#fr-m2-007-advanced-custom-and-softball-rules)
- [FR-M2-008 Rain-interrupted match calculator](#fr-m2-008-rain-interrupted-match-calculator)
- [FR-M3-001 Comprehensive match scorecards](#fr-m3-001-comprehensive-match-scorecards)
- [FR-M3-002 Tournament management and standings](#fr-m3-002-tournament-management-and-standings)
- [FR-M3-003 Tournament registration and eligibility](#fr-m3-003-tournament-registration-and-eligibility)
- [FR-M3-004 Ground and venue management](#fr-m3-004-ground-and-venue-management)
- [FR-M3-005 Match reports and certificates](#fr-m3-005-match-reports-and-certificates)
- [FR-M3-006 School cricket and Big Match hub](#fr-m3-006-school-cricket-and-big-match-hub)
- [FR-M3-007 Weather alerts](#fr-m3-007-weather-alerts)
- [FR-M3-008 Equipment marketplace and service gigs](#fr-m3-008-equipment-marketplace-and-service-gigs)
- [FR-M3-009 Indoor net booking](#fr-m3-009-indoor-net-booking)
- [FR-M3-010 Payment and billing](#fr-m3-010-payment-and-billing)
- [FR-M3-011 Match and competition discovery](#fr-m3-011-match-and-competition-discovery)
- [FR-M4-001 Player analytics and leaderboards](#fr-m4-001-player-analytics-and-leaderboards)
- [FR-M4-002 Integrated cricket news](#fr-m4-002-integrated-cricket-news)
- [FR-M4-003 Push notifications](#fr-m4-003-push-notifications)
- [FR-M4-004 Follow and subscriptions](#fr-m4-004-follow-and-subscriptions)
- [FR-M4-005 Player and team comparison](#fr-m4-005-player-and-team-comparison)
- [FR-M4-006 Interactive batting wagon wheel](#fr-m4-006-interactive-batting-wagon-wheel)
- [FR-M4-007 Bowling pitch map](#fr-m4-007-bowling-pitch-map)
- [FR-M4-008 Match win probability](#fr-m4-008-match-win-probability)
- [FR-M4-009 Talent scouting](#fr-m4-009-talent-scouting)
- [FR-M4-010 Multilingual experience](#fr-m4-010-multilingual-experience)
- [FR-M4-011 Social scorecard sharing](#fr-m4-011-social-scorecard-sharing)
- [FR-M4-012 Live fan interaction](#fr-m4-012-live-fan-interaction)

## FR-M1-001 Authentication and profile management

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

## FR-M1-002 Cricket team management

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
| Dependencies | [FR-M1-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management), [FR-M1-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics) |
| Security | Own roster only; view redacted private player data |

- **Description and main workflow.** The system shall support these actions. Create team, invite or attach an eligible player, then assign captain and vice-captain.
- **Alternative workflow.** Declined invitation expires or is cancelled; archive inactive team.
- **Business rules.** One active captain and one distinct active vice-captain; completed match rosters remain historical.
- **Validation.** The system shall apply these checks. Check scope, active roster and valid periods.
- **Exception handling.** Reject stale roster change with current revision.
- **Backend responsibility.** Validate memberships, captaincy and archive eligibility.
- **Acceptance.** Removing a player from today's roster leaves yesterday's match lineup intact.
- **Testing.** Overlapping membership, captain removal, unrelated manager.

## FR-M1-003 Player profiles and career statistics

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
| Dependencies | [FR-M1-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management), [FR-M2-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M2-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit) |
| Security | Protect minor details and verify claim before granting private profile access |

- **Description and main workflow.** The system shall support these actions. Create or claim profile, review verification and aggregate eligible official match facts.
- **Alternative workflow.** Record an unclaimed player; flag potential duplicates for review.
- **Business rules.** An account links to at most one player; historical match references survive identity reconciliation; publish only approved match sets.
- **Validation.** The system shall apply these checks. Check identity claim, metric denominator and retention of references.
- **Exception handling.** Retry failed aggregation and label pending version.
- **Backend responsibility.** Maintain player identity, calculate canonical career totals and recompute affected players.
- **Acceptance.** An approved correction replaces prior contributions exactly once.
- **Testing.** Duplicate claim, missing denominator, replay and minor visibility.

## FR-M1-004 Match officials management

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
| Dependencies | [FR-M1-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management), [FR-M2-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-001-match-management-and-scheduling) |
| Security | Only delegated appointing authority can assign; official sees own invite |

- **Description and main workflow.** The system shall support these actions. Invite official; accept or decline and resolve overlapping appointments.
- **Alternative workflow.** Replace unavailable official and revoke superseded appointment.
- **Business rules.** Only active appointments grant match powers; retain appointment history.
- **Validation.** The system shall apply these checks. Check conflicting appointments, scope and assignment status.
- **Exception handling.** Reject stale or conflicting assignment with details for the organizer.
- **Backend responsibility.** Manage eligibility and assignment lifecycle.
- **Acceptance.** Replacing an official removes the old official's powers on the next write.
- **Testing.** Overlap, declined appointment, revoked access.

## FR-M1-005 Administration and dispute management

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
| Dependencies | [FR-M1-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management), [FR-M2-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit), [FR-M4-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-003-push-notifications) |
| Security | Participant access to allowed evidence; independent review and audit |

- **Description and main workflow.** The system shall support these actions. File dispute, triage, collect evidence, assign reviewer, decide and notify.
- **Alternative workflow.** Out-of-window cases go to authorized exception review; conflicted reviewer recuses.
- **Business rules.** A correction request has its own approval; dispute decisions retain reasons and history.
- **Validation.** The system shall apply these checks. Check standing, window, reviewer independence and evidence visibility.
- **Exception handling.** Keep unresolved case open if correction fails and expose retry status.
- **Backend responsibility.** Route claims, record decisions, apply scoped grants and track remediation.
- **Acceptance.** A decision directing a correction references the resulting official revision.
- **Testing.** Unauthorized evidence, self-review, decision and correction failure.

## FR-M2-001 Match management and scheduling

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 2 · MVP · High |
| Source | A4 |
| Business objective | Enable the tournament organizer to schedule and manage a fixture with eligible teams. |
| User story | As a tournament organizer, I want to schedule and manage a fixture with eligible teams. |
| Preconditions | Organizer grant, two existing teams and permitted venue |
| Postconditions | Fixture and status history saved |
| Inputs | Teams, venue and time, competition, rule version |
| Expected outputs | Fixture and status |
| Interfaces | Fixture list, calendar and match editor |
| Data | MATCH_FIXTURE, VENUE_RESERVATION, MATCH_STATE_CHANGE |
| Dependencies | [FR-M1-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-002-cricket-team-management), [FR-M3-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-002-tournament-management-and-standings), [FR-M3-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-004-ground-and-venue-management) |
| Security | Organizer acts only within assigned fixtures or competitions |

- **Description and main workflow.** The system shall support these actions. Select teams, venue, format, date and time; validate and publish fixture.
- **Alternative workflow.** Reschedule, cancel before play or handle an unresolved conflict.
- **Business rules.** Teams must differ; enforce venue/participant constraints; tournament membership applies to competition fixtures.
- **Validation.** The system shall apply these checks. Check permissions, eligibility, clashes and valid transition.
- **Exception handling.** Return conflict without reserving or publishing stale values.
- **Backend responsibility.** Own fixture lifecycle and check venue, team and competition constraints.
- **Acceptance.** Two overlapping bookings for one exclusive venue cannot both succeed.
- **Testing.** Concurrent reservation, reschedule and cancellation.

## FR-M2-002 Ball-by-ball live scoring

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 2 · MVP · Very high |
| Source | A5, B1 |
| Business objective | Enable the match scorer to record legal scoring events and see the updated match state. |
| User story | As a match scorer, I want to record legal scoring events and see the updated match state. |
| Preconditions | Active scorer, locked setup and live match |
| Postconditions | One ordered event is committed and state is recalculated |
| Inputs | Participants, extras, runs, dismissal, ends, command ID and prior revision |
| Expected outputs | Canonical revision, innings state and result preview |
| Interfaces | Scorer console, over change and innings switch |
| Data | INNINGS, SCORE_COMMAND, BALL_EVENT, DISMISSAL, RESULT_REVISION |
| Dependencies | [FR-M2-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-004-pre-match-rules-and-lineups), [FR-M1-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-004-match-officials-management) |
| Security | Active scorer with match-scoped write; competitors and viewers read only |

- **Description and main workflow.** The system shall support these actions. Select outcome, capture runs and dismissal detail, validate, commit, return updated state.
- **Alternative workflow.** Invalid combination is rejected; duplicate submission returns prior acknowledgment; unknown outcome escalates to umpire.
- **Business rules.** Use pinned laws and playing conditions; serialize writes per match; store whole legal-ball counts.
- **Validation.** The system shall apply these checks. Check duty, match status, roster, event legality and expected revision.
- **Exception handling.** Reject conflict with current cursor; recover ambiguous acknowledgment by command ID.
- **Backend responsibility.** Own rule validation, ledger, deterministic reduction and result determination.
- **Acceptance.** A no-ball with four off the bat adds five with no legal ball consumed.
- **Testing.** Event tables, replay, race and last-ball finish.

## FR-M2-003 Live score distribution

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 2 · MVP · High |
| Source | A6, B1 |
| Business objective | Enable the spectator to receive ordered scores and recover after reconnecting. |
| User story | As a spectator, I want to receive ordered scores and recover after reconnecting. |
| Preconditions | Readable match and available snapshot |
| Postconditions | Viewer presents an authorized coherent revision |
| Inputs | Match ID, audience authorization and cursor |
| Expected outputs | Snapshot, ordered events, reset and freshness indicator |
| Interfaces | Live viewer and connection indicator |
| Data | DOMAIN_EVENT, CONSUMER_CHECKPOINT |
| Dependencies | [FR-M2-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M2-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit) |
| Security | Match visibility checked on subscribe and reconnect |

- **Description and main workflow.** The system shall support these actions. Load snapshot with cursor, subscribe after it and apply contiguous updates.
- **Alternative workflow.** Duplicate ignored; reconnect or fetch snapshot for gaps or expired cursors.
- **Business rules.** Publish committed revisions only; spectators never author events; show last confirmed state when stale.
- **Validation.** The system shall apply these checks. Check stream access and monotonic cursor.
- **Exception handling.** Fall back to coherent snapshot; reauthorize after access change.
- **Backend responsibility.** Publish after commit, read durable cursor and control replay access.
- **Acceptance.** Disconnect across three events and recover each once or obtain latest snapshot.
- **Testing.** Duplicates, gaps, restricted streams and fan-out.

## FR-M2-004 Pre-match rules and lineups

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 2 · MVP · High |
| Source | A4, B1, Proposed |
| Business objective | Enable the match scorer to confirm the toss, playing sides and opening players. |
| User story | As a match scorer, I want to confirm the toss, playing sides and opening players. |
| Preconditions | Fixture and authorized match officials exist |
| Postconditions | Rule version and both lineups locked for scoring |
| Inputs | Rules, innings quota, lineups, toss and opening roles |
| Expected outputs | Versioned setup and readiness state |
| Interfaces | Setup wizard, toss form and lineup editor |
| Data | RULE_VERSION, MATCH_SETUP, MATCH_PLAYER |
| Dependencies | [FR-M1-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-002-cricket-team-management), [FR-M1-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-004-match-officials-management), [FR-M2-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-001-match-management-and-scheduling), [FR-M3-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-003-tournament-registration-and-eligibility) |
| Security | Captain submits own lineup; designated official locks setup |

- **Description and main workflow.** The system shall support these actions. Set rules, validate teams, record toss and choice, enter lineups and openers, then lock.
- **Alternative workflow.** Reject ineligible player; change before start or use authorized exceptional action after lock.
- **Business rules.** Separate editable setup and historical snapshot; school eligibility follows tournament settings.
- **Validation.** The system shall apply these checks. Validate distinct players, side sizes, roles, membership and format bounds.
- **Exception handling.** Return actionable missing fields; refuse start if inconsistent.
- **Backend responsibility.** Validate lineup, snapshot rules and enforce opening and lock transitions.
- **Acceptance.** A player absent from both locked lineups cannot be selected as bowler.
- **Testing.** Duplicate player, conflicting toss and format lock.

## FR-M2-005 Correction and match audit

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 2 · MVP · Very high |
| Source | Proposed |
| Business objective | Enable the match official to undo or correct a match delivery with a traceable result. |
| User story | As a match official, I want to undo or correct a match delivery with a traceable result. |
| Preconditions | Authorized official, target revision and correction reason |
| Postconditions | New effective revision and audit linkage; consumers converge |
| Inputs | Target, amendment, reason, approver, revision and command ID |
| Expected outputs | Diff, audit record, result and downstream status |
| Interfaces | Correction preview, review queue and audit history |
| Data | SCORE_AUDIT, RESULT_REVISION, DOMAIN_EVENT |
| Dependencies | [FR-M2-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M1-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-004-match-officials-management) |
| Security | Scorer can undo latest live entry; finalized changes separately approved |

- **Description and main workflow.** The system shall support these actions. Preview replacement or undo, replay subsequent sequence, obtain approval when required, commit and publish.
- **Alternative workflow.** If later deliveries become invalid, require explicit repair; block dependent promotion when necessary.
- **Business rules.** Never erase accepted history; final changes require independent approval; one new result revision per approved correction.
- **Validation.** The system shall apply these checks. Check expected revision, legal replay and reviewer independence.
- **Exception handling.** Do not publish failed replay; keep old authoritative revision.
- **Backend responsibility.** Version ledger, rebuild result and emit correction marker.
- **Acceptance.** Correct an official result and converge scorecard, stats, standings and rankings to the same source revision.
- **Testing.** Replay invalidity, duplicate approval and downstream retry.

## FR-M2-006 Offline scoring and synchronization

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 2 · MVP · Very high |
| Source | Proposed |
| Business objective | Enable the match scorer to keep scoring during a connectivity outage and reconcile safely. |
| User story | As a match scorer, I want to keep scoring during a connectivity outage and reconcile safely. |
| Preconditions | One active scorer device with an authorized cached fixture, locked setup and confirmed revision |
| Postconditions | Queued commands accepted in order or quarantined for reconciliation |
| Inputs | Match lease, base revision, commands and local sequence |
| Expected outputs | Queued count, acknowledgments and conflict report |
| Interfaces | Offline status, pending queue and recovery view |
| Data | OFFLINE_SESSION, SCORE_COMMAND |
| Dependencies | [FR-M2-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M2-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-003-live-score-distribution), [FR-M2-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit) |
| Security | Limit local data and remove cached credentials or data on revocation when reachable |

- **Description and main workflow.** The system shall support these actions. Queue commands durably with original IDs and base revision; on reconnect reauthorize and replay sequentially.
- **Alternative workflow.** Auth revoked, ownership moved or revision forked → retain local export or review state for authorized recovery.
- **Business rules.** One active offline scoring device per match; offline results provisional; no automated merge of divergent deliveries.
- **Validation.** The system shall apply these checks. Validate lease, event order, scope and base on reconnect.
- **Exception handling.** Pause on first conflict, preserve trail and require explicit repair.
- **Backend responsibility.** Apply ordered replay and preserve idempotency and recovery evidence.
- **Acceptance.** After restart, ten queued balls replay exactly once or stop at first conflict.
- **Testing.** Restart, expired assignment, partial sync and conflicting device.

## FR-M2-007 Advanced custom and softball rules

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 2 · Phase 2 · Very high |
| Source | B1 |
| Business objective | Enable the competition organizer to configure vetted softball and local variations. |
| User story | As a competition organizer, I want to configure vetted softball and local variations. |
| Preconditions | Published permitted rules catalogue |
| Postconditions | Named approved rules version and deterministic validation |
| Inputs | Rules values, effectivity and examples |
| Expected outputs | Approved rules version and validation findings |
| Interfaces | Rules catalogue, template editor and simulator |
| Data | RULE_VERSION |
| Dependencies | [FR-M2-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M2-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-004-pre-match-rules-and-lineups) |
| Security | Organizer drafts; delegated rule authority approves |

- **Description and main workflow.** The system shall support these actions. Select variation parameters, simulate, approve and bind to fixtures.
- **Alternative workflow.** Unsupported rule combination requires governance review.
- **Business rules.** MVP handles overs and bowling limits; arbitrary executable rules are outside scope.
- **Validation.** The system shall apply these checks. Validate incompatible options and invariants.
- **Exception handling.** Keep draft and explain rejected combinations.
- **Backend responsibility.** Own versioned variants and scoring behavior.
- **Acceptance.** A disallowed combination cannot be assigned to a fixture.
- **Testing.** Boundary limits, compatibility and historical replay.

## FR-M2-008 Rain-interrupted match calculator

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 2 · Phase 2 · Very high |
| Source | B1 |
| Business objective | Enable the umpire to calculate an approved revised target and retain the method evidence. |
| User story | As a umpire, I want to calculate an approved revised target and retain the method evidence. |
| Preconditions | Interruption logged and approved method available |
| Postconditions | Approved target record tied to innings and rule version |
| Inputs | Overs, wickets, interruption times, innings score and method |
| Expected outputs | Revised target/par and audit evidence |
| Interfaces | Interruption form and target verification |
| Data | INTERRUPTION, TARGET_REVISION |
| Dependencies | [FR-M2-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M2-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-004-pre-match-rules-and-lineups) |
| Security | Umpire proposes or verifies per competition policy |

- **Description and main workflow.** The system shall support these actions. Capture lost overs and position, calculate with vetted method, review and approve.
- **Alternative workflow.** When method unavailable, preserve authorized manual official decision or no result according to playing conditions.
- **Business rules.** Methods identified and versioned; no invented DLS coefficients; MVP supports official manual target entry.
- **Validation.** The system shall apply these checks. Validate minimum overs, quota, inputs and method authority.
- **Exception handling.** Block unsupported calculation and retain interruption status.
- **Backend responsibility.** Apply approved method and evidence with deterministic result.
- **Acceptance.** A known official example yields its approved target.
- **Testing.** Innings break, repeated suspension and insufficient overs.

## FR-M3-001 Comprehensive match scorecards

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 3 · MVP · High |
| Source | A7 |
| Business objective | Enable the spectator to see complete and reconciled scorecards for each innings. |
| User story | As a spectator, I want to see complete and reconciled scorecards for each innings. |
| Preconditions | Match snapshot readable |
| Postconditions | Revision-tagged scorecard available |
| Inputs | Match and requested revision |
| Expected outputs | Innings tables, dismissals, extras and fall of wickets |
| Interfaces | Scorecard tabs and delivery timeline |
| Data | SCORECARD_REVISION |
| Dependencies | [FR-M2-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M2-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit) |
| Security | Honor fixture and youth-player visibility rules |

- **Description and main workflow.** The system shall support these actions. Read official or live snapshot and render batting, bowling, extras and wickets.
- **Alternative workflow.** Show unstarted, interrupted or pending revision status.
- **Business rules.** Use scoring facts; totals reconcile; super-over figures separate.
- **Validation.** The system shall apply these checks. Verify permitted view and reconciliation invariants.
- **Exception handling.** Keep prior coherent view with stale indicator when rebuild fails.
- **Backend responsibility.** Project scoring data and expose revisioned views.
- **Acceptance.** Batting runs plus extras equal total; scorecard converges after correction.
- **Testing.** Extras, maidens, abandoned and corrections.

## FR-M3-002 Tournament management and standings

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 3 · MVP · High |
| Source | A8, B2 |
| Business objective | Enable the tournament organizer to run stages and calculate standings from official results. |
| User story | As a tournament organizer, I want to run stages and calculate standings from official results. |
| Preconditions | Organizer scope and configured competition rules |
| Postconditions | Competition structure and revisioned standings |
| Inputs | Stages, groups, seeds, points, tie-break rules and result revisions |
| Expected outputs | Fixture plan, bracket and points table |
| Interfaces | Tournament editor, bracket, points table |
| Data | TOURNAMENT, TOURNAMENT_STAGE, TOURNAMENT_GROUP, GROUP_ENTRY, STANDINGS_REVISION |
| Dependencies | [FR-M2-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-001-match-management-and-scheduling), [FR-M2-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit), [FR-M3-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-003-tournament-registration-and-eligibility) |
| Security | Only assigned organizer manages structure; approved results feed standings |

- **Description and main workflow.** The system shall support these actions. Create groups/knockouts, seed and generate fixtures, then apply official results.
- **Alternative workflow.** Hold unresolved dependencies for review after a correction.
- **Business rules.** Version points, tie-breakers and eligibility policy; consumed result contributions are replaceable.
- **Validation.** The system shall apply these checks. Reject conflicting seeds and invalid progression.
- **Exception handling.** Freeze disputed downstream advancement; recompute affected rows.
- **Backend responsibility.** Own competition progression and result-to-points interpretation.
- **Acceptance.** Duplicate official event does not double points; replacing result reverses old points.
- **Testing.** Round-robin, tiebreak, knockout dependency and NRR.

## FR-M3-003 Tournament registration and eligibility

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 3 · MVP · High |
| Source | Proposed |
| Business objective | Enable the team manager to submit a squad and receive an eligibility decision. |
| User story | As a team manager, I want to submit a squad and receive an eligibility decision. |
| Preconditions | Registration open, manager assigned and rules published |
| Postconditions | Versioned application with review and status |
| Inputs | Tournament, team, player list, evidence and eligibility details |
| Expected outputs | Decision, findings and approved entry |
| Interfaces | Entry form, eligibility review and entry status |
| Data | REGISTRATION, REGISTRATION_PLAYER, ELIGIBILITY_DECISION |
| Dependencies | [FR-M1-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-002-cricket-team-management), [FR-M1-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics), [FR-M3-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-002-tournament-management-and-standings) |
| Security | Evidence accessible to team and eligible reviewers only |

- **Description and main workflow.** The system shall support these actions. Submit entry, check constraints, review evidence and approve or reject.
- **Alternative workflow.** Request changes, withdraw, waitlist at capacity, or allow a recorded exception.
- **Business rules.** Prevent duplicate active entry; freeze eligibility roster at configured cutoff.
- **Validation.** The system shall apply these checks. Check dates, division, duplicate players and required evidence.
- **Exception handling.** Return actionable violations or review conflict.
- **Backend responsibility.** Evaluate rules, retain evidence and prevent duplicate admissions.
- **Acceptance.** A player in two teams in an exclusive division is flagged before approval.
- **Testing.** Deadline boundary, capacity race and cut-off amendment.

## FR-M3-004 Ground and venue management

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 3 · MVP · Medium |
| Source | A4, Proposed |
| Business objective | Enable the tournament organizer to find a ground and confirm venue details for a fixture. |
| User story | As a tournament organizer, I want to find a ground and confirm venue details for a fixture. |
| Preconditions | Authorized organizer or venue steward for edits |
| Postconditions | Venue and availability data saved |
| Inputs | Name, location, availability and steward |
| Expected outputs | Ground directory and availability |
| Interfaces | Ground directory, venue editor and availability |
| Data | VENUE, VENUE_AVAILABILITY |
| Dependencies | [FR-M1-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management) |
| Security | Public venue information excludes private contact details |

- **Description and main workflow.** The system shall support these actions. Create venue with facilities and availability; mark inactive when unavailable.
- **Alternative workflow.** Handle closure and list affected fixtures for organizer action.
- **Business rules.** Preserve historical labels; exclusive reservation is owned by fixture scheduling.
- **Validation.** The system shall apply these checks. Check venue identity, interval and edit ownership.
- **Exception handling.** Show affected reservations and prevent silent cancellations.
- **Backend responsibility.** Own venue metadata and availability checks.
- **Acceptance.** A closed time period cannot be used by a new fixture.
- **Testing.** Closure, search and archived venue history.

## FR-M3-005 Match reports and certificates

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 3 · Phase 2 · Medium |
| Source | A9, Proposed |
| Business objective | Enable the tournament organizer to issue a match report or recognized award certificate. |
| User story | As a tournament organizer, I want to issue a match report or recognized award certificate. |
| Preconditions | Verified official result and permitted issuer |
| Postconditions | Versioned report or certificate with verification status |
| Inputs | Match revision, template, recipient and issuer |
| Expected outputs | Report or certificate and verification record |
| Interfaces | Report preview, certificate issue and verification |
| Data | ISSUED_ARTIFACT |
| Dependencies | [FR-M3-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-001-comprehensive-match-scorecards), [FR-M2-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit) |
| Security | Control recipient data and issuance scope |

- **Description and main workflow.** The system shall support these actions. Select official revision, generate preview and publish or issue.
- **Alternative workflow.** Supersede document after correction; revoke award with reason.
- **Business rules.** Editable editorial copy is distinct from official data; identifiers remain verifiable.
- **Validation.** The system shall apply these checks. Check result, recipient and issuing authority.
- **Exception handling.** Allow retry without duplicate issue; show superseded version.
- **Backend responsibility.** Generate revision-bound artifacts and track revocation.
- **Acceptance.** A corrected match marks old certificate superseded.
- **Testing.** Repeat issue, revoked verification and missing result.

## FR-M3-006 School cricket and Big Match hub

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 3 · Phase 2 · High |
| Source | B2 |
| Business objective | Enable the school organizer to discover school rivalry fixtures and verified histories. |
| User story | As a school organizer, I want to discover school rivalry fixtures and verified histories. |
| Preconditions | Schools verified and approved event history available |
| Postconditions | School and rivalry pages respect youth privacy |
| Inputs | School, affiliation, rivalry and selected fixtures |
| Expected outputs | School portal and rivalry records |
| Interfaces | School directory and rivalry hub |
| Data | SCHOOL, SCHOOL_AFFILIATION, SCHOOL_RIVALRY |
| Dependencies | [FR-M1-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics), [FR-M3-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-002-tournament-management-and-standings) |
| Security | Private affiliations require explicit authorized access |

- **Description and main workflow.** The system shall support these actions. Verify affiliations, group fixtures and publish historical summaries.
- **Alternative workflow.** Disputed affiliations go to review.
- **Business rules.** Separate school identity from team season and restrict minor and alumni affiliation data.
- **Validation.** The system shall apply these checks. Check institutional verification and publication consent.
- **Exception handling.** Withhold disputed records while retained internally.
- **Backend responsibility.** Maintain institution and rivalry associations.
- **Acceptance.** Private affiliation stays unavailable in public history.
- **Testing.** Alumni visibility, duplicate schools and corrected history.

## FR-M3-007 Weather alerts

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 3 · Phase 2 · Medium |
| Source | B3 |
| Business objective | Enable the organizer to see time-stamped weather advisories for my fixtures. |
| User story | As a organizer, I want to see time-stamped weather advisories for my fixtures. |
| Preconditions | Venue and usable forecast available |
| Postconditions | Advisory shown with expiry and source |
| Inputs | Venue, time range, severity and provenance |
| Expected outputs | Advisory and recipient trigger |
| Interfaces | Fixture weather card and alert preferences |
| Data | WEATHER_ADVISORY |
| Dependencies | [FR-M3-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-004-ground-and-venue-management), [FR-M4-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-003-push-notifications) |
| Security | Minimize external location exposure and restrict private fixtures |

- **Description and main workflow.** The system shall support these actions. Associate advisory with venue/time and alert eligible users.
- **Alternative workflow.** Mark stale or unavailable; official decides status.
- **Business rules.** Forecasts have timestamp and expiry and cannot alter results.
- **Validation.** The system shall apply these checks. Check locality, validity interval and duplicate warnings.
- **Exception handling.** Expire outdated advisory and surface uncertainty.
- **Backend responsibility.** Resolve fixture reach and advisory expiry.
- **Acceptance.** Expired advisory cannot appear as current.
- **Testing.** Stale source, wrong region and repeat warning.

## FR-M3-008 Equipment marketplace and service gigs

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 3 · Future · Very high |
| Source | B3 |
| Business objective | Enable the club buyer to find cricket goods or vetted service listings. |
| User story | As a club buyer, I want to find cricket goods or vetted service listings. |
| Preconditions | Approved commercial and safety policies |
| Postconditions | Listing or order and accountable lifecycle |
| Inputs | Seller, listing, inventory, order and service terms |
| Expected outputs | Catalog, order and dispute trail |
| Interfaces | Market browser, vendor editor and ordering |
| Data | MARKET_LISTING, MARKET_ORDER |
| Dependencies | [FR-M1-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-005-administration-and-dispute-management), [FR-M3-010](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-010-payment-and-billing) |
| Security | Separate commercial permissions and restrict youth participation |

- **Description and main workflow.** The system shall support these actions. Publish moderated listing, place order and resolve disputes.
- **Alternative workflow.** Withdraw listing, cancel or refund per business terms.
- **Business rules.** Commercial scope requires separate approval and consumer processes.
- **Validation.** The system shall apply these checks. Validate seller, inventory and item eligibility.
- **Exception handling.** Safe retries and explicit cancelled or failed states.
- **Backend responsibility.** Own catalog, orders and operational moderation.
- **Acceptance.** Concurrent order attempts cannot oversell stock.
- **Testing.** Inventory race, refund and seller verification.

## FR-M3-009 Indoor net booking

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 3 · Future · High |
| Source | B3 |
| Business objective | Enable the team manager to reserve a verified indoor practice time. |
| User story | As a team manager, I want to reserve a verified indoor practice time. |
| Preconditions | Venue offers bookable resources and terms |
| Postconditions | Confirmed or declined reservation and status |
| Inputs | Resource, interval, party and terms |
| Expected outputs | Reservation and confirmation |
| Interfaces | Net availability and reservation detail |
| Data | PRACTICE_BOOKING |
| Dependencies | [FR-M3-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-004-ground-and-venue-management) |
| Security | Only requester and venue operator see booking details |

- **Description and main workflow.** The system shall support these actions. Search availability, hold slot, confirm and release or cancel.
- **Alternative workflow.** Expired hold returns availability; overlapping request loses safely.
- **Business rules.** Exclusive slots and dated cancellation terms; practice inventory separate from fixture reservations.
- **Validation.** The system shall apply these checks. Validate interval, hold expiry and cancellation rules.
- **Exception handling.** Expire failed or abandoned holds.
- **Backend responsibility.** Own slot inventory and contention rules.
- **Acceptance.** Two contenders for one slot cannot both confirm.
- **Testing.** Overlap, expiry and simultaneous cancellation.

## FR-M3-010 Payment and billing

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 3 · Future · Very high |
| Source | B3 |
| Business objective | Enable the club purchaser to pay and receive a reconciled receipt. |
| User story | As a club purchaser, I want to pay and receive a reconciled receipt. |
| Preconditions | Approved commercial operation and payment policy |
| Postconditions | Auditable payment status and receipt |
| Inputs | Amount, currency, business reference and confirmation evidence |
| Expected outputs | Payment record, receipt, refund status |
| Interfaces | Checkout, receipt and reconciliation queue |
| Data | PAYMENT_RECORD |
| Dependencies | [FR-M1-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-005-administration-and-dispute-management) |
| Security | Minimize sensitive payment data and separate approval duties |

- **Description and main workflow.** The system shall support these actions. Initiate payment, verify outcome, reconcile and issue receipt; support reversals.
- **Alternative workflow.** Business cancellation or failed confirmation routes to review.
- **Business rules.** Confirm from verified authoritative payment event; keep payment and order outcomes distinct.
- **Validation.** The system shall apply these checks. Validate amount, idempotency and status transitions.
- **Exception handling.** Handle late or duplicate confirmations and manual reconciliation.
- **Backend responsibility.** Maintain invoice and payment status and reconciliation.
- **Acceptance.** Duplicate confirmation creates one receipt.
- **Testing.** Partial failure, mismatched amount and duplicate refund.

## FR-M3-011 Match and competition discovery

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 3 · MVP · Medium |
| Source | Proposed |
| Business objective | Enable the spectator to find local upcoming, live and completed cricket. |
| User story | As a spectator, I want to find local upcoming, live and completed cricket. |
| Preconditions | Fixture or competition has permitted visibility |
| Postconditions | Search results grouped by state and date |
| Inputs | Search phrase, district, date window, format and status |
| Expected outputs | Paginated fixtures, venues and competitions |
| Interfaces | Home, discovery filters and results |
| Data | MATCH_FIXTURE, TOURNAMENT, VENUE |
| Dependencies | [FR-M2-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-001-match-management-and-scheduling), [FR-M3-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-002-tournament-management-and-standings), [FR-M3-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-004-ground-and-venue-management) |
| Security | Filter access before display and result counts |

- **Description and main workflow.** The system shall support these actions. Search names, filter district, date or format, then open selected object.
- **Alternative workflow.** Show no results and clearable filters; reflect withdrawn fixtures.
- **Business rules.** Search inherits source visibility and public naming policy.
- **Validation.** The system shall apply these checks. Check filter bounds, audience and stable ordering.
- **Exception handling.** Use retry and keep previous filters on failure.
- **Backend responsibility.** Query permitted source views and activate stable sorting.
- **Acceptance.** Private fixtures never appear in public result counts or rows.
- **Testing.** Filter boundaries, restricted records and reschedule.

## FR-M4-001 Player analytics and leaderboards

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 4 · MVP · High |
| Source | A11, B2 |
| Business objective | Enable the spectator to compare qualified performers in a chosen competition. |
| User story | As a spectator, I want to compare qualified performers in a chosen competition. |
| Preconditions | Readable cohort and eligible performance data |
| Postconditions | Versioned scoped ranking |
| Inputs | Metric, cohort, eligibility version and period |
| Expected outputs | Rankings and qualification context |
| Interfaces | Leaderboard and filters |
| Data | RANKING_REVISION |
| Dependencies | [FR-M1-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics), [FR-M3-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-002-tournament-management-and-standings), [FR-M2-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit) |
| Security | Exclude private or restricted athlete detail |

- **Description and main workflow.** The system shall support these actions. Choose season, competition and metric; apply qualifications and deterministic ranking.
- **Alternative workflow.** Display insufficient data or delayed refresh with revision.
- **Business rules.** Rank canonical metrics; define ties and minimum innings or balls; keep unofficial matches out of official ranking.
- **Validation.** The system shall apply these checks. Check metric and allowed scope; handle zero denominators.
- **Exception handling.** Display last coherent version with stale status.
- **Backend responsibility.** Build cohort projections and publish ordered ranks.
- **Acceptance.** After replay, rankings apply the corrected contribution once.
- **Testing.** Ties, qualification thresholds and corrected rank.

## FR-M4-002 Integrated cricket news

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 4 · Phase 2 · Medium |
| Source | A9 |
| Business objective | Enable the news editor to publish and revise a cricket article. |
| User story | As a news editor, I want to publish and revise a cricket article. |
| Preconditions | Author has editorial grant; required fields and rights available |
| Postconditions | Article published or archived with attribution |
| Inputs | Headline, copy, sources, credit and visibility |
| Expected outputs | Feed item and article history |
| Interfaces | News feed, article, editorial workspace |
| Data | NEWS_ARTICLE, ARTICLE_REVISION |
| Dependencies | [FR-M1-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management) |
| Security | Editorial scope; audience and embargo enforced |

- **Description and main workflow.** The system shall support these actions. Draft, preview, submit for approval and publish.
- **Alternative workflow.** Reject submission or retract with reason.
- **Business rules.** Editorial content never replaces verified score data; record authorship and publication history.
- **Validation.** The system shall apply these checks. Check required content, authorization and publication state.
- **Exception handling.** Keep draft on failed publish; retry safely.
- **Backend responsibility.** Own publication lifecycle and moderation.
- **Acceptance.** An unauthorized editor cannot publish another scope's draft.
- **Testing.** Embargo, retraction and exposure.

## FR-M4-003 Push notifications

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 4 · MVP · High |
| Source | A10 |
| Business objective | Enable the follower or case participant to receive eligible match and dispute alerts. |
| User story | As a follower or case participant, I want to receive eligible match and dispute alerts. |
| Preconditions | Event committed, recipient eligible and channel permitted |
| Postconditions | Deduplicated delivery or retry outcome recorded |
| Inputs | Event, recipient, preference, endpoint and dedupe key |
| Expected outputs | In-app notification, delivery status and optional push |
| Interfaces | Inbox and notification settings |
| Data | NOTIFICATION, NOTIFICATION_PREFERENCE, DELIVERY_ATTEMPT, DELIVERY_ENDPOINT |
| Dependencies | [FR-M4-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-004-follow-and-subscriptions), [FR-M2-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-003-live-score-distribution), [FR-M1-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-005-administration-and-dispute-management) |
| Security | Minimize lock-screen data and suppress closed audience details |

- **Description and main workflow.** The system shall support these actions. Evaluate trigger and preferences, create alert, dispatch, retry recoverable failure.
- **Alternative workflow.** Disable invalid endpoint; publish correction notice for affected final result recipients.
- **Business rules.** Respect preferences, do not duplicate receipts, include match and revision references.
- **Validation.** The system shall apply these checks. Verify visibility at send time, consent and trigger policy.
- **Exception handling.** Retry transient faults and surface permanent failure to operations.
- **Backend responsibility.** Resolve audience and maintain notification and delivery state.
- **Acceptance.** Retries for the same recipient and event produce one visible message.
- **Testing.** Opt-out, deduplication and amended result.

## FR-M4-004 Follow and subscriptions

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 4 · MVP · Medium |
| Source | Proposed |
| Business objective | Enable the signed-in spectator to follow a team, player, match or tournament. |
| User story | As a signed-in spectator, I want to follow a team, player, match or tournament. |
| Preconditions | Readable subject and active account |
| Postconditions | Updated follow and preferences |
| Inputs | Subject, preference and follow action |
| Expected outputs | Current follow state and permitted triggers |
| Interfaces | Subject follow control and follows settings |
| Data | FOLLOW, NOTIFICATION_PREFERENCE |
| Dependencies | [FR-M1-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management) |
| Security | Self-service; no disclosure of private follows |

- **Description and main workflow.** The system shall support these actions. Select subject and triggers, confirm; allow unfollow and mute.
- **Alternative workflow.** Duplicate follow returns existing record; private subject requires visibility.
- **Business rules.** Free opt-in subscriptions; unique user and subject; mute suppresses optional alerts.
- **Validation.** The system shall apply these checks. Check subject type, access and unique combination.
- **Exception handling.** Return safe error for inaccessible target.
- **Backend responsibility.** Own subscriptions and enforce preference effects.
- **Acceptance.** Unfollow prevents future optional sends after preference is checked.
- **Testing.** Duplicate follow, private scope and mute.

## FR-M4-005 Player and team comparison

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 4 · Phase 2 · Medium |
| Source | Proposed |
| Business objective | Enable the spectator to compare players or teams under equivalent conditions. |
| User story | As a spectator, I want to compare players or teams under equivalent conditions. |
| Preconditions | Two or more valid visible subjects and comparable data |
| Postconditions | Comparison with aligned definitions and sample sizes |
| Inputs | Subjects, period, format and metrics |
| Expected outputs | Side-by-side comparison and qualification notes |
| Interfaces | Comparison workspace and links from profiles |
| Data | RANKING_REVISION, PLAYER_STAT_REVISION, STANDINGS_REVISION |
| Dependencies | [FR-M1-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics), [FR-M3-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-002-tournament-management-and-standings), [FR-M4-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-001-player-analytics-and-leaderboards) |
| Security | Honor visibility for every requested subject |

- **Description and main workflow.** The system shall support these actions. Choose subjects, period and format; compute comparable results.
- **Alternative workflow.** Show insufficient or incomparable datasets explicitly.
- **Business rules.** Use M1 canonical metrics and M3 competition snapshots; modes define team denominators.
- **Validation.** The system shall apply these checks. Check type, scope and compatible cohort.
- **Exception handling.** Return unavailable metrics with reason.
- **Backend responsibility.** Resolve aligned cohort and present comparisons.
- **Acceptance.** Mixed format comparison requires explicit common filter.
- **Testing.** Hidden subject, unequal sample, ties.

## FR-M4-006 Interactive batting wagon wheel

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 4 · Phase 2 · Medium |
| Source | B1 |
| Business objective | Enable the analyst to inspect direction and distribution of scoring shots. |
| User story | As a analyst, I want to inspect direction and distribution of scoring shots. |
| Preconditions | Optional shot data recorded with permission |
| Postconditions | Map shows shot distribution and capture coverage |
| Inputs | Delivery, sector, distance and batter |
| Expected outputs | Accessible shot map and table |
| Interfaces | Scorer overlay and batting map |
| Data | DELIVERY_ANNOTATION |
| Dependencies | [FR-M2-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M3-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-001-comprehensive-match-scorecards) |
| Security | Only appointed scorers enter annotation; inherit match visibility |

- **Description and main workflow.** The system shall support these actions. Capture optional landing sector and distance; group by batter and innings.
- **Alternative workflow.** Show partial-data coverage or no map.
- **Business rules.** Unknown location remains unknown; coordinates never alter scoring totals.
- **Validation.** The system shall apply these checks. Check coordinate bounds and delivery eligibility.
- **Exception handling.** Accept score if optional annotation missing.
- **Backend responsibility.** Summarize and display annotations, with M2 capturing them.
- **Acceptance.** No-data delivery changes score without inventing a plotted shot.
- **Testing.** Coverage, corrections, sectors and accessibility.

## FR-M4-007 Bowling pitch map

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 4 · Phase 2 · Medium |
| Source | Proposed |
| Business objective | Enable the analyst to inspect a bowler's recorded length and line. |
| User story | As a analyst, I want to inspect a bowler's recorded length and line. |
| Preconditions | Optional valid location samples |
| Postconditions | Visible pitch distribution with coverage |
| Inputs | Delivery, line and length coordinates |
| Expected outputs | Pitch map and accessible table |
| Interfaces | Scorer overlay and bowling map |
| Data | DELIVERY_ANNOTATION |
| Dependencies | [FR-M2-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M3-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-001-comprehensive-match-scorecards) |
| Security | Respect fixture visibility; scope annotations to appointed scorer |

- **Description and main workflow.** The system shall support these actions. Capture length and line; plot by bowler and delivery.
- **Alternative workflow.** Missing samples stay unplotted.
- **Business rules.** Use consistent orientation and units; no inference from outcome alone.
- **Validation.** The system shall apply these checks. Check coordinate bounds and orientation.
- **Exception handling.** Continue scoring if annotation fails.
- **Backend responsibility.** Aggregate annotations and show coverage.
- **Acceptance.** Mirrored handedness filters retain correctly normalized locations.
- **Testing.** Orientation, missing samples and superseded deliveries.

## FR-M4-008 Match win probability

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 4 · Future · Very high |
| Source | Proposed |
| Business objective | Enable the spectator to see clearly labeled estimates during supported chases. |
| User story | As a spectator, I want to see clearly labeled estimates during supported chases. |
| Preconditions | Approved evidence and supported reliable match cohort |
| Postconditions | Versioned probabilistic estimate with disclosure |
| Inputs | Match state, format and approved historical cohort |
| Expected outputs | Probability and confidence or unavailability reason |
| Interfaces | Live analytics panel |
| Data | PROBABILITY_ESTIMATE |
| Dependencies | [FR-M2-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M4-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-001-player-analytics-and-leaderboards) |
| Security | Use approved data and disclose estimate provenance |

- **Description and main workflow.** The system shall support these actions. Validate sample quality, calculate estimate, display input revision and methodology.
- **Alternative workflow.** Suppress estimate for insufficient data, interruption or unsupported format.
- **Business rules.** Estimates never influence official result; measure calibration and drift.
- **Validation.** The system shall apply these checks. Check applicability, coverage and stable estimates.
- **Exception handling.** Suppress stale or failed estimates.
- **Backend responsibility.** Own forecast validation and versioning.
- **Acceptance.** Out-of-scope format returns a clear unavailability state.
- **Testing.** Calibration, data shift and replay.

## FR-M4-009 Talent scouting

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 4 · Future · High |
| Source | B2 |
| Business objective | Enable the verified talent scout to discover consenting athletes in permitted regions. |
| User story | As a verified talent scout, I want to discover consenting athletes in permitted regions. |
| Preconditions | Scout verified and athlete opted in |
| Postconditions | Scoped eligibility and auditable discovery |
| Inputs | Scout proof, consent, regional filter and performance basis |
| Expected outputs | Eligible profiles and audit record |
| Interfaces | Scout verification and discovery |
| Data | SCOUT_ENROLLMENT |
| Dependencies | [FR-M1-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics), [FR-M4-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-001-player-analytics-and-leaderboards) |
| Security | Participation opt-in with guardian controls where required |

- **Description and main workflow.** The system shall support these actions. Verify scout, filter enrolled athlete cohort and display approved measures.
- **Alternative workflow.** Withdraw listing and revoke access after consent changes.
- **Business rules.** No private contact or minor data by default; document ranking weights and human review.
- **Validation.** The system shall apply these checks. Validate verification, age rules and consent at every read.
- **Exception handling.** Remove withdrawn athlete from results during next query.
- **Backend responsibility.** Manage search eligibility and ranking on canonical data.
- **Acceptance.** Withdrawn athlete disappears from search for verified scouts.
- **Testing.** Revocation, privacy and verification forgery.

## FR-M4-010 Multilingual experience

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 4 · MVP · High |
| Source | B4 |
| Business objective | Enable the scorer or spectator to use core journeys in English, Sinhala or Tamil. |
| User story | As a scorer or spectator, I want to use core journeys in English, Sinhala or Tamil. |
| Preconditions | Reviewed core language content available |
| Postconditions | Chosen language with accessible fallbacks |
| Inputs | Locale, reviewed translations and competition data |
| Expected outputs | Localized screens, dates and accessible text |
| Interfaces | Language selector and every core interface |
| Data | LOCALIZED_TEXT, USER_ACCOUNT |
| Dependencies | [FR-M1-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management) |
| Security | Preserve privacy and authorization identically across locales |

- **Description and main workflow.** The system shall support these actions. Select language and render scorer, viewer and core administration content.
- **Alternative workflow.** If untranslated optional content exists, show approved fallback and retain choice.
- **Business rules.** Translate terms, validation and states; retain entered names and language-neutral facts; slang audio is future.
- **Validation.** The system shall apply these checks. Check critical message coverage and locale retention.
- **Exception handling.** Safe fallback with visible revised language choice.
- **Backend responsibility.** Own locale preference and translation catalogue governance.
- **Acceptance.** All MVP journeys can complete in each language including scoring errors.
- **Testing.** Mixed scripts, layout and switch mid-match.

## FR-M4-011 Social scorecard sharing

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 4 · Phase 2 · Medium |
| Source | B4 |
| Business objective | Enable the spectator to share an authorized match summary. |
| User story | As a spectator, I want to share an authorized match summary. |
| Preconditions | Readable shareable fixture or published scorecard |
| Postconditions | Safe share link and optional branded summary |
| Inputs | Match, revision, visibility and template |
| Expected outputs | Shareable link and summary graphic |
| Interfaces | Share action and redacted preview |
| Data | SHARE_ARTIFACT |
| Dependencies | [FR-M3-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-001-comprehensive-match-scorecards), [FR-M2-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit) |
| Security | Exclude sensitive youth and private team data |

- **Description and main workflow.** The system shall support these actions. Select scorecard revision, preview redacted summary and share.
- **Alternative workflow.** Private fixture or withdrawn summary → decline public share.
- **Business rules.** Live artifacts labeled provisional; final artifacts link to current result and identify captured revision.
- **Validation.** The system shall apply these checks. Validate rights, visibility and redaction every time.
- **Exception handling.** Show unavailable and allow eligible regenerate after correction.
- **Backend responsibility.** Create revision-aware representations and revoke where controllable.
- **Acceptance.** A private match cannot produce a public artifact.
- **Testing.** Revocation, correction, attribution and accessibility.

## FR-M4-012 Live fan interaction

| Field | Requirement |
|---|---|
| Owner, priority, complexity | Member 4 · Future · High |
| Source | B4 |
| Business objective | Enable the spectator to react to a match with moderated crowd controls. |
| User story | As a spectator, I want to react to a match with moderated crowd controls. |
| Preconditions | Fan features enabled and viewer eligible |
| Postconditions | Aggregated reaction totals separated from match facts |
| Inputs | Reaction type, match and participant key |
| Expected outputs | Moderated counts and cutoff state |
| Interfaces | Reaction controls and moderation queue |
| Data | FAN_REACTION |
| Dependencies | [FR-M2-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-003-live-score-distribution), [FR-M1-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-005-administration-and-dispute-management) |
| Security | Respect age and moderation policy |

- **Description and main workflow.** The system shall support these actions. Accept rate-limited preset reactions and display aggregate.
- **Alternative workflow.** Abuse, spike or moderation action suspends reactions.
- **Business rules.** No open messaging by default; reactions never block scoring.
- **Validation.** The system shall apply these checks. Validate type, rate and eligible audience.
- **Exception handling.** Discard abusive events and allow moderator disable.
- **Backend responsibility.** Aggregate safe feedback separately from scoring traffic.
- **Acceptance.** Throttling reactions has no impact on scoring.
- **Testing.** Burst, moderation, privacy and degraded scoring isolation.
