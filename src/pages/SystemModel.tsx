import { pageHref, type PageId } from '../routes';

export default function SystemModel({ page }: { page: PageId }) {
  return (
    <>
      <section className="wrap page-intro"><a href={pageHref(page, 'projetos')} className="text-link">← Voltar aos projetos</a><span className="kicker">Modelo de página de projeto</span><h1>Sistema empresarial</h1><p>Prévia da estrutura que será utilizada quando houver um case real autorizado para publicação.</p></section>
      <section className="wrap section"><div className="empty-case">Sem imagens ou resultados publicados</div><div className="case-rows"><div><h2>O desafio</h2><p>Aguardando descrição de um projeto real.</p></div><div><h2>A solução</h2><p>Aguardando escopo e entregas verificadas.</p></div><div><h2>Resultados</h2><p>Serão adicionados apenas resultados comprovados.</p></div></div></section>
      <section className="closing"><div className="wrap closing-inner"><h2>Vamos resolver o próximo desafio da sua empresa?</h2><a className="button primary" href={pageHref(page, 'contato')}>Vamos conversar</a></div></section>
    </>
  );
}
