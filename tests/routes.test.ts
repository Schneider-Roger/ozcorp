import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { routes, pageHref, brandHref, isPageId, primaryNav, type PageId } from '../web/src/utils/routes.ts';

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
  for (const page of ['projetos', 'modelo-site', 'modelo-sistema']) assert.equal(isPageId(page), false);
  assert.equal(isPageId('toString'), false);
  assert.equal(isPageId(undefined), false);
  assert.deepEqual(Object.keys(routes).sort(), ['contato', 'inicio', 'servicos', 'sobre']);
  assert.deepEqual(primaryNav.map(([id]) => id), ['inicio', 'servicos', 'sobre', 'contato']);
});

test('all four public pages are indexable and portfolio source pages are absent', async () => {
  const publicPages = ['../web/index.html', '../web/servicos/index.html', '../web/sobre/index.html', '../web/contato/index.html'];
  const removedPages = [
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
  for (const path of removedPages) {
    await assert.rejects(readFile(new URL(path, import.meta.url), 'utf8'), { code: 'ENOENT' });
  }
});
