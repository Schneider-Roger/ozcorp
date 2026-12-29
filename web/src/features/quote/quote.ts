import { services, estimateFor } from '../../data/pricing';

type QuoteService = Exclude<(typeof services)[number], readonly [string, string, number, 'monthly']>;
export type QuoteServiceId = QuoteService[0];

/** Monthly maintenance plans are listed in Services, but excluded from project quotes. */
export const quoteServices = services.filter((offer): offer is QuoteService => offer[3] !== 'monthly');

export function isQuoteServiceId(value: string): value is QuoteServiceId {
  return quoteServices.some(([id]) => id === value);
}

export function serviceFromSearch(search: string): QuoteServiceId | '' {
  const value = new URLSearchParams(search).get('servico') ?? '';
  return isQuoteServiceId(value) ? value : '';
}

export function quoteEstimateFor(service: string) {
  return isQuoteServiceId(service) ? estimateFor(service) : null;
}

export type QuoteInput = { nome: string; email: string; empresa: string; servico: string; mensagem: string };
export const limits = { nome: 120, email: 254, empresa: 150, mensagem: 2000 } as const;

export function prepareQuote(input: QuoteInput): { ok: true; text: string } | { ok: false; error: string } {
  const name = input.nome.trim();
  const email = input.email.trim();
  const company = input.empresa.trim();
  const message = input.mensagem.trim();
  const service = quoteServices.find(([id]) => id === input.servico);
  const estimate = quoteEstimateFor(input.servico);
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
