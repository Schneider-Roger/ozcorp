import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import SiteModel from './pages/SiteModel';
import SystemModel from './pages/SystemModel';
import type { PageId } from './lib/routes';

export default function App({ page = 'inicio', search = '' }: { page?: PageId; search?: string }) {
  const views = {
    inicio: <Home page={page}/>,
    servicos: <Services page={page}/>,
    sobre: <About page={page}/>,
    projetos: <Projects page={page}/>,
    contato: <Contact search={search}/>,
    'modelo-site': <SiteModel page={page}/>,
    'modelo-sistema': <SystemModel page={page}/>,
  };
  return <Layout page={page}>{views[page]}</Layout>;
}
