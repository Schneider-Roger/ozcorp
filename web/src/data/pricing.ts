/** Commercial reference prices. */
export const services = [
  ['landing', 'Landing page', 990, 'project'],
  ['site', 'Site Essential', 1990, 'project'],
  ['site-profissional', 'Site Professional', 2890, 'project'],
  ['sistema', 'Sistema web inicial', 7900, 'project'],
  ['automacao', 'Automação simples', 1690, 'project'],
  ['integracao', 'Integração via API', 2690, 'project'],
  ['consultoria', 'Consultoria (2h)', 320, 'session'],
  ['suporte', 'OzCorp Essential', 129, 'monthly'],
  ['suporte-professional', 'OzCorp Professional', 249, 'monthly'],
  ['suporte-plus', 'OzCorp Business', 449, 'monthly'],
] as const;

export type ServiceId = typeof services[number][0];
export type SupportPlanId = 'suporte' | 'suporte-professional' | 'suporte-plus';
export type SitePackageId = 'landing' | 'site' | 'site-profissional';

type PackageDetails = {
  description: string;
  includes: readonly string[];
  deliveryTime?: string;
  estimatedHours?: number;
  recommendedHosting?: string;
};

export const supportPlans: Record<SupportPlanId, PackageDetails> = {
  suporte: {
    description: 'Landing pages e sites institucionais pequenos.',
    includes: [
      'Hospedagem gerenciada',
      'Certificado SSL',
      'Backup diário',
      'Monitoramento de disponibilidade',
      'Atualizações de segurança',
      '30 minutos de suporte mensal',
    ],
  },
  'suporte-professional': {
    description: 'Sites empresariais com maior necessidade de manutenção.',
    includes: [
      'Todos os recursos do Essential',
      'Infraestrutura com mais recursos',
      'Monitoramento ampliado',
      'Verificação periódica de segurança',
      'Pequenas alterações de conteúdo',
      '1 hora de suporte mensal',
    ],
  },
  'suporte-plus': {
    description: 'Sistemas web pequenos e aplicações empresariais.',
    includes: [
      'Hospedagem de aplicações web',
      'Banco de dados gerenciado pela OzCorp',
      'Backup de aplicação e banco de dados',
      'Monitoramento de recursos',
      'Manutenção preventiva',
      'Atendimento prioritário',
      '2 horas de suporte mensal',
    ],
  },
};

export const sitePackages: Record<SitePackageId, PackageDetails> = {
  landing: {
    description: 'Página focada na conversão de visitantes em potenciais clientes.',
    includes: [
      'Página única com até 6 seções',
      'Layout baseado em componentes padronizados',
      'Design responsivo',
      'Integração com WhatsApp',
      'Formulário de contato simples',
      'SEO básico',
      'Integração com ferramenta de analytics',
      'Uma rodada de ajustes',
    ],
    deliveryTime: '5 a 7 dias úteis',
    estimatedHours: 6,
    recommendedHosting: 'R$ 129/mês',
  },
  site: {
    description: 'Presença digital profissional para pequenas empresas.',
    includes: [
      'Até 5 páginas',
      'Home, Sobre, Serviços, Projetos e Contato',
      'Layout personalizado sobre base padronizada',
      'Design responsivo',
      'Formulário de contato',
      'Integração com WhatsApp',
      'Google Maps',
      'SEO técnico básico',
      'Analytics',
      'Duas rodadas de ajustes',
    ],
    deliveryTime: '10 a 15 dias úteis',
    estimatedHours: 12,
    recommendedHosting: 'R$ 129/mês',
  },
  'site-profissional': {
    description: 'Presença digital ampliada para empresas que precisam apresentar seus serviços de maneira mais completa.',
    includes: [
      'Até 10 páginas',
      'Identidade visual aplicada ao site',
      'Componentes personalizados',
      'Design responsivo',
      'Catálogo institucional simples',
      'Portfólio de projetos',
      'Formulários personalizados',
      'SEO técnico ampliado',
      'Otimização de desempenho',
      'Analytics',
      'Três rodadas de ajustes',
    ],
    deliveryTime: '15 a 25 dias úteis',
    estimatedHours: 18,
    recommendedHosting: 'R$ 249/mês',
  },
};

export function isSupportPlanId(value: ServiceId): value is SupportPlanId {
  return Object.hasOwn(supportPlans, value);
}

export function isSitePackageId(value: ServiceId): value is SitePackageId {
  return Object.hasOwn(sitePackages, value);
}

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
