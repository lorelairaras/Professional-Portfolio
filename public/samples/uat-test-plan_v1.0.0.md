# Order Ahead: UAT test plan

> **Work sample · fictional scenario.** Pearl & Paw Tea is an invented milk tea chain. Structure follows ISO/IEC/IEEE 29119-3 (test documentation): references, test items, scope, approach, criteria, environment, roles, schedule, risks, deliverables and test cases. The defect ticket at the end follows my standard Jira ticket format.

## Plan identifier and references

| Item | Details |
|---|---|
| Plan | UAT-OA-01 · Order Ahead release 1.0 |
| References | Functional specification v1.0.0 · PRD v1.0.0 · Project plan v1.0.0 |
| Test items | Order Ahead web app build 1.0.0-rc2 on staging · Order Queue tablet app 1.0.0-rc2 |

## Scope

| In scope | Out of scope |
|---|---|
| Build a drink (FR-001) | Loyalty points |
| Choose a pickup slot (FR-002) | Delivery orders |
| Paid orders on the Order Queue (FR-003) | Load and security testing (run by Engineering) |
| Ready message (FR-004) | Refund processing in the finance system |
| Sold-out items per branch (BR-007, NFR-003) | Payment reliability over time (NFR-002, monitored after launch) |

The refund rule itself (swap first, then refund) was decided in the decision log, entry DL-03, in week 3.

## Approach

User acceptance testing (UAT) confirms the feature works for the people who will use it, in their real setting. Two baristas and one branch manager run the cases at the Session Road branch on staging, using test payment cards. Each case is written in Given/When/Then and traced to one requirement or rule. Exploratory sessions of 30 minutes follow the scripted cases.

Test data: a test customer account per tester, the live menu copied to staging, four branches with real opening hours, and test cards that succeed and fail on demand.

## Entry and exit criteria

| Entry criteria | Exit criteria |
|---|---|
| Sprint 3 closed; all Must requirements built and passed system testing | 100% of cases run |
| Staging has the live menu and four branches | No open Critical or High defects |
| Test payment cards work end to end | Medium defects have an agreed fix date |
| Testers briefed (30 min) | Branch manager signs the acceptance form |

Testing stops if staging is down for more than 2 hours or payments fail for every tester, and resumes once the cause is fixed and one smoke case passes.

## Environment and roles

| Item | Details |
|---|---|
| Environment | Staging, test payment mode, Order Queue tablet in the branch |
| Devices | Android and iPhone (customer), branch tablet (Order Queue) |
| UAT lead | Lorelai Raras (Business Systems Analyst): runs the plan, triages defects |
| Testers | 2 baristas, 1 branch manager |
| Acceptance | Branch manager (accountable for sign-off) |
| Defect triage | Daily, 15 minutes: BSA, developer, QA |

## Schedule (project week 9)

| Day | Activity |
|---|---|
| Day 1 | Briefing, smoke test, cases UAT-TC-001 to 006 |
| Day 2 | Cases UAT-TC-007 to 012, exploratory sessions |
| Day 3 | Retest fixes, sign-off meeting |

Sessions run 09:30–11:30, before the lunch peak.

## Risks

| Risk | Response |
|---|---|
| Baristas pulled to the counter | Test before the lunch peak; a relief barista is rostered |
| Test payments behave differently from live | Internal smoke order on launch day (see the release checklist) |

## Deliverables

- Executed test cases with pass or fail and evidence (screenshots)
- Defect log with severity and status
- Test completion report: cases run, pass rate, open defects, recommendation
- Signed acceptance form

## Test cases

Preconditions for every case: signed in as a test customer at the Session Road branch on staging, unless the case says otherwise.

| ID | Traces to | Scenario | Expected result |
|---|---|---|---|
| UAT-TC-001 | FR-001 | Given a Large Brown Sugar Milk Tea, when I add pearls and grass jelly | Price = base + both add-ons |
| UAT-TC-002 | FR-001, BR-007 | Given pearls are sold out at my branch, when I open a drink | Pearls not offered |
| UAT-TC-003 | FR-002, BR-003 | Given I am ordering from Legarda, it is 13:00 and Legarda closes at 21:00, when I open pickup slots | Slots 13:15 to 20:30, every 15 minutes |
| UAT-TC-004 | FR-002 | Given it is 20:40, when I open pickup slots | No slots; closed message shown |
| UAT-TC-005 | FR-003, NFR-001 | Given payment succeeds, when the provider confirms | Order on the queue within 5 s, by pickup slot |
| UAT-TC-006 | FR-003, BR-006 | Given payment fails, when the provider returns failure | No order on the queue; cart unchanged |
| UAT-TC-007 | FR-003, BR-001 | Given an order for Session Road, when Legarda opens the queue | Order not shown |
| UAT-TC-008 | FR-001, BR-002 | Given a cart of 10 drinks, when I add another | Blocked with the limit message |
| UAT-TC-009 | FR-001 | Given any drink, when the drink page loads | Size Regular, sugar 50% |
| UAT-TC-010 | FR-002, BR-003 | Given I chose 13:15 and payment finishes at 13:05 | Slot moves to 13:30; confirmation shows it |
| UAT-TC-011 | BR-007, NFR-003 | Given the manager marks taro sold out, when a customer refreshes the menu | Taro hidden within 60 s |
| UAT-TC-012 | FR-004 | Given a paid order, when the barista marks it ready | Customer sees the ready message |

## Defect severity

| Severity | Meaning | Example |
|---|---|---|
| Critical | Blocks ordering or takes money without an order | Paid order never reaches the queue |
| High | Wrong drink, price or time | Add-on missing from the price |
| Medium | Workaround exists | Message text unclear |
| Low | Cosmetic | Spacing on one screen size |

## Sample defect ticket

### Ticket Title

OA-112 · Order Ahead > Pickup Slot > Slot list shows slots after closing

### Background / Context

As a customer ordering ahead, I need to see only pickup slots while the branch is open so that I don't pay for a drink I can't collect. Currently, the slot list for the Legarda branch shows slots until 21:30 although the branch closes at 21:00.

### Current Behavior

- The slot list uses the head-office closing time, not the branch closing time.
- Customers can pay for pickup slots after 20:30.

### Expected Behavior

The system must offer slots only up to 30 minutes before the closing time of the selected branch (BR-003).

### Acceptance Criteria

#### Scenario 1: Branch closing time used

Given the Legarda branch closes at 21:00
When I open the pickup slot list at 19:00
Then the last slot is 20:30

#### Scenario 2: Different branch hours

Given Session Road closes at 22:00 and Legarda at 21:00
When I switch branch from Session Road to Legarda
Then the slot list ends at 20:30

### Steps to Replicate

1. On staging, sign in as a test customer.
2. Choose the Legarda branch and add any drink.
3. Open the pickup slot list.
4. Observe the last slot.

### Actual Result

The last slot is 21:30.

### Expected Result

The last slot is 20:30.

### Success Criteria

- UAT-TC-003 and UAT-TC-004 pass for every branch.
- No order can be paid for a slot after branch closing.

Severity: High · Environment: Staging · Found by: UAT-TC-003

## Version History

| Version | Date | Author | Notes |
|---|---|---|---|
| v1.0.0 | 2026-12-10 | Lorelai Raras | Plan, 12 test cases traced to FR-001 to FR-004 and BR rules, severity scale, deliverables and defect OA-112 |
