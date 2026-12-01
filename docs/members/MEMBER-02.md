# Member 2

Own the match lifecycle, laws enforcement, revisioned score ledger, distribution and offline authority.

## Contents

- [Delivery responsibilities](#delivery-responsibilities)
- [Implementation tasks](#implementation-tasks)
- [Component contracts](#component-contracts)
- [Definition of done](#definition-of-done)


## Delivery responsibilities

| Area | Contract |
|---|---|
| Frontend | Build fixture, setup, scorer, live-view and recovery screens. |
| Backend | Serialize valid commands, replay revisions and maintain authoritative status and ordered delivery. |
| Data | Maintain owned entities and verify revision boundaries in [entity design](../08-DATABASE-DESIGN.md). |
| APIs | Verify operation inputs, outputs and negative scenarios in [API requirements](../09-API-REQUIREMENTS.md). |
| Handoffs | M1 supplies appointment and grant policy; M3 supplies venue and competition eligibility and owns downstream projections; M4 coordinates localization. |
| Estimated workload | Very high. Protect the critical path by staging advanced variants and rain calculation after the MVP. |

## Implementation tasks

- [ ] FR-M2-001 · MVP. Deliver fixture list, calendar and match editor with fixture and status. Test concurrent reservation, reschedule and cancellation.
- [ ] FR-M2-002 · MVP. Deliver scorer console, over change and innings switch with canonical revision, innings state and result preview. Test event tables, replay, race and last-ball finish.
- [ ] FR-M2-003 · MVP. Deliver live viewer and connection indicator with snapshot, ordered events, reset and freshness indicator. Test duplicates, gaps, restricted streams and fan-out.
- [ ] FR-M2-004 · MVP. Deliver setup wizard, toss form and lineup editor with versioned setup and readiness state. Test duplicate player, conflicting toss and format lock.
- [ ] FR-M2-005 · MVP. Deliver correction preview, review queue and audit history with diff, audit record, result and downstream status. Test replay invalidity, duplicate approval and downstream retry.
- [ ] FR-M2-006 · MVP. Deliver offline status, pending queue and recovery view with queued count, acknowledgments and conflict report. Test restart, expired assignment, partial sync and conflicting device.
- [ ] FR-M2-007 · Phase 2. Deliver rules catalogue, template editor and simulator with approved rules version and validation findings. Test boundary limits, compatibility and historical replay.
- [ ] FR-M2-008 · Phase 2. Deliver interruption form and target verification with revised target/par and audit evidence. Test innings break, repeated suspension and insufficient overs.

## Component contracts

### FR-M2-001 Match management and scheduling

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
| Dependencies | [FR-M1-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-002-cricket-team-management), [FR-M3-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-002-tournament-management-and-standings), [FR-M3-004](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-004-ground-and-venue-management) |
| Security | Organizer acts only within assigned fixtures or competitions |

- **Description and main workflow.** The system shall support these actions. Select teams, venue, format, date and time; validate and publish fixture.
- **Alternative workflow.** Reschedule, cancel before play or handle an unresolved conflict.
- **Business rules.** Teams must differ; enforce venue/participant constraints; tournament membership applies to competition fixtures.
- **Validation.** The system shall apply these checks. Check permissions, eligibility, clashes and valid transition.
- **Exception handling.** Return conflict without reserving or publishing stale values.
- **Backend responsibility.** Own fixture lifecycle and check venue, team and competition constraints.
- **Acceptance.** Two overlapping bookings for one exclusive venue cannot both succeed.
- **Testing.** Concurrent reservation, reschedule and cancellation.

### FR-M2-002 Ball-by-ball live scoring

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
| Dependencies | [FR-M2-004](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-004-pre-match-rules-and-lineups), [FR-M1-004](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-004-match-officials-management) |
| Security | Active scorer with match-scoped write; competitors and viewers read only |

- **Description and main workflow.** The system shall support these actions. Select outcome, capture runs and dismissal detail, validate, commit, return updated state.
- **Alternative workflow.** Invalid combination is rejected; duplicate submission returns prior acknowledgment; unknown outcome escalates to umpire.
- **Business rules.** Use pinned laws and playing conditions; serialize writes per match; store whole legal-ball counts.
- **Validation.** The system shall apply these checks. Check duty, match status, roster, event legality and expected revision.
- **Exception handling.** Reject conflict with current cursor; recover ambiguous acknowledgment by command ID.
- **Backend responsibility.** Own rule validation, ledger, deterministic reduction and result determination.
- **Acceptance.** A no-ball with four off the bat adds five with no legal ball consumed.
- **Testing.** Event tables, replay, race and last-ball finish.

### FR-M2-003 Live score distribution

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
| Dependencies | [FR-M2-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M2-005](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit) |
| Security | Match visibility checked on subscribe and reconnect |

- **Description and main workflow.** The system shall support these actions. Load snapshot with cursor, subscribe after it and apply contiguous updates.
- **Alternative workflow.** Duplicate ignored; reconnect or fetch snapshot for gaps or expired cursors.
- **Business rules.** Publish committed revisions only; spectators never author events; show last confirmed state when stale.
- **Validation.** The system shall apply these checks. Check stream access and monotonic cursor.
- **Exception handling.** Fall back to coherent snapshot; reauthorize after access change.
- **Backend responsibility.** Publish after commit, read durable cursor and control replay access.
- **Acceptance.** Disconnect across three events and recover each once or obtain latest snapshot.
- **Testing.** Duplicates, gaps, restricted streams and fan-out.

### FR-M2-004 Pre-match rules and lineups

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
| Dependencies | [FR-M1-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-002-cricket-team-management), [FR-M1-004](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-004-match-officials-management), [FR-M2-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-001-match-management-and-scheduling), [FR-M3-003](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-003-tournament-registration-and-eligibility) |
| Security | Captain submits own lineup; designated official locks setup |

- **Description and main workflow.** The system shall support these actions. Set rules, validate teams, record toss and choice, enter lineups and openers, then lock.
- **Alternative workflow.** Reject ineligible player; change before start or use authorized exceptional action after lock.
- **Business rules.** Separate editable setup and historical snapshot; school eligibility follows tournament settings.
- **Validation.** The system shall apply these checks. Validate distinct players, side sizes, roles, membership and format bounds.
- **Exception handling.** Return actionable missing fields; refuse start if inconsistent.
- **Backend responsibility.** Validate lineup, snapshot rules and enforce opening and lock transitions.
- **Acceptance.** A player absent from both locked lineups cannot be selected as bowler.
- **Testing.** Duplicate player, conflicting toss and format lock.

### FR-M2-005 Correction and match audit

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
| Dependencies | [FR-M2-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M1-004](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-004-match-officials-management) |
| Security | Scorer can undo latest live entry; finalized changes separately approved |

- **Description and main workflow.** The system shall support these actions. Preview replacement or undo, replay subsequent sequence, obtain approval when required, commit and publish.
- **Alternative workflow.** If later deliveries become invalid, require explicit repair; block dependent promotion when necessary.
- **Business rules.** Never erase accepted history; final changes require independent approval; one new result revision per approved correction.
- **Validation.** The system shall apply these checks. Check expected revision, legal replay and reviewer independence.
- **Exception handling.** Do not publish failed replay; keep old authoritative revision.
- **Backend responsibility.** Version ledger, rebuild result and emit correction marker.
- **Acceptance.** Correct an official result and converge scorecard, stats, standings and rankings to the same source revision.
- **Testing.** Replay invalidity, duplicate approval and downstream retry.

### FR-M2-006 Offline scoring and synchronization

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
| Dependencies | [FR-M2-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M2-003](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-003-live-score-distribution), [FR-M2-005](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit) |
| Security | Limit local data and remove cached credentials or data on revocation when reachable |

- **Description and main workflow.** The system shall support these actions. Queue commands durably with original IDs and base revision; on reconnect reauthorize and replay sequentially.
- **Alternative workflow.** Auth revoked, ownership moved or revision forked → retain local export or review state for authorized recovery.
- **Business rules.** One active offline scoring device per match; offline results provisional; no automated merge of divergent deliveries.
- **Validation.** The system shall apply these checks. Validate lease, event order, scope and base on reconnect.
- **Exception handling.** Pause on first conflict, preserve trail and require explicit repair.
- **Backend responsibility.** Apply ordered replay and preserve idempotency and recovery evidence.
- **Acceptance.** After restart, ten queued balls replay exactly once or stop at first conflict.
- **Testing.** Restart, expired assignment, partial sync and conflicting device.

### FR-M2-007 Advanced custom and softball rules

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
| Dependencies | [FR-M2-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M2-004](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-004-pre-match-rules-and-lineups) |
| Security | Organizer drafts; delegated rule authority approves |

- **Description and main workflow.** The system shall support these actions. Select variation parameters, simulate, approve and bind to fixtures.
- **Alternative workflow.** Unsupported rule combination requires governance review.
- **Business rules.** MVP handles overs and bowling limits; arbitrary executable rules are outside scope.
- **Validation.** The system shall apply these checks. Validate incompatible options and invariants.
- **Exception handling.** Keep draft and explain rejected combinations.
- **Backend responsibility.** Own versioned variants and scoring behavior.
- **Acceptance.** A disallowed combination cannot be assigned to a fixture.
- **Testing.** Boundary limits, compatibility and historical replay.

### FR-M2-008 Rain-interrupted match calculator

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
| Dependencies | [FR-M2-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M2-004](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-004-pre-match-rules-and-lineups) |
| Security | Umpire proposes or verifies per competition policy |

- **Description and main workflow.** The system shall support these actions. Capture lost overs and position, calculate with vetted method, review and approve.
- **Alternative workflow.** When method unavailable, preserve authorized manual official decision or no result according to playing conditions.
- **Business rules.** Methods identified and versioned; no invented DLS coefficients; MVP supports official manual target entry.
- **Validation.** The system shall apply these checks. Validate minimum overs, quota, inputs and method authority.
- **Exception handling.** Block unsupported calculation and retain interruption status.
- **Backend responsibility.** Apply approved method and evidence with deterministic result.
- **Acceptance.** A known official example yields its approved target.
- **Testing.** Innings break, repeated suspension and insufficient overs.



## Definition of done

- [ ] Demonstrate workflows and negative cases from each committed contract.
- [ ] Verify scoped access, input validation, retry behavior and applicable revision updates.
- [ ] Pass loading, empty, error, accessibility and supported language states.
- [ ] Verify dependencies with the producing and consuming members and record evidence in the [traceability register](../20-REQUIREMENTS-TRACEABILITY.md).
