# WhatsApp Business API Pricing Data and Buyer Checklists

[Guide home](../README.md) · [Data definitions](index.md) · [Calculator](../tools/README.md) · [Examples](../examples/README.md) · [Research directory](../research/README.md) · [WhatsApp API & BSPs](../research/whatsapp-api/README.md)

Use these tables to compare WhatsApp Business Solution Provider (BSP) quotes, plan a multi-brand rollout or estimate the cost of a marketing campaign.

## Industry outcomes from six named businesses

[Download the 12 reported metrics](industry-outcomes.csv) · [Read the comparison and selection criteria](../research/field-reports/industry-outcomes/index.md)

Read each value with its unit, channel scope and comparison. The file includes approximate figures, lower bounds and publisher-defined multiples. Keep these separate from the [fictional inquiry event log](../examples/inquiry-events.json).

## Published observations and feature evidence

| Download | Scope | Read the analysis |
| --- | --- | --- |
| [Weekday observations](observed-weekdays.csv) | Seven aggregate rows covering 24,499 accepted messages. Read percentages are rounded at source. | [Weekdays versus weekends](../research/field-reports/broadcast-weekdays/index.md) |
| [Education cases](education-case-evidence.csv) | Five reported outcomes from three organizations. Channel scope varies. | [Admissions response and qualification](../research/cross-border-business/education-inquiries/index.md) |
| [Product evidence](product-feature-evidence.csv) | Eight controls across four platforms. Trial questions are untested. | [WhatsApp agent permissions](../research/inbox/agent-access/index.md) |

Each file includes source links and a review date. [Recalculate the weekday comparison](../tools/observed.mjs) using the published aggregates.

## Platform profiles and rate history

| File | What it covers | How to use it |
| --- | --- | --- |
| [Provider directory](providers.csv) | 13 products and services, one role per row | Separate API access, shared inboxes and connectors before shortlisting. |
| [Omnichannel customer service platforms](customer-service-platforms.csv) | Five vendor guides with channel examples | [Test a cross-channel handoff](../research/inbox/omnichannel/index.md). |
| [October 2026 marketing rates](whatsapp-marketing-2026-10.csv) | 12 USD recipient markets | [Compare October and January pricing](../research/whatsapp-api/rate-history/index.md). |

The provider role describes a buying use case. Verify any required certification separately. A missing channel in the sample does not establish that a product lacks it. Vendor links and review dates are included in each table.

## Evidence for buying decisions

| Question | Research | Download |
| --- | --- | --- |
| Who responds during a weekend outage? | [Compare WhatsApp BSP support times](../research/whatsapp-api/support/index.md) | [Support plans and incident scope](support-evidence.csv) |
| Will ownership survive a CRM change? | [Test WhatsApp CRM synchronization](../research/integrations/sync-tests/index.md) | [Five CRM connection paths](whatsapp-crm-integrations.csv) |
| Can a rep see the corrected order? | [Check AI handoffs after a correction](../research/ai/routing/index.md) | [Five AI workflows](ai-customer-service.csv) |
| How many extra buyers cover the spend? | [Calculate break-even buyers](../research/marketing/campaign-audit/index.md) | [36 campaign cost scenarios](cost-scenarios.csv) |

Vendor documentation is linked in each evidence row. Tests describe what to verify during a demo. The cost scenarios use the January 2027 rate card with illustrative margins.

## WhatsApp broadcast software and campaign budgets

