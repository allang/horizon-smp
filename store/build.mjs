import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const tiers = JSON.parse(readFileSync(new URL('./catalog.json', import.meta.url), 'utf8'));
const template = readFileSync(new URL('./page.html', import.meta.url), 'utf8');
const usd = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'});
const count = new Intl.NumberFormat('en-US');
const slug = process.env.HORIZON_TEBEX_STORE;
const packageIds = tiers.map(tier => process.env['HORIZON_PACKAGE_' + tier.id.toUpperCase()]);
const selling = Boolean(slug || packageIds.some(Boolean));
if (selling && (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug ?? '') ||
    !packageIds.every(id => /^[1-9]\d*$/.test(id ?? '')) || new Set(packageIds).size !== tiers.length)) {
  throw new Error('Set the Horizon Tebex subdomain and all four distinct package IDs together.');
}
function card(tier, index) {
  const price = usd.format(tier.cents / 100);
  const offer = selling
    ? `<a class="buy" href="https://${slug}.tebex.io/package/${packageIds[index]}">Buy ${tier.name} <span aria-hidden="true">↗</span></a>`
    : '<span class="sale-state">Available at launch</span>';
  return `<li class="rank-card" id="${tier.id}" style="--tier:${tier.color}">
    <div class="rank-sky" aria-hidden="true"><span>${tier.mark}</span></div>
    <div class="rank-body"><h2>${tier.name}</h2><p class="rank-look">${tier.look}</p>
      <p class="rank-price">${price} <small>USD</small></p>
      <dl><div><dt>Claim blocks</dt><dd>+${count.format(tier.blocks)}</dd></div>
      <div><dt>Survival money</dt><dd>+$${count.format(tier.coins)}</dd></div></dl>
      ${offer}</div></li>`;
}
const page = template.replace('<!--RANKS-->', tiers.map(card).join('\n'))
  .replace('<!--STATUS-->', selling ? 'One-time purchases · USD' : 'Shop preview · Proposed prices in USD · Checkout closed');
const dest = new URL('../dist/store/', import.meta.url);
mkdirSync(dest, { recursive: true });
writeFileSync(new URL('index.html', dest), page);
