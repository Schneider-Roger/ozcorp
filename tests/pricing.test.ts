import test from 'node:test';
import assert from 'node:assert/strict';
import { services, estimateFor, sitePackages, supportPlans } from '../web/src/data/pricing.ts';
import { approvedOffers } from './fixtures/approved-offers.ts';

test('table includes all ten approved prices, without obsolete range or unknown service', () => {
  assert.equal(services.length, approvedOffers.length);
  for (const [id, name, title] of approvedOffers) {
    assert.equal(services.find(([serviceId]) => serviceId === id)?.[1], name);
    assert.equal(estimateFor(id)?.title, title);
    assert.match(estimateFor(id)?.detail ?? '', /escopo/i);
  }
  assert.equal(estimateFor(''), null);
  assert.equal(estimateFor('<script>'), null);
});

test('support plans expose the included items for each monthly tier', () => {
  assert.deepEqual(supportPlans.suporte.includes, [
    'Hospedagem gerenciada',
    'Certificado SSL',
    'Backup diário',
    'Monitoramento de disponibilidade',
    'Atualizações de segurança',
    '30 minutos de suporte mensal',
  ]);
  assert.ok(supportPlans['suporte-professional'].includes.includes('Todos os recursos do Essential'));
  assert.ok(supportPlans['suporte-plus'].includes.includes('Banco de dados gerenciado pela OzCorp'));
});

test('site packages expose included features and public delivery details', () => {
  assert.equal(sitePackages.landing.includes.length, 8);
  assert.equal(sitePackages.landing.deliveryTime, '5 a 7 dias úteis');
  assert.equal(sitePackages.landing.estimatedHours, 6);
  assert.equal(sitePackages.landing.recommendedHosting, 'R$ 129/mês');
  assert.ok(sitePackages.site.includes.includes('Google Maps'));
  assert.equal(sitePackages.site.estimatedHours, 12);
  assert.ok(sitePackages['site-profissional'].includes.includes('Otimização de desempenho'));
  assert.equal(sitePackages['site-profissional'].estimatedHours, 18);
  assert.ok(!JSON.stringify(sitePackages).includes('Lucro empresarial'));
});
