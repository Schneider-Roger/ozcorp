import { ArrowUpRight } from 'lucide-react';
import { pageHref, type PageId } from '../../utils/routes';

export default function ClosingCallToAction({ page, showIcon = false }: { page: PageId; showIcon?: boolean }) {
  return <section className="closing"><div className="wrap closing-inner"><h2>Vamos resolver o próximo desafio da sua empresa?</h2><a className="button primary" href={pageHref(page, 'contato')}>Vamos conversar{showIcon && <> <ArrowUpRight size={19} aria-hidden="true"/></>}</a></div></section>;
}
