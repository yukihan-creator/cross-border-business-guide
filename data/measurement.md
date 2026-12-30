# WhatsApp campaign metrics and refund adjustments

[Data directory](README.md) · [Worked comparison](../research/field-reports/delivery-replies/index.md) · [Research](../research/README.md)

Use this model to compare reply-led sales campaigns with one attempted message per unique recipient. Pick a common reporting currency, observation window and refund cutoff before comparing results. The example follows buyers for seven days after delivery.

## Prepare the cohort

Deduplicate recipients within each campaign. Count buyers who reply at least once after delivery, then count those respondents who pay within the window after replying. Attribute each order once. Track purchases without replies separately. Remove a buyer only when all qualifying purchases have been fully refunded by the cutoff.

| JSON field | Meaning |
| --- | --- |
| campaign | Unique campaign or scenario name |
| attempted | Distinct recipients with an attempted send |
| delivered | Recipients with confirmed delivery |
| respondents | Delivered recipients who replied |
| paidBuyers | Respondents with a qualifying payment before refunds |
| refundedBuyers | Paid buyers with no retained purchase at cutoff |
| costCents | Total allocated spend in US cents, including any assigned fixed costs |

## Reproduce the example

Run with Node.js from the repository root. The script reads local JSON and prints results without sending data anywhere.

```sh
node tools/campaign.mjs
node tools/campaign.mjs examples/campaigns.json
```

[Input](../examples/campaigns.json) · [Calculator](../tools/campaign.mjs) · [Expected output](../examples/campaigns.expected.json)

Delivery rate uses attempted recipients as the denominator. Reply rate uses deliveries. The retained conversion rate divides retained buyers by respondents. Cost per retained buyer divides spend in dollars by paid buyers minus refunded buyers. A zero denominator returns `null`. The calculator rejects negative values, duplicate labels and impossible funnel counts.

The last example repeats the reminder with five refunds. Treat this as an alternative scenario and never add it to the original campaign. Compare $240 / 12 = $20 with $240 / 7 = $34.29. These figures illustrate sensitivity to refunds. Estimating incremental sales requires a separate comparison group.

Keep raw customer identifiers and exports out of this public repository.
