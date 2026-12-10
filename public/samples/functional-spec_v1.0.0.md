# Order Ahead: functional specification (excerpt)

> **Work sample · fictional scenario.** Pearl & Paw Tea is an invented milk tea chain with four branches. No client, employer or real product data is used. Aligned with IIBA BABOK v3 (requirements analysis) and ISO/IEC/IEEE 29148 (requirement quality: identified, testable, traceable). This excerpt shows 9 of the 18 sections of my usual specification template.

## Product Overview

| Section | Details |
|---|---|
| Target date | To be confirmed |
| Document status | IN REVIEW |
| Team members | Project Manager: TBD<br>Business Systems Analyst: Lorelai Raras<br>Designer: TBD<br>Developer: TBD<br>QA: TBD |
| Quick links | Designs: TBD<br>Tracker: TBD<br>Docs: PRD v1.0.0, process map v1.0.0, UAT plan v1.0.0 |

## Overview

**Order Ahead** (ordering before arriving at the branch) is a web feature that lets a customer choose a branch, build a drink, pay online and collect the order from a pickup shelf. It sits inside the existing Pearl & Paw web app, after sign-in.

Today every order is placed at the counter. At the 12:00–14:00 peak the median queue is 12 minutes and reaches 15, and some customers leave without ordering. Order Ahead moves ordering and payment out of the queue.

Customers place orders. Baristas see them on the **Order Queue** (the in-store tablet showing paid orders). Branch managers mark items as sold out and set how many ahead orders each pickup slot accepts.

## Objective

This document defines how the system:

- accepts an order for one branch and one pickup slot
- prices drinks, including size, sugar level and add-ons
- takes payment before the order reaches the branch
- sends paid orders to the branch Order Queue in pickup-slot order
- tells the customer when the order is ready

This document serves as:

- reference for Product and Engineering
- baseline for QA test cases
- source for system behavior validation

## Success Metrics

Measured from launch day ("launch + 8 weeks" means eight weeks after the first branch goes live).

| Goal | Metric |
|---|---|
| Shorter waits at peak | Median counter queue at 12:00–14:00 falls from 12 to 6 minutes by launch + 8 weeks |
| Adoption | 25% of weekday orders placed through Order Ahead by launch + 8 weeks |
| Accuracy | Fewer than 1 in 200 Order Ahead drinks remade because of an order error (today: 1 in 40 drinks at the counter) |
| Payment reliability | See NFR-002 |

## User Flow

Sign In → Choose Branch → Build Drink → Review Cart → Choose Pickup Slot → Pay → Order Sent to Branch → Ready Message → Pick Up

Branch Manager: Open Branch Settings → Mark Item Sold Out → Item Hidden From Menu

## System Constraints and Business Rules

**Ordering rules**

- BR-001: An order belongs to exactly one branch.
- BR-002: A cart holds at most 10 drinks.
- BR-003: Pickup slots are 15 minutes long. The earliest slot starts at least 15 minutes after payment; the latest starts 30 minutes before closing.
- BR-004: Each slot accepts a set number of ahead orders, configured per branch (default 12).

**Payment rules**

- BR-005: The system sends an order to the branch only after payment succeeds.
- BR-006: A failed or abandoned payment leaves the cart unchanged for 30 minutes.

**Availability rules**

- BR-007: A sold-out item or add-on is not offered at that branch (see NFR-003 for timing).
- BR-008: An item that sells out after payment is flagged on the Order Queue; the barista offers a swap of equal price first, then a refund if the customer refuses (decision DL-03, week 3).

## Requirements

### FR-001. Build a drink

Priority: Must · Verification: Test (UAT-TC-001, UAT-TC-002, UAT-TC-008, UAT-TC-009) · Rules: BR-002, BR-007

