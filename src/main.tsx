import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

const root = document.getElementById('root')!;
// Em produção o HTML já vem pré-renderizado: hidrata. No `npm run dev`, monta do zero.
if (root.firstElementChild) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}

// Medição de conversões: envia cliques em WhatsApp/ligação para o dataLayer (GTM) ou gtag, se existirem.
document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cta]');
  if (!el) return;
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
  const payload = {
    event: 'cta_click',
    cta_type: el.dataset.cta,
    cta_location: el.dataset.ctaLocation,
    page_path: location.pathname,
  };
  w.dataLayer?.push(payload);
  w.gtag?.('event', 'cta_click', payload);
});
