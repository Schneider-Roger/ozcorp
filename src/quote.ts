export const services = [
  ['site', 'Sites institucionais'],
  ['sistema', 'Sistemas web empresariais'],
  ['automacao', 'Automações'],
  ['integracao', 'Integrações'],
  ['suporte', 'Manutenção e suporte'],
  ['consultoria', 'Consultoria tecnológica'],
] as const;

export type ServiceId = typeof services[number][0];

export function isServiceId(value: string): value is ServiceId {
  return services.some(([id]) => id === value);
}

export function serviceFromSearch(search: string): ServiceId | '' {
  const value = new URLSearchParams(search).get('servico') ?? '';
  return isServiceId(value) ? value : '';
}

export function estimateFor(service: string) {
  if (!isServiceId(service)) return null;
  if (service === 'site') {
    return { title: 'R$ 1.200 a R$ 2.000', detail: 'Estimativa preliminar para sites institucionais. Valor final sujeito à definição de preços e análise de escopo.' };
  }
  return { title: 'Sob consulta', detail: 'O investimento depende dos requisitos e da complexidade do projeto.' };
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
    'Estimativa não vinculante; proposta final sujeita à análise de escopo.',
  ];
  return { ok: true, text: lines.join('\n') };
}
