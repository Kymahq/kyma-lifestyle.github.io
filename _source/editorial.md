# Editorial workflow for Kyma

Write for product, sales, marketing and technology leads at financial institutions in India. Kyma provides technology to guide applications. The institution owns the financial decision. Use Indian English and a concrete customer question. Explain what an operator can do about it.

## Planning a change

1. Check the existing products, solutions and guides before proposing a URL. Expand an existing article if it answers the same question.
2. Check the current product pages and any newer approved product notes. Customer journeys on the web and WhatsApp (including WhatsApp voice and text) and funnel analytics are live. AI search planning is in development. Optimisation, targeting, agent interfaces, AI visibility and audience-by-campaign analytics are roadmap topics. Label examples clearly. Reconcile availability when new evidence arrives.
3. Ground claims in approved facts. Use primary sources for outside claims and link the relevant pages in the article. Give the reviewer a private source summary for internal material. Keep non-public names, customer data, internal documents and commercial discussions out of the repository. Never present a simulated outcome as a deployment or quote a synthetic character as a customer.
4. Add a Markdown file. Example front matter for a new guide follows.

```yaml
---
title: How should a lender test an income question?
topic: Journey design
description: Compare a short label and an upfront explanation using a defined completion event.
order: 5
---
```

Use one clear answer up front, a practical workflow, an example, and a link to the relevant product or interactive demo. The template supplies the H1 and Kyma team byline. Use H2 for sections. The first three guides by ascending order appear on the homepage. A product also needs a short `name`. Products and solutions require a `guide` path and may include a `demo` key (loan, card or insurance) with a `label`. Use trusted Markdown only, since it can contain HTML.

## Visual style

Use the original black prism artwork and silver mark with Instrument Sans and sentence case. Give each page one clear heading. Include release status in the description when a capability is still in development or on the roadmap. Use the existing templates for product details and guides. Illustrations are optional and live in `_source/illustrations.js`, keyed by the product filename without the extension.

Use motion to show what the visitor changed. Keep labels readable throughout, give keyboard and touch users the same actions and check the result with reduced motion enabled.

## Review

Run the build and checks in the README. Inspect the rendered page on narrow and wide screens. Check the sitemap, relevant guide and product links, and any changed journey. Include source and generated pages in the same branch. Share the preview, factual questions and validation results with the reviewer.
