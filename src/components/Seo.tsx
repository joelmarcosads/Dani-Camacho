import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { headFor } from '../seo/head';

/**
 * Mantém title, meta tags, canonical e JSON-LD em dia durante a navegação no navegador.
 * No servidor (prerender) essas tags já são gravadas no HTML estático.
 */
export function Seo() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    const h = headFor(pathname);
    document.title = h.title;

    const wanted = new Set<string>();
    for (const t of h.tags) {
      const k = Object.keys(t.attrs)[0];
      const sel = `${t.tag}[${k}="${t.attrs[k]}"]`;
      wanted.add(sel);
      let el = document.head.querySelector<HTMLElement>(sel);
      if (!el) {
        el = document.createElement(t.tag);
        document.head.appendChild(el);
      }
      for (const [a, v] of Object.entries(t.attrs)) el.setAttribute(a, v);
    }
    // sem canonical em páginas 404
    if (!wanted.has('link[rel="canonical"]')) document.head.querySelector('link[rel="canonical"]')?.remove();

    let ld = document.getElementById('ld-json');
    if (h.jsonLd) {
      if (!ld) {
        ld = document.createElement('script');
        ld.id = 'ld-json';
        ld.setAttribute('type', 'application/ld+json');
        document.head.appendChild(ld);
      }
      ld.textContent = h.jsonLd;
    } else {
      ld?.remove();
    }
  }, [pathname]);

  // rolagem: topo em nova página, âncora quando houver #hash
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}
