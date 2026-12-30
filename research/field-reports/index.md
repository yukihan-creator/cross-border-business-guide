# How can teams run a repeatable messaging trial?

[Research directory](../README.md) · [Guide home](../../README.md) · [Download acceptance tests](../../data/whatsapp-buyer-tests.csv)

This page is a study protocol. No live customer outcomes have been published here. Start with synthetic accounts and an agreed script. Record the product edition, market, test date and account type.

**Reproduce the refund scenario** · [Metric definitions and calculation steps](../../data/measurement.md) · [Sample data](../../examples/campaigns.json) · [Expected results](../../examples/campaigns.expected.json)

## Six companies across three industries

[Compare reported outcomes](industry-outcomes/index.md) · [Download the source table](../../data/industry-outcomes.csv)

The review separates [retail attribution](../cross-border-business/ecommerce/index.md), [export lead quality](../cross-border-business/export-b2b/index.md) and [travel booking operations](../cross-border-business/travel/index.md). Each result is tied to its original publisher and comparison.

## Secondary analysis of public observations

[Weekday and weekend read rates](broadcast-weekdays/index.md) · [Source rows](../../data/observed-weekdays.csv) · [Reproduction script](../../tools/observed.mjs)

[Education admissions cases](../cross-border-business/education-inquiries/index.md) compare published outcomes with different measurement definitions. These public reports are separate from the simulated exercises below.

## Independent studies

1. [Recalculate campaign outcomes](delivery-replies/index.md) — Can a campaign with fewer replies generate more orders?
2. [Check CRM migration evidence](crm-backfill/index.md) — Can a successful connection still leave agents without customer history?

## What to check

| Decision | Test | Evidence |
|---|---|---|
| Scope | Select one workflow and write down the expected outcome. | Test ID, configuration and documented exclusions. |
| Repeatability | Run the same scenario with two shifts and a second language. | Timestamps and anonymized outcomes for every attempt. |
| Disagreement | Have a second reviewer assess ambiguous cases. | Reasons for any changed classification. |
| Publication | Aggregate results and remove identifying details. | Sample size, missing cases, limitations and review date. |

## Example protocol for Malaysia

Run the same stock inquiry in Malay, English and Chinese. Ask for 50 cartons excluding freight, then transfer the conversation to a new shift. Verify quantity, packaging unit, currency and freight terms separately.

Use one row per scenario and language. Mark a test blocked if a required integration was unavailable. Include blocked tests in coverage reporting and keep them out of the pass-rate denominator. Report both counts. Never label a simulated result as a customer benchmark.

## Next steps

[Download trial worksheet](../../data/whatsapp-buyer-tests.csv) · [Research standards](../../METHODOLOGY.md)
