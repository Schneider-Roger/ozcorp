import Layout from '../components/layout/Layout';
import Home from '../pages/HomePage';
import Services from '../pages/ServicesPage';
import About from '../pages/AboutPage';
import Contact from '../pages/ContactPage';
import type { PageId } from '../utils/routes';

export default function App({ page = 'inicio', search = '' }: { page?: PageId; search?: string }) {
  const views = {
    inicio: <Home page={page}/>,
    servicos: <Services page={page}/>,
    sobre: <About page={page}/>,
    contato: <Contact search={search}/>,
  };
  return <Layout page={page}>{views[page]}</Layout>;
}
