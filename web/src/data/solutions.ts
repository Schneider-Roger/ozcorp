import { Monitor, PanelsTopLeft, Zap, Workflow, ShieldCheck, Compass } from 'lucide-react';

export const solutions = [
  { id: 'site', title: 'Sites institucionais', text: 'Ganhe credibilidade online e transforme visitas em novas conversas com clientes.', icon: Monitor },
  { id: 'sistema', title: 'Sistemas web empresariais', text: 'Simplifique rotinas e reúna as informações importantes em uma ferramenta feita para sua operação.', icon: PanelsTopLeft },
  { id: 'automacao', title: 'Automações', text: 'Reduza tarefas repetitivas e erros manuais para liberar tempo para o que faz seu negócio avançar.', icon: Zap },
  { id: 'integracao', title: 'Integrações', text: 'Conecte suas ferramentas e diminua o retrabalho causado por informações espalhadas.', icon: Workflow },
  { id: 'suporte', title: 'Manutenção e suporte', text: 'Mantenha seu site ou sistema atualizado e acompanhado conforme as necessidades do seu negócio.', icon: ShieldCheck },
  { id: 'consultoria', title: 'Consultoria tecnológica', text: 'Priorize os próximos passos e invista em tecnologia alinhada aos objetivos da sua empresa.', icon: Compass },
] as const;
