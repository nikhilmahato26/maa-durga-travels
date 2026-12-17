import fs from 'node:fs/promises';
import path from 'node:path';
import { build } from 'vite';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const ssrOutDir = path.resolve(rootDir, 'dist-ssr');
const DEFAULT_SITE_URL = 'https://www.maadurgatravels.com';
const siteUrl = (process.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');

const escapeHtml = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const replaceMetaContent = (html, attr, key, content) => {
  const escaped = escapeHtml(content);
  const regex = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`, 'i');
  return html.replace(regex, `$1${escaped}$2`);
};

const upsertCanonical = (html, canonicalUrl) => {
  const escaped = escapeHtml(canonicalUrl);
  if (/<link\s+rel="canonical"/i.test(html)) {
    return html.replace(
      /(<link\s+rel="canonical"\s+href=")[^"]*(")/i,
      `$1${escaped}$2`
    );
  }
  return html.replace('</head>', `    <link rel="canonical" href="${escaped}" />\n  </head>`);
};

const upsertRouteJsonLd = (html, jsonLd) => {
  if (!jsonLd) return html;
  const tag = `<script id="route-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
  if (/<script\s+id="route-jsonld"/i.test(html)) {
    return html.replace(
      /<script\s+id="route-jsonld"[^>]*>[\s\S]*?<\/script>/i,
      tag
    );
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
};

const injectHeadSeo = (templateHtml, { title, description, keywords, routePath, jsonLd }) => {
  const fullUrl = `${siteUrl}${routePath === '/' ? '/' : routePath}`;
  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = replaceMetaContent(html, 'name', 'description', description);
  html = replaceMetaContent(html, 'name', 'keywords', keywords);
  html = replaceMetaContent(html, 'property', 'og:title', title);
  html = replaceMetaContent(html, 'property', 'og:description', description);
  html = replaceMetaContent(html, 'property', 'og:url', fullUrl);
  html = replaceMetaContent(html, 'name', 'twitter:title', title);
  html = replaceMetaContent(html, 'name', 'twitter:description', description);
  html = upsertCanonical(html, fullUrl);
  html = upsertRouteJsonLd(html, jsonLd);

  return html;
};

async function runPrerender() {
  const templateHtml = await fs.readFile(path.join(distDir, 'index.html'), 'utf-8');

  await build({
    root: rootDir,
    logLevel: 'silent',
    build: {
      ssr: path.resolve(rootDir, 'src/entry-server.ts'),
      outDir: ssrOutDir,
      emptyOutDir: true,
    },
  });

  const { render, SEO_PAGES, getPageJsonLd, HOME_FAQ_JSON_LD } = await import(
    path.join(ssrOutDir, 'entry-server.js')
  );

  // 1. Prerender homepage
  const homeHtmlBody = render('/');
  let homeDoc = templateHtml.replace(
    '<div id="root"></div>',
    `<div id="root">${homeHtmlBody}</div>`
  );
  homeDoc = upsertCanonical(homeDoc, `${siteUrl}/`);
  homeDoc = replaceMetaContent(homeDoc, 'property', 'og:url', `${siteUrl}/`);
  homeDoc = upsertRouteJsonLd(homeDoc, HOME_FAQ_JSON_LD);
  await fs.writeFile(path.join(distDir, 'index.html'), homeDoc, 'utf-8');

  // 2. Prerender all 8 city/service SEO landing pages
  for (const page of SEO_PAGES) {
    const routePath = `/${page.slug}`;
    const appHtml = render(routePath);
    let pageDoc = templateHtml.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`
    );
    pageDoc = injectHeadSeo(pageDoc, {
      title: page.title,
      description: page.metaDescription,
      keywords: page.keywords,
      routePath,
      jsonLd: getPageJsonLd(page, siteUrl),
    });

    const pageDir = path.join(distDir, page.slug);
    await fs.mkdir(pageDir, { recursive: true });
    await fs.writeFile(path.join(pageDir, 'index.html'), pageDoc, 'utf-8');
  }

  // 3. Generate sitemap.xml and robots.txt in dist/
  const today = new Date().toISOString().split('T')[0];
  const urls = [
    { loc: `${siteUrl}/`, priority: '1.0' },
    ...SEO_PAGES.map((p) => ({ loc: `${siteUrl}/${p.slug}`, priority: '0.9' })),
  ];
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  await fs.writeFile(
    path.join(distDir, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
    'utf-8'
  );

  await fs.rm(ssrOutDir, { recursive: true, force: true });
  console.log(`Prerendered / and ${SEO_PAGES.length} city SEO pages for ${siteUrl} into dist/`);
}

runPrerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
