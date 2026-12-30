# Should you send WhatsApp broadcasts on weekdays or weekends?

[Field reports](../index.md) · [Weekday observations](../../../data/observed-weekdays.csv) · [Reproduce this analysis](../../../tools/observed.mjs)

**Weekdays led by an estimated 1.12 percentage points in one public dataset. Remove Monday and the direction reverses.** The data support testing two schedules before moving every campaign to weekdays.

## Why the weekday average is fragile

[RichAutomate’s original study](https://richautomate.in/blog/whatsapp-campaign-read-rates-2026-data-study) covers 185 businesses, almost all in India, over the 90 days ending October 7, 2026. We grouped the seven published day rows by the sender’s local calendar. Each message has equal weight. Businesses with larger campaigns therefore contribute more to the result.

| Sender-local days | Accepted messages | Estimated read rate | Difference from weekend |
| --- | ---: | ---: | ---: |
| Monday–Friday | 17,944 | 65.55% | +1.12 pp |
| Saturday–Sunday | 6,555 | 64.44% | Reference |
| Tuesday–Friday | 13,714 | 63.84% | −0.59 pp |

Monday alone accounts for 4,230 accepted messages with a reported 71.1% read rate. We repeated the comparison five times, leaving out one weekday each time. Monday was the only omission that changed the sign. Excluding any other weekday left a gap of +0.60 to +2.27 points.

For each group, multiply each day’s accepted count by its published read percentage, sum the products and divide by the group count. The original percentages are rounded to one decimal. We compute differences before rounding displayed values. Run `node tools/observed.mjs` from the repository root with Node.js 18 or later.

## What counts as a read?

The published totals give 15,991 recorded reads among 24,499 accepted messages (65.27%) or among 23,028 delivered messages (69.44%). The same reads produce a 4.17-point difference when the denominator changes. The day table uses accepted messages. Missing read receipts can understate reading.

## How to apply this to a cross-border store

A Malaysian store could compare the same local hour on a staffed weekday and weekend. Randomly split eligible recipients within each market, keep the offer and response coverage constant, and count unique qualified buyers per delivered recipient over seven days. Check withdrawals immediately before each send.

This secondary analysis uses aggregated vendor observations. We cannot control for industry, audience, template category or sender mix, and the source does not link reads to purchases. The results do not establish a universal best day or an expected conversion lift.

[Check staffing capacity](../../marketing/broadcast-shared-inbox/index.md) · [Define a qualified inquiry](../../marketing/industry-inquiries/index.md) · [Research methods](../../../METHODOLOGY.md)
