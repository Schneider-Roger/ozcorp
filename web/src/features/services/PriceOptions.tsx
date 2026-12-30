import { pageHref, type PageId } from '../../utils/routes';
import { services, estimateFor, isSitePackageId, isSupportPlanId, sitePackages, supportPlans, type ServiceId } from '../../data/pricing';

export default function PriceOptions({ page, ids }: { page: PageId; ids: readonly ServiceId[] }) {
  return <div className="service-pricing">
    <h3>Opções e preços</h3>
    <div className="service-price-list">
      {ids.map(id => {
        const offer = services.find(([offerId]) => offerId === id);
        const estimate = estimateFor(id);
        if (!offer || !estimate) return null;
        const packageDetails = isSupportPlanId(id)
          ? supportPlans[id]
          : isSitePackageId(id) ? sitePackages[id] : undefined;
        if (packageDetails) {
          return <details className="service-price-item support-plan" key={id}>
            <summary>
              <strong>{offer[1]}</strong>
              <span className="service-price-value">{estimate.title}</span>
              <span className="support-plan-toggle">Ver detalhes e inclusões</span>
            </summary>
            <div className="support-plan-content">
              <p>{packageDetails.description}</p>
              <ul>{packageDetails.includes.map(item => <li key={item}>{item}</li>)}</ul>
              {packageDetails.deliveryTime && packageDetails.estimatedHours !== undefined && packageDetails.recommendedHosting &&
                <dl className="package-meta">
                  <div><dt>Prazo estimado</dt><dd>{packageDetails.deliveryTime}</dd></div>
                  <div><dt>Horas previstas</dt><dd>{packageDetails.estimatedHours} horas</dd></div>
                  <div><dt>Hospedagem recomendada</dt><dd>{packageDetails.recommendedHosting}</dd></div>
                </dl>}
              <a className="text-link" aria-label={(isSupportPlanId(id) ? 'Fale conosco — ' : 'Solicitar orçamento — ') + offer[1]} href={pageHref(page, 'contato', isSupportPlanId(id) ? '' : '?servico=' + id)}>{isSupportPlanId(id) ? 'Fale conosco' : 'Solicitar orçamento'}</a>
            </div>
          </details>;
        }
        return <div className="service-price-item" key={id}>
          <div>
            <strong>{offer[1]}</strong>
            <span className="service-price-value">{estimate.title}</span>
          </div>
          <a className="text-link" aria-label={'Solicitar orçamento — ' + offer[1]} href={pageHref(page, 'contato', '?servico=' + id)}>Solicitar orçamento</a>
        </div>;
      })}
    </div>
    <p className="small">Valores de referência. Escopo e condições são confirmados na proposta.</p>
  </div>;
}
