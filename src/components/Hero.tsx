import { heroData } from '../data';
import { motion } from 'motion/react';
import { WhatsAppButton } from './Cta';

const HERO_IMG = 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=70';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-pearl-100">
      <div className="absolute inset-0 z-0 opacity-50" aria-hidden="true">
        <img
          src={`${HERO_IMG}&w=1080`}
          srcSet={`${HERO_IMG}&w=640 640w, ${HERO_IMG}&w=1080 1080w, ${HERO_IMG}&w=1600 1600w`}
          sizes="100vw"
          alt={heroData.imageAlt}
          width={1600}
          height={1067}
          className="object-cover w-full h-full"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-pearl-100/20 via-pearl-100/60 to-pearl-100 z-0"></div>

      <div className="relative z-10 w-full max-w-5xl px-6 mx-auto text-center">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <header className="space-y-8">
            <p className="inline-block px-5 py-1.5 mb-2 text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-brand-900 border border-brand-800/10 bg-pearl-50/70 backdrop-blur-md rounded-full shadow-sm">
              {heroData.badge}
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif text-brand-900 leading-tight">{heroData.h1}</h1>

            <p
              className="max-w-3xl mx-auto text-base md:text-2xl text-brand-900/80 font-light leading-relaxed md:text-center"
              data-speakable
            >
              {heroData.subtitle}
            </p>

            <div className="flex justify-center pt-8">
              <WhatsAppButton location="hero" message={heroData.waMessage} className="shadow-xl md:text-lg">
                {heroData.ctaText}
              </WhatsAppButton>
            </div>
          </header>
        </motion.div>
      </div>
    </section>
  );
}
