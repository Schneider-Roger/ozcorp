import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { routes, pageHref, brandHref, isPageId, primaryNav, type PageId } from '../web/src/lib/routes.ts';
import { services, estimateFor, serviceFromSearch, prepareQuote, sitePackages, supportPlans } from '../web/src/data/pricing.ts';

test('every page links to clean directory URLs below an arbitrary hosting prefix', () => {
  for (const source of Object.keys(routes) as PageId[]) {
    const from = 'https://example.invalid/ozcorp/' + routes[source];
    for (const target of Object.keys(routes) as PageId[]) {
      const expectedPath = '/ozcorp/' + routes[target];
      assert.equal(new URL(pageHref(source, target), from).pathname, expectedPath || '/ozcorp/');
      assert.doesNotMatch(pageHref(source, target), /index\.html/);
    }
    assert.equal(new URL(brandHref(source, 'horizontal'), from).pathname, '/ozcorp/brand/ozcorp-horizontal.webp');
    assert.equal(new URL(brandHref(source, 'vertical'), from).pathname, '/ozcorp/brand/ozcorp-vertical.webp');
  }
});

test('service navigation preserves the valid quote query and detail anchor', () => {
  assert.equal(new URL(pageHref('servicos', 'contato', '?servico=site'), 'https://example.invalid/ozcorp/servicos/').pathname, '/ozcorp/contato/');
  assert.equal(new URL(pageHref('servicos', 'contato', '?servico=site'), 'https://example.invalid/ozcorp/servicos/').search, '?servico=site');
  assert.equal(new URL(pageHref('inicio', 'servicos', '#service-site'), 'https://example.invalid/ozcorp/').pathname, '/ozcorp/servicos/');
  assert.equal(new URL(pageHref('inicio', 'servicos', '#service-site'), 'https://example.invalid/ozcorp/').hash, '#service-site');
  assert.equal(isPageId('modelo-sistema'), true);
  assert.equal(isPageId('toString'), false);
  assert.equal(isPageId(undefined), false);
  assert.ok(routes.projetos);
  assert.equal(primaryNav.some(([id]) => id === 'projetos'), false);
});

test('public pages are indexable and the project models stay hidden from search', async () => {
  const publicPages = ['../web/index.html', '../web/servicos/index.html', '../web/sobre/index.html', '../web/contato/index.html'];
  const hiddenPages = [
    '../web/projetos/index.html',
    '../web/projetos/modelo-site/index.html',
    '../web/projetos/modelo-sistema/index.html',
  ];

  for (const path of publicPages) {
    const html = await readFile(new URL(path, import.meta.url), 'utf8');
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.match(html, /<meta name="robots" content="index,follow,max-image-preview:large"/);
    assert.match(html, /<meta property="og:title"/);
    assert.match(html, /<meta name="twitter:card"/);
  }
  for (const path of hiddenPages) {
    const html = await readFile(new URL(path, import.meta.url), 'utf8');
    assert.match(html, /<meta name="robots" content="noindex,nofollow"/);
  }
});

const approvedOffers = [
  ['landing', 'Landing page', 'A partir de R$ 990,00'],
  ['site', 'Site Essential', 'A partir de R$ 1.990,00'],
  ['site-profissional', 'Site Professional', 'A partir de R$ 2.890,00'],
  ['sistema', 'Sistema web inicial', 'A partir de R$ 7.900,00'],
  ['automacao', 'Automação simples', 'A partir de R$ 1.690,00'],
  ['integracao', 'Integração via API', 'A partir de R$ 2.690,00'],
  ['consultoria', 'Consultoria (2h)', 'R$ 320,00 / 2h'],
  ['suporte', 'OzCorp Essential', 'R$ 129,00/mês'],
  ['suporte-professional', 'OzCorp Professional', 'R$ 249,00/mês'],
  ['suporte-plus', 'OzCorp Business', 'R$ 449,00/mês'],
] as const;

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

test('query preselect is constrained to all ten known ids', () => {
  for (const [id] of approvedOffers) assert.equal(serviceFromSearch('?servico=' + id), id);
  assert.equal(serviceFromSearch('?servico=javascript%3Aalert%281%29'), '');
  assert.equal(serviceFromSearch(''), '');
});

const valid = { nome: ' Pessoa de teste ', email: 'teste@example.invalid', empresa: '', servico: 'site', mensagem: ' Projeto de teste ' };
test('quote preparation validates mandatory fields, optional company, and trims input', () => {
  const result = prepareQuote(valid);
  assert.equal(result.ok, true);
  if (!result.ok) assert.fail(result.error);
  assert.match(result.text, /Nome: Pessoa de teste/);
  assert.match(result.text, /Estimativa: A partir de R\$ 1\.990,00/);
  assert.doesNotMatch(result.text, /Empresa:/);
  const withCompany = prepareQuote({ ...valid, empresa: 'Empresa teste', servico: 'sistema' });
  assert.equal(withCompany.ok, true);
  if (withCompany.ok) {
    assert.match(withCompany.text, /Empresa: Empresa teste/);
    assert.match(withCompany.text, /A partir de R\$ 7\.900,00/);
  }
});
test('prepared local quote includes exact price and name for every approved offer', () => {
  for (const [id, name, title] of approvedOffers) {
    const result = prepareQuote({ ...valid, servico: id });
    assert.ok(result.ok);
    if (result.ok) {
      assert.ok(result.text.includes('Serviço: ' + name));
      assert.ok(result.text.includes('Estimativa: ' + title));
      assert.doesNotMatch(result.text, /R\$ 1\.200|Sob consulta/);
    }
  }
});
test('quote rejects whitespace-only data, unknown service, invalid email and oversized message', () => {
  for (const change of [{ nome: ' ' }, { mensagem: ' ' }, { email: 'invalido' }, { servico: 'outro' }, { mensagem: 'a'.repeat(2001) }]) {
    assert.equal(prepareQuote({ ...valid, ...change }).ok, false);
  }
});
test('quote text is literal; untrusted values are not interpreted as markup', () => {
  const result = prepareQuote({ ...valid, mensagem: '<script>alert(1)</script>' });
  assert.ok(result.ok);
  assert.ok(result.text.includes('<script>alert(1)</script>'));
});
