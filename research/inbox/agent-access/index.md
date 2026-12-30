# WhatsApp API for multiple agents: who can see a customer's conversation?

[Inbox research](../index.md) · [Eight documented controls](../../../data/product-feature-evidence.csv) · [Team permissions](../../../docs/team-permissions.md)

A sales agent may need the conversation while a supervisor needs reassignment rights. A contractor may need neither the phone number nor an export. Check conversation access, contact visibility, routing and export rights separately when choosing a shared WhatsApp inbox.

## How four platforms define access

| Platform | What the documentation establishes | Boundary to verify |
| --- | --- | --- |
| [SaleSmartly](../../../providers/salesmartly.md) | A [custom role](https://help-en.salesmartly.com/docs/member_privileges) can limit the assigned conversation list to the user's chats. [Contact display settings](https://help-en.salesmartly.com/docs/customer-privacy-encryption-display) can hide phone and email details in chat. | Check access through the contact list, exports and previously opened chats after a transfer. |
| [Wati](https://support.wati.io/en/articles/11865694-how-to-restrict-operators-to-view-only-their-assigned-conversations) | Chat Visibility is documented for Business-plan operators on WhatsApp. Administrators retain access. | Check Instagram and Messenger separately. The documented WhatsApp restriction does not cover them. |
| [Respond.io](https://respond.io/help/workspace-settings/users) | Agent visibility can include assigned collaborations. The guide lists phone and email masking on Advanced and Enterprise. | Check collaboration access and whether the quoted plan includes masking. |
| [SleekFlow](https://help.sleekflow.io/en_US/roles-and-permissions-) | A user can qualify for their own conversation view through assignment, collaboration or a mention. Exporting contacts has a separate permission. | Test a mention in a restricted queue and review the export role. |

## What happens when the original agent is offline?

[SaleSmartly’s chat settings](https://help-en.salesmartly.com/docs/setting-of-chat/) describe a returning-visitor option that can route a conversation back to the original member even at capacity. Offline reception determines whether that member can receive it while away. A team promising a quick reply should check how the next shift sees waiting customers.

## A three-person acceptance test

1. Use a sandbox with a fictional buyer, two ordinary agents and a supervisor. Give only the first agent the quote.
2. Have the second agent search for the buyer, inspect a saved conversation link and check the contact list. Record every visible field.
3. Transfer ownership. Repeat the checks from both accounts and record when access changes.
4. Take the new owner offline. Send one follow-up and check who is notified, who can reply and whether the supervisor can reconstruct the transfer.

Fail the trial if an unauthorized user sees the quote or can export restricted details. These are proposed acceptance criteria. We reviewed vendor documentation on December 30, 2026 and did not conduct logged-in product tests.

[Multi-brand permissions](../permissions/index.md) · [Returning buyer assignment](../../ai/sales-assignment/index.md) · [Compare omnichannel inboxes](../omnichannel/index.md)
