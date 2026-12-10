# Order Ahead: process map, before and after

> **Work sample · fictional scenario.** Pearl & Paw Tea is an invented milk tea chain. Diagrams use BPMN 2.0 notation in simplified form: swimlanes per role, rounded tasks, a thin circle for the start event, a thick circle for the end event, and a diamond with × for an exclusive gateway (a decision where only one path is taken).

## Why map the process first

Before any screen is designed, I walk the branch at peak hours, time each step and write down what people actually do, including the workarounds. The map then shows where the time and the errors come from, so the solution targets those steps and not the whole flow.

## Current process (as-is)

![Current process: customer queues, orders and pays at the counter, cashier calls the order to the barista, barista writes on the cup, makes the drink and calls the customer's name](process-before.svg)

| Step | Who | Time at peak | Problem found |
|---|---|---|---|
| Join the queue | Customer | 8–15 min (median 12) | Some customers leave without ordering |
| Order and pay at counter | Customer, cashier | 1–2 min | Options repeated two or three times |
| Key order into the till | Cashier | 30 s | Options typed twice: once at the till, once on the cup |
| Call order to barista | Cashier | 10 s | Verbal hand-off; misheard sugar levels |
| Write order on cup | Barista | 20 s | Handwriting hard to read on busy shifts |
| Make drink | Barista | 2–3 min | None |
| Call customer name | Barista | 30 s | Crowding; wrong person collects |

Observed remakes caused by order errors: about 1 in 40 drinks over one Saturday shift.

## Future process (to-be)

![Future process: customer builds the drink and pays in the web app; if payment fails the customer retries with the cart kept; a paid order goes to the Order Queue screen, barista makes the drink, marks it ready, the customer gets a message and collects from the pickup shelf](process-after.svg)

| Change | Removes | Requirement |
|---|---|---|
| Order and pay in the web app | The ordering queue | FR-001, FR-002, BR-005 |
| Paid orders appear on the Order Queue screen | Verbal hand-off and handwriting | FR-003 |
| Ready message and pickup shelf with order code | Name calling and crowding | FR-004 |
| If payment fails, the customer retries with the cart kept | Lost orders after a failed payment | BR-005, BR-006 |

## Assumptions to confirm

- Every branch has a screen and network for the Order Queue.
- Counter ordering stays open for walk-in customers.
- Peak-hour timings were taken on one weekday and one Saturday; a second week of observation is TBD.

## Version History

| Version | Date | Author | Notes |
|---|---|---|---|
| v1.0.0 | 2026-12-10 | Lorelai Raras | As-is and to-be maps with step timings and traceability to FR-001 to FR-004 |
