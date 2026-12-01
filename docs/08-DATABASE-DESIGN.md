# Conceptual data design

## Contents

- [Entity catalogue](#entity-catalogue)
- [Entity relationship diagram](#entity-relationship-diagram)
- [History and recalculation](#history-and-recalculation)


Each entity has a stable primary identifier named by its entity key followed by ID. Association entities also enforce the stated business key. Each relation is one parent per child unless optional. A parent can usually have zero to many children; account to linked player or official profile is zero to one, and a fixture has at most one current reservation. A fixture may have many historical reservation records when prior bookings are retained. Identifiers are opaque. Match, result, and competition references must belong to the same scope. All date ranges are start-inclusive and end-exclusive unless rules state otherwise.

## Entity catalogue

| Entity and primary identifier | Owner | Purpose | Attributes besides ID | Parent relationships | Validation, uniqueness and integrity |
|---|---|---|---|---|---|
| USER_ACCOUNT · USER_ACCOUNT_ID | M1 | Login and visibility | normalized contact, display name, credential reference, locale, status, privacy flags | Independent | contact unique; normalized; revoked account has no active sessions |
| ROLE · ROLE_ID | M1 | Role catalogue | name, permission set version | Independent | role code unique; scopes restricted by role |
| ROLE_GRANT · ROLE_GRANT_ID | M1 | Scoped authorization | user ID, role ID, scope type/id, validity, grantor | USER_ACCOUNT, ROLE | active user-role-scope grant unique; exactly one scope or explicit platform grant |
| AUTH_CHALLENGE · AUTH_CHALLENGE_ID | M1 | Verification and recovery | user ID, purpose, verifier digest, expiry, used time | USER_ACCOUNT | one use; expires; digest protected |
| SESSION · SESSION_ID | M1 | Active login authority | user ID, issue/expiry, revocation, credential reference | USER_ACCOUNT | expiry follows issue; revoked session inactive |
| PLAYER · PLAYER_ID | M1 | Athlete independent of account | optional account ID, public name, cricket role, age category, visibility | USER_ACCOUNT (optional) | one linked player per account; private age evidence excluded from public view |
| PLAYER_CLAIM · PLAYER_CLAIM_ID | M1 | Identity claim evidence | player/user IDs, evidence, status and reviewer | PLAYER, USER_ACCOUNT | one active claim per player/user pair; reviewer grant required |
| TEAM · TEAM_ID | M1 | Managed club or side | name, crest reference, district, active status | Independent | stable ID; name bounded; archived historical references retained |
| TEAM_MEMBERSHIP · TEAM_MEMBERSHIP_ID | M1 | Dated team roster | team/player IDs, appointment role, start/end, status | TEAM, PLAYER | prevent duplicate overlapping active pair; captaincy unique per period |
| OFFICIAL_PROFILE · OFFICIAL_PROFILE_ID | M1 | Eligibility for appointments | user ID, duty types, status, verification date | USER_ACCOUNT | one profile per user; active official required for assignment |
| MATCH_OFFICIAL · MATCH_OFFICIAL_ID | M1 | Match-scoped officiating | match/official IDs, duty, interval, status | MATCH_FIXTURE, OFFICIAL_PROFILE | accepted assignment required; enforce duty overlap policy |
| DISPUTE · DISPUTE_ID | M1 | Match case | match/claimant IDs, category, status, decision, linked audit ID | MATCH_FIXTURE, USER_ACCOUNT, SCORE_AUDIT (optional) | filing window or reviewed exception; decision reason required |
| DISPUTE_ENTRY · DISPUTE_ENTRY_ID | M1 | Evidence or case activity | case/author IDs, text or file reference, audience, time | DISPUTE, USER_ACCOUNT | append and preserve chronology; read by scope |
| PLAYER_STAT_REVISION · PLAYER_STAT_REVISION_ID | M1 | Career aggregation | player, cohort, version, source result set and totals | PLAYER | unique player/cohort/version; replace contribution from same match |
| MATCH_FIXTURE · MATCH_FIXTURE_ID | M2 | Authoritative schedule | two distinct team IDs, venue, optional tournament/stage, start/end, lifecycle status | TEAM, TEAM, VENUE (optional), TOURNAMENT (optional), TOURNAMENT_STAGE (optional) | valid interval and eligible teams; one authoritative record per fixture slot |
| VENUE_RESERVATION · VENUE_RESERVATION_ID | M2 | Exclusive fixture time | match and venue IDs, interval, state | MATCH_FIXTURE, VENUE | one active interval per exclusive resource; atomic with fixture |
| MATCH_STATE_CHANGE · MATCH_STATE_CHANGE_ID | M2 | Lifecycle history | match ID, actor, old/new status, time, reason | MATCH_FIXTURE, USER_ACCOUNT | transition valid and append-only |
| RULE_VERSION · RULE_VERSION_ID | M2 | Pinned laws and conditions | laws edition, format, ball/over and lineup limits, extras policy, rain/tie rules, effective dates | Independent | unique rule family/version; immutable after assignment |
| MATCH_SETUP · MATCH_SETUP_ID | M2 | Toss and starter snapshot | match and rule IDs, setup version, toss winner, election, starters and lock time | MATCH_FIXTURE, RULE_VERSION | unique match/version; exactly one active locked version |
| MATCH_PLAYER · MATCH_PLAYER_ID | M2 | Historical playing side | setup, team and player IDs, batting/bowling eligibility, playing role | MATCH_SETUP, TEAM, PLAYER | unique setup/player; side and participant required |
| INNINGS · INNINGS_ID | M2 | Batting turn | match ID, ordinal, kind, batting/bowling sides, quota, status | MATCH_FIXTURE, TEAM, TEAM | unique match/kind/ordinal; teams distinct; tie-break innings separate |
| SCORE_COMMAND · SCORE_COMMAND_ID | M2 | Idempotent scorer intent | match/actor IDs, command identity, expected revision, payload fingerprint, outcome | MATCH_FIXTURE, USER_ACCOUNT | unique match/command ID; payload must match on retry |
| BALL_EVENT · BALL_EVENT_ID | M2 | Immutable delivery fact | innings/command IDs, sequence, version, participants, extras and runs, ends, legality and supersession | INNINGS, SCORE_COMMAND, MATCH_PLAYER, MATCH_PLAYER, MATCH_PLAYER, BALL_EVENT (optional) | unique innings/sequence/version; one effective version at a revision |
| DISMISSAL · DISMISSAL_ID | M2 | Adjudicated wicket or exit | innings and optional ball ID, player, type, fielder references, end, bowler credit | INNINGS, BALL_EVENT (optional), MATCH_PLAYER | dismissed player eligible; record non-delivery exits separately from ball count |
| INTERRUPTION · INTERRUPTION_ID | M2 | Pause in play | match and optional innings, state/ball position, start/end, authority, cause | MATCH_FIXTURE, INNINGS (optional) | ordered intervals; valid state changes and official authority |
| TARGET_REVISION · TARGET_REVISION_ID | M2 | Authorized target/par | innings/interruption IDs, target, quota, method, approval and supporting values | INNINGS, INTERRUPTION (optional) | positive target; one applicable latest version; preserve prior values |
| RESULT_REVISION · RESULT_REVISION_ID | M2 | Provisional or verified result | match, source score revision, winner/margins, method, approvals and superseded revision | MATCH_FIXTURE, TEAM (optional), RESULT_REVISION (optional) | unique match/result version; one current official result; winner optional when appropriate |
| SCORE_AUDIT · SCORE_AUDIT_ID | M2 | Correction history | match, command, target event, prior/new revision, actor, reviewer, reason, status | MATCH_FIXTURE, SCORE_COMMAND, BALL_EVENT (optional), RESULT_REVISION (optional) | immutable decisions; distinct reviewer for finalized corrections |
| DOMAIN_EVENT · DOMAIN_EVENT_ID | M2 | Committed change for consumers | match or case source, stable event ID, cursor, type, source revision, audience scope and payload | MATCH_FIXTURE (optional), DISPUTE (optional) | unique stream/cursor and event ID; durable with authoritative commit |
| CONSUMER_CHECKPOINT · CONSUMER_CHECKPOINT_ID | M2 | Safe consumer replay | stream, consumer, cursor, outcome, processed revision | Independent | unique stream/consumer checkpoint; advance after successful processing |
| OFFLINE_SESSION · OFFLINE_SESSION_ID | M2 | Offline permission and sync context | match and official IDs, device reference, base revision, lease duration, status | MATCH_FIXTURE, MATCH_OFFICIAL | at most one active offline device per match |
| DELIVERY_ANNOTATION · DELIVERY_ANNOTATION_ID | M2 | Optional shot or pitch coordinates | ball, annotation type, orientation, position, confidence and source | BALL_EVENT | unique delivery/type/version; match visibility and coordinate bounds |
| SCORECARD_REVISION · SCORECARD_REVISION_ID | M3 | Coherent read view | match, score/result revision, innings figures, extras and fall of wickets | MATCH_FIXTURE, RESULT_REVISION (optional) | unique match/projected score revision; totals reconcile |
| TOURNAMENT · TOURNAMENT_ID | M3 | Competition identity and policy | organizer, name, season, time, visibility, points, eligibility and rules version | USER_ACCOUNT, RULE_VERSION (optional) | valid term; publication requires rules and owner |
| TOURNAMENT_STAGE · TOURNAMENT_STAGE_ID | M3 | Stage and progression | tournament, order, stage type, pairings or progression rules | TOURNAMENT | unique tournament/stage order; no cyclic predecessor dependencies |
| TOURNAMENT_GROUP · TOURNAMENT_GROUP_ID | M3 | Pool within stage | stage ID, label and ordering | TOURNAMENT_STAGE | unique label within stage |
| GROUP_ENTRY · GROUP_ENTRY_ID | M3 | Seeded group membership | group and approved registration, seed and status | TOURNAMENT_GROUP, REGISTRATION | unique group/registration; active seed unique per group |
| REGISTRATION · REGISTRATION_ID | M3 | Competition entry | tournament/team IDs, submitter, period, status, revision | TOURNAMENT, TEAM, USER_ACCOUNT | one active entry per team/division; valid deadlines |
| REGISTRATION_PLAYER · REGISTRATION_PLAYER_ID | M3 | Roster eligibility snapshot | registration/player IDs, evidence references, age category, status, source roster date | REGISTRATION, PLAYER | unique entry/player/revision; preserve eligibility changes |
| ELIGIBILITY_DECISION · ELIGIBILITY_DECISION_ID | M3 | Reviewed entry findings | registration, reviewer, verdict, reason, time and rule version | REGISTRATION, USER_ACCOUNT | append each decision; access scoped to assigned reviewers |
| STANDINGS_REVISION · STANDINGS_REVISION_ID | M3 | Competition result projection | stage/group, rule version, result contributions, points and qualification | TOURNAMENT_STAGE, TOURNAMENT_GROUP (optional) | unique scope/version; one contribution per match; deterministic tiebreak |
| VENUE · VENUE_ID | M3 | Ground and facility details | name, district, location, steward, active state, facilities | USER_ACCOUNT | verified identity and authorized steward; archive historical names |
| VENUE_AVAILABILITY · VENUE_AVAILABILITY_ID | M3 | Venue availability or closure | venue, start/end, status, reason | VENUE | valid interval; conflict precedence explicit |
| ISSUED_ARTIFACT · ISSUED_ARTIFACT_ID | M3 | Official report or certificate | result, issuer, optional player, type, verification code, status, revision | RESULT_REVISION, USER_ACCOUNT, PLAYER (optional) | verification code unique; legal supersession links retained |
| SCHOOL · SCHOOL_ID | M3 | Verified institution | name, district, verification state | Independent | institution identity unique; verify before listing |
| SCHOOL_AFFILIATION · SCHOOL_AFFILIATION_ID | M3 | School and athlete connection | school/player IDs, type, period, consent, visibility | SCHOOL, PLAYER | unique current pair/type; youth access subject to permission |
| SCHOOL_RIVALRY · SCHOOL_RIVALRY_ID | M3 | Historical Big Match relationship | two school IDs, name and fixture references | SCHOOL, SCHOOL | distinct schools; unique unordered pair/series |
| WEATHER_ADVISORY · WEATHER_ADVISORY_ID | M3 | Timed venue advisory | venue, severity, effective range, source and expiry | VENUE | source/venue/period dedupe; expired advisory inactive |
| MARKET_LISTING · MARKET_LISTING_ID | M3 | Equipment or service offer | seller, type, description, quantities and status | USER_ACCOUNT | stock cannot be negative; verify seller |
| MARKET_ORDER · MARKET_ORDER_ID | M3 | Order record | listing, purchaser, quantity, terms snapshot and state | MARKET_LISTING, USER_ACCOUNT | reserve available stock only; immutable terms after confirmation |
| PRACTICE_BOOKING · PRACTICE_BOOKING_ID | M3 | Indoor resource reservation | venue, requester, resource, interval, lease expiry, state | VENUE, USER_ACCOUNT | confirmed intervals do not overlap for a resource |
| PAYMENT_RECORD · PAYMENT_RECORD_ID | M3 | Charge and reconciliation | payer, optional order/booking, verified reference, amount, currency, state | USER_ACCOUNT, MARKET_ORDER (optional), PRACTICE_BOOKING (optional) | confirmation ref unique; one payable context or explicit approved fee |
| RANKING_REVISION · RANKING_REVISION_ID | M4 | Competition or period ranking | optional competition, cohort, metric, source revision set and ranks | TOURNAMENT (optional) | unique cohort/metric/version; stable deterministic ties |
| NEWS_ARTICLE · NEWS_ARTICLE_ID | M4 | Editorial lifecycle | author, status, publication date, visibility | USER_ACCOUNT | valid publication state and attributed author |
| ARTICLE_REVISION · ARTICLE_REVISION_ID | M4 | Historical news content | article, editor, headline, content, credits and revision | NEWS_ARTICLE, USER_ACCOUNT | unique article/version; published revision immutable |
| NOTIFICATION · NOTIFICATION_ID | M4 | Recipient-level alert | user, event, content type, revision, read state, dedupe key | USER_ACCOUNT, DOMAIN_EVENT | unique recipient/dedupe key; access checked before dispatch |
| NOTIFICATION_PREFERENCE · NOTIFICATION_PREFERENCE_ID | M4 | Consent and trigger choices | user, trigger, channel, scope, value | USER_ACCOUNT | unique user/trigger/channel/scope; auditable change |
| DELIVERY_ATTEMPT · DELIVERY_ATTEMPT_ID | M4 | Delivery outcome | notification, endpoint, attempt, state and retry time | NOTIFICATION, DELIVERY_ENDPOINT | unique notification/endpoint/attempt; terminal success prevents duplicate actuation |
| DELIVERY_ENDPOINT · DELIVERY_ENDPOINT_ID | M4 | Authorized destination | user, address reference, enrollment, disabled state | USER_ACCOUNT | unique active endpoint reference; revoke when invalid |
| FOLLOW · FOLLOW_ID | M4 | Subscription link | user, target type and ID, state, created date | USER_ACCOUNT, PLAYER (optional), TEAM (optional), MATCH_FIXTURE (optional), TOURNAMENT (optional) | unique active user/target; exactly one typed target FK |
| LOCALIZED_TEXT · LOCALIZED_TEXT_ID | M4 | Reviewed translation item | key, locale, version, review status and text | Independent | unique key/locale/version; core publication requires review |
| SHARE_ARTIFACT · SHARE_ARTIFACT_ID | M4 | Revision-aware sharable view | scorecard, creator, visibility, content reference and state | SCORECARD_REVISION, USER_ACCOUNT | honor live audience at resolution; revoke where controllable |
| PROBABILITY_ESTIMATE · PROBABILITY_ESTIMATE_ID | M4 | Forecast with provenance | match, source revision, model and validity marker, probabilities | MATCH_FIXTURE | bounded probabilities; one match/revision/method estimate |
| SCOUT_ENROLLMENT · SCOUT_ENROLLMENT_ID | M4 | Consented talent discovery | athlete, consent scope, reviewer and expiry | PLAYER, USER_ACCOUNT | only current consent visible; withdrawal effective immediately |
| FAN_REACTION · FAN_REACTION_ID | M4 | Moderated reaction | match, user or audience key, preset type, time and state | MATCH_FIXTURE, USER_ACCOUNT (optional) | rate-limited by policy and independent of score stream |

## Entity relationship diagram

```mermaid
erDiagram
  USER_ACCOUNT
  ROLE
  USER_ACCOUNT ||--o{ ROLE_GRANT : relates
  ROLE ||--o{ ROLE_GRANT : relates
  USER_ACCOUNT ||--o{ AUTH_CHALLENGE : relates
  USER_ACCOUNT ||--o{ SESSION : relates
  USER_ACCOUNT |o--o| PLAYER : relates
  PLAYER ||--o{ PLAYER_CLAIM : relates
  USER_ACCOUNT ||--o{ PLAYER_CLAIM : relates
  TEAM
  TEAM ||--o{ TEAM_MEMBERSHIP : relates
  PLAYER ||--o{ TEAM_MEMBERSHIP : relates
  USER_ACCOUNT ||--o| OFFICIAL_PROFILE : relates
  MATCH_FIXTURE ||--o{ MATCH_OFFICIAL : relates
  OFFICIAL_PROFILE ||--o{ MATCH_OFFICIAL : relates
  MATCH_FIXTURE ||--o{ DISPUTE : relates
  USER_ACCOUNT ||--o{ DISPUTE : relates
  SCORE_AUDIT |o--o{ DISPUTE : relates
  DISPUTE ||--o{ DISPUTE_ENTRY : relates
  USER_ACCOUNT ||--o{ DISPUTE_ENTRY : relates
  PLAYER ||--o{ PLAYER_STAT_REVISION : relates
  TEAM ||--o{ MATCH_FIXTURE : role_1
  TEAM ||--o{ MATCH_FIXTURE : role_2
  VENUE |o--o{ MATCH_FIXTURE : relates
  TOURNAMENT |o--o{ MATCH_FIXTURE : relates
  TOURNAMENT_STAGE |o--o{ MATCH_FIXTURE : relates
  MATCH_FIXTURE ||--o{ VENUE_RESERVATION : relates
  VENUE ||--o{ VENUE_RESERVATION : relates
  MATCH_FIXTURE ||--o{ MATCH_STATE_CHANGE : relates
  USER_ACCOUNT ||--o{ MATCH_STATE_CHANGE : relates
  RULE_VERSION
  MATCH_FIXTURE ||--o{ MATCH_SETUP : relates
  RULE_VERSION ||--o{ MATCH_SETUP : relates
  MATCH_SETUP ||--o{ MATCH_PLAYER : relates
  TEAM ||--o{ MATCH_PLAYER : relates
  PLAYER ||--o{ MATCH_PLAYER : relates
  MATCH_FIXTURE ||--o{ INNINGS : relates
  TEAM ||--o{ INNINGS : role_2
  TEAM ||--o{ INNINGS : role_3
  MATCH_FIXTURE ||--o{ SCORE_COMMAND : relates
  USER_ACCOUNT ||--o{ SCORE_COMMAND : relates
  INNINGS ||--o{ BALL_EVENT : relates
  SCORE_COMMAND ||--o{ BALL_EVENT : relates
  MATCH_PLAYER ||--o{ BALL_EVENT : role_3
  MATCH_PLAYER ||--o{ BALL_EVENT : role_4
  MATCH_PLAYER ||--o{ BALL_EVENT : role_5
  BALL_EVENT |o--o{ BALL_EVENT : relates
  INNINGS ||--o{ DISMISSAL : relates
  BALL_EVENT |o--o{ DISMISSAL : relates
  MATCH_PLAYER ||--o{ DISMISSAL : relates
  MATCH_FIXTURE ||--o{ INTERRUPTION : relates
  INNINGS |o--o{ INTERRUPTION : relates
  INNINGS ||--o{ TARGET_REVISION : relates
  INTERRUPTION |o--o{ TARGET_REVISION : relates
  MATCH_FIXTURE ||--o{ RESULT_REVISION : relates
  TEAM |o--o{ RESULT_REVISION : relates
  RESULT_REVISION |o--o{ RESULT_REVISION : relates
  MATCH_FIXTURE ||--o{ SCORE_AUDIT : relates
  SCORE_COMMAND ||--o{ SCORE_AUDIT : relates
  BALL_EVENT |o--o{ SCORE_AUDIT : relates
  RESULT_REVISION |o--o{ SCORE_AUDIT : relates
  MATCH_FIXTURE |o--o{ DOMAIN_EVENT : relates
  DISPUTE |o--o{ DOMAIN_EVENT : relates
  CONSUMER_CHECKPOINT
  MATCH_FIXTURE ||--o{ OFFLINE_SESSION : relates
  MATCH_OFFICIAL ||--o{ OFFLINE_SESSION : relates
  BALL_EVENT ||--o{ DELIVERY_ANNOTATION : relates
  MATCH_FIXTURE ||--o{ SCORECARD_REVISION : relates
  RESULT_REVISION |o--o{ SCORECARD_REVISION : relates
  USER_ACCOUNT ||--o{ TOURNAMENT : relates
  RULE_VERSION |o--o{ TOURNAMENT : relates
  TOURNAMENT ||--o{ TOURNAMENT_STAGE : relates
  TOURNAMENT_STAGE ||--o{ TOURNAMENT_GROUP : relates
  TOURNAMENT_GROUP ||--o{ GROUP_ENTRY : relates
  REGISTRATION ||--o{ GROUP_ENTRY : relates
  TOURNAMENT ||--o{ REGISTRATION : relates
  TEAM ||--o{ REGISTRATION : relates
  USER_ACCOUNT ||--o{ REGISTRATION : relates
  REGISTRATION ||--o{ REGISTRATION_PLAYER : relates
  PLAYER ||--o{ REGISTRATION_PLAYER : relates
  REGISTRATION ||--o{ ELIGIBILITY_DECISION : relates
  USER_ACCOUNT ||--o{ ELIGIBILITY_DECISION : relates
  TOURNAMENT_STAGE ||--o{ STANDINGS_REVISION : relates
  TOURNAMENT_GROUP |o--o{ STANDINGS_REVISION : relates
  USER_ACCOUNT ||--o{ VENUE : relates
  VENUE ||--o{ VENUE_AVAILABILITY : relates
  RESULT_REVISION ||--o{ ISSUED_ARTIFACT : relates
  USER_ACCOUNT ||--o{ ISSUED_ARTIFACT : relates
  PLAYER |o--o{ ISSUED_ARTIFACT : relates
  SCHOOL
  SCHOOL ||--o{ SCHOOL_AFFILIATION : relates
  PLAYER ||--o{ SCHOOL_AFFILIATION : relates
  SCHOOL ||--o{ SCHOOL_RIVALRY : role_1
  SCHOOL ||--o{ SCHOOL_RIVALRY : role_2
  VENUE ||--o{ WEATHER_ADVISORY : relates
  USER_ACCOUNT ||--o{ MARKET_LISTING : relates
  MARKET_LISTING ||--o{ MARKET_ORDER : relates
  USER_ACCOUNT ||--o{ MARKET_ORDER : relates
  VENUE ||--o{ PRACTICE_BOOKING : relates
  USER_ACCOUNT ||--o{ PRACTICE_BOOKING : relates
  USER_ACCOUNT ||--o{ PAYMENT_RECORD : relates
  MARKET_ORDER |o--o{ PAYMENT_RECORD : relates
  PRACTICE_BOOKING |o--o{ PAYMENT_RECORD : relates
  TOURNAMENT |o--o{ RANKING_REVISION : relates
  USER_ACCOUNT ||--o{ NEWS_ARTICLE : relates
  NEWS_ARTICLE ||--o{ ARTICLE_REVISION : relates
  USER_ACCOUNT ||--o{ ARTICLE_REVISION : relates
  USER_ACCOUNT ||--o{ NOTIFICATION : relates
  DOMAIN_EVENT ||--o{ NOTIFICATION : relates
  USER_ACCOUNT ||--o{ NOTIFICATION_PREFERENCE : relates
  NOTIFICATION ||--o{ DELIVERY_ATTEMPT : relates
  DELIVERY_ENDPOINT ||--o{ DELIVERY_ATTEMPT : relates
  USER_ACCOUNT ||--o{ DELIVERY_ENDPOINT : relates
  USER_ACCOUNT ||--o{ FOLLOW : relates
  PLAYER |o--o{ FOLLOW : relates
  TEAM |o--o{ FOLLOW : relates
  MATCH_FIXTURE |o--o{ FOLLOW : relates
  TOURNAMENT |o--o{ FOLLOW : relates
  LOCALIZED_TEXT
  SCORECARD_REVISION ||--o{ SHARE_ARTIFACT : relates
  USER_ACCOUNT ||--o{ SHARE_ARTIFACT : relates
  MATCH_FIXTURE ||--o{ PROBABILITY_ESTIMATE : relates
  PLAYER ||--o{ SCOUT_ENROLLMENT : relates
  USER_ACCOUNT ||--o{ SCOUT_ENROLLMENT : relates
  MATCH_FIXTURE ||--o{ FAN_REACTION : relates
  USER_ACCOUNT |o--o{ FAN_REACTION : relates
```

### Historical provenance and scope references

| Reference | Cardinality and integrity |
|---|---|
| Result verification and corrections | Each verification or approval cites one authorized USER_ACCOUNT and the effective MATCH_OFFICIAL appointment when required; an account can perform many actions |
| Scorecard and career contributions | Each materialized scorecard cites one match score revision and optional official result. Each career revision has zero or more source RESULT_REVISION references, with one per contributing match; one result may feed several players and cohorts. |
| Standings and ranking provenance | A standings or ranking revision cites zero or more official results with one revision per contributing match. Rankings also cite the metric and eligibility revisions used to form their cohort. |
| Stage dependencies and school match links | A knockout slot cites its predecessor fixture, seed or approved decision. A predecessor can feed multiple later slots only under stage rules. A school rivalry groups zero or more fixtures; fixture-to-rivalry linkage is optional. |
| Dismissal fielders | A dismissal has zero or more eligible credited MATCH_PLAYER references with a fielding role. One player may be credited in many dismissals. |
| Scoped grants, follows and preferences | Each scoped grant and follow identifies exactly one valid resource of its declared type. Preferences may apply globally or to one valid subject. Scope revocation invalidates future authorization without deleting audit history. |

Repeated parent relationships represent distinct participant roles: fixture teams, innings sides, delivery striker/non-striker/bowler and rival schools. Fielder links in the dismissal attributes may contain multiple eligible match players, each with a recorded role. Role grants and notification preference contexts use typed references, validated to the resource type and existence. Publication records support typed match/case events and authorized audiences. Ranking, career and standings projections retain provenance for every contributing match revision.

## History and recalculation

Historical lineups, eligibility, rules, published results and decision history survive archive operations. An amendment adds a replacement fact, reason and approving authority. Rebuild the effective ledger from the previous checkpoint and revalidate every later dependent event; commit only a coherent corrected revision. This produces replacement contributions keyed by match and result revision. M1 recomputes affected career cohorts and M3 recomputes scorecards and standings. M4 waits for the required metric/cohort sources before publishing the corresponding rankings and sends necessary correction alerts. Rebuild from official facts after restoring data and compare totals, provenance and checkpoints before reopening writes. Preserve source records separately from user-visible personal fields subject to approved retention and redaction policies.

Related [architecture](07-SYSTEM-ARCHITECTURE.md), [scoring](11-CRICKET-SCORING-BUSINESS-LOGIC.md) and [consistency tests](15-TESTING-REQUIREMENTS.md).
