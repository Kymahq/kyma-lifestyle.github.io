---
title: What can a personal AI agent do on a customer’s behalf?
description: A design framework for separating product research, sharing personal information and submitting an application.
topic: Agent interfaces
order: 4
---
“Find me a policy” and “submit this application” give an agent very different jobs. An institution designing for personal agents needs to distinguish the authority to research, the authority to share information and the authority to act. This guide describes a proposed design for that distinction.

## Start with a narrow request

A customer wants to know whether a family health policy has a shared limit. An agent can request the published policy wording and ask for a comparison. At this stage, the insurer can provide useful information without asking for a medical history.

## Make the next permission specific

A personalised quote may require information about the people covered. Before moving to this stage, explain which institution will receive the information, which fields are needed and what the agent may do with the result.

A useful design test is to ask whether the system could distinguish these instructions.

- Show me the policy terms.
- Use the details I reviewed to request a quote from this insurer.
- Submit this particular application after I review the final terms.

If all three produce the same permission, the scope is too broad.

## Reconfirm when something important changes

Suppose the insurer returns a quote with a different deductible from the one the customer reviewed. Show the changed term and ask for a decision. A general instruction to look for cover leaves the trade-off unresolved.

Also define what happens when authority has expired, the user withdraws permission or two agents attempt to submit the same request. A person should be able to see the last confirmed step and continue directly.

## Keep a record both sides can understand

A useful receipt identifies the institution, action, application reference, time and status. Where a decision is pending, say who will make it. That distinction matters as much in a conversation with an agent as it does on a web form.

[Explore Kyma’s roadmap for agent interfaces](/products/agent-interfaces/) or [see the guided application experience available today](/products/interface/).
