# Order Ahead: one-page PRD

> **Work sample · fictional scenario.** Pearl & Paw Tea is an invented milk tea chain. A product requirements document (PRD) states the problem, who has it, what success looks like and what we will and won't build. Detail lives in the functional specification.

## Problem

At the 12:00–14:00 lunch peak and after school, the counter queue at our busiest branches has a median of 12 minutes and reaches 15. On one observed Saturday, about 1 in 8 people who joined the queue left before ordering. Regulars tell us they "skip it when the line is out the door".

## Who has it

| Persona | Need |
|---|---|
| Student regular, orders 3× a week | Get a drink between classes without queuing |
| Office worker, orders for a team | Order 4–6 drinks with different options, correctly |
| Barista at peak | Clear, written orders in the right sequence |

## Goals and non-goals

| Goals (by launch + 8 weeks) | Non-goals (this release) |
|---|---|
| Median peak queue falls from 12 to 6 minutes | Delivery |
| 25% of weekday orders placed ahead | Loyalty points and promotions |
| Fewer than 1 in 200 drinks remade for order errors (today 1 in 40) | Native mobile apps |

## Solution

Customers pick a branch, build drinks, choose a 15-minute pickup slot and pay in the web app. Paid orders go straight to an Order Queue tablet in the branch. When a drink is ready, the customer sees a message and collects it from a shelf by order code.

## Scope

| Must (first release) | Should | Could (later) |
|---|---|---|
| Build a drink with options | Reorder a past order | Group orders with a share link |
| Pickup slots per branch, with a per-slot cap | Ready message by SMS | Loyalty points |
| Online payment | | Scheduled daily orders |
| Order Queue tablet | | |
| Ready message in the web app | | |
| Sold-out control per branch | | |

## How we'll know it worked

- Queue time: sampled at 12:00–14:00 at two branches, weekly.
- Adoption: share of weekday orders from Order Ahead, from the till report.
- Quality: remakes logged by baristas with reason "order error".
- Guardrail: counter sales do not fall by more than the growth in ahead orders.

## Risks and open questions

- Will baristas keep up when ahead orders and the counter peak together? Pilot one branch first and tune the per-slot cap.
- Who approves a refund when an item sells out after payment? Decision needed from Finance by week 3.
- Do we hold back a share of capacity for walk-in customers? To be confirmed in the pilot.

## Launch

Pilot at Session Road for two weeks, review the metrics above, hold a go/no-go, then roll out to the remaining three branches.

## Version History

| Version | Date | Author | Notes |
|---|---|---|---|
| v1.0.0 | 2026-12-10 | Lorelai Raras | Problem, personas, goals, MoSCoW scope, metrics and open questions |
