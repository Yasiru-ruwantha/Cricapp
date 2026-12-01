# Member 4

Own rankings, subscriptions, notifications, localization coordination and fan-facing enhancements.

## Contents

- [Delivery responsibilities](#delivery-responsibilities)
- [Implementation tasks](#implementation-tasks)
- [Component contracts](#component-contracts)
- [Definition of done](#definition-of-done)


## Delivery responsibilities

| Area | Contract |
|---|---|
| Frontend | Build leaderboard filters, preferences, inbox and language controls; stage editorial and visualization screens. |
| Backend | Build scoped ranked views from M1 metric definitions, publish revision-bound notices and maintain locale preference. |
| Data | Maintain owned entities and verify revision boundaries in [entity design](../08-DATABASE-DESIGN.md). |
| APIs | Verify operation inputs, outputs and negative scenarios in [API requirements](../09-API-REQUIREMENTS.md). |
| Handoffs | M1 supplies metric definitions and privacy policy; M2 event semantics; M3 scorecards and competition cohort scope. |
| Estimated workload | High. Localization and reliable notifications span all modules. Stage news, comparisons and visualization after MVP. |

## Implementation tasks

- [ ] FR-M4-001 · MVP. Deliver leaderboard and filters with rankings and qualification context. Test ties, qualification thresholds and corrected rank.
- [ ] FR-M4-002 · Phase 2. Deliver news feed, article, editorial workspace with feed item and article history. Test embargo, retraction and exposure.
- [ ] FR-M4-003 · MVP. Deliver inbox and notification settings with in-app notification, delivery status and optional push. Test opt-out, deduplication and amended result.
- [ ] FR-M4-004 · MVP. Deliver subject follow control and follows settings with current follow state and permitted triggers. Test duplicate follow, private scope and mute.
- [ ] FR-M4-005 · Phase 2. Deliver comparison workspace and links from profiles with side-by-side comparison and qualification notes. Test hidden subject, unequal sample, ties.
- [ ] FR-M4-006 · Phase 2. Deliver scorer overlay and batting map with accessible shot map and table. Test coverage, corrections, sectors and accessibility.
- [ ] FR-M4-007 · Phase 2. Deliver scorer overlay and bowling map with pitch map and accessible table. Test orientation, missing samples and superseded deliveries.
- [ ] FR-M4-008 · Future. Deliver live analytics panel with probability and confidence or unavailability reason. Test calibration, data shift and replay.
- [ ] FR-M4-009 · Future. Deliver scout verification and discovery with eligible profiles and audit record. Test revocation, privacy and verification forgery.
- [ ] FR-M4-010 · MVP. Deliver language selector and every core interface with localized screens, dates and accessible text. Test mixed scripts, layout and switch mid-match.
- [ ] FR-M4-011 · Phase 2. Deliver share action and redacted preview with shareable link and summary graphic. Test revocation, correction, attribution and accessibility.
- [ ] FR-M4-012 · Future. Deliver reaction controls and moderation queue with moderated counts and cutoff state. Test burst, moderation, privacy and degraded scoring isolation.

## Component contracts

### FR-M4-001 Player analytics and leaderboards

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
| Dependencies | [FR-M1-003](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics), [FR-M3-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-002-tournament-management-and-standings), [FR-M2-005](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit) |
| Security | Exclude private or restricted athlete detail |

- **Description and main workflow.** The system shall support these actions. Choose season, competition and metric; apply qualifications and deterministic ranking.
- **Alternative workflow.** Display insufficient data or delayed refresh with revision.
- **Business rules.** Rank canonical metrics; define ties and minimum innings or balls; keep unofficial matches out of official ranking.
- **Validation.** The system shall apply these checks. Check metric and allowed scope; handle zero denominators.
- **Exception handling.** Display last coherent version with stale status.
- **Backend responsibility.** Build cohort projections and publish ordered ranks.
- **Acceptance.** After replay, rankings apply the corrected contribution once.
- **Testing.** Ties, qualification thresholds and corrected rank.

### FR-M4-002 Integrated cricket news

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
| Dependencies | [FR-M1-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management) |
| Security | Editorial scope; audience and embargo enforced |

- **Description and main workflow.** The system shall support these actions. Draft, preview, submit for approval and publish.
- **Alternative workflow.** Reject submission or retract with reason.
- **Business rules.** Editorial content never replaces verified score data; record authorship and publication history.
- **Validation.** The system shall apply these checks. Check required content, authorization and publication state.
- **Exception handling.** Keep draft on failed publish; retry safely.
- **Backend responsibility.** Own publication lifecycle and moderation.
- **Acceptance.** An unauthorized editor cannot publish another scope's draft.
- **Testing.** Embargo, retraction and exposure.

### FR-M4-003 Push notifications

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
| Dependencies | [FR-M4-004](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-004-follow-and-subscriptions), [FR-M2-003](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-003-live-score-distribution), [FR-M1-005](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-005-administration-and-dispute-management) |
| Security | Minimize lock-screen data and suppress closed audience details |

- **Description and main workflow.** The system shall support these actions. Evaluate trigger and preferences, create alert, dispatch, retry recoverable failure.
- **Alternative workflow.** Disable invalid endpoint; publish correction notice for affected final result recipients.
- **Business rules.** Respect preferences, do not duplicate receipts, include match and revision references.
- **Validation.** The system shall apply these checks. Verify visibility at send time, consent and trigger policy.
- **Exception handling.** Retry transient faults and surface permanent failure to operations.
- **Backend responsibility.** Resolve audience and maintain notification and delivery state.
- **Acceptance.** Retries for the same recipient and event produce one visible message.
- **Testing.** Opt-out, deduplication and amended result.

### FR-M4-004 Follow and subscriptions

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
| Dependencies | [FR-M1-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management) |
| Security | Self-service; no disclosure of private follows |

- **Description and main workflow.** The system shall support these actions. Select subject and triggers, confirm; allow unfollow and mute.
- **Alternative workflow.** Duplicate follow returns existing record; private subject requires visibility.
- **Business rules.** Free opt-in subscriptions; unique user and subject; mute suppresses optional alerts.
- **Validation.** The system shall apply these checks. Check subject type, access and unique combination.
- **Exception handling.** Return safe error for inaccessible target.
- **Backend responsibility.** Own subscriptions and enforce preference effects.
- **Acceptance.** Unfollow prevents future optional sends after preference is checked.
- **Testing.** Duplicate follow, private scope and mute.

### FR-M4-005 Player and team comparison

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
| Dependencies | [FR-M1-003](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics), [FR-M3-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-002-tournament-management-and-standings), [FR-M4-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-001-player-analytics-and-leaderboards) |
| Security | Honor visibility for every requested subject |

- **Description and main workflow.** The system shall support these actions. Choose subjects, period and format; compute comparable results.
- **Alternative workflow.** Show insufficient or incomparable datasets explicitly.
- **Business rules.** Use M1 canonical metrics and M3 competition snapshots; modes define team denominators.
- **Validation.** The system shall apply these checks. Check type, scope and compatible cohort.
- **Exception handling.** Return unavailable metrics with reason.
- **Backend responsibility.** Resolve aligned cohort and present comparisons.
- **Acceptance.** Mixed format comparison requires explicit common filter.
- **Testing.** Hidden subject, unequal sample, ties.

### FR-M4-006 Interactive batting wagon wheel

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
| Dependencies | [FR-M2-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M3-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-001-comprehensive-match-scorecards) |
| Security | Only appointed scorers enter annotation; inherit match visibility |

- **Description and main workflow.** The system shall support these actions. Capture optional landing sector and distance; group by batter and innings.
- **Alternative workflow.** Show partial-data coverage or no map.
- **Business rules.** Unknown location remains unknown; coordinates never alter scoring totals.
- **Validation.** The system shall apply these checks. Check coordinate bounds and delivery eligibility.
- **Exception handling.** Accept score if optional annotation missing.
- **Backend responsibility.** Summarize and display annotations, with M2 capturing them.
- **Acceptance.** No-data delivery changes score without inventing a plotted shot.
- **Testing.** Coverage, corrections, sectors and accessibility.

### FR-M4-007 Bowling pitch map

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
| Dependencies | [FR-M2-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M3-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-001-comprehensive-match-scorecards) |
| Security | Respect fixture visibility; scope annotations to appointed scorer |

- **Description and main workflow.** The system shall support these actions. Capture length and line; plot by bowler and delivery.
- **Alternative workflow.** Missing samples stay unplotted.
- **Business rules.** Use consistent orientation and units; no inference from outcome alone.
- **Validation.** The system shall apply these checks. Check coordinate bounds and orientation.
- **Exception handling.** Continue scoring if annotation fails.
- **Backend responsibility.** Aggregate annotations and show coverage.
- **Acceptance.** Mirrored handedness filters retain correctly normalized locations.
- **Testing.** Orientation, missing samples and superseded deliveries.

### FR-M4-008 Match win probability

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
| Dependencies | [FR-M2-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M4-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-001-player-analytics-and-leaderboards) |
| Security | Use approved data and disclose estimate provenance |

- **Description and main workflow.** The system shall support these actions. Validate sample quality, calculate estimate, display input revision and methodology.
- **Alternative workflow.** Suppress estimate for insufficient data, interruption or unsupported format.
- **Business rules.** Estimates never influence official result; measure calibration and drift.
- **Validation.** The system shall apply these checks. Check applicability, coverage and stable estimates.
- **Exception handling.** Suppress stale or failed estimates.
- **Backend responsibility.** Own forecast validation and versioning.
- **Acceptance.** Out-of-scope format returns a clear unavailability state.
- **Testing.** Calibration, data shift and replay.

### FR-M4-009 Talent scouting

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
| Dependencies | [FR-M1-003](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics), [FR-M4-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-001-player-analytics-and-leaderboards) |
| Security | Participation opt-in with guardian controls where required |

- **Description and main workflow.** The system shall support these actions. Verify scout, filter enrolled athlete cohort and display approved measures.
- **Alternative workflow.** Withdraw listing and revoke access after consent changes.
- **Business rules.** No private contact or minor data by default; document ranking weights and human review.
- **Validation.** The system shall apply these checks. Validate verification, age rules and consent at every read.
- **Exception handling.** Remove withdrawn athlete from results during next query.
- **Backend responsibility.** Manage search eligibility and ranking on canonical data.
- **Acceptance.** Withdrawn athlete disappears from search for verified scouts.
- **Testing.** Revocation, privacy and verification forgery.

### FR-M4-010 Multilingual experience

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
| Dependencies | [FR-M1-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management) |
| Security | Preserve privacy and authorization identically across locales |

- **Description and main workflow.** The system shall support these actions. Select language and render scorer, viewer and core administration content.
- **Alternative workflow.** If untranslated optional content exists, show approved fallback and retain choice.
- **Business rules.** Translate terms, validation and states; retain entered names and language-neutral facts; slang audio is future.
- **Validation.** The system shall apply these checks. Check critical message coverage and locale retention.
- **Exception handling.** Safe fallback with visible revised language choice.
- **Backend responsibility.** Own locale preference and translation catalogue governance.
- **Acceptance.** All MVP journeys can complete in each language including scoring errors.
- **Testing.** Mixed scripts, layout and switch mid-match.

### FR-M4-011 Social scorecard sharing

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
| Dependencies | [FR-M3-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-001-comprehensive-match-scorecards), [FR-M2-005](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit) |
| Security | Exclude sensitive youth and private team data |

- **Description and main workflow.** The system shall support these actions. Select scorecard revision, preview redacted summary and share.
- **Alternative workflow.** Private fixture or withdrawn summary → decline public share.
- **Business rules.** Live artifacts labeled provisional; final artifacts link to current result and identify captured revision.
- **Validation.** The system shall apply these checks. Validate rights, visibility and redaction every time.
- **Exception handling.** Show unavailable and allow eligible regenerate after correction.
- **Backend responsibility.** Create revision-aware representations and revoke where controllable.
- **Acceptance.** A private match cannot produce a public artifact.
- **Testing.** Revocation, correction, attribution and accessibility.

### FR-M4-012 Live fan interaction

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
| Dependencies | [FR-M2-003](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-003-live-score-distribution), [FR-M1-005](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-005-administration-and-dispute-management) |
| Security | Respect age and moderation policy |

- **Description and main workflow.** The system shall support these actions. Accept rate-limited preset reactions and display aggregate.
- **Alternative workflow.** Abuse, spike or moderation action suspends reactions.
- **Business rules.** No open messaging by default; reactions never block scoring.
- **Validation.** The system shall apply these checks. Validate type, rate and eligible audience.
- **Exception handling.** Discard abusive events and allow moderator disable.
- **Backend responsibility.** Aggregate safe feedback separately from scoring traffic.
- **Acceptance.** Throttling reactions has no impact on scoring.
- **Testing.** Burst, moderation, privacy and degraded scoring isolation.



## Definition of done

- [ ] Demonstrate workflows and negative cases from each committed contract.
- [ ] Verify scoped access, input validation, retry behavior and applicable revision updates.
- [ ] Pass loading, empty, error, accessibility and supported language states.
- [ ] Verify dependencies with the producing and consuming members and record evidence in the [traceability register](../20-REQUIREMENTS-TRACEABILITY.md).
