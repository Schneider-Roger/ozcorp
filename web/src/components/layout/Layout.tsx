import AmbientBackground from './AmbientBackground';
import { SiteMotion } from '../../features/motion/SiteMotion';
import { useState, useEffect, useRef, type ReactNode } from 'react';
import { Facebook, Instagram } from 'lucide-react';
import { brandHref, pageHref, primaryNav, type PageId } from '../../utils/routes';

function SocialIcons() {
  return <div className="social-icons" role="group" aria-label="Redes sociais">
    <span className="social-icon" role="img" aria-label="Facebook" title="Facebook"><Facebook aria-hidden="true" size={19}/></span>
    <span className="social-icon" role="img" aria-label="Instagram" title="Instagram"><Instagram aria-hidden="true" size={19}/></span>
  </div>;
}

function Brand({ page }: { page: PageId }) {
  return <a className="logo" href={pageHref(page, 'inicio')} aria-label="OzCorp Digital, início"><img src={brandHref(page, 'horizontal')} width={1600} height={451} alt="OzCorp Digital" /></a>;
}
function Nav({ page }: { page: PageId }) {
  return <>{primaryNav.map(([id, label]) => <a key={id} href={pageHref(page, id)} aria-current={page === id ? 'page' : undefined}>{label}</a>)}</>;
}
export default function Layout({ page, children }: { page: PageId; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); menu.current?.focus(); }
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) document.getElementById(hash)?.scrollIntoView();
  }, []);
  return <>
    <a className="skip" href="#main">Pular para conteúdo</a>
    <header className="header"><div className="wrap header-inner">
      <Brand page={page}/>
      <nav id="navigation" className={open ? 'open' : undefined} aria-label="Navegação principal"><Nav page={page}/><SocialIcons/></nav>
      <a className="button header-cta" href={pageHref(page,'contato')}>Fale conosco</a>
      <button ref={menu} className="menu" type="button" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(value => !value)}>Menu <span aria-hidden="true">{open ? '×' : '☰'}</span></button>
    </div></header>
    <main id="main" tabIndex={-1}><AmbientBackground/>{children}</main><SiteMotion/>
    <footer className="footer"><div className="wrap footer-main"><div><Brand page={page}/><p>Desenvolvimento de software sob medida.<br/>Atendimento em todo o Brasil.</p><SocialIcons/></div>
      <nav aria-label="Navegação do rodapé"><Nav page={page}/></nav>
      <div className="footer-contact"><strong>Vamos conversar</strong><a href={pageHref(page,'contato')}>Solicitar orçamento</a></div></div>
      <div className="wrap footer-bottom"><span>© OzCorp Digital</span></div>
    </footer>
  </>;
}
