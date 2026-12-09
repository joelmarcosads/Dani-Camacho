import { SITE } from './site';
import { findRoute } from './content';
import { schemaFor } from './schema';

export interface HeadTag {
  tag: 'meta' | 'link';
  /** chave única para atualizar a tag no cliente */
  key: string;
  attrs: Record<string, string>;
}

export interface HeadData {
  title: string;
  tags: HeadTag[];
  jsonLd: string | null;
}

const ROBOTS_INDEX = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export function headFor(path: string): HeadData {
  const route = findRoute(path);
  const canonical = `${SITE.url}${route.path === '/' ? '/' : route.path}`;
  const image = `${SITE.url}${SITE.ogImage}`;
  const ogType = route.kind === 'article' ? 'article' : 'website';
  const imageAlt = 'Daniele Camacho, massoterapeuta em Itaboraí - RJ, em atendimento';

  const tags: HeadTag[] = [
    { tag: 'meta', key: 'name:description', attrs: { name: 'description', content: route.description } },
    { tag: 'meta', key: 'name:robots', attrs: { name: 'robots', content: route.index ? ROBOTS_INDEX : 'noindex, follow' } },
    ...(route.kind === 'notfound'
      ? []
      : [{ tag: 'link' as const, key: 'rel:canonical', attrs: { rel: 'canonical', href: canonical } }]),
    { tag: 'meta', key: 'property:og:type', attrs: { property: 'og:type', content: ogType } },
    { tag: 'meta', key: 'property:og:url', attrs: { property: 'og:url', content: canonical } },
    { tag: 'meta', key: 'property:og:title', attrs: { property: 'og:title', content: route.title } },
    { tag: 'meta', key: 'property:og:description', attrs: { property: 'og:description', content: route.description } },
    { tag: 'meta', key: 'property:og:image', attrs: { property: 'og:image', content: image } },
    { tag: 'meta', key: 'property:og:image:width', attrs: { property: 'og:image:width', content: '1200' } },
    { tag: 'meta', key: 'property:og:image:height', attrs: { property: 'og:image:height', content: '630' } },
    { tag: 'meta', key: 'property:og:image:alt', attrs: { property: 'og:image:alt', content: imageAlt } },
    { tag: 'meta', key: 'property:og:locale', attrs: { property: 'og:locale', content: 'pt_BR' } },
    { tag: 'meta', key: 'property:og:site_name', attrs: { property: 'og:site_name', content: SITE.brand } },
    { tag: 'meta', key: 'name:twitter:card', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tag: 'meta', key: 'name:twitter:title', attrs: { name: 'twitter:title', content: route.title } },
    { tag: 'meta', key: 'name:twitter:description', attrs: { name: 'twitter:description', content: route.description } },
    { tag: 'meta', key: 'name:twitter:image', attrs: { name: 'twitter:image', content: image } },
    { tag: 'meta', key: 'name:twitter:image:alt', attrs: { name: 'twitter:image:alt', content: imageAlt } },
    // Sinais de SEO local (geo)
    { tag: 'meta', key: 'name:geo.region', attrs: { name: 'geo.region', content: 'BR-RJ' } },
    { tag: 'meta', key: 'name:geo.placename', attrs: { name: 'geo.placename', content: 'Itaboraí' } },
    { tag: 'meta', key: 'name:geo.position', attrs: { name: 'geo.position', content: `${SITE.geo.lat};${SITE.geo.lng}` } },
  ];

  const schema = schemaFor(route.path);
  return { title: route.title, tags, jsonLd: schema ? JSON.stringify(schema) : null };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function headToHtml(h: HeadData): string {
  const lines = [`<title>${esc(h.title)}</title>`];
  for (const t of h.tags) {
    const attrs = Object.entries(t.attrs)
      .map(([k, v]) => `${k}="${esc(v)}"`)
      .join(' ');
    lines.push(`<${t.tag} ${attrs} />`);
  }
  if (h.jsonLd) {
    lines.push(`<script type="application/ld+json" id="ld-json">${h.jsonLd.replace(/</g, '\\u003c')}</script>`);
  }
  return lines.join('\n    ');
}
