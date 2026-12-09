import { SITE, DEFAULT_WA_MESSAGE } from './seo/site';
import { homeFaq } from './seo/content';

export const heroData = {
  imageAlt: '',
  badge: 'Massoterapeuta em Itaboraí',
  h1: 'Massoterapia e Ventosaterapia em Itaboraí - RJ',
  subtitle:
    'Alívio da tensão muscular e do estresse com atendimento individual e reservado. Agende sua sessão com a Daniele Camacho.',
  ctaText: 'Agendar pelo WhatsApp',
  whatsappNumber: SITE.whatsapp,
  phoneDisplay: SITE.phoneDisplay,
  waMessage: DEFAULT_WA_MESSAGE,
};

export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  /** página própria do serviço (quando existir) */
  href?: string;
}

export const servicesData: ServiceCard[] = [
  {
    id: 'liberacao-miofascial',
    title: 'Liberação Miofascial',
    description: 'Técnica manual de pressão sustentada para soltar áreas de tensão e rigidez e favorecer a mobilidade.',
    href: '/liberacao-miofascial-itaborai',
  },
  {
    id: 'massagem-relaxante',
    title: 'Massagem Relaxante',
    description: 'Manobras suaves e ritmadas para aliviar o estresse do dia a dia e proporcionar uma pausa de bem-estar.',
    href: '/massagem-relaxante-itaborai',
  },
  {
    id: 'massagem-terapeutica',
    title: 'Massagem Terapêutica',
    description: 'Técnicas focadas em queixas específicas, como tensão e sobrecarga muscular, após avaliação individual.',
    href: '/massagem-terapeutica-itaborai',
  },
  {
    id: 'pedras-quentes',
    title: 'Massagem com Pedras Quentes',
    description: 'O calor das pedras somado às manobras de massagem para relaxar a musculatura.',
    href: '/massagem-pedras-quentes-itaborai',
  },
  {
    id: 'drenagem-linfatica',
    title: 'Drenagem Linfática',
    description: 'Toques leves e ritmados que acompanham o sistema linfático e trazem sensação de leveza.',
    href: '/drenagem-linfatica-itaborai',
  },
  {
    id: 'ventosaterapia',
    title: 'Ventosaterapia',
    description: 'Sucção suave sobre a pele para estimular a circulação local e soltar a musculatura.',
    href: '/ventosaterapia-itaborai',
  },
  {
    id: 'auriculoterapia',
    title: 'Auriculoterapia',
    description: 'Estímulo de pontos da orelha, sem agulhas, como apoio ao relaxamento e ao bem-estar.',
    href: '/auriculoterapia-itaborai',
  },
  {
    id: 'dry-needling',
    title: 'Dry Needling',
    description: 'Técnica com agulhas finas aplicada em pontos de tensão muscular, realizada após avaliação individual.',
  },
  {
    id: 'massagem-ventosas',
    title: 'Massagem com Ventosas',
    description: 'Ventosas deslizantes com óleo, que combinam sucção e movimento para soltar a musculatura.',
    href: '/ventosaterapia-itaborai',
  },
];

export const neuromarketingData = {
  authorityTitle: 'Prazer, Daniele Camacho!',
  authoritySubtitle: 'Massoterapeuta em Itaboraí',
  authorityText:
    'Sou massoterapeuta e dedico meu trabalho ao seu bem-estar, transformando a sua qualidade de vida através do toque.',
  authorityText2:
    'Com formação técnica e especializada, aplico massagens terapêuticas e relaxantes e técnicas integrativas, como ventosaterapia e liberação miofascial. Não sigo fórmulas prontas: cada atendimento é pensado para as necessidades do seu corpo.',
  authorityText3:
    'Conduzo meu trabalho com carinho e dedicação, para que cada sessão seja um momento de pausa, cuidado e equilíbrio.',
};

export const faqData = homeFaq.map((f) => ({ question: f.q, answer: f.a }));

export const promoData = {
  title: 'Cuide da sua saúde & bem-estar',
  subtitle: 'Massagem Terapêutica para Mulheres',
  description:
    'Uma experiência de renovação física e mental, pensada para as necessidades do corpo feminino.',
  comboTitle: 'PRINCIPAIS BENEFÍCIOS',
  comboSubtitle: 'BEM-ESTAR',
  comboDisclaimer: 'TÉCNICAS INTEGRADAS',
  benefits: [
    'Momento de pausa e relaxamento profundo',
    'Alívio da tensão muscular do dia a dia',
    'Atendimento individual e reservado',
    'Sensação de leveza e bem-estar',
  ],
  badges: ['Atendimento individual e reservado', 'Avaliação antes de cada sessão'],
  urgency: 'AGENDAMENTO PELO WHATSAPP · ITABORAÍ - RJ',
};

export const howItWorks = [
  {
    title: 'Fale pelo WhatsApp',
    text: 'Conte sua queixa e escolha o melhor horário. A resposta é direta, sem formulários.',
  },
  {
    title: 'Avaliação inicial',
    text: 'Antes de começar, a Daniele conversa sobre seu histórico, suas queixas e possíveis contraindicações.',
  },
  {
    title: 'Sessão individual',
    text: 'A técnica e a intensidade são ajustadas ao seu conforto, em ambiente reservado.',
  },
];

// Depoimentos: ATENÇÃO. Os textos abaixo precisam ser confirmados como avaliações reais.
// Enquanto googleVerified for false, o site NÃO exibe nota, contagem nem selo "Google",
// e não publica dados estruturados de avaliação. Depois de confirmar, troque para true,
// informe a nota e o total reais e preencha SITE.googleProfileUrl em src/seo/site.ts.
export const reviewsData = {
  googleVerified: false,
  overallRating: '',
  totalReviews: 0,
  reviews: [
    {
      name: 'Rodrigo Almeida',
      text: 'Sou atleta de Crossfit e Jiu Jitsu, e a liberação miofascial com a Daniele salvou meu ciclo de treinos. As agulhas (dry needling) tiraram uma dor no meu ombro que já durava meses. Sensacional!',
      initial: 'R',
    },
    {
      name: 'Camila Santos',
      text: 'A Daniele é maravilhosa! A liberação miofascial me ajudou absurdamente com as dores que eu estava sentindo na lombar. O ambiente é super acolhedor e relaxante. Recomendo muito!',
      initial: 'C',
    },
    {
      name: 'Mariana Oliveira',
      text: 'Fiz o combo relaxamento e foi a melhor experiência que já tive. Profissional muito atenciosa e mãos de fada. Saí de lá flutuando, a tensão do dia a dia foi embora.',
      initial: 'M',
    },
  ],
};
