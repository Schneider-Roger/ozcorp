import { pageHref, type PageId } from '../lib/routes';
import { services, estimateFor, isSitePackageId, isSupportPlanId, sitePackages, supportPlans, type ServiceId } from '../data/pricing';

function PriceOptions({ page, ids }: { page: PageId; ids: readonly ServiceId[] }) {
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
              <a className="text-link" aria-label={'Solicitar orçamento — ' + offer[1]} href={pageHref(page, 'contato', '?servico=' + id)}>Solicitar orçamento</a>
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


export default function Services({ page }: { page: PageId }) {
  return (
    <>
      <section className="wrap page-intro"><span className="kicker">Serviços</span><h1>Soluções digitais,<br /><span>sem fórmulas prontas.</span></h1><p>Do primeiro site à transformação de processos, cada projeto parte das necessidades e dos objetivos da sua empresa.</p></section>
      <section className="wrap service-detail-list"><article id="service-site" className="service-detail"><div><span className="kicker">Serviço</span><h2>Sites institucionais</h2><p className="lead">Uma presença digital à altura da sua empresa.</p></div><div><p>Apresente sua empresa, seus serviços e diferenciais em um site responsivo, estruturado para receber novos contatos.</p><ul className="check-list"><li>Design alinhado à marca</li><li>Navegação responsiva</li><li>Estrutura para SEO e contato</li></ul><PriceOptions page={page} ids={['landing', 'site', 'site-profissional']}/></div></article><article id="service-sistema" className="service-detail"><div><span className="kicker">Serviço</span><h2>Sistemas web empresariais</h2><p className="lead">Software pensado para sua operação.</p></div><div><p>Transforme processos manuais e informações dispersas em ferramentas web adaptadas à rotina da sua equipe.</p><ul className="check-list"><li>Mapeamento dos processos</li><li>Interfaces para gestão e operação</li><li>Controle de acesso conforme escopo</li></ul><PriceOptions page={page} ids={['sistema']}/></div></article><article id="service-automacao" className="service-detail"><div><span className="kicker">Serviço</span><h2>Automações</h2><p className="lead">Menos retrabalho no dia a dia.</p></div><div><p>Identificamos tarefas repetitivas e projetamos fluxos para simplificar atividades, reduzir etapas manuais e conectar informações.</p><ul className="check-list"><li>Mapeamento de rotinas</li><li>Fluxos automatizados</li><li>Validações e acompanhamento</li></ul><PriceOptions page={page} ids={['automacao']}/></div></article><article id="service-integracao" className="service-detail"><div><span className="kicker">Serviço</span><h2>Integrações</h2><p className="lead">Ferramentas que trabalham juntas.</p></div><div><p>Conectamos sistemas e serviços por interfaces autorizadas, respeitando os requisitos e limites de cada plataforma.</p><ul className="check-list"><li>Integração de APIs</li><li>Sincronização de dados</li><li>Tratamento de falhas</li></ul><PriceOptions page={page} ids={['integracao']}/></div></article><article id="service-suporte" className="service-detail"><div><span className="kicker">Serviço</span><h2>Manutenção e suporte</h2><p className="lead">Seu software acompanha sua empresa.</p></div><div><p>Apoiamos a continuidade de soluções digitais com manutenção, correções e evolução conforme contrato.</p><ul className="check-list"><li>Correções e atualizações</li><li>Acompanhamento técnico</li><li>Melhorias planejadas</li></ul>      <PriceOptions page={page} ids={['suporte', 'suporte-professional', 'suporte-plus']}/></div></article><article id="service-consultoria" className="service-detail"><div><span className="kicker">Serviço</span><h2>Consultoria tecnológica</h2><p className="lead">Decisões mais claras sobre tecnologia.</p></div><div><p>Analisamos o cenário da empresa e ajudamos a priorizar soluções, tecnologias e investimentos compatíveis com suas necessidades.</p><ul className="check-list"><li>Diagnóstico técnico</li><li>Recomendações de arquitetura</li><li>Plano de evolução</li></ul><PriceOptions page={page} ids={['consultoria']}/></div></article></section>
      <section className="dark section"><div className="wrap"><div className="section-head"><div><span className="kicker">Metodologia</span><h2>Como trabalhamos.</h2></div></div><div className="process"><article><span className="step">01</span><h3>Entender</h3><p>Conversamos sobre seu negócio, seus objetivos e o problema a resolver.</p></article><article><span className="step">02</span><h3>Planejar</h3><p>Definimos uma proposta com escopo, entregas e investimento.</p></article><article><span className="step">03</span><h3>Desenvolver</h3><p>Construímos a solução com acompanhamento e validações.</p></article><article><span className="step">04</span><h3>Evoluir</h3><p>Entregamos e avaliamos oportunidades de melhoria e suporte.</p></article></div></div></section>
      <section className="closing"><div className="wrap closing-inner"><h2>Vamos resolver o próximo desafio da sua empresa?</h2><a className="button primary" href={pageHref(page, 'contato')}>Vamos conversar</a></div></section>
    </>
  );
}
