---
title: What counts as a recovered loan application?
description: A practical definition for digital lending teams, with a worked example of how to separate returns, submissions and disbursals.
topic: Funnel analytics
order: 1
---
Count a recovered application when the **same application** stalls, resumes and reaches a predefined milestone within a fixed time window. For a submission metric, require an acknowledgement from the lender. A reply to a reminder tells you the borrower came back. It doesn't tell you the application reached the lender.

## Define the stall before the campaign starts

A pause at an income field can mean the applicant is looking for a payslip. A pause after an identity check may mean the lender is still processing a response. Only the first is a sensible candidate for a message asking the borrower to take action.

Write the rule down with the event that starts the clock, the period of inactivity and the situations to exclude. For example, a team might define a stall as 24 hours without progress on a required customer action, excluding applications already withdrawn, rejected or awaiting a lender response.

## Follow one group for seven days

Consider an illustrative group of 200 stalled applications. Within seven days, 90 applicants return, 54 finish entering their details and 48 applications receive a submission acknowledgement.

| Milestone | Count | Share of stalled applications |
| --- | ---: | ---: |
| Returned | 90 | 45% |
| Completed fields | 54 | 27% |
| Submitted | 48 | 24% |

The submission recovery rate is **48 ÷ 200 = 24%**. Counting only the people who returned would answer a different question. You would also miss the six applications that appeared complete on screen but never received an acknowledgement.

## Count the application once

Use the application reference across sessions. If someone opens the web form twice and replies on WhatsApp, that can still be one recovery. If they start a different application, keep the two records separate. Capture the channel as a property of the interaction.

## Check whether the reminder helped

Some people return on their own. To estimate the effect of a reminder, randomly hold back a comparable group where appropriate and compare acknowledged submissions over the same period. Report the difference in percentage points alongside both group sizes. With a small test, repeat it before drawing a strong conclusion.

[Explore funnel measurement](/products/journey-analytics/) or [try the sample loan journey](/?journey=loan#demo). Pause at consent and inspect the funnel before and after you resume.
