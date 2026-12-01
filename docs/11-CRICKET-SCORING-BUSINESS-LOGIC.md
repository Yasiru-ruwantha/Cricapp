# Cricket scoring business logic

## Contents

- [Rules baseline](#rules-baseline)
- [Match setup and lifecycle](#match-setup-and-lifecycle)
- [Delivery scoring](#delivery-scoring)
- [Dismissals and ends](#dismissals-and-ends)
- [Rates and statistics](#rates-and-statistics)
- [Results and interruptions](#results-and-interruptions)
- [Corrections and examples](#corrections-and-examples)


## Rules baseline

Pin the approved MCC laws edition and competition conditions with the match setup. Use umpire calls as scoring inputs. Rules may vary by season and local competition. Verify supported interpretations with a cricket official before release. This baseline covers one innings per side and separately modeled tie-break innings. [MCC Laws of Cricket](https://lawsofcricket.lords.org/) · [ICC playing conditions](https://www.icc-cricket.com/about/cricket/rules-and-regulations/playing-conditions).

| Category | Application behavior |
|---|---|
| Standard laws | Use legal-ball counting, run categories, dismissals, ends and match outcome principles from the pinned edition |
| Competition policy | Overs, lineup size, bowler caps, free hit, eligibility, minimum overs, standings points, tie-break and official rain method are versioned settings |
| Advanced variants | Phase 2 covers vetted softball variations and calculator methods. MVP accepts approved custom overs, bowling limits and official revised targets. |
| Outside baseline | Multi-day declarations/follow-on, arbitrary local equations, and scoring variations without a defined adjudication contract |

## Match setup and lifecycle

1. Schedule two distinct teams, time, permitted venue (or authorized pending venue) and rules. Validate eligible competition entries and booking conflicts.
2. Appoint scorer and umpire, register two lineups, and record captain and keeper assignments where policy requires. Default playing XI is 11 when the applicable format specifies it. Check unique eligible players and side sizes against the rules snapshot.
3. Record toss winner and decision to bat or field. Derive batting order; explicitly select eligible opening striker, non-striker and bowler. Lock setup before first innings. After start, substitutions and rule changes require an approved policy transition and audit.
4. Track first-innings play, interval and chase. States include scheduled, setup, live, suspended, innings interval, pending verification, final, cancelled and abandoned. Record time and authority at each transition.
5. Conclude innings on target reached, quota exhausted, last eligible batting pair unavailable or an official ending decision. The innings state resets striker/bowler selections between innings and retains the first innings unchanged. Finalization verifies score reconciliation, unresolved amendments and official result approval.

## Delivery scoring

Receive match/innings, command ID, expected revision, participants, legality, run categories, physical completed runs and adjudicated ends, dismissal details, boundary type, and optional official call. Use different concepts for delivery attempt, counted legal ball and batter balls faced. A dead ball may count or be void under the applicable law and umpire ruling. Penalties, retirement and some non-striker dismissals can occur without a counted delivery. Preserve their sequence and link to the innings.

| Event | Batting-side attribution | Ball and bowling effect |
|---|---|---|
| Ordinary legal ball | Bat runs to striker; four/six marked only for official bat boundaries | One legal ball; bowler concedes bat runs; dot if zero team runs |
| Wide | Mandatory wide penalty and applicable additional runs to wides | No legal ball or ball faced; all wides charged to bowler |
| No-ball with bat runs | No-ball penalty plus bat runs | No legal ball; charge bowler both; count ball faced when applicable under scorer convention |
| No-ball with byes or leg-byes | No-ball penalty plus approved bye/leg-bye runs | No legal ball; charge bowler the no-ball penalty; attribute extras separately |
| Byes / leg-byes | Award byes or approved leg-byes separately from batter runs | Legal when delivery otherwise valid; excluded from bowler runs |
| Penalty / overthrow / short runs | Record umpire-awarded runs, recipient, category and applicable ends | Inherit ball validity; penalties separate from physically completed runs |

A no-ball overrides a wide. Leg-byes require the applicable umpire judgment on attempting a stroke or avoiding injury. For short runs, overthrows and boundary allowances, store the official allocation and ends. Validate totals from run categories, bowler charge and legal-ball increment. Display over notation as quotient and remainder, e.g., 7.2 for 44 legal balls with six per over. Complete the over when its legal quota is reached, unless the official rules require an adjudicated count exception. Request the next eligible bowler and enforce overs caps and consecutive-over restrictions, including partial-over change on incapacity where permitted.

## Dismissals and ends

| Type | Eligibility and attribution |
|---|---|
| Bowled, caught, LBW, stumped, hit wicket | Bowler wicket under valid conditions. A wide may permit stumped or hit wicket. A no-ball excludes these. |
| Run out | No bowler wicket. Capture batter, end, credited fielders and completed runs; apply no-ball stumping-like exception and exact applicable law. Can involve non-striker. |
| Obstructing the field, hit ball twice, timed out | No bowler wicket. Apply exact law and official ruling. No-ball may permit obstructing, hit ball twice or run out. Wide may permit obstruction or run out. Timed out is handled between deliveries. |
| Retired hurt or retired out | Treat required replacement and innings availability separately. Retired hurt is not a dismissal for average. Officially retired out counts as a dismissal without bowler credit. Apply authorized return rules. |
| Free hit | Apply only when configured by competition; track whether an invalid next delivery carries the free hit forward and use the configured allowed dismissal set. |

Resolve batter ends from physical crossings, official awards and dismissal law. For ordinary completed runs, odd changes ends and even preserves them. Automatic wide/no-ball penalty does not swap ends. Apply the end-of-over change after resolving delivery ends. For a caught dismissal, put the incoming batter at the striker's end before any end-of-over swap. Apply the pinned laws for a run-out and resolve the surviving player and next striker explicitly. Prompt for incoming batter from available lineup, and prevent a dismissed batter from returning without a valid recorded exception. [MCC Laws of Cricket](https://lawsofcricket.lords.org/) · [MCC on the incoming batter after a catch](https://www.lords.org/lords/news-stories/mcc-announces-new-code-of-laws-from-1-october-2022).

## Rates and statistics

Use exact values for comparisons, then round for display per metric policy. Undefined denominators display an em dash with explanatory text.

| Metric | Formula |
|---|---|
| Batting average | Runs / dismissals; not-outs excluded from denominator |
| Batting strike rate | 100 × runs / balls faced under the approved scoring convention |
| Bowling average | Runs conceded / credited bowler wickets |
| Bowling economy | Runs conceded × balls per over / legal balls bowled |
| Current run rate | Team runs × balls per over / legal balls faced by team |
| Required run rate | Remaining runs to win × balls per over / legal balls remaining; mark target reached or chase closed explicitly |
| Net run rate | Total runs for / eligible equivalent overs faced minus total runs against / eligible equivalent overs bowled; use competition result inclusion, quota and rain policy |
| Maidens | Count complete qualifying overs with zero bowler-conceded runs under the rules profile; byes alone may still leave a maiden |

For an ICC-style NRR policy, use a team's full allocated quota when all out early and actual legal balls faced for an ordinary successful chase. Apply the competition's method for adjusted results and exclusions for no result; exclude tie-break innings when rules so provide. Accumulate exact denominators across qualifying matches and keep formats/cohorts separately scoped. [ICC results and net run rate](https://www.icc-cricket.com/news/mens-odi-match-clause-16-the-result) · [ICC playing conditions](https://www.icc-cricket.com/about/cricket/rules-and-regulations/playing-conditions).

## Results and interruptions

Ordinary target is first-innings total plus one. The chasing side wins once credited runs reach target subject to the end-of-match scoring laws. If the innings ends below par, the first side wins by the run difference; if totals equal and no further ordinary play is possible, record tie. A chase win margin is reported by wickets available under the rules when applicable. Record outcome, margin, condition and approval. A tie is distinct from a no result, abandoned match, cancellation, or officially awarded result.

If a Super Over is enabled, require approved start eligibility, lineup/order, quota, wicket threshold and repeat or fallback policy. Keep tie-break innings separate from main innings and career stats per rules. If tied again or the tie-break is unavailable, use the pinned fallback, including an organizer decision when rule-governed progression requires it.

On interruption, record suspension point, lost playing time, remaining quotas, applicable minimum and authorized official. Before resumption or adjudication, pin any revised target, applicable par score, method, approved source evidence, quota and approver. Store target-to-win and par-at-stop separately. On a qualifying interruption at the end of play, compare the chasing total to official par at the stopped position; above is a chase win, equal is a tie and below is a first-side win where that method applies. Use the approved competition method or allow an authorized manual official decision under MVP. If the threshold cannot be met and no exception applies, record no result with reason. The Phase 2 calculator requires authoritative method documentation, test examples and any required access to method inputs. DLS and locally approved rules are distinct methods. [ICC playing conditions](https://www.icc-cricket.com/about/cricket/rules-and-regulations/playing-conditions).

## Corrections and examples

Undo latest eligible live delivery through an audited supersession. For historical corrections, preview the proposed difference and replay from a known valid checkpoint through subsequent innings and tie-break events. Invalid batter, bowler, over, chase or dismissal states require explicit repair. An independent official approves finalized corrections. On commit, publish new score revision and official result revision as applicable, link prior result, advance scorecard and standings, replace player contributions, and refresh rankings and affected notification state. Never apply two revisions for the same match to one aggregate. Review affected knockout progression before promotion when later fixtures have started.

| Example | Expected outcome |
|---|---|
| Wide + one completed run | Two wides, zero legal balls, switch ends for the physical run |
| No-ball + four off bat | Team +5, striker +4 and one four, bowler +5, zero legal balls |
| Legal ball + two leg-byes | Team +2 extras, bowler +0, one legal ball; same ends absent over completion |
| 44 legal balls, 63 runs | 7.2 overs at six per over; current rate 63 × 6 / 44 ≈ 8.59 |
| Target 101, on 90 with 12 balls left | 11 runs required, required run rate 5.50 |
| Caught at the last legal ball of the over | Incoming batter assigned striker's end for dismissal purposes; swap for next over |
| Team all out for 80 in 10 of 20 overs | ICC-style NRR scoring denominator is 20 overs; match run rate still uses actual legal balls |
| Official 100–99 win corrected to 100–100 | New official tie under ordinary policy; prior winner contribution removed and standings/player/leaderboard consumers converge |

See [workflow diagrams](12-SYSTEM-WORKFLOWS.md), [tests](15-TESTING-REQUIREMENTS.md) and [release checks](19-ACCEPTANCE-CRITERIA.md).
