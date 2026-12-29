import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import type { PageId } from './lib/routes';

export default function App({ page = 'inicio', search = '' }: { page?: PageId; search?: string }) {
  const views = {
    inicio: <Home page={page}/>,
    servicos: <Services page={page}/>,
    sobre: <About page={page}/>,
    contato: <Contact search={search}/>,
  };
  return <Layout page={page}>{views[page]}</Layout>;
}
