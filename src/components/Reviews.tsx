import { reviewsData } from '../data';
import { SITE } from '../seo/site';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export function Reviews() {
  const verified = reviewsData.googleVerified;
  return (
    <section className="py-24 bg-pearl-100 border-t border-pearl-200" id="depoimentos" aria-labelledby="depoimentos-titulo">
      <div className="max-w-7xl px-6 mx-auto">
        <div className="text-center mb-16">
          <h2 id="depoimentos-titulo" className="text-3xl md:text-5xl font-serif text-brand-900 mb-4">
            {verified ? 'Avaliações de clientes' : 'Depoimentos de clientes'}
          </h2>
          {verified && (
            <div className="flex items-center justify-center gap-4">
              <span className="text-4xl font-bold text-gray-800">{reviewsData.overallRating}</span>
              <div className="flex flex-col items-start leading-none">
                <div className="flex text-amber-500 mb-1 space-x-1" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-medium text-gray-500">
                  Baseado em {reviewsData.totalReviews} avaliações do Google
                </span>
              </div>
            </div>
          )}
          {verified && SITE.googleProfileUrl && (
            <a
              href={SITE.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-sm font-semibold underline underline-offset-4 text-brand-800"
            >
              Ver todas as avaliações no Google
            </a>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviewsData.reviews.map((review, i) => (
            <motion.figure
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-pearl-200 flex flex-col justify-between gap-6"
            >
              <blockquote className="text-brand-900/80 font-light leading-relaxed">“{review.text}”</blockquote>
              <figcaption className="flex items-center gap-3">
                <span
                  className="w-10 h-10 rounded-full bg-brand-900 text-pearl-100 flex items-center justify-center font-serif"
                  aria-hidden="true"
                >
                  {review.initial}
                </span>
                <span className="font-semibold text-brand-900">{review.name}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
