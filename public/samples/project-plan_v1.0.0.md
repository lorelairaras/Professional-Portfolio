# Order Ahead: project plan

> **Work sample · fictional scenario.** Pearl & Paw Tea is an invented milk tea chain. Built on PMBOK 7 performance domains (planning, stakeholders, uncertainty, delivery) with a hybrid approach: business milestones on the outside, two-week Scrum sprints inside.

## Summary

| Item | Details |
|---|---|
| Goal | Customers order and pay ahead at four branches, cutting the median peak counter queue from 12 to 6 minutes by launch + 8 weeks |
| Duration | 12 weeks: discovery, three two-week sprints, UAT, a two-week pilot, roll-out |
| Approach | Hybrid: milestones for the business, Scrum sprints for the build |
| Effort estimate | About 30 person-weeks (BSA, designer, 2 developers, QA, part-time PM); budget to be confirmed by Finance |
| Sponsor | Head of Operations |

## Scope

| In | Out (later phases) |
|---|---|
| Web ordering, pickup slots, online payment, ready message | Loyalty points |
| Order Queue tablet per branch | Delivery |
| Sold-out control and slot caps per branch | Native mobile apps |

## Milestones

| ID | Milestone | Week | Exit check |
|---|---|---|---|
| M1 | Requirements signed off | 2 | Functional specification v1.0.0 approved |
| M2 | Ordering and payment built | 6 | Sprint 2 demo accepted |
| M3 | UAT passed | 9 | No open Critical or High defects; acceptance signed |
| M4 | Pilot reviewed | 11 | Two weeks of pilot data reviewed; roll-out go/no-go held |
| M5 | All four branches live | 12 | Early life support handed to operations |

## Timeline

| Workstream | W1 | W2 | W3 | W4 | W5 | W6 | W7 | W8 | W9 | W10 | W11 | W12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Discovery and specification | ■ | ■ |  |  |  |  |  |  |  |  |  |  |
| Design | ■ | ■ | ■ |  |  |  |  |  |  |  |  |  |
| Sprint 1: menu and cart |  |  | ■ | ■ |  |  |  |  |  |  |  |  |
| Sprint 2: payment and queue |  |  |  |  | ■ | ■ |  |  |  |  |  |  |
| Sprint 3: ready message, caps, fixes |  |  |  |  |  |  | ■ | ■ |  |  |  |  |
| UAT (3 days) and staff training |  |  |  |  |  |  |  |  | ■ |  |  |  |
| Pilot at Session Road |  |  |  |  |  |  |  |  |  | ■ | ■ |  |
| Roll-out to three branches |  |  |  |  |  |  |  |  |  |  |  | ■ |

## RACI

R = Responsible (does the work) · A = Accountable (one owner, signs off) · C = Consulted · I = Informed

| Activity | Sponsor | Project manager | BSA | Developers | QA | Branch managers |
|---|---|---|---|---|---|---|
| Scope and budget | A | R | C | C | I | C |
| Requirements and specification | I | C | A/R | C | C | C |
| Build | I | A | C | R | C | I |
| UAT and acceptance | I | C | R | C | R | A |
| Staff training | I | A | R | I | I | R |
| Go/no-go decisions | A | R | C | C | C | C |

## Risk log

Score = likelihood × impact, each 1–3. Reviewed weekly.

| ID | Risk | L | I | Score | Owner | Response |
|---|---|---|---|---|---|---|
| R-01 | Payment provider approval takes longer than 3 weeks | 2 | 3 | 6 | Project manager | Mitigate: apply in week 1; if late, move the pilot and keep counter ordering unchanged |
| R-02 | Branch network too weak for the Order Queue tablet | 2 | 3 | 6 | Developers | Mitigate: test the network at every branch in week 2 |
| R-03 | Baristas overloaded by ahead orders at peak | 2 | 2 | 4 | Branch managers | Mitigate: per-slot order cap (BR-004), tuned during the pilot |
| R-04 | Low customer adoption | 2 | 2 | 4 | Sponsor | Accept: in-store posters; review at launch + 8 weeks |
| R-05 | Refund rules undecided | 3 | 1 | 3 | BSA | Escalate to Finance; decided in DL-03, week 3 |

## Communication plan

| What | Who | When | Channel |
|---|---|---|---|
| Sprint review and demo | Team, sponsor, one branch manager | Every 2 weeks | Video call |
| Status report (RAG, risks, decisions needed) | Sponsor, branch managers | Weekly, Friday | Email |
| Stand-up | Team | Daily, 15 min | Chat huddle |
| Decision log (DL-01, DL-02, …) | Everyone | Updated as decided | Shared page |

## Change control

A change request states the change, the reason, and its effect on time, cost and scope. The project manager and BSA assess it within 2 working days; the sponsor approves anything that moves a milestone.

## Version History

| Version | Date | Author | Notes |
|---|---|---|---|
| v1.0.0 | 2026-12-10 | Lorelai Raras | Milestones M1–M5, 12-week timeline, effort estimate, RACI for 6 activities, risks R-01 to R-05 |
