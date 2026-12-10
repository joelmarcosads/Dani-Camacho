import { MapPin, Phone } from 'lucide-react';
import { Link, useRoutes } from 'react-router-dom';
import { StickyCta } from './components/Cta';
import { Seo } from './components/Seo';
import { articles, services } from './seo/content';
import { ADDRESS_LINE, MAPS_URL, SITE, waLink } from './seo/site';
import { ArticlePage } from './pages/ArticlePage';
import { BlogIndex } from './pages/BlogIndex';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Privacy } from './pages/Privacy';
import { ServicePage } from './pages/ServicePage';
import { Terms } from './pages/Terms';

export default function App() {
  const page = useRoutes([
    { path: '/', element: <Home /> },
    ...services.map((s) => ({ path: `/${s.slug}`, element: <ServicePage slug={s.slug} /> })),
    { path: '/blog', element: <BlogIndex /> },
    ...articles.map((a) => ({ path: `/${a.slug}`, element: <ArticlePage slug={a.slug} /> })),
    { path: '/politica-de-privacidade', element: <Privacy /> },
    { path: '/termos-de-uso', element: <Terms /> },
    { path: '*', element: <NotFound /> },
  ]);

  return (
    <div className="min-h-screen antialiased bg-pearl-100 font-sans selection:bg-brand-600/30 selection:text-brand-900">
      <Seo />
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-brand-900 focus:text-pearl-100 focus:px-4 focus:py-2 focus:rounded-full"
      >
        Pular para o conteúdo
      </a>

      <header className="sticky top-0 z-40 bg-pearl-50/90 backdrop-blur-md border-b border-pearl-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-4 items-center justify-between">
          <Link
            to="/"
            className="font-serif font-bold text-2xl lg:text-3xl tracking-normal text-brand-900 flex items-center gap-1"
            aria-label="Dani Camacho - Massoterapia e Bem-Estar - página inicial"
          >
            Daniele<span className="text-brand-800 italic">Camacho</span>
          </Link>

          <nav aria-label="Principal" className="hidden lg:flex items-center gap-7 text-sm font-medium text-brand-900">
            <a href="/#servicos" className="hover:text-brand-600 transition-colors">Serviços</a>
            <a href="/#sobre" className="hover:text-brand-600 transition-colors">Sobre</a>
            <Link to="/blog" className="hover:text-brand-600 transition-colors">Blog</Link>
            <a href="/#contato" className="hover:text-brand-600 transition-colors">Contato</a>
          </nav>

          <div className="flex items-center gap-6 text-sm font-medium text-brand-900">
            <div className="hidden md:flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-800" strokeWidth={2} aria-hidden="true" />
              <span className="uppercase tracking-[0.1em] text-xs font-semibold">Itaboraí - RJ</span>
            </div>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="whatsapp"
              data-cta-location="cabecalho"
              className="hidden md:flex items-center gap-2 text-white bg-whatsapp hover:bg-whatsapp-hover px-5 py-2.5 transition-colors uppercase tracking-widest text-xs font-bold rounded-full shadow-sm"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </header>

      {page}

      <footer className="bg-brand-900 text-pearl-200 pt-20 pb-28 md:pb-16 border-t border-brand-800">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12 text-center md:text-left">
          <div>
            <p className="font-serif text-3xl font-bold mb-4 text-brand-600">Daniele Camacho</p>
            <p className="font-light text-sm opacity-80 mb-4">Massoterapeuta em Itaboraí - RJ</p>
            <address className="not-italic flex flex-col gap-1 opacity-80 text-sm font-light">
              <span>{SITE.street}</span>
              <span>
                {SITE.city} - {SITE.region} | CEP {SITE.postalCode}
              </span>
              <a href={`tel:${SITE.phone}`} className="hover:text-brand-600 underline underline-offset-4 w-fit mx-auto md:mx-0">
                {SITE.phoneDisplay}
              </a>
              <span>{SITE.hoursText}</span>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-brand-600 underline underline-offset-4 w-fit mx-auto md:mx-0">
                Como chegar
              </a>
            </address>
            <span className="sr-only">{ADDRESS_LINE}</span>
          </div>

          <nav aria-label="Serviços" className="text-sm font-light">
            <p className="font-semibold uppercase tracking-widest text-xs mb-4 opacity-90">Serviços em Itaboraí</p>
            <ul className="space-y-2 opacity-85">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/${s.slug}`} className="hover:text-brand-600 hover:underline underline-offset-4">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Links úteis do rodapé" className="text-sm font-light">
            <p className="font-semibold uppercase tracking-widest text-xs mb-4 opacity-90">Informações</p>
            <ul className="space-y-2 opacity-85">
              <li><Link to="/blog" className="hover:text-brand-600 hover:underline underline-offset-4">Blog</Link></li>
              <li><a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-brand-600 hover:underline underline-offset-4">Instagram</a></li>
              <li><Link to="/politica-de-privacidade" className="hover:text-brand-600 hover:underline underline-offset-4">Política de Privacidade</Link></li>
              <li><Link to="/termos-de-uso" className="hover:text-brand-600 hover:underline underline-offset-4">Termos de Uso</Link></li>
            </ul>
          </nav>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-14 text-center">
          <p className="font-light tracking-wide text-xs mb-2 opacity-60" suppressHydrationWarning>
            © {new Date().getFullYear()} Dani Camacho - Massoterapia e Bem-Estar. Todos os direitos reservados.
          </p>
          <p className="text-pearl-200/60 text-[10px] mt-6 tracking-widest uppercase">
            Página desenvolvida por:{' '}
            <a
              href="https://marketlocal.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-600 transition-colors underline underline-offset-2"
              title="Agência Market Local Digital - Criação de Sites e SEO"
            >
              Agência Market Local Digital
            </a>
          </p>
        </div>
      </footer>

      <StickyCta />
    </div>
  );
}
