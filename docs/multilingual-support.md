# Multilingual customer support in SaleSmartly

[Home](../README.md) · [SaleSmartly profile](../providers/salesmartly.md) · [Buyer checklist](../data/whatsapp-buyer-tests.csv)

A Malaysian wholesale buyer might ask a question in Malay, confirm quantity in English and use a Chinese product name. Test translation on mixed messages before using it for quotes.

## Review the commercial details

Enable the relevant incoming and outgoing translation options. Use synthetic messages containing a model number, a currency, a delivery date and a negation.

| Test message | Critical detail |
|---|---|
| “50 cartons, not 50 units” | Keep the packaging unit and negation. |
| “RM 1,250 before freight” | Preserve the currency and freight exclusion. |
| “Ship after 3 April” | Avoid an ambiguous date or an earlier promise. |

## Set a review rule

Ask a fluent reviewer to compare the original and translated message. Flag any change to price, quantity, delivery obligation or warranty terms. Before confirming a quote, send a short summary with explicit units and let the buyer confirm. Keep original wording available to the next shift.

## Documentation and research

[Translation settings](https://help-en.salesmartly.com/docs/customer-language-translation-new) · [Related research](../research/whatsapp-api/providers/index.md)
