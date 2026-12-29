import { pageHref, type PageId } from '../lib/routes';

export default function Projects({ page }: { page: PageId }) {
  return (
    <>
      <section className="wrap page-intro"><span className="kicker">Projetos</span><h1>Trabalho que<br /><span>fala por si.</span></h1><p>Nosso portfólio está em preparação. Aqui serão apresentados projetos de sites e sistemas com seus desafios, soluções e entregas.</p></section>
      <section className="wrap section projects-grid"><article><div className="project-visual site-visual" aria-hidden="true"><div className="mini-window large"><div className="mini-nav"></div><div className="mini-main"><div></div><div></div></div><div className="mini-bottom"></div></div></div><div className="project-info"><h2>Sites institucionais</h2><p>Nenhum case publicado ainda.</p><a className="text-link" href={pageHref(page, 'modelo-site')}>Ver estrutura de um futuro case</a></div></article><article><div className="project-visual system-visual" aria-hidden="true"><div className="mini-system large"><div></div><div><i></i><i></i><i></i><i></i></div></div></div><div className="project-info"><h2>Sistemas web</h2><p>Nenhum case publicado ainda.</p><a className="text-link" href={pageHref(page, 'modelo-sistema')}>Ver estrutura de um futuro case</a></div></article></section>
      <div className="wrap portfolio-note">As ilustrações apresentam apenas a estrutura visual das categorias; não representam clientes ou projetos realizados.</div>
      <section className="closing"><div className="wrap closing-inner"><h2>Vamos resolver o próximo desafio da sua empresa?</h2><a className="button primary" href={pageHref(page, 'contato')}>Vamos conversar</a></div></section>
    </>
  );
}
