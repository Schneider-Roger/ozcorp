export const routes = {
  inicio: 'index.html',
  servicos: 'servicos/index.html',
  sobre: 'sobre/index.html',
  projetos: 'projetos/index.html',
  contato: 'contato/index.html',
  'modelo-site': 'projetos/modelo-site/index.html',
  'modelo-sistema': 'projetos/modelo-sistema/index.html',
} as const;

export type PageId = keyof typeof routes;

export function isPageId(value: string | undefined): value is PageId {
  return value !== undefined && Object.hasOwn(routes, value);
}

function prefix(page: PageId): string {
  return '../'.repeat(routes[page].split('/').length - 1) || './';
}

/** Relative paths permit root or subfolder hosting without an SPA rewrite rule. */
export function pageHref(from: PageId, to: PageId, suffix = ''): string {
  return prefix(from) + routes[to] + suffix;
}

export function brandHref(page: PageId, variant: 'horizontal' | 'vertical'): string {
  return prefix(page) + 'brand/ozcorp-' + variant + '.webp';
}

export const primaryNav = [
  ['inicio', 'Início'],
  ['servicos', 'Serviços'],
  ['sobre', 'Sobre nós'],
  ['projetos', 'Projetos'],
  ['contato', 'Contato'],
] as const;
