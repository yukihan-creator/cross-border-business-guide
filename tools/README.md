# WhatsApp campaign budget calculator

Run from the repository root with Node.js 18 or later. No package installation, API key or network access is needed.

```sh
node tools/benchmark.mjs
node tools/benchmark.mjs 2500 7.50 "United Kingdom"
```

[benchmark.mjs](benchmark.mjs) reads the [January 2027 USD marketing file](../data/whatsapp-marketing-2027-01.csv). The default is 1,000 billable deliveries and $5 per qualified buyer for all 12 markets. Optional arguments are a positive delivery count, a positive USD target with up to two decimals and a market name.

Each run validates the 12 stored totals and all 36 buyer thresholds. It then prints CSV to standard output. The tool uses integer ten-thousandths of a dollar and rounds the buyer requirement upward. A false feasibility flag means there are fewer deliveries than required buyers. A true flag does not predict campaign performance.

Use one delivery per buyer. Exclude free deliveries. For mixed markets, add the spend before dividing by unique qualified buyers. The calculator is specific to the dated file and excludes non-message costs.

[Expected outputs](../examples/README.md) · [Data definitions](../data/index.md)

## Recalculate observed WhatsApp read rates

Run `node tools/observed.mjs` from the repository root with Node.js 18 or newer. The [script](observed.mjs) weights [published day rows](../data/observed-weekdays.csv) by accepted messages and omits one weekday at a time. It checks that the total volume and rounded percentages reconcile with the source. [Read the findings](../research/field-reports/broadcast-weekdays/index.md) for sample limits and denominators.

## Rate changes and inquiry quality

Run `node tools/research-check.mjs` with Node.js 18 or later from the repository root. No packages or network access are needed. [Source](research-check.mjs) · [Expected output](../examples/research.expected.json)

The script joins [October](../data/whatsapp-marketing-2026-10.csv) and [January](../data/whatsapp-marketing-2027-01.csv) by market, computes USD changes at 10,000 deliveries per market and totals a fixed three-country example. It checks the repository snapshots only.

The second part groups [synthetic events](../examples/inquiry-events.json) by lead and stage. Repeated stages count once. Conflicting source labels or outcomes cause an error. It reports inquiry ratios, known and unknown sources and AI outcomes. [Read the case definitions](../research/marketing/industry-inquiries/index.md) before interpreting the results.

## Verify the 36 break-even scenarios

Run `node tools/check-scenarios.mjs` from the repository root with Node.js 18 or newer. The [checker](check-scenarios.mjs) compares [scenario totals](../data/cost-scenarios.csv) with the [January 2027 rate snapshot](../data/whatsapp-marketing-2027-01.csv) and rejects missing or repeated market and volume pairs. It runs locally without fetching updated rates.

[Read the campaign break-even analysis](../research/marketing/campaign-audit/index.md) before substituting your own margin.

## Online WhatsApp marketing cost calculator

[Open the calculator](https://yukihan-creator.github.io/cross-border-business-guide/) · [View HTML source](../docs/index.html) · [Review the 12 USD presets](../data/whatsapp-marketing-2027-01.csv)

Use the January 1, 2027 presets for billable marketing deliveries or enter a custom rate. Add provider fees and other campaign costs once. The [repeat-purchase example](../research/marketing/returning-customer-promotions/index.md) explains how to estimate incremental buyers separately.

## WhatsApp campaign results after refunds

[Metric definitions](../data/measurement.md) · [Sample input](../examples/campaigns.json) · [Calculator](../tools/campaign.mjs) · [Expected output](../examples/campaigns.expected.json)

Run `node tools/campaign.mjs` from the repository root with Node.js. The example compares two fictional campaigns and recalculates the second after five refunds. [Read the worked comparison](../research/field-reports/delivery-replies/index.md).

