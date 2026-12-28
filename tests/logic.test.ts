import test from 'node:test';
import assert from 'node:assert/strict';
import { routes, pageHref, brandHref, isPageId, type PageId } from '../src/routes.ts';
import { services, estimateFor, serviceFromSearch, prepareQuote } from '../src/quote.ts';

test('every page links to all seven entries below an arbitrary hosting prefix', () => {
  for (const source of Object.keys(routes) as PageId[]) {
    const from = 'https://example.invalid/ozcorp/' + routes[source];
    for (const target of Object.keys(routes) as PageId[]) {
      assert.equal(new URL(pageHref(source, target), from).pathname, '/ozcorp/' + routes[target]);
    }
    assert.equal(new URL(brandHref(source, 'horizontal'), from).pathname, '/ozcorp/brand/ozcorp-horizontal.webp');
    assert.equal(new URL(brandHref(source, 'vertical'), from).pathname, '/ozcorp/brand/ozcorp-vertical.webp');
  }
});

test('service navigation preserves the valid quote query and detail anchor', () => {
  assert.equal(new URL(pageHref('servicos', 'contato', '?servico=site'), 'https://example.invalid/ozcorp/servicos/index.html').search, '?servico=site');
  assert.equal(new URL(pageHref('inicio', 'servicos', '#service-site'), 'https://example.invalid/ozcorp/index.html').hash, '#service-site');
  assert.equal(isPageId('modelo-sistema'), true);
  assert.equal(isPageId('toString'), false);
  assert.equal(isPageId(undefined), false);
});

const approvedOffers = [
  ['landing', 'Landing page', 'A partir de R$ 990,00'],
  ['site', 'Site essencial', 'A partir de R$ 1.990,00'],
  ['site-profissional', 'Site profissional', 'A partir de R$ 2.890,00'],
  ['sistema', 'Sistema web inicial', 'A partir de R$ 7.900,00'],
  ['automacao', 'Automação simples', 'A partir de R$ 1.690,00'],
  ['integracao', 'Integração via API', 'A partir de R$ 2.690,00'],
  ['consultoria', 'Consultoria (2h)', 'R$ 320,00 / 2h'],
  ['suporte', 'Suporte mensal básico', 'R$ 199,00/mês'],
  ['suporte-plus', 'Suporte mensal plus', 'R$ 449,00/mês'],
] as const;

test('table includes all nine approved prices, without obsolete range or unknown service', () => {
  assert.equal(services.length, approvedOffers.length);
  for (const [id, name, title] of approvedOffers) {
    assert.equal(services.find(([serviceId]) => serviceId === id)?.[1], name);
    assert.equal(estimateFor(id)?.title, title);
    assert.match(estimateFor(id)?.detail ?? '', /escopo/i);
  }
  assert.equal(estimateFor(''), null);
  assert.equal(estimateFor('<script>'), null);
});

test('query preselect is constrained to all nine known ids', () => {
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
