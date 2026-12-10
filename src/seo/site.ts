// Dados oficiais do negócio (NAP). Fonte única: usados no site, no schema e no llms.txt.
// Qualquer mudança de endereço, telefone ou horário deve ser feita aqui E na ficha do Google.

export const SITE = {
  url: 'https://danimassoterapeuta.com.br',
  brand: 'Dani Camacho - Massoterapia e Bem-Estar',
  person: 'Daniele Camacho',
  phone: '+5521974722806',
  phoneDisplay: '(21) 97472-2806',
  whatsapp: '5521974722806',
  street: 'Rua Américo Corrêa da Silva, 33 - Três Pontes',
  district: 'Três Pontes',
  city: 'Itaboraí',
  region: 'RJ',
  postalCode: '24809-258',
  country: 'BR',
  geo: { lat: -22.7483, lng: -42.8606 },
  openDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  opens: '08:00',
  closes: '18:00',
  hoursText: 'Segunda a sábado, das 8h às 18h',
  instagram: 'https://www.instagram.com/danielecamachomassoterapia/',
  // Cole aqui o link público da ficha do Google (Google Meu Negócio) quando confirmado.
  // Preencher também ativa o link "ver avaliações no Google" e entra no schema (sameAs).
  googleProfileUrl: '',
  ogImage: '/img/og-daniele.jpg',
  updated: '2026-12-10',
} as const;

export const ADDRESS_LINE = `${SITE.street}, ${SITE.city} - ${SITE.region}, CEP ${SITE.postalCode}`;

export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`Rua Américo Corrêa da Silva, 33, Três Pontes, Itaboraí - RJ, ${SITE.postalCode}`);

export const DEFAULT_WA_MESSAGE =
  'Olá, Daniele! Vim pelo site e gostaria de agendar uma sessão de massoterapia.';

export function waLink(message: string = DEFAULT_WA_MESSAGE): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function serviceWaMessage(serviceName: string): string {
  return `Olá, Daniele! Vim pelo site e gostaria de agendar uma sessão de ${serviceName} em Itaboraí.`;
}
