import { Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { DEFAULT_WA_MESSAGE, SITE, waLink } from '../seo/site';

interface Props {
  message?: string;
  /** onde o botão está (usado na medição de cliques) */
  location: string;
  className?: string;
  children?: ReactNode;
  title?: string;
}

const BASE =
  'inline-flex justify-center items-center gap-3 font-bold uppercase tracking-[0.1em] transition-all bg-whatsapp text-white hover:bg-whatsapp-hover rounded-full shadow-lg hover:shadow-xl';

export function WhatsAppButton({ message = DEFAULT_WA_MESSAGE, location, className = '', children, title }: Props) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-cta="whatsapp"
      data-cta-location={location}
      title={title ?? 'Agendar pelo WhatsApp com a Daniele Camacho'}
      className={`${BASE} px-6 py-3 md:px-9 md:py-4 text-xs md:text-base ${className}`}
    >
      <Phone className="w-5 h-5" aria-hidden="true" />
      {children ?? 'Agendar pelo WhatsApp'}
    </a>
  );
}

/** Barra fixa de ação no celular: o caminho mais curto até o agendamento. */
export function StickyCta() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 grid grid-cols-2 gap-px bg-brand-900/20 border-t border-pearl-300 shadow-[0_-4px_16px_rgba(0,0,0,0.12)]">
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        data-cta="whatsapp"
        data-cta-location="barra-fixa"
        className="flex items-center justify-center gap-2 bg-whatsapp text-white py-4 text-xs font-bold uppercase tracking-widest"
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
        WhatsApp
      </a>
      <a
        href={`tel:${SITE.phone}`}
        data-cta="ligar"
        data-cta-location="barra-fixa"
        className="flex items-center justify-center gap-2 bg-pearl-50 text-brand-900 py-4 text-xs font-bold uppercase tracking-widest"
      >
        Ligar agora
      </a>
    </div>
  );
}
