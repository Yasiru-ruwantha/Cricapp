# System workflows

## Contents

- [Registration and authentication](#registration-and-authentication)
- [Team creation](#team-creation)
- [Player registration](#player-registration)
- [Tournament registration](#tournament-registration)
- [Tournament approval](#tournament-approval)
- [Match scheduling](#match-scheduling)
- [Match initialization](#match-initialization)
- [Toss and lineup](#toss-and-lineup)
- [Ball-by-ball scoring](#ball-by-ball-scoring)
- [Live score broadcasting](#live-score-broadcasting)
- [Score correction](#score-correction)
- [Match completion](#match-completion)
- [Scorecard generation](#scorecard-generation)
- [Tournament standings updates](#tournament-standings-updates)
- [Player statistics updates](#player-statistics-updates)
- [Leaderboard updates](#leaderboard-updates)
- [Notification delivery](#notification-delivery)
- [Match dispute resolution](#match-dispute-resolution)


Each authorized transition records actor, time and revision where appropriate. The happy path applies only after relevant checks pass. See [permissions](10-USER-ROLES-AND-PERMISSIONS.md), [cricket rules](11-CRICKET-SCORING-BUSINESS-LOGIC.md) and [API contracts](09-API-REQUIREMENTS.md).

## Registration and authentication

Contract [FR-M1-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management).

1. Visitor enters contact and credentials.
2. Verify contact then authenticate into scoped session.
3. Alternative. Expiry offers new challenge; duplicate contact offers recovery.
4. Failure. Rate limit abusive attempts; grant no session.

```mermaid
flowchart LR
  A["Visitor enters contact and credentials"] --> B{"Validation and state"}
  B -->|Pass| C["Verify contact then authenticate into scoped session"]
  B -->|Alternate path| D["Expiry offers new challenge; duplicate contact offers recovery"]
  B -->|Fail| E["Rate limit abusive attempts; grant no session"]
```

## Team creation

Contract [FR-M1-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-002-cricket-team-management).

1. Verified user enters team details.
2. Create team and grant manager scope then invite players.
3. Alternative. Keep team draft if roster incomplete.
4. Failure. Reject invalid or conflicting team values with field feedback.

```mermaid
flowchart LR
  A["Verified user enters team details"] --> B{"Validation and state"}
  B -->|Pass| C["Create team and grant manager scope then invite players"]
  B -->|Alternate path| D["Keep team draft if roster incomplete"]
  B -->|Fail| E["Reject invalid or conflicting team values with field feedback"]
```

## Player registration

Contract [FR-M1-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics).

1. Manager creates unclaimed player or user claims one.
2. Review evidence, link verified account and publish permitted fields.
3. Alternative. Duplicate flagged for identity resolution.
4. Failure. Deny disputed claim without changing ownership.

```mermaid
flowchart LR
  A["Manager creates unclaimed player or user claims one"] --> B{"Validation and state"}
  B -->|Pass| C["Review evidence, link verified account and publish permitted fields"]
  B -->|Alternate path| D["Duplicate flagged for identity resolution"]
  B -->|Fail| E["Deny disputed claim without changing ownership"]
```

## Tournament registration

Contract [FR-M3-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-003-tournament-registration-and-eligibility).

1. Manager selects competition and enters squad/evidence.
2. Check registration window and rules, submit revision.
3. Alternative. Save draft or amend after requested changes.
4. Failure. Flag duplicate active entries and invalid roster.

```mermaid
flowchart LR
  A["Manager selects competition and enters squad/evidence"] --> B{"Validation and state"}
  B -->|Pass| C["Check registration window and rules, submit revision"]
  B -->|Alternate path| D["Save draft or amend after requested changes"]
  B -->|Fail| E["Flag duplicate active entries and invalid roster"]
```

## Tournament approval

Contract [FR-M3-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-003-tournament-registration-and-eligibility).

1. Assigned organizer opens submitted entry.
2. Review eligibility and capacity and record approved entry.
3. Alternative. Request changes, waitlist or reject with reasons.
4. Failure. Reject stale decision, retain current status.

```mermaid
flowchart LR
  A["Assigned organizer opens submitted entry"] --> B{"Validation and state"}
  B -->|Pass| C["Review eligibility and capacity and record approved entry"]
  B -->|Alternate path| D["Request changes, waitlist or reject with reasons"]
  B -->|Fail| E["Reject stale decision, retain current status"]
```

## Match scheduling

Contract [FR-M2-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-001-match-management-and-scheduling).

1. Organizer selects sides, venue and rules.
2. Validate eligibility, reserve interval, publish fixture.
3. Alternative. Offer alternative venue or start time.
4. Failure. Conflict leaves fixture or existing reservation unchanged.

```mermaid
flowchart LR
  A["Organizer selects sides, venue and rules"] --> B{"Validation and state"}
  B -->|Pass| C["Validate eligibility, reserve interval, publish fixture"]
  B -->|Alternate path| D["Offer alternative venue or start time"]
  B -->|Fail| E["Conflict leaves fixture or existing reservation unchanged"]
```

## Match initialization

Contract [FR-M2-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-004-pre-match-rules-and-lineups).

1. Assigned official opens scheduled fixture.
2. Validate match readiness and select active setup.
3. Alternative. Hold for missing appointment or eligible lineup.
4. Failure. Stop start on wrong rules or stale setup.

```mermaid
flowchart LR
  A["Assigned official opens scheduled fixture"] --> B{"Validation and state"}
  B -->|Pass| C["Validate match readiness and select active setup"]
  B -->|Alternate path| D["Hold for missing appointment or eligible lineup"]
  B -->|Fail| E["Stop start on wrong rules or stale setup"]
```

## Toss and lineup

Contract [FR-M2-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-004-pre-match-rules-and-lineups).

1. Captains submit playing sides and official records toss.
2. Derive batting side, select opening players, lock setup.
3. Alternative. Amend pre-lock or flag exception after lock.
4. Failure. Reject player outside permitted roster.

```mermaid
flowchart LR
  A["Captains submit playing sides and official records toss"] --> B{"Validation and state"}
  B -->|Pass| C["Derive batting side, select opening players, lock setup"]
  B -->|Alternate path| D["Amend pre-lock or flag exception after lock"]
  B -->|Fail| E["Reject player outside permitted roster"]
```

## Ball-by-ball scoring

Contract [FR-M2-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring).

1. Scorer submits adjudicated event with ID and match revision.
2. Validate then append event and update innings.
3. Alternative. Queue offline, or return original receipt for retry.
4. Failure. Reject invalid outcome or conflicting revision.

```mermaid
flowchart LR
  A["Scorer submits adjudicated event with ID and match revision"] --> B{"Validation and state"}
  B -->|Pass| C["Validate then append event and update innings"]
  B -->|Alternate path| D["Queue offline, or return original receipt for retry"]
  B -->|Fail| E["Reject invalid outcome or conflicting revision"]
```

## Live score broadcasting

Contract [FR-M2-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-003-live-score-distribution).

1. Viewer loads allowed snapshot and cursor.
2. Publish committed revisions and apply contiguous updates.
3. Alternative. Replay gap or reset to new snapshot.
4. Failure. Show stale state and reauthorize on reconnect.

```mermaid
flowchart LR
  A["Viewer loads allowed snapshot and cursor"] --> B{"Validation and state"}
  B -->|Pass| C["Publish committed revisions and apply contiguous updates"]
  B -->|Alternate path| D["Replay gap or reset to new snapshot"]
  B -->|Fail| E["Show stale state and reauthorize on reconnect"]
```

## Score correction

Contract [FR-M2-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit).

1. Official proposes correction or live undo.
2. Preview replay, verify if required and commit replacement.
3. Alternative. Require repair of dependent invalid events.
4. Failure. Keep authoritative history if preview/review fails.

```mermaid
flowchart LR
  A["Official proposes correction or live undo"] --> B{"Validation and state"}
  B -->|Pass| C["Preview replay, verify if required and commit replacement"]
  B -->|Alternate path| D["Require repair of dependent invalid events"]
  B -->|Fail| E["Keep authoritative history if preview/review fails"]
```

## Match completion

Contract [FR-M2-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring).

1. Chase reaches target or innings closes.
2. Calculate outcome, reconcile and independently verify where configured.
3. Alternative. Apply pinned tie, interruption or no-result decision.
4. Failure. Stay pending when unresolved changes prevent approval.

```mermaid
flowchart LR
  A["Chase reaches target or innings closes"] --> B{"Validation and state"}
  B -->|Pass| C["Calculate outcome, reconcile and independently verify where configured"]
  B -->|Alternate path| D["Apply pinned tie, interruption or no-result decision"]
  B -->|Fail| E["Stay pending when unresolved changes prevent approval"]
```

## Scorecard generation

Contract [FR-M3-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-001-comprehensive-match-scorecards).

1. Score or result revision becomes available.
2. Derive batting, bowling, extras and fall of wickets per innings.
3. Alternative. Display last coherent revision while rebuilding.
4. Failure. Quarantine mismatched totals and retry.

```mermaid
flowchart LR
  A["Score or result revision becomes available"] --> B{"Validation and state"}
  B -->|Pass| C["Derive batting, bowling, extras and fall of wickets per innings"]
  B -->|Alternate path| D["Display last coherent revision while rebuilding"]
  B -->|Fail| E["Quarantine mismatched totals and retry"]
```

## Tournament standings updates

Contract [FR-M3-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-002-tournament-management-and-standings).

1. Official match result received.
2. Replace contribution, recompute points, NRR and progression.
3. Alternative. Hold knockout transition if dependent fixture already started.
4. Failure. Retry incomplete projection without advancing checkpoint.

```mermaid
flowchart LR
  A["Official match result received"] --> B{"Validation and state"}
  B -->|Pass| C["Replace contribution, recompute points, NRR and progression"]
  B -->|Alternate path| D["Hold knockout transition if dependent fixture already started"]
  B -->|Fail| E["Retry incomplete projection without advancing checkpoint"]
```

## Player statistics updates

Contract [FR-M1-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics).

1. Official result or revision received.
2. Replace match facts and recompute affected career cohorts.
3. Alternative. Rebuild if contribution baseline missing.
4. Failure. Preserve last coherent totals and mark stale.

```mermaid
flowchart LR
  A["Official result or revision received"] --> B{"Validation and state"}
  B -->|Pass| C["Replace match facts and recompute affected career cohorts"]
  B -->|Alternate path| D["Rebuild if contribution baseline missing"]
  B -->|Fail| E["Preserve last coherent totals and mark stale"]
```

## Leaderboard updates

Contract [FR-M4-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-001-player-analytics-and-leaderboards).

1. Matching metric and cohort revisions ready.
2. Apply eligibility, tie rules and publish rebuilt ranks.
3. Alternative. Show insufficient samples or current freshness.
4. Failure. Hold refresh if sources disagree.

```mermaid
flowchart LR
  A["Matching metric and cohort revisions ready"] --> B{"Validation and state"}
  B -->|Pass| C["Apply eligibility, tie rules and publish rebuilt ranks"]
  B -->|Alternate path| D["Show insufficient samples or current freshness"]
  B -->|Fail| E["Hold refresh if sources disagree"]
```

## Notification delivery

Contract [FR-M4-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-003-push-notifications).

1. Authorized match or case event queued.
2. Resolve audience, preference and dedupe key, then dispatch.
3. Alternative. Mute optional triggers and retry temporary failure.
4. Failure. Disable invalid endpoint or show permanent failure.

```mermaid
flowchart LR
  A["Authorized match or case event queued"] --> B{"Validation and state"}
  B -->|Pass| C["Resolve audience, preference and dedupe key, then dispatch"]
  B -->|Alternate path| D["Mute optional triggers and retry temporary failure"]
  B -->|Fail| E["Disable invalid endpoint or show permanent failure"]
```

## Match dispute resolution

Contract [FR-M1-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-005-administration-and-dispute-management).

1. Eligible claimant submits reason and evidence.
2. Review independently, issue decision and link any verified correction.
3. Alternative. Recuse reviewer or accept authorized deadline exception.
4. Failure. Keep corrective disposition pending on failed correction.

```mermaid
flowchart LR
  A["Eligible claimant submits reason and evidence"] --> B{"Validation and state"}
  B -->|Pass| C["Review independently, issue decision and link any verified correction"]
  B -->|Alternate path| D["Recuse reviewer or accept authorized deadline exception"]
  B -->|Fail| E["Keep corrective disposition pending on failed correction"]
```
