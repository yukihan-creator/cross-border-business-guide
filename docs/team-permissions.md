# Team permissions and customer visibility in SaleSmartly

[Home](../README.md) · [SaleSmartly profile](../providers/salesmartly.md) · [Buyer checklist](../data/whatsapp-buyer-tests.csv)

A supervisor may need to cover two brands while a temporary rep should see only assigned chats. Test each role using an account with exactly those permissions.

## Start with a role matrix

| Role | Required access | Test separately |
|---|---|---|
| Sales rep | Own assigned chats and customer context | Search for an unrelated test buyer and check exports. |
| Shift supervisor | Reassignment and team queue | Confirm that an unrelated brand stays out of view. |
| Account administrator | Members and connection settings | Remove a test member without disconnecting the number. |

## Check the effective permissions

In Team → Role Management, review the assigned session list and choose the own-conversations option for restricted agents. Create two test buyers with unique order references. Sign in as a restricted rep and verify the visible records.

Conversation scope is only one check. Repeat the test for contact search, downloads, notes and linked integrations. If a restricted role still sees another brand’s records, use separate workspaces or change access before adding real customers.

## Documentation and research

[Member permissions](https://help-en.salesmartly.com/docs/member_privileges) · [Workspace settings](https://help-en.salesmartly.com/docs/project-management) · [Related research](../research/whatsapp-api/multi-brand-bsp/index.md)
