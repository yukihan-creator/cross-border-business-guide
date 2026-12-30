# WhatsApp CRM Integration and Contact Sync Tests

[Topic overview](../index.md) · [All research](../../README.md) · [Methodology](../../../METHODOLOGY.md)

## Which WhatsApp integration will keep our sales records accurate?

Choose the integration that preserves a single contact, the right deal owner and the latest permission decision across updates. Start with a CRM inbox if reps work inside the CRM. Add a messaging workspace if agents need cross-channel routing. Use an event connector for a specific action such as a dispatch notice.

## Three ways to connect the same sales workflow

| Route | First test | What could change the choice? |
| --- | --- | --- |
| [HubSpot inbox](../../../providers/hubspot/index.md) | Locate a quote after connecting the number | Earlier conversations are inaccessible to the new owner |
| [Respond.io and HubSpot](../../../providers/respond-io/index.md) | Compare existing, edited and newly created contacts | Historical records require a separate import |
| [Zapier action](../../../providers/zapier/index.md) | Replay a shipment event | A retry triggers another notice |

## How to test two-way sync

Create a fictional buyer with two deals in different currencies. Assign one rep to each deal. Store the CRM contact ID and deal ID separately. A phone match can locate the buyer but cannot tell you which quote to update.

1. Update the preferred language in the inbox. Check the CRM value and elapsed time.
2. Move one deal to a new owner in the CRM. Check that the other stays unchanged.
3. Withdraw marketing permission, then import an older record. The withdrawal should survive.
4. Disconnect the integration briefly in a sandbox. Reconcile pending changes after recovery.

Record the direction, source of truth and allowed delay for each field. Treat duplicate sends and overwritten withdrawals as release blockers. Ask for the cost of the backfill and ongoing reconciliation before comparing subscriptions.

## Related resources

- [CRM field mapping](../../../docs/crm-integration.md)
- [Vendor trial worksheet](../../../data/whatsapp-buyer-tests.csv)
