import { ArrowRight } from 'lucide-react';
import { solutions } from '../../data/solutions';
import { services, estimateFor, type ServiceId } from '../../data/pricing';
import { pageHref, type PageId } from '../../utils/routes';

const offersBySolution = {
  site: ['landing', 'site', 'site-profissional'],
  sistema: ['sistema'],
  automacao: ['automacao'],
  integracao: ['integracao'],
  suporte: ['suporte', 'suporte-professional', 'suporte-plus'],
  consultoria: ['consultoria'],
} as const satisfies Record<(typeof solutions)[number]['id'], readonly ServiceId[]>;

export default function HomePricing({ page }: { page: PageId }) {
  return (
    <section className="wrap section home-services" id="precos" aria-labelledby="home-pricing-heading">
      <div className="section-head">
        <div><span className="kicker">Serviços e preços</span><h2 id="home-pricing-heading">Quanto custa seu<br/>próximo projeto?</h2></div>
        <p>Encontre a solução certa para o seu negócio, com valores transparentes desde o início.</p>
      </div>
      <div className="home-price-grid">
        {solutions.map(({ id, title, text, icon: Icon }) => {
          const ids: readonly ServiceId[] = offersBySolution[id];
          const grouped = ids.length > 1;
          const detailsHref = pageHref(page, 'servicos', '#service-' + id);
          const actionHref = grouped ? detailsHref : pageHref(page, 'contato', '?servico=' + ids[0]);
          const actionText = id === 'suporte' ? 'Ver planos de manutenção' : grouped ? 'Ver pacotes de sites' : 'Solicitar orçamento';
          return (
            <article className="home-price-card" key={id}>
              <div className="home-price-icon"><Icon size={26} strokeWidth={1.7} aria-hidden="true"/></div>
              <h3>{title}</h3>
              <p className="home-price-description">{text}</p>
              <dl className={grouped ? 'home-price-offers home-price-offers-grouped' : 'home-price-offers'}>
                {ids.map(offerId => {
                  const offer = services.find(([serviceId]) => serviceId === offerId);
                  const estimate = estimateFor(offerId);
                  if (!offer || !estimate) return null;
                  return <div key={offerId} className="home-price-offer">
                    <dt>{offer[1]}</dt>
                    <dd>{estimate.title}</dd>
                  </div>;
                })}
              </dl>
              <div className="home-price-actions">
                <a className="home-price-cta" href={actionHref} aria-label={actionText + ' — ' + title}>{actionText}<ArrowRight size={18} aria-hidden="true"/></a>
                {!grouped && <a className="home-price-details" href={detailsHref} aria-label={'Ver detalhes — ' + title}>Ver detalhes</a>}
              </div>
            </article>
          );
        })}
      </div>
      <p className="home-price-note">Preços de referência. O investimento final e as condições são confirmados na proposta, conforme o escopo. Os planos de manutenção têm cobrança mensal.</p>
    </section>
  );
}
