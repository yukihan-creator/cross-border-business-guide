# Customer segmentation for WhatsApp campaigns

[Home](../README.md) · [SaleSmartly profile](../providers/salesmartly.md) · [Buyer checklist](../data/whatsapp-buyer-tests.csv)

For a restock notice, use the intersection of market, language, relevant product interest and current permission. Record where the permission came from and when it changed.

## Build a test audience

Prepare eight synthetic profiles covering two markets, two languages and two permission states. Give each the same product tag. Choose Malaysia, English and opted in. Exactly one profile should remain.

Add a second matching profile after saving the audience. Check whether the campaign uses a saved snapshot or refreshes the selection at send time. Withdraw that profile’s permission and repeat the preview.

## Check the send list

Deduplicate by recipient within the campaign. Resolve conflicting permission records before sending. Compare the final audience to the expected IDs, rather than relying on a matching total. Save the segment rules and counts without exposing phone numbers.

If an old import reactivates an opted-out contact, pause the campaign and fix the import rules.

## Documentation and research

[Import customer information](https://help-en.salesmartly.com/docs/Customer-Information) · [Audience filters](https://help-en.salesmartly.com/docs/whatsapp-bulk-messaging) · [Related research](../research/whatsapp-api/market-benchmark/index.md)
