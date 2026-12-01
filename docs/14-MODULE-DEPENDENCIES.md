# Module dependencies

| Producer and primary owner | Contract | Consumers | Order for delivery |
|---|---|---|---|
| M1 identity and authorization | Account IDs, scopes, grant revocation and role decisions | All | Agree before scoped implementation |
| M1 team and player records | Stable IDs, eligible roster, privacy and claim status | M2 lineups, M3 registration, M4 audiences | Build with setup and registration samples |
| M1 officials | Match appointment state and authority | M2 write and review operations | Agree state before any scoring |
| M3 competition registration and venues | Approved entries, policy, availability and stage context | M2 fixture scheduler and setup | Stub contracts while modules progress |
| M2 scheduling and scoring | Fixture state, official match facts, revision events and replay | M3 standings/scorecards, M1 career stats, M4 alerts | Freeze event semantics early; integrate after deterministic score engine |
| M3 competition/scorecard views | Scoped cohorts, advancement and scorecard presentation | M4 ranking, sharing and comparison | Integrate after scoring event replay |
| M1 career metrics | Statistics definitions, refreshed contributions and provenance | M4 leaderboards and comparison | Share metric examples before UI; publish after results |
| M4 subscriptions and localization | Trigger preferences, dispatch state and approved UI terms | All screen owners and event producers | Agree vocabulary and routing early |
| M1 disputes and M2 audit | Case decision references an authorized score amendment | M3 official standings and M4 correction alerts | Integrate after correction approval |

M1 owns grant policy and M2 owns score authority checks using that policy. M3 decides eligibility and venue availability; M2 reserves the slot with the fixture. M2 may schedule friendlies independently of competition registrations. M3 may configure a competition before any fixture exists. This makes the exchange between scheduling and competition policy possible without circular creation. M1 may register team and player identifiers before career metrics are available, so M2 can start scoring independently of statistics projections.

```mermaid
flowchart LR
  A["Identity and master IDs"] --> E["Eligibility and venue contracts"]
  A --> M["Scoring authority and setup"]
  E --> M
  M --> R["Official result and correction event"]
  R --> S["Scorecards and standings"]
  R --> P["Career statistics"]
  R --> N["Notification triggers"]
  S --> L["Leaderboards"]
  P --> L
```

## Integration sequence

1. Agree identity, venue, roster, rule snapshot and result envelopes with shared scenarios.
2. Build consumers using fixtures that include a tie, abandonment, replay and corrected official result.
3. Verify event ordering, stale flags, cohort eligibility and audience handling.
4. Exercise correction against all consumers at once; clear operational backlog and reconcile any progression hold.

Refer to [architecture](07-SYSTEM-ARCHITECTURE.md), [API requirements](09-API-REQUIREMENTS.md) and [roadmap](17-DEVELOPMENT-ROADMAP.md).
