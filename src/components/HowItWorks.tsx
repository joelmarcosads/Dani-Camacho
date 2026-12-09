import { howItWorks } from '../data';

export function HowItWorks() {
  return (
    <section className="py-24 bg-pearl-50" id="como-funciona" aria-labelledby="como-funciona-titulo">
      <div className="max-w-6xl px-6 mx-auto">
        <div className="text-center mb-14">
          <h2 id="como-funciona-titulo" className="text-3xl md:text-5xl font-serif text-brand-900 mb-6">
            Como funciona o atendimento
          </h2>
          <div className="w-24 h-1 bg-brand-600 mx-auto rounded-full"></div>
        </div>
        <ol className="grid md:grid-cols-3 gap-8">
          {howItWorks.map((step, i) => (
            <li key={step.title} className="bg-pearl-100 border border-pearl-300 rounded-3xl p-8 text-center">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-900 text-pearl-100 font-serif text-xl mb-5">
                {i + 1}
              </span>
              <h3 className="font-serif text-xl font-bold text-brand-900 mb-3">{step.title}</h3>
              <p className="text-brand-900/80 font-light leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
