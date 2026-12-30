import ProcessSteps from '../components/shared/ProcessSteps';
import ClosingCallToAction from '../components/shared/ClosingCallToAction';
import { solutions } from '../data/solutions';
import HeroImage from './home/HeroImage';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { pageHref, type PageId } from '../utils/routes';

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
        <HeroImage/>
      </section>
      <section className="wrap summary">
        <h2>Estratégia, design e desenvolvimento.</h2>
        <p>Da presença digital à operação interna, trabalhamos em parceria para criar soluções que façam sentido para sua empresa.</p>
      </section>
      <section className="wrap section home-services">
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
      <section className="dark section"><div className="wrap"><div className="section-head"><div><span className="kicker">Nossa abordagem</span><h2>Entender antes de desenvolver.</h2></div><p>Um processo transparente para transformar necessidades reais em software.</p></div><ProcessSteps/></div></section>
      <section className="wrap section split-block"><div><span className="kicker">Sobre a OzCorp</span><h2>Mais do que código. Uma parceria tecnológica.</h2></div><div><p>Nosso propósito é aproximar empresas da tecnologia que realmente precisam. Trabalhamos com soluções personalizadas e comunicação clara, do planejamento à entrega.</p><a className="text-link" href={pageHref(page, 'sobre')}>Conheça a OzCorp</a></div></section>
      <ClosingCallToAction page={page} showIcon/>
    </>
  );
}
