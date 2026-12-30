# WhatsApp Campaign Audit: Delivery, Replies and Repeat Orders

[Topic overview](../index.md) · [All research](../../README.md) · [Methodology](../../../METHODOLOGY.md)

## Can a campaign with fewer replies generate more orders?

Yes. In this worked example, a replenishment reminder generates 12 paid orders from 36 respondents while a broad offer produces eight from 80. This is a synthetic reconciliation exercise. It contains no vendor performance data or customer records.

## Reproduce the comparison

Assume one message per buyer, equal campaign costs of $240 each and a seven-day observation window. Count each responding buyer once and only their first paid, non-refunded order after replying.

| Measure | Broad offer | Replenishment |
| --- | ---: | ---: |
| Attempted messages | 1,000 | 1,000 |
| Delivered | 800 | 900 |
| Unique respondents | 80 | 36 |
| Paid buyers | 8 | 12 |
| Reply rate per delivery | 10% | 4% |
| Paid buyers per respondent | 10% | 33.33% |
| Cost per paid buyer | $30 | $20 |

The reminder costs one-third less per paid buyer. Its reply rate is six percentage points lower. A dashboard ranking campaigns by replies alone would favor the broad offer.

## What could reverse the result?

If five reminder orders are refunded before the reporting cutoff, seven remain. Cost rises to $34.29 per paid buyer, higher than the broad offer. Publish the cutoff and refresh late refunds.

For a real audit, join message ID, recipient, campaign ID and order ID. Deduplicate retries, separate unmatched payments and report purchases without replies separately. The groups may differ in buying intent. A randomized holdout within each eligible segment is needed to estimate incremental lift.

## Related resources

- [Select an audience](../../../research/marketing/broadcast-risk/index.md)
- [Trace ad leads](../../../research/integrations/whatsapp-ad-attribution/index.md)
- [Campaign cost inputs](../../../data/whatsapp-marketing-2027-01.csv)
