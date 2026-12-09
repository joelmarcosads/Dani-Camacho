import { promoData } from '../data';
import { motion } from 'motion/react';
import { Sparkles, Leaf } from 'lucide-react';
import { Picture } from './Picture';
import { WhatsAppButton } from './Cta';

export function Promo() {
  return (
    <section className="py-24 bg-pearl-100 text-brand-900 relative overflow-hidden" id="promo" aria-labelledby="promo-titulo">
      <Leaf className="absolute top-10 left-10 w-24 h-24 text-brand-800/10 -rotate-12" aria-hidden="true" />
      <Leaf className="absolute bottom-10 right-10 w-32 h-32 text-brand-800/10 rotate-12" aria-hidden="true" />
      <Sparkles className="absolute top-1/2 left-1/4 w-12 h-12 text-brand-600/20" aria-hidden="true" />

      <div className="max-w-6xl px-6 mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-pearl-50 text-brand-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
        >
          <div className="p-10 md:p-14 flex-1 flex flex-col justify-center">
            <p className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-sm font-bold tracking-widest uppercase bg-brand-600/20 text-brand-800 rounded-full w-fit">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              {promoData.title}
            </p>

            <h2 id="promo-titulo" className="text-4xl md:text-6xl font-serif text-brand-800 leading-tight mb-4">
              {promoData.subtitle}
            </h2>
            <p className="text-lg md:text-xl text-brand-900/70 font-medium italic mb-10 md:text-left">
              {promoData.description}
            </p>

            <div className="bg-brand-900 text-pearl-100 p-6 rounded-2xl mb-8 transform -rotate-1 shadow-lg relative">
              <div className="absolute -top-3 -right-3 bg-brand-600 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-md">
                <Leaf className="w-5 h-5 fill-current" aria-hidden="true" />
              </div>
              <p className="text-center font-bold text-xl md:text-2xl mb-1 uppercase tracking-wider">{promoData.comboTitle}</p>
              <p className="text-center font-black text-2xl md:text-3xl text-brand-600 mb-2">{promoData.comboSubtitle}</p>
              <p className="text-center text-sm md:text-base opacity-80 uppercase tracking-widest font-semibold border-t border-brand-800 pt-3 mt-3">
                {promoData.comboDisclaimer}
              </p>
            </div>

            <div className="mb-10 pl-4 border-l-4 border-brand-600">
              <ul className="space-y-3">
                {promoData.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-brand-900/80 font-medium md:text-left text-sm md:text-base">
                    <Sparkles className="w-5 h-5 text-brand-600 shrink-0" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center bg-brand-100 rounded-2xl p-6 border-2 border-dashed border-brand-600 mb-8">
              <p className="font-bold text-brand-900 text-lg md:text-xl uppercase">{promoData.badges[0]}</p>
              <p className="font-serif text-2xl md:text-3xl text-brand-800 italic mt-1">{promoData.badges[1]}</p>
            </div>

            <div className="flex flex-col items-center">
              <WhatsAppButton location="promo" className="w-full rounded-2xl hover:-translate-y-1">
                Agendar minha sessão
              </WhatsAppButton>
              <p className="mt-4 text-sm font-bold text-brand-900 bg-brand-600/10 px-4 py-2 rounded-full flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-600 animate-pulse" aria-hidden="true"></span>
                {promoData.urgency}
              </p>
            </div>
          </div>

          <div className="md:w-2/5 relative min-h-[300px] md:min-h-full">
            <Picture
              name="pedras"
              alt="Massagem com pedras quentes nas costas de uma cliente em ambiente de spa"
              sizes="(min-width: 768px) 40vw, 100vw"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
