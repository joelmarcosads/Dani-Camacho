import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { headFor, headToHtml } from './seo/head';
import { notFoundRoute, routes } from './seo/content';

export function renderPage(path: string) {
  const app = renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  );
  return { app, head: headToHtml(headFor(path)) };
}

export { routes, notFoundRoute };
