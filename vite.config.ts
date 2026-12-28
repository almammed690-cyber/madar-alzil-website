import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import { ARTICLES_META } from './src/data/articlesMeta.ts';
import { getArticleContentBySlug } from './src/data/articlesContent.ts';
import { EXTENDED_SERVICES } from './src/data/extendedServices.ts';
import { PROJECTS, SERVICES } from './src/data/siteData.ts';
import {
  ARTICLES_HUB_SEO_META,
  HOME_SEO_META,
  NOT_FOUND_SEO_META,
  SERVICE_SEO_META,
  STATIC_PAGES_SEO_META,
  buildAbsoluteAssetUrl,
  buildArticleJsonLd,
  buildArticlesHubJsonLd,
  buildCanonicalUrl,
  buildExtendedServiceJsonLd,
  buildHomeJsonLd,
  buildOrganizationSchemaNode,
  buildRobotsTxt,
  buildServiceJsonLd,
  buildSitemapXml,
  buildStaticPageJsonLd,
  getArticleSeoMeta,
  getExtendedServiceSeoMeta,
  resolveOfficialSiteBaseUrl,
  resolveOgImageMeta,
} from './src/utils/seo.ts';
import type { StaticPageId } from './src/utils/quoteUtils.ts';
import { buildOptimizedWebpSrcSet } from './src/utils/imageUtils.ts';
import {
  renderArticlePrerenderHtml,
  renderArticlesHubPrerenderHtml,
  renderExtendedServicePrerenderHtml,
  renderHomePrerenderHtml,
  renderNotFoundPrerenderHtml,
  renderServicePrerenderHtml,
  renderStaticPagePrerenderHtml,
} from './src/utils/prerenderHtml.ts';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMetaTag(
  html: string,
  attr: 'name' | 'property',
  key: string,
  value: string
): string {
  const safe = escapeHtmlAttr(value);
  const pattern = new RegExp(
    `<meta\\s+${attr}="${key}"\\s+content="[\\s\\S]*?"\\s*/?>`,
    'i'
  );
  if (pattern.test(html)) {
    return html.replace(pattern, `<meta ${attr}="${key}" content="${safe}" />`);
  }
  return html.replace('</head>', `    <meta ${attr}="${key}" content="${safe}" />\n  </head>`);
}

function removeCanonicalLink(html: string): string {
  return html
    .replace(/\s*<!--\s*waref-canonical\s*-->/gi, '')
    .replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/gi, '');
}

function removeMetaTag(html: string, attr: 'name' | 'property', key: string): string {
  const pattern = new RegExp(`\\s*<meta\\s+${attr}="${key}"\\s+content="[\\s\\S]*?"\\s*\\/?>`, 'gi');
  return html.replace(pattern, '');
}

function replaceCanonicalLink(html: string, href: string): string {
  const safe = escapeHtmlAttr(href);
  const placeholder = /<!--\s*waref-canonical\s*-->/i;
  if (placeholder.test(html)) {
    return html.replace(placeholder, `<link rel="canonical" href="${safe}" />`);
  }
  const pattern = /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i;
  if (pattern.test(html)) {
    return html.replace(pattern, `<link rel="canonical" href="${safe}" />`);
  }
  return html.replace('</head>', `    <link rel="canonical" href="${safe}" />\n  </head>`);
}

function replaceJsonLd(html: string, schemaObj: Record<string, unknown>): string {
  const json = JSON.stringify(schemaObj).replace(/<\/script/gi, '<\\/script');
  const pattern = /<script\s+id="waref-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i;
  if (pattern.test(html)) {
    return html.replace(
      pattern,
      `<script id="waref-jsonld" type="application/ld+json">${json}</script>`
    );
  }
  return html.replace(
    '</head>',
    `    <script id="waref-jsonld" type="application/ld+json">${json}</script>\n  </head>`
  );
}

function removeLcpImagePreload(html: string): string {
  return html.replace(/\s*<link\s+rel="preload"\s+as="image"[^>]*>/gi, '');
}

function replaceLcpImagePreload(
  html: string,
  imageUrl: string,
  imageSizes = '100vw'
): string {
  const srcSet = buildOptimizedWebpSrcSet(imageUrl, 'hero');
  if (!srcSet) return removeLcpImagePreload(html);
  const tag = `<link\n      rel="preload"\n      as="image"\n      type="image/webp"\n      imagesrcset="${escapeHtmlAttr(srcSet)}"\n      imagesizes="${escapeHtmlAttr(imageSizes)}"\n      fetchpriority="high"\n    />`;
  const cleaned = removeLcpImagePreload(html);
  return cleaned.replace('</head>', `    ${tag}\n  </head>`);
}

