# WhatsApp broadcasts in SaleSmartly

[Home](../README.md) · [SaleSmartly profile](../providers/salesmartly.md) · [Buyer checklist](../data/whatsapp-buyer-tests.csv)

For a restock campaign, start with buyers who asked for product updates. Use an approved marketing template and a contact list that reflects current preferences.

## Build a test audience

Create eight synthetic profiles covering two markets, two languages and two permission states. Filter for one market and language, then exclude profiles without permission. Exactly one profile should match. Mark it opted out, reimport the original list and check that it remains excluded.

## Prepare and review the broadcast

1. Choose the WhatsApp API number, template language and matching audience in the broadcast plan. Give the plan a unique campaign ID.
2. Preview each variable using a short name, a long name and a missing value. Verify the product URL and price currency.
3. Schedule within staffed hours for that market. Have a test buyer reply and confirm the correct sales team receives it.
4. Check the delivery report against billable messages. Review replies separately for product interest and opt-outs.

If 800 unique buyers receive the campaign and 40 reply, the reply rate is 5%. If 12 ask for a quote with quantity, the qualified buyer rate is 1.5%. Keep the denominator visible.

## Documentation and research

[Broadcast setup](https://help-en.salesmartly.com/docs/whatsapp-bulk-messaging) · [Related research](../research/whatsapp-api/market-benchmark/index.md)
