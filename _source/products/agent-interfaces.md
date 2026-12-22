---
name: Agent interfaces
topic: Interface · On the roadmap
order: 4
title: When a customer delegates an application
description: Kyma is exploring how financial institutions can let personal AI agents request product information and apply within the authority a customer grants.
guide: /guides/agent-permissions/
---
## A future journey

> “Find out what documents I need for a personal loan. Let me review everything before you apply.”

A customer can give an agent permission to research a product while keeping the decision to apply. The challenge for an institution is knowing exactly which request it can honour.

## How we envision it working

1. **Discovery.** The institution makes product information available in a form an agent can interpret. It can answer a general question without requesting personal details.
2. **Permission.** Before an agent sends information, the institution checks who authorised the request, which actions are covered and whether that authority is still valid.
3. **Review.** The customer sees the relevant terms and proposed application. A request that goes beyond the original permission returns to the customer.
4. **Handoff.** A permitted application enters the institution’s process for review. The institution retains the decision.

This is a design direction. The access model and supported agent integrations are still being defined.

## What teams can use today

Use [customer-facing interfaces](/products/interface/) to guide people directly on the web and WhatsApp. The [interactive demo](/?journey=loan#demo) shows how a customer can review details, decline consent and return to an application.

## Try a permission check

In this fictional example the customer has authorised product research only. Choose a request to see how a future interface could respond.

<fieldset class="permissions">
<legend>What is the agent asking to do?</legend>
<label><input type="radio" name="scope" checked> Read published loan terms</label>
<p><strong>Allow research.</strong> Return public product information without requesting personal data.</p>
<label><input type="radio" name="scope"> Request a personalised quote</label>
<p><strong>Ask the customer.</strong> Explain which information the lender needs before the agent shares anything.</p>
<label><input type="radio" name="scope"> Submit an application</label>
<p><strong>Stop before submission.</strong> The customer authorised research only. Return the proposed application for review and a separate decision.</p>
</fieldset>
