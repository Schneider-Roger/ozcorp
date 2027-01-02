import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import HomePricing from '../web/src/pages/home/HomePricing.tsx';
import { approvedOffers } from './fixtures/approved-offers.ts';
import { serviceFromSearch } from '../web/src/features/quote/quote.ts';

test('Home shows six service cards with every approved offer and its price', () => {
  const html = renderToStaticMarkup(createElement(HomePricing, { page: 'inicio' }));
  assert.equal((html.match(/class="home-price-card"/g) ?? []).length, 6);
  for (const [, name, price] of approvedOffers) {
    assert.ok(html.includes(name), name);
    assert.ok(html.includes(price), price);
  }
});

test('Home pricing links preserve service details and exclude maintenance from quote selection', () => {
  const html = renderToStaticMarkup(createElement(HomePricing, { page: 'inicio' }));
  for (const id of ['site', 'sistema', 'automacao', 'integracao', 'suporte', 'consultoria']) {
    assert.ok(html.includes('href="./servicos/#service-' + id + '"'), id);
  }
  const links = [...html.matchAll(/href="\.\/contato\/\?servico=([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(links.sort(), ['automacao', 'consultoria', 'integracao', 'sistema']);
  for (const id of links) assert.equal(serviceFromSearch('?servico=' + id), id);
});
