import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { Contact } from '../components/Contact';
import { articles } from '../seo/content';

export function BlogIndex() {
  return (
    <main id="conteudo" className="bg-pearl-100">
      <div className="max-w-4xl mx-auto px-6 pt-12 pb-20">
        <Breadcrumb items={[{ name: 'Início', to: '/' }, { name: 'Blog' }]} />
        <h1 className="text-4xl md:text-6xl font-serif text-brand-900 leading-tight mb-6">Blog de massoterapia e bem-estar</h1>
        <p className="text-lg text-brand-900/80 font-light leading-relaxed mb-12" data-speakable>
          Conteúdo da massoterapeuta Daniele Camacho, de Itaboraí - RJ, para tirar dúvidas sobre massagem, ventosaterapia e cuidados com o corpo.
        </p>
        <ul className="space-y-6">
          {articles.map((a) => (
            <li key={a.slug} className="bg-pearl-50 border border-pearl-300 rounded-3xl p-8 hover:border-brand-600/50 transition">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-brand-900 mb-3">
                <Link to={`/${a.slug}`}>{a.h1}</Link>
              </h2>
              <p className="text-brand-900/80 font-light leading-relaxed mb-4">{a.description}</p>
              <Link to={`/${a.slug}`} className="text-sm font-semibold text-brand-800 underline underline-offset-4">
                Ler artigo
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <Contact />
    </main>
  );
}
