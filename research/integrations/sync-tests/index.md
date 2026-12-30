# WhatsApp CRM sync tests for HubSpot and custom integrations

[CRM research](../index.md) · [Five documented integration paths](../../../data/whatsapp-crm-integrations.csv) · [Research methods](../../../METHODOLOGY.md)

## Which WhatsApp integration keeps the right sales owner?

Start with the record that decides who can act. A B2B distributor may need the owner of an open quote. A support desk may only need the latest contact details. Test those requirements separately before importing real records.

| Requirement | Documented starting point | What still needs a trial |
| --- | --- | --- |
| Custom CRM receives customer changes | [SaleSmartly webhooks](https://help-en.salesmartly.com/docs/webhook-use) can notify an external system when customer fields change | Whether your receiver handles repeat events and writes back correctly |
| HubSpot owns contact data | [Respond.io contact sync](https://respond.io/help/integrations/hubspot) covers new or changed HubSpot contacts after activation | How unchanged contacts enter the new inbox |
| Both teams update ownership | [Wati](https://support.wati.io/en/articles/12000468-how-to-sync-contacts-and-set-up-lead-routing-between-hubspot-and-wati) describes two-way property and owner sync | Conflict handling during reassignment |
| An integration maps users | [SleekFlow](https://help.sleekflow.io/en_US/hubspot-integration) documents one-way user mapping to HubSpot | How an incoming contact gets a local owner |
| Earlier chats matter | [HubSpot coexistence](https://knowledge.hubspot.com/inbox/connect-a-whatsapp-number-to-hubspot-using-coexistence) imports up to 180 days of chat history with placeholders for past media | Where staff retrieve an old purchase order attachment |

## Run a conflict test before migration

Create a fictional buyer with two deals, one in MYR and one in USD. Record each deal ID, owner and version. Let the buyer change their contact email while a supervisor reassigns only the MYR quote.

1. Capture the source timestamp and destination ID for each change.
2. Replay the email change twice, then submit an older update. Confirm that one contact retains the latest address.
3. Have the buyer reply about the USD quote. Verify that its original owner receives it and no MYR details appear in the reply.
4. Withdraw promotion permission and repeat the import. Check whether the withdrawal survives.

Preserving a contact owner does not establish deal-level routing. If the inbox cannot identify the correct deal, require an explicit quote reference before automatic assignment. Record partial results and exceptions per field. These are proposed tests, with no vendor pass scores.

[Backfill evidence](../../field-reports/crm-backfill/index.md) · [Returning buyer assignment](../../ai/sales-assignment/index.md) · [SaleSmartly profile](../../../providers/salesmartly.md)
