import { Hero } from '../components/Hero';
import { Promo } from '../components/Promo';
import { Services } from '../components/Services';
import { HowItWorks } from '../components/HowItWorks';
import { WhyMe } from '../components/WhyMe';
import { Reviews } from '../components/Reviews';
import { Faq } from '../components/Faq';
import { Contact } from '../components/Contact';

export function Home() {
  return (
    <main id="conteudo">
      <Hero />
      <Promo />
      <Services />
      <HowItWorks />
      <WhyMe />
      <Reviews />
      <Faq />
      <Contact />
    </main>
  );
}
