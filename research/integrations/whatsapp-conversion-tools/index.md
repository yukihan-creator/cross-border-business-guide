# WhatsApp Conversion Tracking Tools for Ad Campaigns

[Topic overview](../index.md) · [All research](../../README.md) · [Methodology](../../../METHODOLOGY.md)

## Do you need an inbox, a CRM or a conversion API?

Use the inbox to identify the conversation, the CRM to record qualification and the order system to confirm payment. Add a conversion integration when an ad platform needs to receive a supported event. Choose the tool based on the first point where your records stop matching.

## Identify the missing evidence

| Problem | Demonstration to request | Evidence to retain |
| --- | --- | --- |
| Agents cannot identify the campaign | Open a new ad inquiry and an organic chat | Available referral fields and a distinct unknown-source bucket |
| Every greeting counts as a lead | Record product, quantity and destination before qualification | Owner and first qualification time |
| A workflow reports duplicate leads | Apply the same tag twice and replay a failed sync | One accepted event for the same qualification |
| Reported sales exceed paid orders | Cancel a test order and review the reporting cutoff | Order reference, payment state and correction record |

## Run a buyer test

In a [SaleSmartly](../../../providers/salesmartly.md) demo, ask the team to show the original ad context, a rep marking an inquiry as qualified and the resulting workflow log. Verify the exact destination, event name and availability for your account. A successful submission alone cannot establish a sale or prove that an ad received credit.

For a fictional test, 40 incoming chats produce 16 qualified inquiries. A retry creates 17 transmission attempts. If the destination deduplicates one repeat, the expected count is 16 unique events. Verify the destination report separately and investigate any difference in reporting windows or matching.

Only send permitted fields through a supported integration. Use fictional records for demonstrations. Keep the customer’s message body out of public examples.

## Related resources

- [Compare acquisition costs](../../../research/integrations/whatsapp-ad-attribution/index.md)
- [Test CRM synchronization](../../../research/integrations/crm/index.md)
- [Review ad attribution fields](../../../docs/ad-attribution.md)