[Download the five-platform feature comparison](whatsapp-broadcast-tools.csv) · [Run the segmentation test](../research/marketing/audience-segmentation/index.md) · [Open the calculator](https://yukihan-creator.github.io/cross-border-business-guide/)

The CSV records documented targeting, scheduling and workflow controls. The buyer test column contains questions for a demo. Plan eligibility can change. Check the source URL in each row before purchasing.

## WhatsApp BSP pricing CSV

[View or download whatsapp-bsp-pricing.csv](whatsapp-bsp-pricing.csv) · 4 providers · 20 fee records · Checked December 29, 2026

Compare SaleSmartly, Twilio, 360dialog and Respond.io by fee type and billing unit. Each row links to the provider’s public pricing or help page.

- **Use one billing period.** Annual amounts are full-year totals. Divide by 12 for a monthly equivalent. Do not add the annual and monthly rows together.
- **Separate the charges.** All amounts exclude Meta messaging fees. SaleSmartly’s zero applies only to the extra service fee on its own BSP route. A blank amount for ChatApp means the rate varies.
- **Match the quote.** Compare the same number of users, active contacts and phone numbers. Convert USD and EUR to one currency before comparing totals.

## WhatsApp API buyer acceptance tests

[View or download whatsapp-buyer-tests.csv](whatsapp-buyer-tests.csv) · 17 checks across onboarding, team workflows, messaging, cost and provider changes.

1. Download a copy for each provider and plan. Run the same scenarios with test contacts in a trial workspace.
2. Record **Pass**, **Fail**, **Not tested** or **Not applicable**. Explain exceptions in the notes. Each row links to a related buying guide.
3. Keep evidence in a private location and enter a reference in your copy. Do not publish customer records or credentials in this repository.

These are proposed acceptance tests. The result fields are intentionally blank.

## Available research

| What are you trying to calculate or verify? | Open the research |
|---|---|
| What will the provider charge for two numbers and 12,000 messages? | [Per-message vs. per-number fees](../research/whatsapp-api/bsp-providers/index.md) · [Total API costs](../research/whatsapp-api/pricing/index.md) |
| Can one brand move its numbers without disrupting the others? | [Account ownership, permissions and handover tests](../research/whatsapp-api/multi-brand-bsp/index.md) |
| How many qualified inquiries would justify 1,000 marketing messages? | [Marketing costs and inquiry targets in 12 markets](../research/whatsapp-api/market-benchmark/index.md) |

## WhatsApp marketing costs by country

[View or download whatsapp-marketing-2027-01.csv](whatsapp-marketing-2027-01.csv) · [12-market budget examples](../research/whatsapp-api/market-benchmark/index.md)

The CSV covers 1,000 billable marketing template deliveries per market at the USD list rates effective **January 1, 2027**, in the WhatsApp Business Account’s time zone. The market follows the recipient’s number. Meta messaging fees only.

The three `min_leads` columns count distinct qualified buyers needed to keep the messaging cost per inquiry at or below $3, $5 or $10. They are budget thresholds, not observed response rates. For example, $86 in Malaysia requires 18 buyers at a $5 target because 17 buyers would cost $5.06 each.

Checked December 29, 2026 against [Meta’s pricing schedule](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/), the [January USD table](https://frameconexa.com/en/blog/whatsapp-business-platform-rates-by-country-2027), [Twilio’s base rates](https://www.twilio.com/docs/whatsapp/key-concepts) and [YCloud’s January changes](https://docs.ycloud.com/zh/documentation/overview/update-log/whatsapp-pricing-update-january-2027).

## How to read the figures

- **Provider quotes.** Compare the same number of agents, phone numbers and messages in one currency. Check whether Meta messaging charges are already included.
- **Marketing budgets.** The 12-market table uses USD list rates announced for January 1, 2027. Multiply billable deliveries by the market rate, divide by your target cost per qualified inquiry and round up to a whole buyer.
- **Evidence.** The linked studies cite public documentation. Campaign examples are hypothetical, and the buyer checklists describe tests to run during a trial.

[Check Meta’s current pricing](https://business.whatsapp.com/products/platform-pricing)

## WhatsApp campaign results after refunds

[Metric definitions](../data/measurement.md) · [Sample input](../examples/campaigns.json) · [Calculator](../tools/campaign.mjs) · [Expected output](../examples/campaigns.expected.json)

Run `node tools/campaign.mjs` from the repository root with Node.js. The example compares two fictional campaigns and recalculates the second after five refunds. [Read the worked comparison](../research/field-reports/delivery-replies/index.md).

