# WhatsApp customer segmentation for ecommerce campaigns

[Marketing research](../index.md) · [Compare five broadcast tools](../../../data/whatsapp-broadcast-tools.csv) · [Buyer tests](../../../data/whatsapp-buyer-tests.csv)

## Which customers should receive a replenishment offer?

Start with buyers who are likely to need the product again. Check that permission covers this brand and type of promotion. Remove withdrawals, new purchases and unresolved disputes before splitting the audience by market and preferred language. A previous order alone does not establish permission.

## Build a segment that changes with the order book

Imagine a store selling replacement filters. Its own order history suggests a reorder interval of 45 to 60 days. This interval is an example. Calculate it separately for each product and pack size.

| Decision | Field to inspect | Example rule |
| --- | --- | --- |
| Is a reminder timely? | Last fulfilled order and SKU | Include the same filter family purchased 45–60 days ago |
| Is a promotion welcome? | Permission scope, timestamp and latest withdrawal | Skip missing evidence and unresolved conflicts |
| Has the buyer reordered? | Paid and pending orders across channels | Exclude new paid orders and hold pending checkouts |
| Is another conversation active? | Open returns and sales quotes | Route to the owner for review |
| Which version should launch? | Language preference and recipient market | Pick one matching approved version or hold for review |

Deduplicate by recipient within the campaign. Keep a reason for each exclusion so the team can explain why the CRM list and the final audience differ.

## Which WhatsApp broadcast tools support segmentation?

[SaleSmartly](../../../providers/salesmartly.md) documents recipient filtering in its broadcast workflow. [Wati](../../../providers/wati/index.md) describes contact attribute filters, while [SleekFlow](../../../providers/sleekflow/index.md) supports lists or conditions and determines the audience count at send time. [Respond.io](../../../providers/respond-io/index.md) uses segments and channel eligibility. [Manychat](../../../providers/manychat/index.md) supports lists and additional targeting conditions. The [comparison CSV](../../../data/whatsapp-broadcast-tools.csv) links each claim to the relevant vendor guide.

**Run a late-change test.** Schedule four fictional eligible recipients. Have one reorder, one withdraw and one enter a refund dispute before dispatch. Only the unchanged buyer should remain under these rules. Check the timestamp of the last order sync and whether a manual refresh is necessary. A dynamic list cannot compensate for stale source data.

[WhatsApp Messaging Policy](https://business.whatsapp.com/policy) · [Risk checklist](../broadcast-risk/index.md) · [Measure repeat purchases](../returning-customer-promotions/index.md) · [Plan reply capacity](../broadcast-shared-inbox/index.md)
