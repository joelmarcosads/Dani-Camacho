import { SITE } from './site';
import {
  articles,
  findRoute,
  homeFaq,
  services,
  type Faq,
  type RouteInfo,
} from './content';

const U = SITE.url;
const ID = {
  business: `${U}/#negocio`,
  person: `${U}/#daniele`,
  website: `${U}/#website`,
};

const abs = (p: string) => (p.startsWith('http') ? p : `${U}${p === '/' ? '/' : p}`);

const sameAs = () => [SITE.instagram, ...(SITE.googleProfileUrl ? [SITE.googleProfileUrl] : [])];

function businessNode() {
  return {
    '@type': ['HealthAndBeautyBusiness', 'LocalBusiness'],
    '@id': ID.business,
    name: SITE.brand,
    alternateName: 'Daniele Camacho - Massoterapia e Ventosas',
    url: `${U}/`,
    description:
      'Atendimento individual de massoterapia em Itaboraí - RJ: massagem relaxante e terapêutica, ventosaterapia, liberação miofascial, drenagem linfática, pedras quentes e auriculoterapia.',
    image: [abs(SITE.ogImage), abs('/daniele.jpg')],
    telephone: SITE.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.street,
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      postalCode: SITE.postalCode,
      addressCountry: SITE.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: 'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(`Rua Américo Correia da Silva, 33, Três Pontes, Itaboraí - RJ, ${SITE.postalCode}`),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [...SITE.openDays],
        opens: SITE.opens,
        closes: SITE.closes,
      },
    ],
    areaServed: { '@type': 'City', name: SITE.city },
    knowsAbout: [
      'Massoterapia',
      'Ventosaterapia',
      'Liberação miofascial',
      'Drenagem linfática manual',
      'Massagem relaxante',
      'Massagem terapêutica',
      'Auriculoterapia',
    ],
    employee: { '@id': ID.person },
    founder: { '@id': ID.person },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE.phone,
      contactType: 'agendamento',
      availableLanguage: 'pt-BR',
      areaServed: 'BR',
    },
    sameAs: sameAs(),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços de massoterapia em Itaboraí',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.serviceType,
          url: abs(`/${s.slug}`),
        },
      })),
    },
  };
}

function personNode() {
  return {
    '@type': 'Person',
    '@id': ID.person,
    name: SITE.person,
    jobTitle: 'Massoterapeuta',
    image: abs('/daniele.jpg'),
    url: `${U}/`,
    worksFor: { '@id': ID.business },
    workLocation: { '@type': 'Place', name: `${SITE.city} - ${SITE.region}` },
    sameAs: sameAs(),
  };
}

function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': ID.website,
    url: `${U}/`,
    name: SITE.brand,
    inLanguage: 'pt-BR',
    publisher: { '@id': ID.business },
  };
}

function faqNode(url: string, faqs: Faq[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

function breadcrumb(url: string, trail: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: abs(t.path),
    })),
  };
}

function pageNode(route: RouteInfo, url: string, type = 'WebPage', extra: object = {}) {
  return {
    '@type': type,
    '@id': `${url}#pagina`,
    url,
    name: route.title,
    description: route.description,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': ID.website },
    about: { '@id': ID.business },
    primaryImageOfPage: { '@type': 'ImageObject', url: abs(SITE.ogImage), width: 1200, height: 630 },
    dateModified: SITE.updated,
    // Trechos indicados para leitura por assistentes de voz (VSO).
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['[data-speakable]'] },
    ...extra,
  };
}

export function schemaFor(path: string): object | null {
  const route = findRoute(path);
  if (route.kind === 'notfound') return null;
  const url = abs(route.path);
  const graph: object[] = [];

  if (route.kind === 'home') {
    graph.push(
      businessNode(),
      personNode(),
      websiteNode(),
      pageNode(route, url, 'WebPage', { breadcrumb: undefined }),
      faqNode(url, homeFaq),
    );
  } else {
    graph.push(businessNode(), personNode(), websiteNode());
    if (route.kind === 'service') {
      const s = services.find((x) => `/${x.slug}` === route.path)!;
      graph.push(
        pageNode(route, url, 'WebPage', { breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#servico` } }),
        {
          '@type': 'Service',
          '@id': `${url}#servico`,
          name: `${s.serviceType} em ${SITE.city} - ${SITE.region}`,
          serviceType: s.serviceType,
          description: s.answer,
          url,
          provider: { '@id': ID.business },
          areaServed: { '@type': 'City', name: SITE.city },
        },
        breadcrumb(url, [
          { name: 'Início', path: '/' },
          { name: 'Serviços', path: '/#servicos' },
          { name: s.name, path: route.path },
        ]),
        faqNode(url, s.faq),
      );
    } else if (route.kind === 'article') {
      const a = articles.find((x) => `/${x.slug}` === route.path)!;
      graph.push(
        pageNode(route, url, 'WebPage', { breadcrumb: { '@id': `${url}#breadcrumb` } }),
        {
          '@type': 'Article',
          '@id': `${url}#artigo`,
          headline: a.h1,
          description: a.description,
          inLanguage: 'pt-BR',
          image: abs(SITE.ogImage),
          datePublished: a.datePublished,
          dateModified: SITE.updated,
          author: { '@id': ID.person },
          publisher: { '@id': ID.business },
          mainEntityOfPage: { '@id': `${url}#pagina` },
        },
        breadcrumb(url, [
          { name: 'Início', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: a.h1, path: route.path },
        ]),
        faqNode(url, a.faq),
      );
    } else if (route.kind === 'blog') {
      graph.push(
        pageNode(route, url, 'CollectionPage', { breadcrumb: { '@id': `${url}#breadcrumb` } }),
        breadcrumb(url, [
          { name: 'Início', path: '/' },
          { name: 'Blog', path: '/blog' },
        ]),
      );
    } else {
      graph.push(pageNode(route, url));
    }
  }

  return { '@context': 'https://schema.org', '@graph': JSON.parse(JSON.stringify(graph)) };
}
