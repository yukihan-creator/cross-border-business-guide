// Node 18+. From the repository root: node tools/observed.mjs
// Aggregate public observations only. No network requests or individual records.
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const file = new URL('../data/observed-weekdays.csv', import.meta.url)
const [header, ...lines] = readFileSync(file, 'utf8').trim().split(/\r?\n/)
assert.equal(header, 'sender_local_day,accepted_messages,reported_read_pct,window_days,window_end,source,checked_on')
const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
const rows = new Map()
for (const line of lines) {
  const [day, volume, pct, duration, end, source, checked, ...extra] = line.split(',')
  assert.ok(days.includes(day) && !rows.has(day), 'Missing or duplicate weekday')
  assert.equal(extra.length, 0)
  assert.equal(duration, '90')
  assert.equal(end, '2026-10-07')
  assert.ok(source.startsWith('https://richautomate.in/') && checked)
  assert.match(volume, /^[1-9]\d*$/)
  assert.match(pct, /^\d+(?:\.\d)?$/)
  assert.ok(Number(pct) <= 100)
  rows.set(day, {n:Number(volume), rate:Number(pct)})
}
assert.equal(rows.size, 7)
const group = names => {
  const items = names.map(name => rows.get(name))
  const accepted = items.reduce((n,x) => n + x.n, 0)
  return {accepted, pct:items.reduce((sum,x) => sum + x.rate * x.n, 0) / accepted}
}
const all = group(days)
assert.equal(all.accepted, 24499)
// Source totals from the study linked in the CSV. Percentages by day were rounded.
const reads = 15991, delivered = 23028
assert.ok(Math.abs(all.pct - 100 * reads / all.accepted) <= 0.05)
const weekdays = group(days.slice(0,5)), weekend = group(days.slice(5))
const round = x => Number(x.toFixed(2))
const show = g => ({accepted:g.accepted, estimatedReadPct:round(g.pct)})
const omitOne = Object.fromEntries(days.slice(0,5).map(d =>
  [d, round(group(days.slice(0,5).filter(x => x !== d)).pct - weekend.pct)]))
console.log(JSON.stringify({
  accepted:all.accepted, delivered, reads,
  readsPerAcceptedPct:round(100 * reads / all.accepted),
  readsPerDeliveredPct:round(100 * reads / delivered),
  weekdays:show(weekdays), weekend:show(weekend),
  weekdayMinusWeekendPoints:round(weekdays.pct - weekend.pct),
  weekdayMinusWeekendPointsAfterOmitting:omitOne
}, null, 2))
