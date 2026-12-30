// Run from the repository root with Node.js: node tools/check-scenarios.mjs
// Checks the January 2027 scenario snapshot. Does not fetch live rates.
import { readFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'

function rows(file) {
  const csv = readFileSync(new URL('../data/' + file, import.meta.url), 'utf8')
  const [header, ...lines] = csv.replace(/^\uFEFF/, '').trim().split(/\r?\n/)
  // Both input files use simple fields without embedded commas or newlines.
  const keys = header.split(',')
  return lines.map((line, i) => {
    const values = line.split(',')
    assert.equal(values.length, keys.length, file + ' row ' + (i + 2))
    return Object.fromEntries(keys.map((key, j) => [key, values[j]]))
  })
}

const source = 'whatsapp-marketing-2027-01.csv'
const date = '2027-01-01'
const rates = new Map()
const expected = new Set()
function units(text, places) {
  assert.match(text, /^\d+\.\d+$/)
  assert.equal(text.split('.')[1].length, places)
  return BigInt(text.replace('.', ''))
}

for (const row of rows(source)) {
  assert.equal(row.effective_from, date)
  assert.equal(row.message_category.toLowerCase(), 'marketing')
  assert.ok(row.market && !rates.has(row.market))
  const rate = units(row.usd_per_delivery, 4)
  assert.equal(rate * 10n, units(row.usd_per_1000, 2))
  rates.set(row.market, rate)
  for (const n of [1000, 10000, 100000]) expected.add(row.market + '/' + n)
}
assert.equal(rates.size, 12)
for (const row of rows('cost-scenarios.csv')) {
  const key = row.market + '/' + row.billable_deliveries
  assert.ok(expected.delete(key), 'Unexpected or duplicate scenario ' + key)
  assert.equal(row.source_file, source)
  assert.equal(row.effective_from, date)
  const rate = rates.get(row.market)
  assert.equal(units(row.usd_per_marketing_delivery, 4), rate, key)
  const cents = rate * BigInt(row.billable_deliveries) / 100n
  assert.equal(cents, units(row.messaging_usd, 2), key)
  const fixed = units(row.assumed_fixed_usd, 2)
  const margin = units(row.assumed_contribution_per_incremental_buyer_usd, 2)
  assert.equal(fixed, 10000n)
  assert.equal(margin, 1000n)
  assert.equal(cents + fixed, units(row.total_usd, 2), key)
  assert.equal((cents + fixed + margin - 1n) / margin, BigInt(row.min_incremental_buyers), key)
}
assert.equal(expected.size, 0, 'Missing rows ' + [...expected].join(', '))
console.log('Verified 12 markets and 36 break-even scenarios against the January 2027 snapshot.')
