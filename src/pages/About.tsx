import { pageHref, type PageId, brandHref } from '../lib/routes';

export default function About({ page }: { page: PageId }) {
  return (
    <>
      <section className="wrap page-intro about-intro"><div><span className="kicker">Sobre nós</span><h1>Tecnologia com<br /><span>propósito.</span></h1><p>A OzCorp existe para aproximar empresas da tecnologia certa para seus desafios.</p></div><div className="about-brand"><img src={brandHref(page, 'vertical')} width={1600} height={1354} alt="Logo vertical original da OzCorp Digital" /></div></section>
      <section className="wrap section split-block"><h2>O nosso propósito</h2><div><p>Desenvolver soluções digitais que ajudem empresas a evoluir. Não acreditamos em tecnologia por tecnologia: cada site, sistema ou automação precisa responder a uma necessidade real.</p><p>Atuamos de forma consultiva, com soluções personalizadas para pequenas e médias empresas em todo o Brasil.</p></div></section>
      <section className="dark section"><div className="wrap"><div className="section-head"><div><span className="kicker">Nossa missão</span><h2>Transformar desafios em soluções.</h2></div></div><div className="values"><article><h3>Clareza</h3><p>Comunicação transparente, escopo compreensível e decisões fundamentadas.</p></article><article><h3>Qualidade</h3><p>Planejamento, cuidado técnico e atenção à experiência de quem usa.</p></article><article><h3>Parceria</h3><p>Entender seu negócio e construir soluções alinhadas ao seu contexto.</p></article></div></div></section>
      <section className="wrap section split-block"><div><span className="kicker">Competências</span><h2>Engenharia que sustenta o design.</h2></div><div><p>Desenvolvimento frontend e backend, integrações, automações e bancos de dados, com tecnologias escolhidas conforme o projeto.</p><div className="tech-list"><span>React</span><span>TypeScript</span><span>Node.js</span><span>MySQL</span></div></div></section>
      <section className="closing"><div className="wrap closing-inner"><h2>Vamos resolver o próximo desafio da sua empresa?</h2><a className="button primary" href={pageHref(page, 'contato')}>Vamos conversar</a></div></section>
    </>
  );
}
