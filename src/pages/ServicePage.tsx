import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { Contact } from '../components/Contact';
import { WhatsAppButton } from '../components/Cta';
import { Faq } from '../components/Faq';
import { Picture } from '../components/Picture';
import { CARE_NOTE, serviceBySlug, services } from '../seo/content';
import { serviceWaMessage } from '../seo/site';

export function ServicePage({ slug }: { slug: string }) {
  const s = serviceBySlug(slug);
  if (!s) return null;
  const related = s.related.map((r) => services.find((x) => x.slug === r)!).filter(Boolean);

  return (
    <main id="conteudo" className="bg-pearl-100">
      <article className="max-w-4xl mx-auto px-6 pt-12 pb-20">
        <Breadcrumb items={[{ name: 'Início', to: '/' }, { name: 'Serviços', to: '/#servicos' }, { name: s.name }]} />

        <header className="mb-12">
          <h1 className="text-4xl md:text-6xl font-serif text-brand-900 leading-tight mb-8">{s.h1}</h1>
          <p className="text-lg md:text-2xl text-brand-900/85 font-light leading-relaxed mb-8" data-speakable>
            {s.answer}
          </p>
          <WhatsAppButton location={`servico-${s.slug}`} message={serviceWaMessage(s.name.toLowerCase())}>
            Agendar {s.name.toLowerCase()}
          </WhatsAppButton>
        </header>

        <div className="rounded-3xl overflow-hidden shadow-xl mb-14 aspect-[4/3] md:aspect-[16/9] relative">
          <Picture
            name={s.image}
            alt={s.imageAlt}
            sizes="(min-width: 896px) 896px, 100vw"
            className="absolute inset-0 w-full h-full object-cover object-[50%_12%]"
          />
        </div>

        {s.sections.map((sec) => (
          <section key={sec.h2} className="mb-12">
            <h2 className="text-2xl md:text-4xl font-serif text-brand-800 mb-5">{sec.h2}</h2>
            {sec.p.map((p) => (
              <p key={p} className="text-base md:text-lg text-brand-900/85 font-light leading-relaxed mb-4">
                {p}
              </p>
            ))}
            {sec.list && (
              <ul className="list-disc pl-6 space-y-2 text-base md:text-lg text-brand-900/85 font-light">
                {sec.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="mb-4 bg-pearl-50 border border-pearl-300 rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-serif text-brand-800 mb-5">Cuidados e contraindicações</h2>
          <ul className="list-disc pl-6 space-y-2 text-brand-900/85 font-light mb-5">
            {s.care.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="text-sm text-brand-900/70 font-light">{CARE_NOTE}</p>
        </section>
      </article>

      <Faq title={`Dúvidas sobre ${s.name.toLowerCase()} em Itaboraí`} items={s.faq.map((f) => ({ question: f.q, answer: f.a }))} />

      <section className="max-w-5xl mx-auto px-6 pb-20" aria-labelledby="relacionados">
        <h2 id="relacionados" className="text-2xl md:text-4xl font-serif text-brand-900 mb-8 text-center">
          Outros serviços em Itaboraí
        </h2>
        <ul className="grid md:grid-cols-3 gap-6">
          {related.map((r) => (
            <li key={r.slug}>
              <Link
                to={`/${r.slug}`}
                className="block h-full bg-pearl-50 border border-pearl-300 hover:border-brand-600/50 hover:shadow-lg transition rounded-2xl p-6"
              >
                <span className="font-serif text-xl font-bold text-brand-900 block mb-2">{r.name}</span>
                <span className="text-sm font-semibold text-brand-800 underline underline-offset-4">Saiba mais</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Contact message={serviceWaMessage(s.name.toLowerCase())} />
    </main>
  );
}
