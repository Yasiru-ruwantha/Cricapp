# Development roadmap

No fixed deadline is assumed. Durations are provisional working-day ranges for team planning and require re-estimation after rules and availability are agreed. Parallel activities share milestone gates.

| Milestone | Provisional duration | Owner | Exit evidence |
|---|---:|---|---|
| Requirements approval | 3–5 days | All | Scope, evidence sources, role and rule decisions signed off |
| Logical design and shared contracts | 4–7 days | All, coordinated by M2 for revisions | Expected revisions, fixture context, privacy and approved event examples |
| Identity, teams, venues and setup | 7–12 days | M1/M2/M3 | A valid fixture can be scheduled and initialized |
| Scoring, live and offline delivery | 10–18 days | M2 with M1/M3 reviewers | Approved cricket cases and reconnect runs pass |
| Competition and scorecards | 8–14 days | M3 | Verified results update fixtures and points without duplicate input |
| Career, localization, rankings and notifications | 7–13 days | M1/M4 plus all screen owners | Metrics and alert preferences bind to official revisions; core languages reviewed |
| End-to-end pilot and recovery checks | 6–10 days | All | [Release criteria](19-ACCEPTANCE-CRITERIA.md) and restore rehearsal verified |
| Final project delivery | 2–4 days | All | Documentation, accepted release evidence, owner handoff and outstanding decisions |

- [ ] Approve rule edition, limited-overs formats, Super Over policy, points, rain policy and official verification authority.
- [ ] Approve age/consent defaults, archive and evidence retention, roles, accessibility and measurable pilot targets.
- [ ] Agree scorer handover, offline authority duration and what an offline scorer may display.
- [ ] Build identity and roster inputs in parallel with competitions, fixtures and locale vocabulary.
- [ ] Prioritize M2 deterministic scoring, replay and approved match results before feature expansion.
- [ ] Wire M1 statistics, M3 scorecards and standings, and M4 ranking and alerts against common event samples.
- [ ] Integrate, test all release paths, run a pilot and correct any findings before final delivery.
- [ ] Review Phase 2 with stakeholders after MVP acceptance.

The diagram uses a synthetic planning start as an axis placeholder. The durations illustrate dependencies and do not set calendar commitments.

```mermaid
gantt
  title Illustrative sequence of provisional work
  dateFormat YYYY-MM-DD
  axisFormat Day %j
  section Design
  Requirements approval       :a, 2000-01-01, 5d
  Shared design and contracts :b, after a, 6d
  section Core slices
  Identity and teams          :c, after b, 10d
  Venues and competition setup :d, after b, 10d
  Match setup and scoring     :e, after b, 16d
  Live feed and offline replay :f, after e, 8d
  section Projections
  Scorecards and standings    :g, after e, 10d
  Career ranking and alerts   :h, after e, 10d
  Language review across UI   :j, after b, 20d
  section Delivery
  Integration and pilot       :k, after f g h j, 8d
  Final handoff               :l, after k, 3d
```

See [future enhancements](18-FUTURE-ENHANCEMENTS.md) for later release prerequisites.
