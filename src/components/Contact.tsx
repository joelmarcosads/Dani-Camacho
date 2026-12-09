import { Clock, Instagram, MapPin, Phone } from 'lucide-react';
import { MAPS_URL, SITE } from '../seo/site';
import { WhatsAppButton } from './Cta';

export function Contact({ message }: { message?: string }) {
  return (
    <section className="py-24 bg-pearl-100 border-t border-pearl-200" id="contato" aria-labelledby="contato-titulo">
      <div className="max-w-5xl px-6 mx-auto">
        <div className="text-center mb-14">
          <h2 id="contato-titulo" className="text-3xl md:text-5xl font-serif text-brand-900 mb-6">
            Atendimento em Itaboraí - RJ
          </h2>
          <div className="w-24 h-1 bg-brand-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <address className="not-italic bg-pearl-50 border border-pearl-300 rounded-3xl p-8 md:p-10 space-y-6 text-brand-900/90">
            <div className="flex gap-4">
              <MapPin className="w-6 h-6 shrink-0 text-brand-800" aria-hidden="true" />
              <div>
                <p className="font-serif text-xl font-bold text-brand-900 mb-1">{SITE.person}</p>
                <p className="font-light">{SITE.street}</p>
                <p className="font-light">
                  {SITE.city} - {SITE.region} · CEP {SITE.postalCode}
                </p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 text-sm font-semibold underline underline-offset-4 text-brand-800 hover:text-brand-600"
                >
                  Ver no mapa e traçar rota
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="w-6 h-6 shrink-0 text-brand-800" aria-hidden="true" />
              <div>
                <p className="font-semibold text-brand-900">Horário de atendimento</p>
                <p className="font-light">{SITE.hoursText}</p>
                <p className="text-sm font-light opacity-70">Mediante agendamento prévio</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="w-6 h-6 shrink-0 text-brand-800" aria-hidden="true" />
              <div>
                <p className="font-semibold text-brand-900">WhatsApp e telefone</p>
                <a
                  href={`tel:${SITE.phone}`}
                  data-cta="ligar"
                  data-cta-location="contato"
                  className="font-light underline underline-offset-4 hover:text-brand-800"
                >
                  {SITE.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <Instagram className="w-6 h-6 shrink-0 text-brand-800" aria-hidden="true" />
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-light underline underline-offset-4 hover:text-brand-800"
              >
                @danielecamachomassoterapia
              </a>
            </div>
          </address>

          <div className="bg-brand-900 text-pearl-100 rounded-3xl p-8 md:p-10 flex flex-col justify-center items-center text-center gap-6">
            <p className="font-serif text-2xl md:text-3xl leading-snug">Pronta para sentir o corpo mais leve?</p>
            <p className="font-light opacity-90">
              Chame a Daniele no WhatsApp, conte sua queixa e escolha o melhor horário.
            </p>
            <WhatsAppButton location="contato" message={message}>
              Agendar minha sessão
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
