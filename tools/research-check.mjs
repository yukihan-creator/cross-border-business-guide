// Node 18+. Run from the repository root with node tools/research-check.mjs
// No network requests. Input represents one seven-day cohort, one campaign per lead.
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8')
const pct = (n, d) => d ? Number((100 * n / d).toFixed(2)) : null

function rates(month) {
  const [header, ...lines] = read('data/whatsapp-marketing-' + month + '.csv')
    .trim().split(/\r?\n/).map(line => line.split(',').map(v => v.trim().replace(/^"|"$/g, '')))
  // Only the first two fields are needed for the calculation. These snapshots use simple CSV.
  assert.deepEqual(header.slice(0, 2), ['market', 'usd_per_delivery'])
  const map = new Map()
  for (const row of lines) {
    const [name, rate] = row
    assert.equal(row[header.indexOf('effective_from')], month + '-01')
    assert.equal(row[header.indexOf('message_category')], 'marketing')
    assert.match(rate, /^\d+\.\d{4}$/)
    assert.ok(name && !map.has(name))
    map.set(name, Number(rate.replace('.', '')))
  }
  assert.equal(map.size, 12)
  return map
}
const old = rates('2026-10'), next = rates('2027-01')
const changes = []
for (const [market, before] of old) {
  assert.ok(next.has(market))
  const after = next.get(market)
  if (before !== after) changes.push({market, changePct:pct(after-before,before), savingsUSDPer10000:before-after})
}
const mix = ['India','Indonesia','Malaysia']
const spend = map => mix.reduce((sum,m) => sum + map.get(m), 0)
const octoberUSD = spend(old), januaryUSD = spend(next)
const input = JSON.parse(read('examples/inquiry-events.json'))
assert.equal(input.window_days, 7)
assert.equal(input.synthetic, true)
const people = new Map()
let duplicates = 0
for (const {lead, sector, ad, stage, outcome} of input.events) {
  assert.ok(lead && sector && (ad === null || (typeof ad === 'string' && ad.trim())))
  assert.ok(['delivered','replied','qualified'].includes(stage))
  if (stage === 'replied') assert.ok(['resolved','human','missed'].includes(outcome))
  else assert.equal(outcome, undefined)
  const row = people.get(lead) ?? {sector, ad, stages:new Set()}
  assert.equal(row.sector, sector)
  assert.equal(row.ad, ad)
  if (row.stages.has(stage)) {
    if (stage === 'replied') assert.equal(row.outcome, outcome)
    duplicates++
    continue
  }
  row.stages.add(stage)
  if (stage === 'replied') row.outcome = outcome
  people.set(lead, row)
}
const sectors = new Map(), bySource = new Map()
const ai = {resolved:0, human:0, missed:0}
for (const {sector, ad, stages, outcome} of people.values()) {
  assert.ok(stages.has('delivered'))
  assert.ok(!stages.has('qualified') || stages.has('replied'))
  const g = sectors.get(sector) ?? {delivered:0,replied:0,qualified:0}
  for (const stage of stages) g[stage]++
  sectors.set(sector,g)
  if (outcome) ai[outcome]++
  const source = ad ?? 'unattributed'
  bySource.set(source,(bySource.get(source) ?? 0) + Number(stages.has('qualified')))
}
for (const g of sectors.values()) {
  g.replyPct = pct(g.replied,g.delivered)
  g.qualifiedPerDeliveryPct = pct(g.qualified,g.delivered)
  g.qualifiedPerReplyPct = pct(g.qualified,g.replied)
}
const report = {rates:{changes,octoberUSD,januaryUSD,savingsPct:pct(octoberUSD-januaryUSD,octoberUSD)},
  syntheticInquiries:{duplicates, bySector:Object.fromEntries(sectors),
    qualifiedBySource:Object.fromEntries(bySource),ai}}
console.log(JSON.stringify(report,null,2))
