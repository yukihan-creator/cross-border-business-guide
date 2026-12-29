// Run from any directory with Node.js 18+. All calculations use integer units.
import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';

const input = new URL('../data/whatsapp-marketing-2027-01.csv', import.meta.url);
const [header, ...lines] = readFileSync(input, 'utf8').trim().split(/\r?\n/);
assert.equal(header, 'market,usd_per_delivery,usd_per_1000,min_leads_3usd,min_leads_5usd,min_leads_10usd,message_category,billable_deliveries,effective_from,checked_on,rate_card_url');
assert.equal(lines.length, 12);
const [volume='1000', target='5', market] = process.argv.slice(2);
if (process.argv.length > 5 || !/^[1-9]\d*$/.test(volume) || !/^\d+(\.\d{1,2})?$/.test(target)) {
  throw Error('Usage: node tools/benchmark.mjs [positive deliveries] [USD target, up to 2 decimals] ["market"]');
}
const [whole, fraction=''] = target.split('.');
const limit = BigInt(whole)*10000n + BigInt(fraction.padEnd(4,'0'));
assert(limit > 0n, 'Target must be positive');
const ceil = (x,y) => (x+y-1n)/y;
const money = x => String(x/10000n)+'.'+String(x%10000n).padStart(4,'0');
const seen = new Set();
const out = [];
for (const line of lines) {
  // This repository's fixed schema uses unquoted fields with no embedded commas.
  const row = line.split(',');
  assert.equal(row.length, 11);
  const [name,rate,total,a,b,c,category,count,date] = row;
  assert(name && !seen.has(name));
  seen.add(name);
  assert.equal(category, 'marketing');
  assert.equal(count, '1000');
  assert.equal(date, '2027-01-01');
  assert(/^0\.\d{4}$/.test(rate));
  const price = BigInt(rate.slice(2));
  assert(price > 0n);
  const base = price*1000n;
  assert.equal(money(base), total+'00', name);
  [a,b,c].forEach((v,i)=>assert.equal(String(ceil(base,[30000n,50000n,100000n][i])), v, name));
  if (market && market.toLowerCase() !== name.toLowerCase()) continue;
  const cost = price*BigInt(volume);
  const buyers = ceil(cost,limit);
  out.push([name,volume,rate,money(cost),money(limit),buyers,buyers<=BigInt(volume)].join(','));
}
assert(out.length, 'Market not found in the 12-market file');
console.log('market,deliveries,rate_usd,cost_usd,target_usd,min_buyers,feasible');
console.log(out.join('\n'));