function applySeoToHtml(
  templateHtml: string,
  options: {
    title: string;
    description: string;
    canonicalUrl: string | null;
    ogImageUrl: string;
    ogImageAlt: string;
    ogType?: 'website' | 'article';
    robots?: string;
    jsonLd: Record<string, unknown>;
    gscVerification?: string;
    rootHtml?: string;
    lcpImagePath?: string | null;
    lcpImageSizes?: string;
  }
): string {
  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlAttr(options.title)}</title>`);
  if (options.canonicalUrl) {
    html = replaceCanonicalLink(html, options.canonicalUrl);
  } else {
    html = removeCanonicalLink(html);
  }
  if (options.robots) {
    html = replaceMetaTag(html, 'name', 'robots', options.robots);
  }
  if (options.ogType) {
    html = replaceMetaTag(html, 'property', 'og:type', options.ogType);
  }
  html = replaceMetaTag(html, 'name', 'description', options.description);
  html = replaceMetaTag(html, 'property', 'og:title', options.title);
  html = replaceMetaTag(html, 'property', 'og:description', options.description);
  if (options.canonicalUrl) {
    html = replaceMetaTag(html, 'property', 'og:url', options.canonicalUrl);
  } else {
    html = removeMetaTag(html, 'property', 'og:url');
  }
  const ogImageMeta = resolveOgImageMeta(options.ogImageUrl);
  html = replaceMetaTag(html, 'property', 'og:image', options.ogImageUrl);
  html = replaceMetaTag(html, 'property', 'og:image:alt', options.ogImageAlt);
  html = replaceMetaTag(html, 'property', 'og:image:type', ogImageMeta.type);
  html = replaceMetaTag(html, 'property', 'og:image:width', ogImageMeta.width);
  html = replaceMetaTag(html, 'property', 'og:image:height', ogImageMeta.height);
  html = replaceMetaTag(html, 'name', 'twitter:title', options.title);
  html = replaceMetaTag(html, 'name', 'twitter:description', options.description);
  html = replaceMetaTag(html, 'name', 'twitter:image', options.ogImageUrl);
  html = replaceMetaTag(html, 'name', 'twitter:image:alt', options.ogImageAlt);
  html = replaceJsonLd(html, options.jsonLd);

  if (options.lcpImagePath) {
    html = replaceLcpImagePreload(html, options.lcpImagePath, options.lcpImageSizes);
  } else if (options.lcpImagePath === null) {
    html = removeLcpImagePreload(html);
  }

  if (options.gscVerification) {
    html = replaceMetaTag(html, 'name', 'google-site-verification', options.gscVerification);
  }

  if (options.rootHtml) {
    html = html.replace(
      /<div\s+id="root">[\s\S]*?<\/div>/i,
      `<div id="root">${options.rootHtml}</div>`
    );
  }

  return html;
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteBaseUrl = resolveOfficialSiteBaseUrl(
    env.VITE_SITE_URL || process.env.VITE_SITE_URL
  );
  const gscVerification = (env.VITE_GSC_VERIFICATION || process.env.VITE_GSC_VERIFICATION || '').trim();

  return {
    define:
      command === 'build'
        ? { 'process.env.NODE_ENV': JSON.stringify('production') }
        : undefined,
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
      // Generates pre-rendered SEO HTML pages for every /services/<id> route and
      // syncs sitemap.xml / robots.txt / GSC verification tag at build time.
      {
        name: 'waref-seo-static-pages',
        configureServer(server): void {
          server.middlewares.use((req, res, next) => {
            const urlPath = (req.url || '').split('?')[0];
            if (urlPath === '/sitemap.xml') {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/xml; charset=utf-8');
              res.setHeader('Cache-Control', 'no-cache');
              res.end(buildSitemapXml(siteBaseUrl, SERVICES, ARTICLES_META, PROJECTS));
              return;
            }
            if (urlPath === '/robots.txt') {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'text/plain; charset=utf-8');
              res.setHeader('Cache-Control', 'no-cache');
              res.end(buildRobotsTxt(siteBaseUrl));
              return;
            }
            next();
          });
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const indexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexPath)) {
            return;
          }

          const baseIndexHtml = fs.readFileSync(indexPath, 'utf-8');

          // 1. Update home dist/index.html with configured base URL, GSC tag & full pre-rendered HTML inside #root
          const updatedHomeHtml = applySeoToHtml(baseIndexHtml, {
            title: HOME_SEO_META.title,
            description: HOME_SEO_META.description,
            canonicalUrl: buildCanonicalUrl('/', siteBaseUrl),
            ogImageUrl: buildAbsoluteAssetUrl(HOME_SEO_META.ogImage, siteBaseUrl),
            ogImageAlt: HOME_SEO_META.ogImageAlt,
            jsonLd: buildHomeJsonLd(siteBaseUrl, SERVICES),
            gscVerification,
            rootHtml: renderHomePrerenderHtml(SERVICES, PROJECTS, ARTICLES_META),
          });
          fs.writeFileSync(indexPath, updatedHomeHtml, 'utf-8');

          // 2. Pre-render crawlable static HTML entry for each /services/<id> page
          for (const service of SERVICES) {
            const meta = SERVICE_SEO_META[service.id];
            const routeDir = path.join(distDir, 'services', service.id);
            fs.mkdirSync(routeDir, { recursive: true });

            const serviceHtml = applySeoToHtml(baseIndexHtml, {
              title: meta.title,
              description: meta.description,
              canonicalUrl: buildCanonicalUrl(meta.path, siteBaseUrl),
              ogImageUrl: buildAbsoluteAssetUrl(meta.ogImage, siteBaseUrl),
              ogImageAlt: meta.ogImageAlt,
              jsonLd: buildServiceJsonLd(siteBaseUrl, service),
              gscVerification,
              rootHtml: renderServicePrerenderHtml(service, PROJECTS, ARTICLES_META, SERVICES),
              lcpImagePath: service.primaryImage.url,
              lcpImageSizes: '(max-width: 1023px) 94vw, 48vw',
            });
            fs.writeFileSync(path.join(routeDir, 'index.html'), serviceHtml, 'utf-8');
          }

          // 2b. Pre-render 8 new extended service pages (/services/sandwich-panel, hangars, gas-stations, contracting, lexan-shades, retractable-shades, garden-pool-school-shades, maintenance)
          for (const extService of EXTENDED_SERVICES) {
            const meta = getExtendedServiceSeoMeta(extService);
            const routeDir = path.join(distDir, 'services', extService.id);
            fs.mkdirSync(routeDir, { recursive: true });

            const extHtml = applySeoToHtml(baseIndexHtml, {
              title: meta.title,
              description: meta.description,
              canonicalUrl: buildCanonicalUrl(meta.path, siteBaseUrl),
              ogImageUrl: buildAbsoluteAssetUrl(meta.ogImage, siteBaseUrl),
              ogImageAlt: meta.ogImageAlt,
              jsonLd: buildExtendedServiceJsonLd(siteBaseUrl, extService),
              gscVerification,
              rootHtml: renderExtendedServicePrerenderHtml(extService),
              lcpImagePath: extService.primaryImage.url,
              lcpImageSizes: '(max-width: 1023px) 94vw, 48vw',
            });
            fs.writeFileSync(path.join(routeDir, 'index.html'), extHtml, 'utf-8');
          }

          // 2c. Pre-render 7 new trust, commercial, and guide pages
          for (const pageId of Object.keys(STATIC_PAGES_SEO_META) as StaticPageId[]) {
            const meta = STATIC_PAGES_SEO_META[pageId];
            const routeDir = path.join(distDir, pageId);
            fs.mkdirSync(routeDir, { recursive: true });

            const pageHtml = applySeoToHtml(baseIndexHtml, {
              title: meta.title,
              description: meta.description,
              canonicalUrl: buildCanonicalUrl(meta.path, siteBaseUrl),
              ogImageUrl: buildAbsoluteAssetUrl(meta.ogImage, siteBaseUrl),
              ogImageAlt: meta.ogImageAlt,
              ogType: meta.ogType,
              jsonLd: buildStaticPageJsonLd(siteBaseUrl, pageId),
              gscVerification,
              rootHtml: renderStaticPagePrerenderHtml(pageId),
              lcpImagePath: pageId === 'projects' ? (PROJECTS[0]?.imageUrl ?? null) : null,
              lcpImageSizes: '(max-width: 767px) 94vw, (max-width: 1279px) 48vw, 680px',
            });
            fs.writeFileSync(path.join(routeDir, 'index.html'), pageHtml, 'utf-8');
          }

          // 3. Pre-render /articles Hub page
          const articlesDir = path.join(distDir, 'articles');
          fs.mkdirSync(articlesDir, { recursive: true });
          const articlesHubHtml = applySeoToHtml(baseIndexHtml, {
            title: ARTICLES_HUB_SEO_META.title,
            description: ARTICLES_HUB_SEO_META.description,
            canonicalUrl: buildCanonicalUrl('/articles', siteBaseUrl),
            ogImageUrl: buildAbsoluteAssetUrl(ARTICLES_HUB_SEO_META.ogImage, siteBaseUrl),
            ogImageAlt: ARTICLES_HUB_SEO_META.ogImageAlt,
            ogType: 'website',
            jsonLd: buildArticlesHubJsonLd(siteBaseUrl, ARTICLES_META),
            gscVerification,
            rootHtml: renderArticlesHubPrerenderHtml(
              ARTICLES_META,
              ARTICLES_HUB_SEO_META.description
            ),
            lcpImagePath: ARTICLES_META[0]?.coverImage.url,
            lcpImageSizes: '(max-width: 767px) 94vw, (max-width: 1279px) 48vw, 680px',
          });
          fs.writeFileSync(path.join(articlesDir, 'index.html'), articlesHubHtml, 'utf-8');

          // 4. Pre-render each standalone /articles/<slug> page
          for (const article of ARTICLES_META) {
            const meta = getArticleSeoMeta(article);
            const content = getArticleContentBySlug(article.slug);
            const relatedService = SERVICES.find((item) => item.id === article.serviceId) ?? null;
            const relatedArticles = article.relatedSlugs
              .map((slug) => ARTICLES_META.find((item) => item.slug === slug))
              .filter((item): item is NonNullable<typeof item> => Boolean(item));
            const slugDir = path.join(articlesDir, article.slug);
            fs.mkdirSync(slugDir, { recursive: true });

            const articleHtml = applySeoToHtml(baseIndexHtml, {
              title: meta.title,
              description: meta.description,
              canonicalUrl: buildCanonicalUrl(meta.path, siteBaseUrl),
              ogImageUrl: buildAbsoluteAssetUrl(meta.ogImage, siteBaseUrl),
              ogImageAlt: meta.ogImageAlt,
              ogType: 'article',
              jsonLd: buildArticleJsonLd(siteBaseUrl, article, relatedService, content),
              gscVerification,
              rootHtml: renderArticlePrerenderHtml(
                article,
                content,
                relatedService,
                relatedArticles
              ),
              lcpImagePath: article.coverImage.url,
              lcpImageSizes: '(max-width: 1023px) 94vw, 48vw',
            });
            fs.writeFileSync(path.join(slugDir, 'index.html'), articleHtml, 'utf-8');
          }

          // 5. Pre-render dist/404.html with explicit noindex, nofollow and NO canonical/og:url
          const notFoundHtml = applySeoToHtml(baseIndexHtml, {
            title: NOT_FOUND_SEO_META.title,
            description: NOT_FOUND_SEO_META.description,
            canonicalUrl: null,
            ogImageUrl: buildAbsoluteAssetUrl(NOT_FOUND_SEO_META.ogImage, siteBaseUrl),
            ogImageAlt: NOT_FOUND_SEO_META.ogImageAlt,
            ogType: 'website',
            robots: NOT_FOUND_SEO_META.robots,
            jsonLd: {
              '@context': 'https://schema.org',
              '@graph': [buildOrganizationSchemaNode(siteBaseUrl)],
            },
            gscVerification,
            lcpImagePath: null,
            rootHtml: renderNotFoundPrerenderHtml(NOT_FOUND_SEO_META.description),
          });
          fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

          // 6. Prune unreferenced backup/raw upload directories from production dist/ only
          for (const unusedRelPath of [
            'assets/aistudio',
            'images/excluded',
            'images/originals',
          ]) {
            const targetPath = path.join(distDir, unusedRelPath);
            if (fs.existsSync(targetPath)) {
              fs.rmSync(targetPath, { recursive: true, force: true });
            }
          }

          // 7. Generate dist/sitemap.xml & dist/robots.txt programmatically from project routes & assets
          //    and keep dist/llms.txt synced with official siteBaseUrl
          fs.writeFileSync(
            path.join(distDir, 'sitemap.xml'),
            buildSitemapXml(siteBaseUrl, SERVICES, ARTICLES_META, PROJECTS),
            'utf-8'
          );
          fs.writeFileSync(
            path.join(distDir, 'robots.txt'),
            buildRobotsTxt(siteBaseUrl),
            'utf-8'
          );
          const distLlms = path.join(distDir, 'llms.txt');
          if (fs.existsSync(distLlms)) {
            const rawLlms = fs.readFileSync(distLlms, 'utf-8');
            const updatedLlms = rawLlms.replace(/https:\/\/warifmazalat\.com/g, siteBaseUrl);
            fs.writeFileSync(distLlms, updatedLlms, 'utf-8');
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) {
              return 'motion';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'icons';
            }
            if (id.includes('node_modules/react')) {
              return 'react-vendor';
            }
            return undefined;
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    preview: {
      allowedHosts: true,
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
