// One row per campaign or scenario. See data/measurement.md for cohort rules.
import { readFileSync } from 'node:fs'

const source = process.argv[2] ?? new URL('../examples/campaigns.json', import.meta.url)
const rows = JSON.parse(readFileSync(source, 'utf8'))
if (!Array.isArray(rows) || !rows.length) throw Error('Expected a nonempty JSON array')
const names = new Set()
const ratio = (numerator, denominator) =>
  denominator ? Number((numerator / denominator).toFixed(2)) : null

const results = rows.map(row => {
  const { campaign, attempted, delivered, respondents, paidBuyers, refundedBuyers, costCents } = row
  if (typeof campaign !== 'string' || !campaign.trim() || names.has(campaign.trim())) {
    throw Error('Use a unique, nonempty campaign name')
  }
  names.add(campaign.trim())
  const funnel = [attempted, delivered, respondents, paidBuyers, refundedBuyers]
  if (![...funnel, costCents].every(n => Number.isSafeInteger(n) && n >= 0) ||
      funnel.some((n, i) => i > 0 && n > funnel[i - 1])) {
    throw Error('Check counts and costCents for ' + campaign)
  }
  const retainedBuyers = paidBuyers - refundedBuyers
  return {
    campaign,
    deliveryPct: ratio(100 * delivered, attempted),
    replyPct: ratio(100 * respondents, delivered),
    retainedBuyers,
    retainedPctOfRespondents: ratio(100 * retainedBuyers, respondents),
    costPerRetainedBuyerUSD: ratio(costCents, 100 * retainedBuyers)
  }
})
console.log(JSON.stringify(results, null, 2))
