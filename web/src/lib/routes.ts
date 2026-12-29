export const routes = {
  inicio: '',
  servicos: 'servicos/',
  sobre: 'sobre/',
  projetos: 'projetos/',
  contato: 'contato/',
  'modelo-site': 'projetos/modelo-site/',
  'modelo-sistema': 'projetos/modelo-sistema/',
} as const;

export type PageId = keyof typeof routes;

export function isPageId(value: string | undefined): value is PageId {
  return value !== undefined && Object.hasOwn(routes, value);
}

function prefix(page: PageId): string {
  return '../'.repeat(routes[page].split('/').filter(Boolean).length) || './';
}

/** Directory URLs resolve to each page's index.html without exposing that filename. */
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
  ['contato', 'Contato'],
] as const;
