# Logical system architecture

## Contents

- [Layers](#layers)
- [Module boundaries](#module-boundaries)
- [Correction distribution](#correction-distribution)
- [Viewer and scorer recovery](#viewer-and-scorer-recovery)


## Layers

```mermaid
flowchart TD
  UI["Presentation · scorer, organizer, player and spectator views"]
  APP["Application · commands, queries, event subscriptions and workflow coordination"]
  AUTH["Authentication and authorization"]
  DOMAIN["Business logic · cricket, competition, identity and engagement"]
  DATA["Data management · authoritative records, revisions, durable events and read views"]
  UI --> APP
  APP --> AUTH
  APP --> DOMAIN
  AUTH --> DATA
  DOMAIN --> DATA
  DATA --> APP
```

| Layer | Responsibilities |
|---|---|
| Presentation | Guide users, annotate freshness and authorization states, store permitted local scoring commands during outages, and display official versus provisional data |
| Application | Enforce request scope, coordinate commands and queries, validate idempotency keys and expected revisions, and orchestrate retries or recovery |
| Business logic | Apply pinned cricket rules, manage permission scope, determine results, process registration, rank cohorts and enforce publication policy |
| Data management | Maintain entity integrity, immutable scoring and audit history, coherent snapshots, delivery cursors and rebuildable projections |

## Module boundaries

```mermaid
flowchart LR
  I["Identity, permission and officials · M1"]
  C["Cricket scoring and fixture engine · M2"]
  E["Revisioned score and result distribution · M2"]
  T["Tournament engine and scorecards · M3"]
  P["Player statistics engine · M1"]
  R["Reporting and certificates · M3"]
  A["Analytics and rankings · M4"]
  N["Follow and notification routing · M4"]
  V["Authorized viewers"]
  I --> C
  I --> T
  I --> N
  T -->|Eligibility and competition policy| C
  C -->|Committed revisions| E
  E --> T
  E --> P
  E --> N
  E --> V
  T --> R
  T --> A
  P --> A
  A --> V
```

| Contract | Invariant |
|---|---|
| Score write | Persist audit, authoritative revision and publication intent as one logical state change. Return accepted command ID and revision. |
| Live distribution | Publish only committed revisions. Authorization is rechecked on subscribe and reconnect. |
| Result consumers | Replace prior match contribution using match ID and result revision; deduplicate writes and checkpoint after successful replacement. |
| Reporting | Generate from a specific verified result and retain supersession status. |
| User alerts | Resolve permitted audience and preferences at dispatch; previous recipients receive an allowed correction message when required. |
| Offline | Local queue belongs to one authorized scorer; server revalidates in sequence. Treat pending results as provisional. |

## Correction distribution

```mermaid
sequenceDiagram
  participant O as Authorized officials
  participant C as Scoring engine
  participant S as Ledger and publication record
  participant E as Distribution
  participant P as Projection owners
  O->>C: Submit amendment against revision
  C->>C: Replay and verify approval
  alt replay legal and approval current
    C->>S: Commit audit and new revision
    C-->>O: Accepted revision
    S->>E: Publish committed revision
    E->>P: ResultReplaced with superseded revision
    P->>P: Replace prior contribution and record revision
    P-->>E: Acknowledge materialization
  else validation or revision fails
    C-->>O: Conflict and repair details
  end
```

## Viewer and scorer recovery

```mermaid
sequenceDiagram
  participant V as Viewer
  participant L as Live distribution
  participant S as Scorer device
  participant C as Scoring engine
  V->>L: Fetch snapshot with cursor
  V->>L: Subscribe after cursor
  L-->>V: Send contiguous committed updates
  Note over V,S: Connectivity is interrupted
  S->>S: Persist ordered pending commands
  V->>L: Reauthorize and request replay
  alt cursor retained
    L-->>V: Replay authorized gap
  else cursor expired
    L-->>V: Reset to coherent snapshot
  end
  S->>C: Reauthorize and replay original command IDs in order
  alt authority and revision valid
    C-->>S: Acknowledge accepted prefix
  else authority or revision conflict
    C-->>S: Stop at first conflict and return reconciliation state
  end
```

See [data integrity](08-DATABASE-DESIGN.md), [contracts](09-API-REQUIREMENTS.md) and [dependency ownership](14-MODULE-DEPENDENCIES.md).
