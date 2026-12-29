# Tracking ad inquiries and qualified leads in SaleSmartly

[Home](../README.md) · [SaleSmartly profile](../providers/salesmartly.md) · [Buyer checklist](../data/whatsapp-buyer-tests.csv)

A click, a new message, a qualified inquiry and a paid order are separate events. Decide what counts as a qualified buyer before reporting campaign performance.

## Define the records

| Event | Evidence | Common error |
|---|---|---|
| Ad click | Ad platform click report | Assuming a click creates a conversation |
| First message | Inbound message ID with available referral data | Assigning unknown sources to the latest campaign |
| Qualified inquiry | Sales review with product and quantity | Counting every follow-up as a new lead |
| Paid order | Order ID and payment status | Reporting an unpaid quote as revenue |

## Run a controlled example

Use one test contact to enter through two ads and place one synthetic order. Retain the earliest and latest known referral separately. Choose a single attribution rule for the report, deduplicate on order ID and reconcile any refunds.

If your team uses an integration to send events back to an ad platform, confirm channel support, event mapping and receipt logs first. SaleSmartly’s October 2026 update documents Messenger CAPI reporting. Check WhatsApp and TikTok independently before promising the same behavior.

## Documentation and research

[Channel updates](https://help-en.salesmartly.com/docs/changelog202610) · [Webhook events](https://help-en.salesmartly.com/docs/webhook-use) · [Related research](../research/whatsapp-api/access/index.md)
