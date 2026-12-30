---
title: How should WhatsApp hand off a loan application?
description: Decide what to send to the origination system, what to do on a timeout and what the borrower should see next.
topic: Journey design
order: 2
---
Treat the conversation and the application as two records with different jobs. The conversation helps the borrower answer a question. The loan origination system needs validated fields, a record of the authorised action and a way to acknowledge receipt.

## Agree on the fields first

Take a borrower who types “around 70k, 64 after tax”. If the lender asks for monthly take-home pay in rupees, a helpful next step is to show **₹64,000 per month** and ask whether that is the figure the borrower wants to use. The original message alone leaves room for two interpretations.

For each field, define the required unit, accepted format and what the customer will see before submission. Decide which corrections need a fresh check.

## Map the handoff

| Item | Purpose |
| --- | --- |
| Application reference | Match the conversation to the right application |
| Confirmed fields | Pass the values the customer reviewed |
| Consent record | Identify the action, scope and time of the customer’s decision |
| Submission reference | Reconcile retries and acknowledgements |

Send only the information the receiving system needs. A specialist taking over a case may need the unresolved question and the last verified step. A system expecting an income value has a different need.

## Plan for a missing acknowledgement

Suppose the lender accepts the application but the connection drops before the response arrives. If the customer presses submit again, a new request could create a second record.

Agree on a stable submission reference. Check the original status before retrying. While the result is unknown, show a pending state and explain how the customer can follow up. Reserve a received message for a confirmed response.

## Test the uncomfortable cases

Before launch, walk through a corrected amount, a declined consent request, a duplicate tap and a delayed acknowledgement. Have one reviewer watch the borrower’s screen and another check the record in the lender’s test system. Compare what each side believes happened.

[See how Kyma connects journey steps](/products/ai-sales-agent/) or [try the borrower view](/?journey=loan#demo).
