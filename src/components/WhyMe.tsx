import { neuromarketingData } from '../data';
import { motion } from 'motion/react';
import { Picture } from './Picture';
import { WhatsAppButton } from './Cta';

export function WhyMe() {
  return (
    <section className="py-32 bg-pearl-100 text-brand-900 overflow-hidden relative" id="sobre" aria-labelledby="sobre-titulo">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-600 to-transparent opacity-50"></div>
      <div className="max-w-7xl px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[3/4] md:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
              <Picture
                name="daniele"
                alt="Daniele Camacho, massoterapeuta em Itaboraí, realizando massagem nas costas de uma cliente"
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/30 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-pearl-200 rounded-full mix-blend-multiply opacity-50 -z-10"></div>
            <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full mix-blend-multiply opacity-50 -z-10 bg-brand-800/10"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <p className="inline-block px-5 py-1.5 text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-brand-800 border border-brand-800/30 rounded-full bg-white/50 backdrop-blur-sm">
              Quem é Daniele Camacho
            </p>

            <h2 id="sobre-titulo" className="text-4xl md:text-5xl font-serif leading-tight text-brand-900">
              Massoterapeuta em Itaboraí: massagem e ventosas com atendimento individual
            </h2>

            <div className="w-16 h-1 bg-brand-800"></div>

            <div className="space-y-6 text-base md:text-lg font-light leading-relaxed text-brand-900/80 md:text-left">
              <p className="font-semibold text-brand-900" data-speakable>
                {neuromarketingData.authorityText}
              </p>
              <p>{neuromarketingData.authorityText2}</p>
              <p>{neuromarketingData.authorityText3}</p>
            </div>

            <div className="pt-6">
              <WhatsAppButton location="sobre" className="hover:-translate-y-1">
                Agendar meu horário
              </WhatsAppButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
