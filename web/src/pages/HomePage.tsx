import ProcessSteps from '../components/shared/ProcessSteps';
import ClosingCallToAction from '../components/shared/ClosingCallToAction';
import HomePricing from './home/HomePricing';
import HeroImage from './home/HeroImage';
import { ArrowUpRight } from 'lucide-react';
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
            <a className="button secondary" href="#precos">Ver serviços e preços</a>
          </div>
        </div>
        <HeroImage/>
      </section>
      <section className="wrap summary">
        <h2>Estratégia, design e desenvolvimento.</h2>
        <p>Da presença digital à operação interna, trabalhamos em parceria para criar soluções que façam sentido para sua empresa.</p>
      </section>
      <HomePricing page={page}/>
      <section className="dark section"><div className="wrap"><div className="section-head"><div><span className="kicker">Nossa abordagem</span><h2>Entender antes de desenvolver.</h2></div><p>Um processo transparente para transformar necessidades reais em software.</p></div><ProcessSteps/></div></section>
      <section className="wrap section split-block"><div><span className="kicker">Sobre a OzCorp</span><h2>Mais do que código. Uma parceria tecnológica.</h2></div><div><p>Nosso propósito é aproximar empresas da tecnologia que realmente precisam. Trabalhamos com soluções personalizadas e comunicação clara, do planejamento à entrega.</p><a className="text-link" href={pageHref(page, 'sobre')}>Conheça a OzCorp</a></div></section>
      <ClosingCallToAction page={page} showIcon/>
    </>
  );
}
