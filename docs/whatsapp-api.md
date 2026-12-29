# WhatsApp Business API setup in SaleSmartly

[Home](../README.md) · [SaleSmartly profile](../providers/salesmartly.md) · [Buyer checklist](../data/whatsapp-buyer-tests.csv)

A sales team moving from a phone to a shared inbox needs to decide what happens to its existing number before starting registration. SaleSmartly offers its own BSP route and a ChatApp route. Ask which party handles billing and which connection supports the number you want to keep.

## Choose a path

| Current number | First action | What to confirm |
|---|---|---|
| New number | Open Integration → WhatsApp API and start registration. | An authorized admin can select the correct Meta business portfolio and receive the verification code. |
| WhatsApp Business App | Check whether Business Account Coexistence is offered for this number. | The phone remains usable. Confirm which messages appear in the shared inbox. |
| Existing API provider | Record the WABA, current partner and routing before making changes. | Get a written transition plan for templates, incoming replies, billing and rollback. |

## Test a real workflow with a test buyer

1. Assign an agent and a backup. Have a test buyer ask for a quote and reply from the shared inbox.
2. Send an approved order update to an opted-in test number. Capture the delivery status and the sender shown on the phone.
3. Reply from the phone after changing the assigned agent. Check that the new agent can see the previous quote and the CRM has one record.

If a number passes verification but messages do not arrive, check the connection status, inbound routing and agent visibility separately. Keep the message ID and timestamp for support.

## Documentation and research

[Registration options](https://help-en.salesmartly.com/docs/how-to-register-whatsapp-business-api) · [Coexistence](https://help-en.salesmartly.com/docs/wa-coexistence) · [Related research](../research/whatsapp-api/application-options/index.md)
