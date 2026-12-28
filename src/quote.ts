/** Commercial reference prices approved in OzCorp_Precificacao.xlsx. */
export const services = [
  ['landing', 'Landing page', 990, 'project'],
  ['site', 'Site essencial', 1990, 'project'],
  ['site-profissional', 'Site profissional', 2890, 'project'],
  ['sistema', 'Sistema web inicial', 7900, 'project'],
  ['automacao', 'Automação simples', 1690, 'project'],
  ['integracao', 'Integração via API', 2690, 'project'],
  ['consultoria', 'Consultoria (2h)', 320, 'session'],
  ['suporte', 'Suporte mensal básico', 199, 'monthly'],
  ['suporte-plus', 'Suporte mensal plus', 449, 'monthly'],
] as const;

export type ServiceId = typeof services[number][0];

export function isServiceId(value: string): value is ServiceId {
  return services.some(([id]) => id === value);
}

export function serviceFromSearch(search: string): ServiceId | '' {
  const value = new URLSearchParams(search).get('servico') ?? '';
  return isServiceId(value) ? value : '';
}

function currency(amount: number): string {
  return 'R$ ' + new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount);
}

export function estimateFor(service: string) {
  const offer = services.find(([id]) => id === service);
  if (!offer) return null;
  const [, , amount, kind] = offer;
  const price = currency(amount);
  if (kind === 'monthly') {
    return { title: price + '/mês', detail: 'Valor mensal do plano escolhido. O escopo do suporte e as condições de atendimento serão definidos na proposta.' };
  }
  if (kind === 'session') {
    return { title: price + ' / 2h', detail: 'Valor referente a 2 horas de consultoria. O objetivo e o escopo serão alinhados na proposta.' };
  }
  return { title: 'A partir de ' + price, detail: 'Preço inicial de referência. O valor final depende da análise dos requisitos e do escopo do projeto.' };
}

export type QuoteInput = { nome: string; email: string; empresa: string; servico: string; mensagem: string };
export const limits = { nome: 120, email: 254, empresa: 150, mensagem: 2000 } as const;

export function prepareQuote(input: QuoteInput): { ok: true; text: string } | { ok: false; error: string } {
  const name = input.nome.trim();
  const email = input.email.trim();
  const company = input.empresa.trim();
  const message = input.mensagem.trim();
  const service = services.find(([id]) => id === input.servico);
  const estimate = estimateFor(input.servico);
  if (!name || !email || !message || !service || !estimate) return { ok: false, error: 'Preencha os campos obrigatórios e selecione um serviço válido.' };
  if (name.length > limits.nome || email.length > limits.email || company.length > limits.empresa || message.length > limits.mensagem) return { ok: false, error: 'Revise o tamanho dos campos informados.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: 'Informe um endereço de e-mail válido.' };
  const lines = [
    'Solicitação de orçamento — OzCorp Digital',
    `Nome: ${name}`,
    `E-mail: ${email}`,
    ...(company ? [`Empresa: ${company}`] : []),
    `Serviço: ${service[1]}`,
    `Estimativa: ${estimate.title}`,
    '',
    'Descrição do projeto:',
    message,
    '',
    'Valor de referência do serviço escolhido. A proposta final está sujeita à confirmação do escopo e das condições comerciais.',
  ];
  return { ok: true, text: lines.join('\n') };
}
