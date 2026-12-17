import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { SEO_PAGES, getPageJsonLd, HOME_FAQ_JSON_LD } from './data/seoPages';

export { SEO_PAGES, getPageJsonLd, HOME_FAQ_JSON_LD };

export function render(url: string): string {
  return renderToString(
    createElement(StaticRouter, { location: url }, createElement(App))
  );
}
