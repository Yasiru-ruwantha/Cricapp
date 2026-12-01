# UI and UX requirements

## Contents

- [Identity and team](#identity-and-team)
- [Match and scoring](#match-and-scoring)
- [Competition and discovery](#competition-and-discovery)
- [Engagement and analytics](#engagement-and-analytics)


Every interface follows [roles](10-USER-ROLES-AND-PERMISSIONS.md) and [non-functional targets](04-NON-FUNCTIONAL-REQUIREMENTS.md). Preserve labels and readable focus, present errors with recovery text, and announce status changes without disrupting scoring. Core action language is consistent across English, Sinhala and Tamil. Use Sri Lankan local time for display by default, with clearly labeled scheduling timezone. Draft and pending states are distinct from published or accepted states.

## Identity and team

### Account registration and sign-in

Create a verified session. Primary user is account holder. Release MVP · [FR-M1-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management).

| Requirement | Detail |
|---|---|
| Required information | Account confirmation, session and sanitized profile; show relevant status and revision as applicable. |
| Fields | Contact, credential and challenge. |
| Actions | Accept registration, verify contact, authenticate and apply role grants; allow profile edits and session revocation. |
| Validation | Reject duplicate normalized contacts and invalid or replayed challenges. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show verifying status. |
| Empty | Offer create account or recovery. |
| Error | Keep safe inputs and explain expired challenge. |
| Access | Self profile access, scoped grants and audited elevation. |
| Responsive and accessibility | Single-column form with visible labels. |

### Recovery and profile settings

Recover access and manage profile. Primary user is account holder. Release MVP · [FR-M1-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management).

| Requirement | Detail |
|---|---|
| Required information | Account confirmation, session and sanitized profile; show relevant status and revision as applicable. |
| Fields | Contact, verification challenge, name and visibility. |
| Actions | Accept registration, verify contact, authenticate and apply role grants; allow profile edits and session revocation. |
| Validation | Reject duplicate normalized contacts and invalid or replayed challenges. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Disable submit during verification. |
| Empty | Show no active sessions when list empty. |
| Error | Use neutral response and safe retry. |
| Access | Self profile access, scoped grants and audited elevation. |
| Responsive and accessibility | Show text strength and expiry guidance. |

### Team directory and detail

Browse teams and permitted rosters. Primary user is team manager. Release MVP · [FR-M1-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-002-cricket-team-management).

| Requirement | Detail |
|---|---|
| Required information | Team and effective-dated roster; show relevant status and revision as applicable. |
| Fields | District, name, status filters. |
| Actions | Create team, invite or attach an eligible player, then assign captain and vice-captain. |
| Validation | Check scope, active roster and valid periods. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Preserve existing results while filtering. |
| Empty | Clear filters or create team from authorized view. |
| Error | Show refresh and archive statuses. |
| Access | Own roster only; view redacted private player data. |
| Responsive and accessibility | List cards with clearly named crest alternatives. |

### Team editor and roster

Create team and update squad. Primary user is team manager. Release MVP · [FR-M1-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-002-cricket-team-management).

| Requirement | Detail |
|---|---|
| Required information | Team and effective-dated roster; show relevant status and revision as applicable. |
| Fields | Name, crest, player and dates, captain roles. |
| Actions | Create team, invite or attach an eligible player, then assign captain and vice-captain. |
| Validation | Check scope, active roster and valid periods. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Retain changes while loading eligible players. |
| Empty | Invite first member. |
| Error | Highlight stale roster and restore latest view. |
| Access | Own roster only; view redacted private player data. |
| Responsive and accessibility | Stack editor with mobile roster cards. |

### Player directory and profile

Find permitted career history. Primary user is player. Release MVP · [FR-M1-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics).

| Requirement | Detail |
|---|---|
| Required information | Profile, match history and career totals; show relevant status and revision as applicable. |
| Fields | Name, region, format filters. |
| Actions | Create or claim profile, review verification and aggregate eligible official match facts. |
| Validation | Check identity claim, metric denominator and retention of references. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show scores as pending. |
| Empty | Show no recorded matches or insufficient sample. |
| Error | Preserve profile and mark stale metrics. |
| Access | Protect minor details and verify claim before granting private profile access. |
| Responsive and accessibility | Provide accessible chart tables. |

### Player claim

Request identity link. Primary user is player. Release MVP · [FR-M1-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics).

| Requirement | Detail |
|---|---|
| Required information | Profile, match history and career totals; show relevant status and revision as applicable. |
| Fields | Player ID, proof, consent. |
| Actions | Create or claim profile, review verification and aggregate eligible official match facts. |
| Validation | Check identity claim, metric denominator and retention of references. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Display safe evidence upload progress. |
| Empty | Offer start claim. |
| Error | Preserve submitted state and disclose safe review status. |
| Access | Protect minor details and verify claim before granting private profile access. |
| Responsive and accessibility | Evidence controls usable with a keyboard. |

### Officials directory and assignment

Find and appoint qualified officials. Primary user is tournament organizer. Release MVP · [FR-M1-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-004-match-officials-management).

| Requirement | Detail |
|---|---|
| Required information | Assignment, status and access change; show relevant status and revision as applicable. |
| Fields | Match, duty, official, period and response. |
| Actions | Invite official; accept or decline and resolve overlapping appointments. |
| Validation | Check conflicting appointments, scope and assignment status. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Indicate roster/availability lookup. |
| Empty | Offer invite when authorized. |
| Error | Show clash and alternative selection. |
| Access | Only delegated appointing authority can assign; official sees own invite. |
| Responsive and accessibility | Use labeled date and duty selectors. |

### Dispute submission and case detail

File and follow a dispute. Primary user is administrator. Release MVP · [FR-M1-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-005-administration-and-dispute-management).

| Requirement | Detail |
|---|---|
| Required information | Case timeline, disposition and correction reference; show relevant status and revision as applicable. |
| Fields | Match, grounds, evidence, requested action. |
| Actions | File dispute, triage, collect evidence, assign reviewer, decide and notify. |
| Validation | Check standing, window, reviewer independence and evidence visibility. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show evidence upload and preserved draft. |
| Empty | Display no case entries. |
| Error | Show review or submission retry. |
| Access | Participant access to allowed evidence; independent review and audit. |
| Responsive and accessibility | Timeline in reading order. |

### Administration review queue

Triage and resolve assigned cases. Primary user is administrator. Release MVP · [FR-M1-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-005-administration-and-dispute-management).

| Requirement | Detail |
|---|---|
| Required information | Case timeline, disposition and correction reference; show relevant status and revision as applicable. |
| Fields | Search, case, assigned reviewer and disposition. |
| Actions | File dispute, triage, collect evidence, assign reviewer, decide and notify. |
| Validation | Check standing, window, reviewer independence and evidence visibility. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Keep current queue until refreshed. |
| Empty | Show no assigned case. |
| Error | Flag stale or conflicted reviewer state. |
| Access | Participant access to allowed evidence; independent review and audit. |
| Responsive and accessibility | Filter drawer and accessible decision dialogs. |


## Match and scoring

### Fixtures and calendar

Browse or schedule authorized fixtures. Primary user is tournament organizer. Release MVP · [FR-M2-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-001-match-management-and-scheduling).

| Requirement | Detail |
|---|---|
| Required information | Fixture and status; show relevant status and revision as applicable. |
| Fields | Sides, format, venue, date and timezone. |
| Actions | Select teams, venue, format, date and time; validate and publish fixture. |
| Validation | Check permissions, eligibility, clashes and valid transition. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show availability progress. |
| Empty | Create permitted draft when no fixtures exist. |
| Error | Explain schedule or reservation conflict. |
| Access | Organizer acts only within assigned fixtures or competitions. |
| Responsive and accessibility | List alternative for calendar. |

### Match setup wizard

Confirm readiness before play. Primary user is match scorer. Release MVP · [FR-M2-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-004-pre-match-rules-and-lineups).

| Requirement | Detail |
|---|---|
| Required information | Versioned setup and readiness state; show relevant status and revision as applicable. |
| Fields | Rules, side selection, toss, lineup, openers. |
| Actions | Submit own lineup, capture toss, validate and lock setup. |
| Validation | Validate distinct players, side sizes, roles, membership and format bounds. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show readiness check. |
| Empty | Prompt missing team, rules or eligible players. |
| Error | Keep step data and show missing or stale fields. |
| Access | Captain submits own lineup; designated official locks setup. |
| Responsive and accessibility | Progress steps and labeled player selection. |

### Scorer console

Enter deliveries and manage innings. Primary user is match scorer. Release MVP · [FR-M2-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring).

| Requirement | Detail |
|---|---|
| Required information | Canonical revision, innings state and result preview; show relevant status and revision as applicable. |
| Fields | Runs, extras, wicket, dismissed batter, ends and reason. |
| Actions | Record delivery, verify pending command, change bowler, switch or close innings. |
| Validation | Check duty, match status, roster, event legality and expected revision. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show pending versus accepted separately. |
| Empty | Show innings yet to start. |
| Error | Retain safe input and identify rejected or conflicted command. |
| Access | Active scorer with match-scoped write; competitors and viewers read only. |
| Responsive and accessibility | Large touch controls; confirm destructive operations; no color-only labels. |

### Live viewer

Track official or provisional score. Primary user is spectator. Release MVP · [FR-M2-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-003-live-score-distribution).

| Requirement | Detail |
|---|---|
| Required information | Snapshot, ordered events, reset and freshness indicator; show relevant status and revision as applicable. |
| Fields | Match and selected innings. |
| Actions | Load snapshot with cursor, subscribe after it and apply contiguous updates. |
| Validation | Check stream access and monotonic cursor. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show snapshot progress. |
| Empty | Show upcoming fixture info before play. |
| Error | Show stale or reconnecting and last update. |
| Access | Match visibility checked on subscribe and reconnect. |
| Responsive and accessibility | Concise phone summary with accessible live status. |

### Correction review and audit

Preview or approve authorized amendment. Primary user is match official. Release MVP · [FR-M2-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit).

| Requirement | Detail |
|---|---|
| Required information | Diff, audit record, result and downstream status; show relevant status and revision as applicable. |
| Fields | Target, replacement, reason and approval. |
| Actions | Preview, undo, request approval, approve or reject and open audit. |
| Validation | Check expected revision, legal replay and reviewer independence. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show replay progress. |
| Empty | Show no pending corrections. |
| Error | Expose first invalid later event and preserve draft. |
| Access | Scorer can undo latest live entry; finalized changes separately approved. |
| Responsive and accessibility | Readable before/after comparison and table alternative. |

### Offline queue and recovery

See pending changes and repair conflicts. Primary user is match scorer. Release MVP · [FR-M2-006](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-006-offline-scoring-and-synchronization).

| Requirement | Detail |
|---|---|
| Required information | Queued count, acknowledgments and conflict report; show relevant status and revision as applicable. |
| Fields | Queue cursor, selected conflict and resolution. |
| Actions | Inspect queue, retry synchronization, reconcile with authorized official. |
| Validation | Validate lease, event order, scope and base on reconnect. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show local storage and synchronization progress. |
| Empty | Show all deliveries confirmed. |
| Error | Preserve queued events and explain mismatch. |
| Access | Limit local data and remove cached credentials or data on revocation when reachable. |
| Responsive and accessibility | Voice and text announce changes without focus theft. |

### Rules catalogue and simulator

Design approved local variants. Primary user is competition organizer. Release Phase 2 · [FR-M2-007](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-007-advanced-custom-and-softball-rules).

| Requirement | Detail |
|---|---|
| Required information | Approved rules version and validation findings; show relevant status and revision as applicable. |
| Fields | Rule parameters and sample innings. |
| Actions | Select variation parameters, simulate, approve and bind to fixtures. |
| Validation | Validate incompatible options and invariants. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show simulation progress. |
| Empty | Offer new permitted draft. |
| Error | Identify inconsistent fields. |
| Access | Organizer drafts; delegated rule authority approves. |
| Responsive and accessibility | Accessible units and comparison layout. |

### Rain interruption and target review

Record pause and authorize revised target. Primary user is umpire. Release Phase 2 · [FR-M2-008](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-008-rain-interrupted-match-calculator).

| Requirement | Detail |
|---|---|
| Required information | Revised target/par and audit evidence; show relevant status and revision as applicable. |
| Fields | Overs, wickets, lost overs, method and approval. |
| Actions | Capture lost overs and position, calculate with vetted method, review and approve. |
| Validation | Validate minimum overs, quota, inputs and method authority. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show calculation progress. |
| Empty | Prompt for interruption record. |
| Error | Show unsupported method and manual decision path. |
| Access | Umpire proposes or verifies per competition policy. |
| Responsive and accessibility | Label quota and legal ball separately. |


## Competition and discovery

### Match scorecard

Review innings and delivery progression. Primary user is spectator. Release MVP · [FR-M3-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-001-comprehensive-match-scorecards).

| Requirement | Detail |
|---|---|
| Required information | Innings tables, dismissals, extras and fall of wickets; show relevant status and revision as applicable. |
| Fields | Innings tab and selected revision. |
| Actions | Read official or live snapshot and render batting, bowling, extras and wickets. |
| Validation | Verify permitted view and reconciliation invariants. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show prior coherent score when refreshing. |
| Empty | Show yet to bat or bowl. |
| Error | Show revision pending and retry. |
| Access | Honor fixture and youth-player visibility rules. |
| Responsive and accessibility | Region labels for scrollable scorecard. |

### Tournament editor and bracket

Configure competition and see progression. Primary user is tournament organizer. Release MVP · [FR-M3-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-002-tournament-management-and-standings).

| Requirement | Detail |
|---|---|
| Required information | Fixture plan, bracket and points table; show relevant status and revision as applicable. |
| Fields | Stage type, teams, seeds, points and tie policy. |
| Actions | Create groups/knockouts, seed and generate fixtures, then apply official results. |
| Validation | Reject conflicting seeds and invalid progression. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show fixture generation progress. |
| Empty | Prompt stage setup. |
| Error | Flag held branch or conflicting pairings. |
| Access | Only assigned organizer manages structure; approved results feed standings. |
| Responsive and accessibility | Offer list equivalent for bracket diagram. |

### Standings

Read ordered competition rankings. Primary user is tournament organizer. Release MVP · [FR-M3-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-002-tournament-management-and-standings).

| Requirement | Detail |
|---|---|
| Required information | Fixture plan, bracket and points table; show relevant status and revision as applicable. |
| Fields | Stage/group filters. |
| Actions | Create groups/knockouts, seed and generate fixtures, then apply official results. |
| Validation | Reject conflicting seeds and invalid progression. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Preserve current table pending refresh. |
| Empty | Show no eligible results. |
| Error | Flag recalculation or contested status. |
| Access | Only assigned organizer manages structure; approved results feed standings. |
| Responsive and accessibility | Accessible headings and row order on mobile. |

### Entry and eligibility review

Submit or approve tournament entry. Primary user is team manager. Release MVP · [FR-M3-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-003-tournament-registration-and-eligibility).

| Requirement | Detail |
|---|---|
| Required information | Decision, findings and approved entry; show relevant status and revision as applicable. |
| Fields | Competition, squad, evidence and verdict. |
| Actions | Save draft, submit, request changes, approve or reject. |
| Validation | Check dates, division, duplicate players and required evidence. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show evidence progress. |
| Empty | Prompt roster selection or no pending entries. |
| Error | Show violations inline, retain draft. |
| Access | Evidence accessible to team and eligible reviewers only. |
| Responsive and accessibility | Allow complete review without drag only operations. |

### Ground directory, editor and availability

Maintain venue and see available periods. Primary user is tournament organizer. Release MVP · [FR-M3-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-004-ground-and-venue-management).

| Requirement | Detail |
|---|---|
| Required information | Ground directory and availability; show relevant status and revision as applicable. |
| Fields | Name, district, locations, period and closure. |
| Actions | Create venue with facilities and availability; mark inactive when unavailable. |
| Validation | Check venue identity, interval and edit ownership. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Indicate calendar lookup. |
| Empty | Show no grounds or time slots. |
| Error | Report closure and affected reservations. |
| Access | Public venue information excludes private contact details. |
| Responsive and accessibility | Provide text list alternative. |

### Report and certificate hub

Issue or verify an official artifact. Primary user is tournament organizer. Release Phase 2 · [FR-M3-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-005-match-reports-and-certificates).

| Requirement | Detail |
|---|---|
| Required information | Report or certificate and verification record; show relevant status and revision as applicable. |
| Fields | Result revision, template, recipient, code. |
| Actions | Select official revision, generate preview and publish or issue. |
| Validation | Check result, recipient and issuing authority. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show generation progress. |
| Empty | No official results available. |
| Error | Show superseded, revoked or verify retry. |
| Access | Control recipient data and issuance scope. |
| Responsive and accessibility | Accessible textual status and downloadable document. |

### School directory and rivalry hub

Discover published institutions and fixtures. Primary user is school organizer. Release Phase 2 · [FR-M3-006](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-006-school-cricket-and-big-match-hub).

| Requirement | Detail |
|---|---|
| Required information | School portal and rivalry records; show relevant status and revision as applicable. |
| Fields | Name, district, rivalry and season. |
| Actions | Verify affiliations, group fixtures and publish historical summaries. |
| Validation | Check institutional verification and publication consent. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Keep filters while loading. |
| Empty | No school matches. |
| Error | Withhold contested affiliation and show safe status. |
| Access | Private affiliations require explicit authorized access. |
| Responsive and accessibility | Stack historical tables or allow labeled scroll. |

### Weather advisory card

Inspect fixture weather advisory. Primary user is organizer. Release Phase 2 · [FR-M3-007](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-007-weather-alerts).

| Requirement | Detail |
|---|---|
| Required information | Advisory and recipient trigger; show relevant status and revision as applicable. |
| Fields | Fixture and preference. |
| Actions | Associate advisory with venue/time and alert eligible users. |
| Validation | Check locality, validity interval and duplicate warnings. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show advisory pending. |
| Empty | No active advisory. |
| Error | Display unavailable or expired with timestamp. |
| Access | Minimize external location exposure and restrict private fixtures. |
| Responsive and accessibility | Text labels for severity. |

### Marketplace and vendors

Browse and order permitted items or services. Primary user is club buyer. Release Future · [FR-M3-008](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-008-equipment-marketplace-and-service-gigs).

| Requirement | Detail |
|---|---|
| Required information | Catalog, order and dispute trail; show relevant status and revision as applicable. |
| Fields | Category, inventory, quantity and offer terms. |
| Actions | Publish moderated listing, place order and resolve disputes. |
| Validation | Validate seller, inventory and item eligibility. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show approved search/order pending. |
| Empty | No eligible listings. |
| Error | Show stock or verification conflict. |
| Access | Separate commercial permissions and restrict youth participation. |
| Responsive and accessibility | Single-column checkout and labeled price. |

### Indoor availability and reservation

Reserve a practice slot. Primary user is team manager. Release Future · [FR-M3-009](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-009-indoor-net-booking).

| Requirement | Detail |
|---|---|
| Required information | Reservation and confirmation; show relevant status and revision as applicable. |
| Fields | Ground, date, time, term acceptance. |
| Actions | Search availability, hold slot, confirm and release or cancel. |
| Validation | Validate interval, hold expiry and cancellation rules. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show slot lock status. |
| Empty | No available slot. |
| Error | Explain expiry or overlap. |
| Access | Only requester and venue operator see booking details. |
| Responsive and accessibility | List view for calendar. |

### Checkout and receipt

Pay or reconcile status. Primary user is club purchaser. Release Future · [FR-M3-010](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-010-payment-and-billing).

| Requirement | Detail |
|---|---|
| Required information | Payment record, receipt, refund status; show relevant status and revision as applicable. |
| Fields | Order, amount and verification reference. |
| Actions | Initiate payment, verify outcome, reconcile and issue receipt; support reversals. |
| Validation | Validate amount, idempotency and status transitions. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show pending confirmation. |
| Empty | No payable balance. |
| Error | Show safe retry or pending reconciliation. |
| Access | Minimize sensitive payment data and separate approval duties. |
| Responsive and accessibility | Accessible currency, status and receipt. |

### Match and competition discovery

Find permitted upcoming, live and completed cricket. Primary user is spectator. Release MVP · [FR-M3-011](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-011-match-and-competition-discovery).

| Requirement | Detail |
|---|---|
| Required information | Paginated fixtures, venues and competitions; show relevant status and revision as applicable. |
| Fields | Search, district, date, format and status. |
| Actions | Search names, filter district, date or format, then open selected object. |
| Validation | Check filter bounds, audience and stable ordering. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show search progress. |
| Empty | Clear filters and try a different date. |
| Error | Retain previous filters on failure. |
| Access | Filter access before display and result counts. |
| Responsive and accessibility | Mobile filter sheet with accessible results count. |


## Engagement and analytics

### Leaderboard

View qualifying performers. Primary user is spectator. Release MVP · [FR-M4-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-001-player-analytics-and-leaderboards).

| Requirement | Detail |
|---|---|
| Required information | Rankings and qualification context; show relevant status and revision as applicable. |
| Fields | Cohort, season, metric and format. |
| Actions | Choose season, competition and metric; apply qualifications and deterministic ranking. |
| Validation | Check metric and allowed scope; handle zero denominators. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show current revision while refreshing. |
| Empty | Show insufficient sample. |
| Error | Mark stale rank data. |
| Access | Exclude private or restricted athlete detail. |
| Responsive and accessibility | Accessible table and metric descriptions. |

### News feed, article and editor

Read or publish attributed cricket news. Primary user is news editor. Release Phase 2 · [FR-M4-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-002-integrated-cricket-news).

| Requirement | Detail |
|---|---|
| Required information | Feed item and article history; show relevant status and revision as applicable. |
| Fields | Headline, copy, credits, source and status. |
| Actions | Draft, preview, submit for approval and publish. |
| Validation | Check required content, authorization and publication state. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show feed or draft progress. |
| Empty | Provide no published articles message. |
| Error | Preserve draft on reject or error. |
| Access | Editorial scope; audience and embargo enforced. |
| Responsive and accessibility | Readable article layout and editor keyboard controls. |

### Inbox and notification preferences

Review alerts and change trigger consent. Primary user is follower or case participant. Release MVP · [FR-M4-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-003-push-notifications).

| Requirement | Detail |
|---|---|
| Required information | In-app notification, delivery status and optional push; show relevant status and revision as applicable. |
| Fields | Event type, channels and read state. |
| Actions | Evaluate trigger and preferences, create alert, dispatch, retry recoverable failure. |
| Validation | Verify visibility at send time, consent and trigger policy. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show redraw without blocking scoring. |
| Empty | No alerts or configured endpoints. |
| Error | Explain pending, opt-out or disabled endpoint. |
| Access | Minimize lock-screen data and suppress closed audience details. |
| Responsive and accessibility | Use accessible unread labels. |

### Follow controls and subscriptions

Manage followed subjects and mute. Primary user is signed-in spectator. Release MVP · [FR-M4-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-004-follow-and-subscriptions).

| Requirement | Detail |
|---|---|
| Required information | Current follow state and permitted triggers; show relevant status and revision as applicable. |
| Fields | Subject, trigger filters and mute. |
| Actions | Select subject and triggers, confirm; allow unfollow and mute. |
| Validation | Check subject type, access and unique combination. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show pending state for attempted change. |
| Empty | No followed resources. |
| Error | Revert unsupported or unauthorized action. |
| Access | Self-service; no disclosure of private follows. |
| Responsive and accessibility | Expose toggle name, state and scope. |

### Comparison workspace

Compare eligible subjects using common filters. Primary user is spectator. Release Phase 2 · [FR-M4-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-005-player-and-team-comparison).

| Requirement | Detail |
|---|---|
| Required information | Side-by-side comparison and qualification notes; show relevant status and revision as applicable. |
| Fields | Subjects, format and period. |
| Actions | Choose subjects, period and format; compute comparable results. |
| Validation | Check type, scope and compatible cohort. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show source revisions loading. |
| Empty | Select subjects or show insufficient sample. |
| Error | Explain incompatible filters. |
| Access | Honor visibility for every requested subject. |
| Responsive and accessibility | Side-by-side desktop and stacked mobile with repeated headings. |

### Batting wagon wheel

Explore optional shot directions. Primary user is analyst. Release Phase 2 · [FR-M4-006](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-006-interactive-batting-wagon-wheel).

| Requirement | Detail |
|---|---|
| Required information | Accessible shot map and table; show relevant status and revision as applicable. |
| Fields | Batter, innings, chart selection and optional coordinates. |
| Actions | Capture optional landing sector and distance; group by batter and innings. |
| Validation | Check coordinate bounds and delivery eligibility. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show capture coverage while loading. |
| Empty | No captured coordinates. |
| Error | Explain partial-data state. |
| Access | Only appointed scorers enter annotation; inherit match visibility. |
| Responsive and accessibility | Provide accessible shot direction table. |

### Bowling pitch map

Explore recorded delivery locations. Primary user is analyst. Release Phase 2 · [FR-M4-007](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-007-bowling-pitch-map).

| Requirement | Detail |
|---|---|
| Required information | Pitch map and accessible table; show relevant status and revision as applicable. |
| Fields | Bowler, line, length and filters. |
| Actions | Capture length and line; plot by bowler and delivery. |
| Validation | Check coordinate bounds and orientation. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show sample count while loading. |
| Empty | No captured samples. |
| Error | Show partial or corrected set. |
| Access | Respect fixture visibility; scope annotations to appointed scorer. |
| Responsive and accessibility | Provide keyboard accessible data table. |

### Win estimate panel

Read a qualified prediction. Primary user is spectator. Release Future · [FR-M4-008](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-008-match-win-probability).

| Requirement | Detail |
|---|---|
| Required information | Probability and confidence or unavailability reason; show relevant status and revision as applicable. |
| Fields | Match situation and format. |
| Actions | Validate sample quality, calculate estimate, display input revision and methodology. |
| Validation | Check applicability, coverage and stable estimates. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show estimate freshness. |
| Empty | Show unsupported or insufficient evidence. |
| Error | Suppress stale estimate and show reason. |
| Access | Use approved data and disclose estimate provenance. |
| Responsive and accessibility | Text equivalent of probability. |

### Talent scout verification and discovery

Verify scouts and search eligible profiles. Primary user is verified talent scout. Release Future · [FR-M4-009](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-009-talent-scouting).

| Requirement | Detail |
|---|---|
| Required information | Eligible profiles and audit record; show relevant status and revision as applicable. |
| Fields | Credentials, scope and filter. |
| Actions | Verify scout, filter enrolled athlete cohort and display approved measures. |
| Validation | Validate verification, age rules and consent at every read. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show verification or lookup progress. |
| Empty | No opted-in profiles. |
| Error | Revoke disallowed result set. |
| Access | Participation opt-in with guardian controls where required. |
| Responsive and accessibility | Accessible search and impact of consent removal. |

### Language selector

Change English, Sinhala or Tamil UI. Primary user is scorer or spectator. Release MVP · [FR-M4-010](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-010-multilingual-experience).

| Requirement | Detail |
|---|---|
| Required information | Localized screens, dates and accessible text; show relevant status and revision as applicable. |
| Fields | Language code. |
| Actions | Choose locale and return to the invoking page. |
| Validation | Check critical message coverage and locale retention. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Keep state during language change. |
| Empty | Use reviewed default. |
| Error | Restore approved language if switch fails. |
| Access | Preserve privacy and authorization identically across locales. |
| Responsive and accessibility | Show language names in their own scripts. |

### Social sharing preview

Preview permitted scorecard summary. Primary user is spectator. Release Phase 2 · [FR-M4-011](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-011-social-scorecard-sharing).

| Requirement | Detail |
|---|---|
| Required information | Shareable link and summary graphic; show relevant status and revision as applicable. |
| Fields | Revision, selected format and audience. |
| Actions | Select scorecard revision, preview redacted summary and share. |
| Validation | Validate rights, visibility and redaction every time. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show redaction/render progress. |
| Empty | Share unavailable until permitted score exists. |
| Error | Explain revoked or private share. |
| Access | Exclude sensitive youth and private team data. |
| Responsive and accessibility | Alternative text and link action. |

### Live fan reactions and moderation

React with presets and control abuse. Primary user is spectator. Release Future · [FR-M4-012](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-012-live-fan-interaction).

| Requirement | Detail |
|---|---|
| Required information | Moderated counts and cutoff state; show relevant status and revision as applicable. |
| Fields | Reaction and moderation action. |
| Actions | Accept rate-limited preset reactions and display aggregate. |
| Validation | Validate type, rate and eligible audience. |
| Navigation | Open from a permitted resource or home entry; keep current filters and return to the origin after successful action where appropriate. |
| Loading | Show count refresh. |
| Empty | No activity or disabled controls. |
| Error | Show throttle without changing score view. |
| Access | Respect age and moderation policy. |
| Responsive and accessibility | Provide mute and reduced motion controls. |
