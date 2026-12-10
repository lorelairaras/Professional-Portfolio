# Order Ahead: release checklist and handover guide

> **Work sample · fictional scenario.** Pearl & Paw Tea is an invented milk tea chain. Follows ITIL 4 release management and deployment management practices: a release is planned, approved, deployed, verified and handed over to the people who run it.

## Release summary

| Item | Details |
|---|---|
| Release | Order Ahead 1.0 |
| Type | New feature, pilot at one branch |
| Window | Tuesday 07:00–08:00, before opening |
| Release owner | Project manager |
| Go/no-go approver | Head of Operations |

## Before release

- [ ] UAT signed off by the branch manager; no open Critical or High defects
- [ ] Change record approved by the change authority (sponsor), with the release window
- [ ] Release notes written for staff and for customers
- [ ] Payment provider switched from test to live mode, keys stored in the secrets vault (never in code)
- [ ] Order Queue tablet set up, signed in and tested at the branch
- [ ] Baristas trained (30 minutes) and quick guide printed at the station
- [ ] Rollback plan tested on staging
- [ ] Support contacts and escalation path shared

## Go/no-go meeting

| Question | Owner | Must be |
|---|---|---|
| Are all checklist items done? | Project manager | Yes |
| Any open Critical or High defects? | QA | No |
| Is the branch staffed for the pilot? | Branch manager | Yes |
| Is payment live and verified? | Developer | Yes |

## Deploy and verify

1. Turn the feature off for customers (feature flag).
2. Deploy to production.
3. Turn the feature on for the internal test account only, then run a smoke test: place one real order of the smallest drink, check it reaches the Order Queue, mark it ready, refund it.
4. Turn the feature on for the Session Road branch only.
5. Watch payments and queue arrivals for the first hour.

## Rollback

If payments fail for 3 or more customers in 15 minutes, or orders stop reaching the Order Queue: turn the feature flag off, tell the branch to take orders at the counter, refund affected orders, and open a Critical incident.

## Handover guide

### What it is

Order Ahead lets customers order and pay in the web app and collect from the pickup shelf. Paid orders appear on the branch Order Queue tablet in pickup-time order.

### Who looks after what

| Area | Owner after launch |
|---|---|
| Menu, prices and sold-out items | Branch manager |
| Order Queue tablet | Branch staff; IT support for faults |
| Payments and refunds | Finance |
| Bugs and changes | Product team, through the request form |

### Common issues

| Issue | What to do |
|---|---|
| Customer says the order isn't ready at pickup time | Check the queue for the order code; make it next |
| Item sold out after payment | Offer a swap of equal price; if refused, log a refund request (rule DL-03) |
| Tablet shows no orders for 30 minutes at peak | Refresh the page; if still empty, call IT support and take counter orders |

### Contacts

Contacts are listed by role in the branch handbook: branch manager, IT support (opening hours), product team.

### After launch

- Week 1, early life support: the project team stays on call and checks in daily with the branch manager, 10 minutes.
- Week 2: review queue time, adoption and remakes against the PRD metrics.
- End of the pilot: a second go/no-go decides the roll-out to the other three branches.

## Version History

| Version | Date | Author | Notes |
|---|---|---|---|
| v1.0.0 | 2026-12-10 | Lorelai Raras | Release checklist, go/no-go, rollback trigger and staff handover guide |
