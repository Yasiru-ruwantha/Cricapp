# Member 3

Own competition structures, registered squads, venue metadata, scorecards and discovery.

## Contents

- [Delivery responsibilities](#delivery-responsibilities)
- [Implementation tasks](#implementation-tasks)
- [Component contracts](#component-contracts)
- [Definition of done](#definition-of-done)


## Delivery responsibilities

| Area | Contract |
|---|---|
| Frontend | Build tournament, venue, entry, standings, scorecard and browse screens. |
| Backend | Evaluate eligibility, apply competitive outcomes and maintain revisioned scorecard and standings views. |
| Data | Maintain owned entities and verify revision boundaries in [entity design](../08-DATABASE-DESIGN.md). |
| APIs | Verify operation inputs, outputs and negative scenarios in [API requirements](../09-API-REQUIREMENTS.md). |
| Handoffs | M2 owns fixture reservations and the authoritative match record. M1 owns player identities. M3 owns advancement. |
| Estimated workload | High. Develop venue, entry and scorecard slices in parallel against approved samples. |

## Implementation tasks

- [ ] FR-M3-001 · MVP. Deliver scorecard tabs and delivery timeline with innings tables, dismissals, extras and fall of wickets. Test extras, maidens, abandoned and corrections.
- [ ] FR-M3-002 · MVP. Deliver tournament editor, bracket, points table with fixture plan, bracket and points table. Test round-robin, tiebreak, knockout dependency and nrr.
- [ ] FR-M3-003 · MVP. Deliver entry form, eligibility review and entry status with decision, findings and approved entry. Test deadline boundary, capacity race and cut-off amendment.
- [ ] FR-M3-004 · MVP. Deliver ground directory, venue editor and availability with ground directory and availability. Test closure, search and archived venue history.
- [ ] FR-M3-005 · Phase 2. Deliver report preview, certificate issue and verification with report or certificate and verification record. Test repeat issue, revoked verification and missing result.
- [ ] FR-M3-006 · Phase 2. Deliver school directory and rivalry hub with school portal and rivalry records. Test alumni visibility, duplicate schools and corrected history.
- [ ] FR-M3-007 · Phase 2. Deliver fixture weather card and alert preferences with advisory and recipient trigger. Test stale source, wrong region and repeat warning.
- [ ] FR-M3-008 · Future. Deliver market browser, vendor editor and ordering with catalog, order and dispute trail. Test inventory race, refund and seller verification.
- [ ] FR-M3-009 · Future. Deliver net availability and reservation detail with reservation and confirmation. Test overlap, expiry and simultaneous cancellation.
- [ ] FR-M3-010 · Future. Deliver checkout, receipt and reconciliation queue with payment record, receipt, refund status. Test partial failure, mismatched amount and duplicate refund.
- [ ] FR-M3-011 · MVP. Deliver home, discovery filters and results with paginated fixtures, venues and competitions. Test filter boundaries, restricted records and reschedule.

## Component contracts

### FR-M3-001 Comprehensive match scorecards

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
| Dependencies | [FR-M2-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring), [FR-M2-005](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit) |
| Security | Honor fixture and youth-player visibility rules |

- **Description and main workflow.** The system shall support these actions. Read official or live snapshot and render batting, bowling, extras and wickets.
- **Alternative workflow.** Show unstarted, interrupted or pending revision status.
- **Business rules.** Use scoring facts; totals reconcile; super-over figures separate.
- **Validation.** The system shall apply these checks. Verify permitted view and reconciliation invariants.
- **Exception handling.** Keep prior coherent view with stale indicator when rebuild fails.
- **Backend responsibility.** Project scoring data and expose revisioned views.
- **Acceptance.** Batting runs plus extras equal total; scorecard converges after correction.
- **Testing.** Extras, maidens, abandoned and corrections.

### FR-M3-002 Tournament management and standings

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
| Dependencies | [FR-M2-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-001-match-management-and-scheduling), [FR-M2-005](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit), [FR-M3-003](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-003-tournament-registration-and-eligibility) |
| Security | Only assigned organizer manages structure; approved results feed standings |

- **Description and main workflow.** The system shall support these actions. Create groups/knockouts, seed and generate fixtures, then apply official results.
- **Alternative workflow.** Hold unresolved dependencies for review after a correction.
- **Business rules.** Version points, tie-breakers and eligibility policy; consumed result contributions are replaceable.
- **Validation.** The system shall apply these checks. Reject conflicting seeds and invalid progression.
- **Exception handling.** Freeze disputed downstream advancement; recompute affected rows.
- **Backend responsibility.** Own competition progression and result-to-points interpretation.
- **Acceptance.** Duplicate official event does not double points; replacing result reverses old points.
- **Testing.** Round-robin, tiebreak, knockout dependency and NRR.

### FR-M3-003 Tournament registration and eligibility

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
| Dependencies | [FR-M1-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-002-cricket-team-management), [FR-M1-003](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics), [FR-M3-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-002-tournament-management-and-standings) |
| Security | Evidence accessible to team and eligible reviewers only |

- **Description and main workflow.** The system shall support these actions. Submit entry, check constraints, review evidence and approve or reject.
- **Alternative workflow.** Request changes, withdraw, waitlist at capacity, or allow a recorded exception.
- **Business rules.** Prevent duplicate active entry; freeze eligibility roster at configured cutoff.
- **Validation.** The system shall apply these checks. Check dates, division, duplicate players and required evidence.
- **Exception handling.** Return actionable violations or review conflict.
- **Backend responsibility.** Evaluate rules, retain evidence and prevent duplicate admissions.
- **Acceptance.** A player in two teams in an exclusive division is flagged before approval.
- **Testing.** Deadline boundary, capacity race and cut-off amendment.

### FR-M3-004 Ground and venue management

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
| Dependencies | [FR-M1-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management) |
| Security | Public venue information excludes private contact details |

- **Description and main workflow.** The system shall support these actions. Create venue with facilities and availability; mark inactive when unavailable.
- **Alternative workflow.** Handle closure and list affected fixtures for organizer action.
- **Business rules.** Preserve historical labels; exclusive reservation is owned by fixture scheduling.
- **Validation.** The system shall apply these checks. Check venue identity, interval and edit ownership.
- **Exception handling.** Show affected reservations and prevent silent cancellations.
- **Backend responsibility.** Own venue metadata and availability checks.
- **Acceptance.** A closed time period cannot be used by a new fixture.
- **Testing.** Closure, search and archived venue history.

### FR-M3-005 Match reports and certificates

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
| Dependencies | [FR-M3-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-001-comprehensive-match-scorecards), [FR-M2-005](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit) |
| Security | Control recipient data and issuance scope |

- **Description and main workflow.** The system shall support these actions. Select official revision, generate preview and publish or issue.
- **Alternative workflow.** Supersede document after correction; revoke award with reason.
- **Business rules.** Editable editorial copy is distinct from official data; identifiers remain verifiable.
- **Validation.** The system shall apply these checks. Check result, recipient and issuing authority.
- **Exception handling.** Allow retry without duplicate issue; show superseded version.
- **Backend responsibility.** Generate revision-bound artifacts and track revocation.
- **Acceptance.** A corrected match marks old certificate superseded.
- **Testing.** Repeat issue, revoked verification and missing result.

### FR-M3-006 School cricket and Big Match hub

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
| Dependencies | [FR-M1-003](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics), [FR-M3-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-002-tournament-management-and-standings) |
| Security | Private affiliations require explicit authorized access |

- **Description and main workflow.** The system shall support these actions. Verify affiliations, group fixtures and publish historical summaries.
- **Alternative workflow.** Disputed affiliations go to review.
- **Business rules.** Separate school identity from team season and restrict minor and alumni affiliation data.
- **Validation.** The system shall apply these checks. Check institutional verification and publication consent.
- **Exception handling.** Withhold disputed records while retained internally.
- **Backend responsibility.** Maintain institution and rivalry associations.
- **Acceptance.** Private affiliation stays unavailable in public history.
- **Testing.** Alumni visibility, duplicate schools and corrected history.

### FR-M3-007 Weather alerts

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
| Dependencies | [FR-M3-004](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-004-ground-and-venue-management), [FR-M4-003](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-003-push-notifications) |
| Security | Minimize external location exposure and restrict private fixtures |

- **Description and main workflow.** The system shall support these actions. Associate advisory with venue/time and alert eligible users.
- **Alternative workflow.** Mark stale or unavailable; official decides status.
- **Business rules.** Forecasts have timestamp and expiry and cannot alter results.
- **Validation.** The system shall apply these checks. Check locality, validity interval and duplicate warnings.
- **Exception handling.** Expire outdated advisory and surface uncertainty.
- **Backend responsibility.** Resolve fixture reach and advisory expiry.
- **Acceptance.** Expired advisory cannot appear as current.
- **Testing.** Stale source, wrong region and repeat warning.

### FR-M3-008 Equipment marketplace and service gigs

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
| Dependencies | [FR-M1-005](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-005-administration-and-dispute-management), [FR-M3-010](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-010-payment-and-billing) |
| Security | Separate commercial permissions and restrict youth participation |

- **Description and main workflow.** The system shall support these actions. Publish moderated listing, place order and resolve disputes.
- **Alternative workflow.** Withdraw listing, cancel or refund per business terms.
- **Business rules.** Commercial scope requires separate approval and consumer processes.
- **Validation.** The system shall apply these checks. Validate seller, inventory and item eligibility.
- **Exception handling.** Safe retries and explicit cancelled or failed states.
- **Backend responsibility.** Own catalog, orders and operational moderation.
- **Acceptance.** Concurrent order attempts cannot oversell stock.
- **Testing.** Inventory race, refund and seller verification.

### FR-M3-009 Indoor net booking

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
| Dependencies | [FR-M3-004](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-004-ground-and-venue-management) |
| Security | Only requester and venue operator see booking details |

- **Description and main workflow.** The system shall support these actions. Search availability, hold slot, confirm and release or cancel.
- **Alternative workflow.** Expired hold returns availability; overlapping request loses safely.
- **Business rules.** Exclusive slots and dated cancellation terms; practice inventory separate from fixture reservations.
- **Validation.** The system shall apply these checks. Validate interval, hold expiry and cancellation rules.
- **Exception handling.** Expire failed or abandoned holds.
- **Backend responsibility.** Own slot inventory and contention rules.
- **Acceptance.** Two contenders for one slot cannot both confirm.
- **Testing.** Overlap, expiry and simultaneous cancellation.

### FR-M3-010 Payment and billing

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
| Dependencies | [FR-M1-005](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-005-administration-and-dispute-management) |
| Security | Minimize sensitive payment data and separate approval duties |

- **Description and main workflow.** The system shall support these actions. Initiate payment, verify outcome, reconcile and issue receipt; support reversals.
- **Alternative workflow.** Business cancellation or failed confirmation routes to review.
- **Business rules.** Confirm from verified authoritative payment event; keep payment and order outcomes distinct.
- **Validation.** The system shall apply these checks. Validate amount, idempotency and status transitions.
- **Exception handling.** Handle late or duplicate confirmations and manual reconciliation.
- **Backend responsibility.** Maintain invoice and payment status and reconciliation.
- **Acceptance.** Duplicate confirmation creates one receipt.
- **Testing.** Partial failure, mismatched amount and duplicate refund.

### FR-M3-011 Match and competition discovery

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
| Dependencies | [FR-M2-001](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-001-match-management-and-scheduling), [FR-M3-002](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-002-tournament-management-and-standings), [FR-M3-004](../03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-004-ground-and-venue-management) |
| Security | Filter access before display and result counts |

- **Description and main workflow.** The system shall support these actions. Search names, filter district, date or format, then open selected object.
- **Alternative workflow.** Show no results and clearable filters; reflect withdrawn fixtures.
- **Business rules.** Search inherits source visibility and public naming policy.
- **Validation.** The system shall apply these checks. Check filter bounds, audience and stable ordering.
- **Exception handling.** Use retry and keep previous filters on failure.
- **Backend responsibility.** Query permitted source views and activate stable sorting.
- **Acceptance.** Private fixtures never appear in public result counts or rows.
- **Testing.** Filter boundaries, restricted records and reschedule.



## Definition of done

- [ ] Demonstrate workflows and negative cases from each committed contract.
- [ ] Verify scoped access, input validation, retry behavior and applicable revision updates.
- [ ] Pass loading, empty, error, accessibility and supported language states.
- [ ] Verify dependencies with the producing and consuming members and record evidence in the [traceability register](../20-REQUIREMENTS-TRACEABILITY.md).
