import { faqData } from '../data';
import { motion } from 'motion/react';

interface Item {
  question: string;
  answer: string;
}

export function Faq({ title = 'Dúvidas Frequentes', items = faqData }: { title?: string; items?: Item[] }) {
  return (
    <section className="py-24 bg-pearl-100" id="duvidas" aria-labelledby="duvidas-titulo">
      <div className="max-w-4xl px-6 mx-auto">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 id="duvidas-titulo" className="text-4xl md:text-5xl font-serif text-brand-900 mb-6">
            {title}
          </h2>
          <div className="w-24 h-1 bg-brand-600 mx-auto rounded-full"></div>
        </div>

        <div className="space-y-6">
          {items.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: Math.min(index, 3) * 0.1 }}
              className="bg-pearl-50 p-8 md:p-10 shadow-sm border border-pearl-200 rounded-3xl hover:border-brand-600/30 transition-colors"
            >
              <h3 className="text-xl md:text-2xl font-serif font-bold text-brand-900 mb-4 text-left">{faq.question}</h3>
              <p className="text-brand-900/80 font-light leading-relaxed text-base md:text-lg text-left" data-speakable>
                {faq.answer}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
