# Worked examples

[Market rates](../data/whatsapp-marketing-2027-01.csv) · [Full study](../research/whatsapp-api/market-benchmark/index.md) · [Calculator](../tools/benchmark.mjs)

## Industry inquiry examples

[Input events](inquiry-events.json) · [Expected results](research.expected.json) · [Script](../tools/research-check.mjs) · [Industry cases](../research/marketing/industry-inquiries/index.md)

Run `node tools/research-check.mjs` at the repository root. The example uses fictional lead IDs in a single seven-day cohort. Each lead has one sector and one source label. A null source stays unattributed. The three stages are delivered, replied and qualified. Reply outcomes distinguish automated resolution, human handoff and missed requests. The separate rate section uses published list prices.

## Compare one quote across markets

Run these commands from the repository root with Node.js 18 or later. Each produces one data row. Compare them in order with [the expected output](marketing.expected.csv).

```sh
node tools/benchmark.mjs 1000 5 Malaysia
node tools/benchmark.mjs 500 5 Singapore
node tools/benchmark.mjs 1000 0.01 Malaysia
```

In the first example, $86 of fees requires 18 unique qualified buyers at $5 each. In the second, $36.60 requires eight. In the last, 8,600 buyers would have to qualify from just 1,000 deliveries. Even a perfect response rate cannot meet that target.

## Turn a cost target into a sales check

Assume 18 buyers request a quote and four place paid orders. If one order is fully refunded, three orders remain. The message-only spend per retained order is $86 ÷ 3 = $28.67. A gross profit of $25 per retained order yields $75, leaving an $11 shortfall before labor or software.

These examples use synthetic outcomes. A reply, a qualified inquiry and a paid order are different events.

## WhatsApp campaign results after refunds

[Metric definitions](../data/measurement.md) · [Sample input](../examples/campaigns.json) · [Calculator](../tools/campaign.mjs) · [Expected output](../examples/campaigns.expected.json)

Run `node tools/campaign.mjs` from the repository root with Node.js. The example compares two fictional campaigns and recalculates the second after five refunds. [Read the worked comparison](../research/field-reports/delivery-replies/index.md).

