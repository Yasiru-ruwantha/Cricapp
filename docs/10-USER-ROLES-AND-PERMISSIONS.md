# User roles and permissions

Check identity, scope, appointment or membership, lifecycle state and audience. A person may hold multiple roles; the independence requirement applies to the same decision. Revocation invalidates future writes, reads and reconnects within the revoked scope.

C=create, V=view, U=update, D=delete/archive under policy, A=approve, F=verify, M=manage. A dash means no role-specific power. Public access requires publication and youth safeguards. Verified scores and audit entries use supersession or restricted archive.

| Resource | Admin | Organizer | Team manager | Captain | Scorer | Umpire | Player | Spectator | News editor | Talent scout |
|---|---|---|---|---|---|---|---|---|---|---|
| Account/profile | VUM | — | — | — | — | — | CVUD own | CVUD own | — | — |
| Role grants | CVUAM | CM delegated | — | — | — | — | — | — | — | — |
| Team and roster | VM | V eligible | CVUDM own | V own | V assigned | V assigned | V permitted | V public | V public | V permitted |
| Player profiles and career | VFM | V eligible | V permitted | V permitted | V assigned | V assigned | CU own claim | V public | V public | V opted-in |
| Officials | CVUAFM | CVUM assigned | V permitted | V permitted | VU own | VU own | — | — | — | — |
| Fixture and venue | VM | CVUDM scoped | V permitted | V permitted | V assigned | V assigned | V permitted | V public | V public | V public |
| Toss, setup and lineup | V audit | V assigned | CVU own lineup | CVU own lineup | CVU assigned | VUAF assigned | V permitted | V published | V published | V published |
| Ball ledger and results | V audit | V permitted | V permitted | V permitted | CVU assigned | CVUAF assigned | V permitted | V public | V public | V public |
| Score correction | VM exceptional review | V scoped | CV request | CV request | CVU latest live | CVAF assigned | CV eligible request | V published | V published | V published |
| Tournament, entry and standings | VM | CVUDAFM own | CVUD own entry | V approved | V assigned | V assigned | V permitted | V public | V public | V public |
| Reports and certificates | V audit | CVUAFM scoped | V permitted | V permitted | V assigned | V and verify | V eligible | V redacted | V public | V permitted |
| Disputes and evidence | CVUAFM | CVA delegated | CVU own | CVU own | CV assigned | CV assigned | CV own | — | — | — |
| Follows, preferences, inbox | V audit | CVUD own | CVUD own | CVUD own | CVUD own | CVUD own | CVUD own | CVUD signed in | CVUD own | CVUD own |
| News | VM | V published | V published | V published | V published | V published | V published | V published | CVUDAM scoped | V published |
| Scouting | CVAFM | — | — | — | — | — | CVUD own consent | — | — | V verified cohort |
| Sensitive export and audit | VM delegated | V own approved data | V own permitted data | — | V own score log | V assigned | V own request | — | — | — |

Authenticated roles inherit account self-service. Organizers manage assigned competitions and official appointments. Team managers own rosters and entries; captains submit their side's lineup. Scorers record official calls; umpires verify results and approve changes when independently authorized. Players control their claim and approved visibility. Spectators access public views; follow and preferences require an account. News editors work within assigned publications. Scouts require verified status and a consenting cohort. Admin override requires scoped time-limited authorization, reason and independent audit review. See [security](16-SECURITY-REQUIREMENTS.md) and [API requirements](09-API-REQUIREMENTS.md).
