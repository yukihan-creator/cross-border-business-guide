# WhatsApp CRM Migration: What Happens to Existing Contacts?

[Topic overview](../index.md) · [All research](../../README.md) · [Methodology](../../../METHODOLOGY.md)

## Can a successful connection still leave agents without customer history?

Yes. A contact record, the prior chat transcript and an open deal are separate records. This desk review compares what two vendor help pages establish and proposes a migration check. It does not report a live implementation.

## What the documentation establishes

| Source reviewed on December 30, 2026 | Relevant evidence | What remains to test |
| --- | --- | --- |
| [Respond.io HubSpot integration](https://respond.io/help/integrations/hubspot) | Enabling contact sync does not automatically populate every existing contact | Whether an imported contact matches the next incoming message |
| [HubSpot WhatsApp inbox](https://knowledge.hubspot.com/inbox/connect-whatsapp-to-the-conversations-inbox) | HubSpot documents how to connect a WhatsApp channel to its inbox | Which previous conversations appear under the chosen connection method |

These pages cover different operations. A connector that populates CRM fields may still leave historical messages in the old inbox. Ask the implementation team to demonstrate both on the selected plan.

## Reconcile a pilot before switching

Prepare four fictional buyers. Leave one unchanged, update one after setup, import one with a different phone format and create one new buyer. Give each an earlier conversation and a distinct deal reference in the source system where applicable.

Record the destination ID, owner, most recent visible message and permission state for each. Reopen the imported buyer's thread. Require one matching contact and the correct quote. Document how agents retrieve older records that remain in an archive.

Keep the original workspace accessible through reconciliation. Stop the rollout if records merge across brands or a prior withdrawal disappears.

## Related resources

- [Respond.io profile](../../../providers/respond-io/index.md)
- [HubSpot profile](../../../providers/hubspot/index.md)
- [Run the sync tests](../../../research/integrations/crm/index.md)
