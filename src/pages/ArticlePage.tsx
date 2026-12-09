import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { Contact } from '../components/Contact';
import { Faq } from '../components/Faq';
import { articles, CARE_NOTE, services } from '../seo/content';

export function ArticlePage({ slug }: { slug: string }) {
  const a = articles.find((x) => x.slug === slug);
  if (!a) return null;
  const related = a.related.map((r) => services.find((x) => x.slug === r)!).filter(Boolean);

  return (
    <main id="conteudo" className="bg-pearl-100">
      <article className="max-w-3xl mx-auto px-6 pt-12 pb-16">
        <Breadcrumb items={[{ name: 'Início', to: '/' }, { name: 'Blog', to: '/blog' }, { name: a.h1 }]} />
        <header className="mb-10">
          <h1 className="text-4xl md:text-5xl font-serif text-brand-900 leading-tight mb-6">{a.h1}</h1>
          <p className="text-sm text-brand-900/60 mb-6">
            Por Daniele Camacho, massoterapeuta em Itaboraí ·{' '}
            <time dateTime={a.datePublished}>{new Date(a.datePublished + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
          </p>
          <p className="text-lg md:text-xl text-brand-900/85 font-light leading-relaxed border-l-4 border-brand-600 pl-5" data-speakable>
            {a.answer}
          </p>
        </header>

        {a.sections.map((sec) => (
          <section key={sec.h2} className="mb-10">
            <h2 className="text-2xl md:text-3xl font-serif text-brand-800 mb-4">{sec.h2}</h2>
            {sec.p.map((p) => (
              <p key={p} className="text-base md:text-lg text-brand-900/85 font-light leading-relaxed mb-4">
                {p}
              </p>
            ))}
          </section>
        ))}

        <p className="text-sm text-brand-900/70 font-light bg-pearl-50 border border-pearl-300 rounded-2xl p-5 mb-10">{CARE_NOTE}</p>

        <section aria-labelledby="saiba-mais" className="mb-4">
          <h2 id="saiba-mais" className="text-2xl font-serif text-brand-900 mb-4">
            Saiba mais sobre o atendimento
          </h2>
          <ul className="space-y-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={`/${r.slug}`} className="underline underline-offset-4 font-semibold text-brand-800 hover:text-brand-600">
                  {r.name} em Itaboraí
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>

      <Faq title="Perguntas rápidas" items={a.faq.map((f) => ({ question: f.q, answer: f.a }))} />
      <Contact />
    </main>
  );
}
