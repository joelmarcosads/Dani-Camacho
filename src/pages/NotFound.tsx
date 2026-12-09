import { Link } from 'react-router-dom';
import { services } from '../seo/content';

export function NotFound() {
  return (
    <main id="conteudo" className="bg-pearl-100 min-h-[60vh]">
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-serif text-brand-900 mb-6">Página não encontrada</h1>
        <p className="text-lg text-brand-900/80 font-light mb-10">
          O endereço que você acessou não existe ou foi alterado. Veja os atendimentos da Daniele Camacho em Itaboraí:
        </p>
        <ul className="space-y-3 mb-10">
          {services.map((s) => (
            <li key={s.slug}>
              <Link to={`/${s.slug}`} className="underline underline-offset-4 font-semibold text-brand-800">
                {s.name} em Itaboraí
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/" className="inline-block px-8 py-4 rounded-full bg-brand-900 text-pearl-100 font-bold uppercase tracking-widest text-sm">
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