| Requirement | Details |
|---|---|
| User Story | As a customer, I want to choose size, sugar level and add-ons for a drink, so that I get it the way I like without explaining it at the counter. |
| Positive Scenarios | **Scenario: Price updates with options**<br>Given I am building a Large Brown Sugar Milk Tea<br>When I add pearls and grass jelly<br>Then the price shows the base price plus both add-ons<br><br>**Scenario: Default options**<br>Given I open any drink<br>When the drink page loads<br>Then size is Regular and sugar level is 50% |
| Negative Scenarios | **Scenario: Sold-out add-on**<br>Given pearls are marked sold out at my branch<br>When I open a drink<br>Then pearls are not offered as an add-on<br><br>**Scenario: Cart limit**<br>Given my cart holds 10 drinks<br>When I try to add another drink<br>Then the system blocks it<br>And shows "Your cart can hold up to 10 drinks" |

### FR-002. Choose a pickup slot

Priority: Must · Verification: Test (UAT-TC-003, UAT-TC-004, UAT-TC-010) · Rules: BR-003, BR-004

| Requirement | Details |
|---|---|
| User Story | As a customer, I want to pick when I collect my order, so that my drink is fresh when I arrive. |
| Positive Scenarios | **Scenario: Earliest and latest slot**<br>Given it is 13:00 and the branch is open until 21:00<br>When I open the pickup slot list<br>Then the first slot is 13:15<br>And the last slot is 20:30 |
| Negative Scenarios | **Scenario: Branch closing**<br>Given it is 20:40 and the branch closes at 21:00<br>When I open the pickup slot list<br>Then no slots are offered<br>And the page says "Ordering ahead is closed for today at this branch"<br><br>**Scenario: Chosen slot inside the lead time**<br>Given I chose the 13:15 slot and payment finishes at 13:05<br>When the order is confirmed<br>Then the pickup slot moves to 13:30<br>And the confirmation shows the new slot |

### FR-003. Send paid orders to the branch

Priority: Must · Verification: Test (UAT-TC-005, UAT-TC-006, UAT-TC-007) · Rules: BR-001, BR-005, BR-006

| Requirement | Details |
|---|---|
| User Story | As a barista, I want paid orders to appear on the Order Queue in pickup-slot order, so that I make drinks in the right sequence. |
| Positive Scenarios | **Scenario: Paid order appears**<br>Given a customer's payment succeeds<br>When the payment provider confirms it<br>Then the order appears on that branch's Order Queue within the time in NFR-001<br>And it is placed by pickup slot |
| Negative Scenarios | **Scenario: Failed payment**<br>Given a customer's payment fails<br>When the payment provider returns a failure<br>Then no order appears on the Order Queue<br>And the customer's cart is unchanged<br><br>**Scenario: Wrong branch**<br>Given an order is for the Session Road branch<br>When a barista at the Legarda branch opens the Order Queue<br>Then the order is not shown |

### FR-004. Ready message (outside this excerpt)

Priority: Must · Verification: Test (UAT-TC-012). When a barista marks an order ready, the customer sees a ready message in the web app. Full scenarios are in the complete specification; an SMS copy is a Should in the PRD.

### Non-functional requirements

| ID | Requirement | Verification |
|---|---|---|
| NFR-001 | A paid order appears on the Order Queue within 5 seconds of payment confirmation | Test (UAT-TC-005) |
| NFR-002 | 99% of payment attempts return a result within 10 seconds | Monitoring, first 4 weeks after launch |
| NFR-003 | A sold-out item is hidden from that branch's menu within 60 seconds of being marked | Test (UAT-TC-011) |

## Edge Cases and Observations

- Refund approval for BR-008 follows DL-03; how Finance reconciles those refunds is TBD.
- Behavior when the Order Queue tablet is offline is to be confirmed with Engineering.

## Version History

| Version | Date | Author | Notes |
|---|---|---|---|
| v1.0.0 | 2026-12-10 | Lorelai Raras | Initial documentation: overview, rules BR-001 to BR-008, FR-001 to FR-004, NFR-001 to NFR-003 |
