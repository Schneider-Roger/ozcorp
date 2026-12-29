import { ArrowUpRight, ArrowRight, Monitor, PanelsTopLeft, Zap, Workflow, ShieldCheck, Compass } from 'lucide-react';
import { pageHref, type PageId } from '../lib/routes';

const solutions = [
  { id: 'site', title: 'Sites institucionais', text: 'Ganhe credibilidade online e transforme visitas em novas conversas com clientes.', icon: Monitor },
  { id: 'sistema', title: 'Sistemas web empresariais', text: 'Simplifique rotinas e reúna as informações importantes em uma ferramenta feita para sua operação.', icon: PanelsTopLeft },
  { id: 'automacao', title: 'Automações', text: 'Reduza tarefas repetitivas e erros manuais para liberar tempo para o que faz seu negócio avançar.', icon: Zap },
  { id: 'integracao', title: 'Integrações', text: 'Conecte suas ferramentas e diminua o retrabalho causado por informações espalhadas.', icon: Workflow },
  { id: 'suporte', title: 'Manutenção e suporte', text: 'Mantenha seu site ou sistema atualizado e acompanhado conforme as necessidades do seu negócio.', icon: ShieldCheck },
  { id: 'consultoria', title: 'Consultoria tecnológica', text: 'Priorize os próximos passos e invista em tecnologia alinhada aos objetivos da sua empresa.', icon: Compass },
];

export default function Home({ page }: { page: PageId }) {
  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <span className="kicker">Desenvolvimento de software sob medida</span>
          <h1>Tecnologia para negócios que querem <span>crescer.</span></h1>
          <p>Desenvolvemos sites, sistemas e automações para pequenas e médias empresas. Entendemos seu negócio antes de construir sua solução.</p>
          <div className="actions">
            <a className="button primary" href={pageHref(page, 'contato')}>Solicitar orçamento <ArrowUpRight aria-hidden="true" size={19}/></a>
            <a className="button secondary" href={pageHref(page, 'servicos')}>Conheça nossos serviços</a>
          </div>
        </div>
        <figure className="hero-visual">
          <img src="./brand/ozcorp-hero.webp" width={1536} height={1024} alt="Ilustração de um notebook e um tablet exibindo interfaces de software empresarial" fetchPriority="high"/>
          <figcaption>Imagem ilustrativa</figcaption>
        </figure>
      </section>
      <section className="wrap summary">
        <h2>Estratégia, design e desenvolvimento.</h2>
        <p>Da presença digital à operação interna, trabalhamos em parceria para criar soluções que façam sentido para sua empresa.</p>
      </section>
      <section className="wrap section">
        <div className="section-head"><div><span className="kicker">Serviços</span><h2>Menos obstáculos.<br/>Mais espaço para crescer.</h2></div><p>Da presença digital aos processos internos, entendemos o desafio da sua empresa e planejamos uma solução prática, adequada à sua rotina e aos seus objetivos.</p></div>
        <div className="service-list">
          {solutions.map(({id, title, text, icon: Icon}) => (
            <a key={id} className="service-line" href={pageHref(page, 'servicos', '#service-' + id)}>
              <div className="service-icon"><Icon size={30} strokeWidth={1.6} aria-hidden="true"/></div>
              <div className="service-content"><h3>{title}</h3><p>{text}</p></div>
              <span className="line-action">Conhecer serviço <ArrowRight size={20} aria-hidden="true"/></span>
            </a>
          ))}
        </div>
      </section>
      <section className="dark section"><div className="wrap"><div className="section-head"><div><span className="kicker">Nossa abordagem</span><h2>Entender antes de desenvolver.</h2></div><p>Um processo transparente para transformar necessidades reais em software.</p></div><div className="process"><article><span className="step">01</span><h3>Entender</h3><p>Conversamos sobre seu negócio, seus objetivos e o problema a resolver.</p></article><article><span className="step">02</span><h3>Planejar</h3><p>Definimos uma proposta com escopo, entregas e investimento.</p></article><article><span className="step">03</span><h3>Desenvolver</h3><p>Construímos a solução com acompanhamento e validações.</p></article><article><span className="step">04</span><h3>Evoluir</h3><p>Entregamos e avaliamos oportunidades de melhoria e suporte.</p></article></div></div></section>
      <section className="wrap section split-block"><div><span className="kicker">Sobre a OzCorp</span><h2>Mais do que código. Uma parceria tecnológica.</h2></div><div><p>Nosso propósito é aproximar empresas da tecnologia que realmente precisam. Trabalhamos com soluções personalizadas e comunicação clara, do planejamento à entrega.</p><a className="text-link" href={pageHref(page, 'sobre')}>Conheça a OzCorp</a></div></section>
      <section className="closing"><div className="wrap closing-inner"><h2>Vamos resolver o próximo desafio da sua empresa?</h2><a className="button primary" href={pageHref(page, 'contato')}>Vamos conversar <ArrowUpRight size={19} aria-hidden="true"/></a></div></section>
    </>
  );
}
