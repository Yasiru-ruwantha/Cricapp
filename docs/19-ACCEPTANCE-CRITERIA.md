# Acceptance criteria

## MVP release gates

| Gate | Evidence needed | Sign-off owner |
|---|---|---|
| AC-01 Identity and scope | T-01, T-02, T-10 and T-15 pass, including consent and independent approval | M1 |
| AC-02 Cricket rules and offline authority | T-03, T-05, T-06, T-07 and T-09 pass on approved variants and test fixtures | M2 and a cricket official |
| AC-03 Competition operations | T-02, T-04 and T-08 pass, and a full tournament moves through registration to verified final | M3 |
| AC-04 Consistent derived views | T-08 and T-14 pass; demonstrate coherent scorecards, statistics, standings and ranks at the corrected revision | M1, M2, M3 and M4 |
| AC-05 Fan controls and language | In-scope T-10, T-12 and T-13 checks pass and core screens are reviewed in all three languages | M4 and screen owners |
| AC-06 Operations | T-11 passes against approved load and recovery targets; capture scored match and replay evidence | All |
| AC-07 Traceability | Each MVP contract has a dated pass with supporting evidence and release owner approval | All |

## MVP component acceptance

| ID | Requirement | Observable acceptance |
|---|---|---|
| AC-M1-001 | [FR-M1-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-001-authentication-and-profile-management) | An expired challenge gives no session; a revoked session cannot edit a profile |
| AC-M1-002 | [FR-M1-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-002-cricket-team-management) | Removing a player from today's roster leaves yesterday's match lineup intact |
| AC-M1-003 | [FR-M1-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-003-player-profiles-and-career-statistics) | An approved correction replaces prior contributions exactly once |
| AC-M1-004 | [FR-M1-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-004-match-officials-management) | Replacing an official removes the old official's powers on the next write |
| AC-M1-005 | [FR-M1-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m1-005-administration-and-dispute-management) | A decision directing a correction references the resulting official revision |
| AC-M2-001 | [FR-M2-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-001-match-management-and-scheduling) | Two overlapping bookings for one exclusive venue cannot both succeed |
| AC-M2-002 | [FR-M2-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-002-ball-by-ball-live-scoring) | A no-ball with four off the bat adds five with no legal ball consumed |
| AC-M2-003 | [FR-M2-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-003-live-score-distribution) | Disconnect across three events and recover each once or obtain latest snapshot |
| AC-M2-004 | [FR-M2-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-004-pre-match-rules-and-lineups) | A player absent from both locked lineups cannot be selected as bowler |
| AC-M2-005 | [FR-M2-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-005-correction-and-match-audit) | Correct an official result and converge scorecard, stats, standings and rankings to the same source revision |
| AC-M2-006 | [FR-M2-006](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-006-offline-scoring-and-synchronization) | After restart, ten queued balls replay exactly once or stop at first conflict |
| AC-M3-001 | [FR-M3-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-001-comprehensive-match-scorecards) | Batting runs plus extras equal total; scorecard converges after correction |
| AC-M3-002 | [FR-M3-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-002-tournament-management-and-standings) | Duplicate official event does not double points; replacing result reverses old points |
| AC-M3-003 | [FR-M3-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-003-tournament-registration-and-eligibility) | A player in two teams in an exclusive division is flagged before approval |
| AC-M3-004 | [FR-M3-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-004-ground-and-venue-management) | A closed time period cannot be used by a new fixture |
| AC-M3-011 | [FR-M3-011](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-011-match-and-competition-discovery) | Private fixtures never appear in public result counts or rows |
| AC-M4-001 | [FR-M4-001](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-001-player-analytics-and-leaderboards) | After replay, rankings apply the corrected contribution once |
| AC-M4-003 | [FR-M4-003](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-003-push-notifications) | Retries for the same recipient and event produce one visible message |
| AC-M4-004 | [FR-M4-004](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-004-follow-and-subscriptions) | Unfollow prevents future optional sends after preference is checked |
| AC-M4-010 | [FR-M4-010](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-010-multilingual-experience) | All MVP journeys can complete in each language including scoring errors |

## Phase 2 component acceptance

| ID | Requirement | Observable acceptance |
|---|---|---|
| AC-M2-007 | [FR-M2-007](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-007-advanced-custom-and-softball-rules) | A disallowed combination cannot be assigned to a fixture |
| AC-M2-008 | [FR-M2-008](03-FUNCTIONAL-REQUIREMENTS.md#fr-m2-008-rain-interrupted-match-calculator) | A known official example yields its approved target |
| AC-M3-005 | [FR-M3-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-005-match-reports-and-certificates) | A corrected match marks old certificate superseded |
| AC-M3-006 | [FR-M3-006](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-006-school-cricket-and-big-match-hub) | Private affiliation stays unavailable in public history |
| AC-M3-007 | [FR-M3-007](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-007-weather-alerts) | Expired advisory cannot appear as current |
| AC-M4-002 | [FR-M4-002](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-002-integrated-cricket-news) | An unauthorized editor cannot publish another scope's draft |
| AC-M4-005 | [FR-M4-005](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-005-player-and-team-comparison) | Mixed format comparison requires explicit common filter |
| AC-M4-006 | [FR-M4-006](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-006-interactive-batting-wagon-wheel) | No-data delivery changes score without inventing a plotted shot |
| AC-M4-007 | [FR-M4-007](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-007-bowling-pitch-map) | Mirrored handedness filters retain correctly normalized locations |
| AC-M4-011 | [FR-M4-011](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-011-social-scorecard-sharing) | A private match cannot produce a public artifact |

## Future component acceptance

| ID | Requirement | Observable acceptance |
|---|---|---|
| AC-M3-008 | [FR-M3-008](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-008-equipment-marketplace-and-service-gigs) | Concurrent order attempts cannot oversell stock |
| AC-M3-009 | [FR-M3-009](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-009-indoor-net-booking) | Two contenders for one slot cannot both confirm |
| AC-M3-010 | [FR-M3-010](03-FUNCTIONAL-REQUIREMENTS.md#fr-m3-010-payment-and-billing) | Duplicate confirmation creates one receipt |
| AC-M4-008 | [FR-M4-008](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-008-match-win-probability) | Out-of-scope format returns a clear unavailability state |
| AC-M4-009 | [FR-M4-009](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-009-talent-scouting) | Withdrawn athlete disappears from search for verified scouts |
| AC-M4-012 | [FR-M4-012](03-FUNCTIONAL-REQUIREMENTS.md#fr-m4-012-live-fan-interaction) | Throttling reactions has no impact on scoring |

Defects blocking core scoring, permissions, published results or data reconciliation block release. Nonblocking defects require an owner and accepted disposition. Record reviewed scope, result revisions and approvals in the [traceability register](20-REQUIREMENTS-TRACEABILITY.md). All scenario IDs are defined in [testing](15-TESTING-REQUIREMENTS.md).
