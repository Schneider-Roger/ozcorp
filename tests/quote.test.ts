import test from 'node:test';
import assert from 'node:assert/strict';
import { quoteServices, quoteEstimateFor, serviceFromSearch, prepareQuote } from '../web/src/features/quote/quote.ts';
import { approvedOffers } from './fixtures/approved-offers.ts';

const quoteOffers = approvedOffers.filter(([id]) => !id.startsWith('suporte'));
const monthlyOffers = approvedOffers.filter(([id]) => id.startsWith('suporte'));

test('query preselect accepts only non-monthly offers', () => {
  for (const [id] of quoteOffers) assert.equal(serviceFromSearch('?servico=' + id), id);
  for (const [id] of monthlyOffers) {
    assert.equal(serviceFromSearch('?servico=' + id), '');
    assert.equal(quoteEstimateFor(id), null);
  }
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
test('prepared local quote includes exact price and name for every eligible offer', () => {
  for (const [id, name, title] of quoteOffers) {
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

test('monthly offers remain excluded from selector and cannot be submitted by forged requests', () => {
  assert.deepEqual(quoteServices.map(([id]) => id), quoteOffers.map(([id]) => id));
  for (const [id] of monthlyOffers) {
    assert.equal(prepareQuote({ ...valid, servico: id }).ok, false);
  }
});
