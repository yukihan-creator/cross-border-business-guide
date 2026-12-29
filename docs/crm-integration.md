# Connecting SaleSmartly conversations to a CRM

[Home](../README.md) · [SaleSmartly profile](../providers/salesmartly.md) · [Buyer checklist](../data/whatsapp-buyer-tests.csv)

Start with a buyer who replies twice about the same order. The CRM should show one contact, one order and two distinct replies. A webhook can notify your integration when something changes. Your integration decides which CRM record to update.

## Define the source for each field

| Field | Suggested owner | Conflict rule |
|---|---|---|
| Customer identity | CRM customer ID plus brand | Review uncertain matches before merging. |
| Message history | Messaging platform | Use the message ID to avoid replaying an event twice. |
| Delivery address | Order system | Record a proposed correction in chat. Update the order only after confirmation. |
| Marketing preferences | Consent record | Preserve a later opt-out during imports. |

## Validate before rollout

Use a test workspace and synthetic order. Confirm that a second reply appends to the existing deal. Replay one event and check that the deal count stays at one. Change the owner and verify that the next reply reaches the assigned rep.

Ask which events, API permissions and connector features are available on your plan. Keep redacted IDs, timestamps and before-and-after field values as evidence.

## Documentation and research

[Webhook guide](https://help-en.salesmartly.com/docs/webhook-use) · [Import and export](https://help-en.salesmartly.com/docs/Customer-Information) · [Related research](../research/whatsapp-api/access/index.md)
