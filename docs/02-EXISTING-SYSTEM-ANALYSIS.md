# Existing system analysis

## Contents

- [Source evidence](#source-evidence)
- [Overlap and gaps](#overlap-and-gaps)
- [Ownership reconciliation](#ownership-reconciliation)
- [Risks and open questions](#risks-and-open-questions)


## Source evidence

A is *Cricket_App_Project_Documentation.pdf* (four pages). B is *Untitled document (1).pdf*, titled *Project Specification Document: Sri Lankan Grassroots Cricket App* (three pages). Evidence codes refer to the stated requirements in those reports. Implementation status is unverified.

| Evidence | Location | Existing functional intent |
|---|---|---|
| A1–A3 | A pp. 1–2, features 1–3 | Registration, login, recovery and roles; team logos, squads and captains; career batting and bowling totals |
| A4–A6 | A p. 2, features 4–6 | Fixtures, venues, custom overs, basic ball inputs and live spectator distribution |
| A7–A8 | A pp. 2–3, features 7–8 | Batting and bowling scorecards; stages, fixtures, points and net run rate |
| A9–A11 | A p. 3, features 9–11 | News, previews and awards; start/wicket/milestone/result alerts; performance rankings |
| A-schema | A p. 4 | Users, teams, players, matches, ball events and tournaments |
| B1 | B p. 1, section 1 | Scorer, extras, wagon wheel and live scores; softball variants and target calculator |
| B2 | B p. 2, section 2 | Round-robin and knockout; player history; school/alumni hub; district scouting |
| B3 | B pp. 2–3, section 3 | Local payment options and billing; indoor booking and weather; marketplace and service gigs |
| B4 | B p. 3, section 4 | English/Sinhala/Tamil and audio/slang; shareable graphics; fan reactions and soundboard |

## Overlap and gaps

| Finding | Evidence | Proposed resolution |
|---|---|---|
| Duplicate score input and broadcast | A5–A6/B1 | One authoritative ledger and distribution contract |
| Duplicate performance aggregation | A3/A11/B2 | M1 owns career facts; M4 owns contextual ranking and comparison |
| Overlapping fixture and tournament responsibilities | A4/A8/B2 | M3 manages pairings and progression; M2 creates authoritative fixtures |
| Editorial awards and official issuance overlap | A9 and baseline | M3 issues revision-bound documents; M4 owns editorial coverage |
| Scoring rules incomplete | A5/B1 | Capture umpire calls, dismissal detail, legal-ball count, batter ends, innings state and authorized rollback |
| Permission scope incomplete | A1/B2 | Add appointments, scoped grants, independent review and school visibility |
| Eligibility and reservations incomplete | A4/A8/B2/B3 | Add registration evidence, roster cutoffs, points policy, venue closure and conflict handling |
| Missing score lifecycle entities | A-schema | Add innings, rule and lineup snapshots, score commands, audit, result revisions and consumer checkpoints |
| Missing historical membership | A-schema | Use dated many-to-many membership; link account and player identity separately |
| Operational gaps | A6/A10/B1 | Define reconnect, offline authority, opt-in alerts, correction recovery and downstream consistency |
| Independent user journeys missing | Both | Add match discovery, official appointments and dispute intake |

## Ownership reconciliation

A lists features with limited ownership boundaries. B assigns scoring to M1, tournaments and player history to M2, commerce and logistics to M3, and localization and engagement to M4. The requested baseline gives M2 the match engine, M1 career statistics, M3 tournaments and M4 rankings.

Recommend retaining those four ownership areas. Give offline scoring to M2, with M1 supporting permission and revocation cases and M3 providing verified-result integration cases. Give M3 discovery, and give M4 localization coordination while each member supplies their module's strings. Stage news, certificates and comparisons after the MVP. M2 publishes official revisions and M4 owns subscriber-facing correction notices. See [dependencies](14-MODULE-DEPENDENCIES.md).

### Workload by delivery risk

| Member | Complexity and dependency load | Recommended sequencing |
|---|---|---|
| M1 | High. Grant and privacy policy unblock everyone. Resolving disputes and replacing career contributions adds coordination and consistency work after scoring. | Deliver identity, rosters and appointments first. Agree correction and statistics examples with M2 early. |
| M2 | Very high. Score validation, revisions, conflict handling, replay and offline synchronization have the largest state space and determine the critical path. | Protect the core ledger and offline work. M1 helps verify delegated scorer access and M3 helps verify downstream correction cases. Defer rule variants and the rain calculator. |
| M3 | High. Eligibility, reservations and scheduling cross member boundaries. Knockout progression must account for corrections to played branches. | Build venue and entry modules in parallel with fixture setup. Build scorecards and competition tests against sample match facts. |
| M4 | High. Push consent, delivery retries and rankings depend on several event producers. Trilingual acceptance requires contributions from all screen owners. | Agree trigger and terminology contracts early. Stage news and comparisons after the MVP. |

## Risks and open questions

| Risk | Consequence | Proposed control | Owner |
|---|---|---|---|
| Concurrent or offline scorers | Forked revisions | Versioned writes, match-scoped authority and explicit reconciliation | M2 |
| Misread local rule or stale laws edition | Invalid result | Pinned rule versions and umpire-reviewed scoring cases | M2 |
| Corrected winner after next knockout match begins | Invalid bracket | Hold automated progress, refer to organizer review and preserve played history | M3 |
| Private player information leaks | Youth safety and trust impact | Restricted defaults and redaction in every channel | M1 |
| Weak connectivity or peak viewers | Stale scores or disrupted scoring | Offline queue, recovery snapshots and divided read/write workload | M2 |
| Translation or rain calculation unverified | Misleading instructions or targets | Language review and versioned competition-approved methods | M4/M2 |
| Limited delivery capacity | MVP slips | Core contracts first, defer commercial and analytical extensions | All |

Open approvals include supported laws and formats, dispute filing and retention, offline handover, visibility defaults, age and guardian policy, competition points and rain methods, language review and pilot workload. Track them in the [roadmap](17-DEVELOPMENT-ROADMAP.md).
