# Non-functional requirements

All numerical thresholds below are proposed and require team approval. Measure them with the release candidate using representative fixtures, role combinations and simulated low-connectivity clients.

| ID | Area | Proposed target and verification |
|---|---|---|
| NFR-01 | Performance and responsiveness | Online scoring acknowledgement p95 ≤ 750 ms; live receipt p95 ≤ 2 s after commit under NFR-02; measure separately |
| NFR-02 | Scalability and concurrent access | Pilot trial of 50 simultaneous scoring matches and 1,000 viewers across them, including 500 on one match, for 30 minutes; all accepted commands accounted for |
| NFR-03 | Reliability and consistency | Zero duplicate accepted scoring commands under replay; zero divergent official results across current projections at convergence |
| NFR-04 | Availability | Core scoring/data reads ≥ 99.5% monthly during pilot operating hours; track outages and degraded functionality |
| NFR-05 | Recovery | Recover core service within four hours and restore within 15 minutes of the last recoverable committed state; demonstrate restore, validate ledgers and reconcile offline queues |
| NFR-06 | Real-time recovery | Reconnect or fetch a coherent snapshot within 5 s p95 after stable connectivity resumes for a gap of ≤100 events |
| NFR-07 | Maintainability | Every official scoring rule and revision contract has an owner, examples, observable failures and reproducible test evidence |
| NFR-08 | Usability | At least 90% of pilot scorers complete an over including an extra and wicket unassisted after onboarding |
| NFR-09 | Accessibility | Core journeys usable with keyboard or equivalent assistive navigation, named controls, accessible status messages, 4.5:1 normal text contrast and no color-only alerts |
| NFR-10 | Privacy and security | All private reads and writes checked in negative permission tests; youth fields absent from public views, alerts and exports |
| NFR-11 | Error handling | Every expected rejection conveys safe reason, retryability and recovery action; incident references expose no participant credentials or evidence |
| NFR-12 | Mobile and locale | Core journeys fit 320 logical display units without horizontal page scrolling, except labeled scorecard table regions; test all three languages and larger text |
| NFR-13 | Projection consistency | p95 ≤ 30 s from official revision commit to dependent views in normal operation; revision and stale status visible during pending work |
| NFR-14 | Offline durability | Confirm local queue survives restart for at least a full configured MVP match within offline authority validity; test partial replay after reconnection |

Use [test requirements](15-TESTING-REQUIREMENTS.md) for failure injection and [security requirements](16-SECURITY-REQUIREMENTS.md) for access and privacy.
