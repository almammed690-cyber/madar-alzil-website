import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import { SERVICES } from './src/data/siteData.ts';
import {
  HOME_SEO_META,
  SERVICE_SEO_META,
  buildAbsoluteAssetUrl,
  buildCanonicalUrl,
  buildHomeJsonLd,
  buildServiceJsonLd,
  normalizeBaseUrl,
} from './src/utils/seo.ts';
import { buildOptimizedWebpSrcSet } from './src/utils/imageUtils.ts';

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

function replaceLcpImagePreload(
  html: string,
  imageUrl: string,
  imageSizes = '100vw'
): string {
  const srcSet = buildOptimizedWebpSrcSet(imageUrl, 'hero');
  if (!srcSet) return html;
  const pattern = /<link\s+rel="preload"\s+as="image"[^>]*>/i;
  const tag = `<link\n      rel="preload"\n      as="image"\n      type="image/webp"\n      imagesrcset="${escapeHtmlAttr(srcSet)}"\n      imagesizes="${escapeHtmlAttr(imageSizes)}"\n      fetchpriority="high"\n    />`;
  return pattern.test(html) ? html.replace(pattern, tag) : html;
}

function applySeoToHtml(
  templateHtml: string,
  options: {
    title: string;
    description: string;
    canonicalUrl: string;
    ogImageUrl: string;
    ogImageAlt: string;
    jsonLd: Record<string, unknown>;
    gscVerification?: string;
    noscriptHtml?: string;
    lcpImagePath?: string;
    lcpImageSizes?: string;
  }
): string {
  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlAttr(options.title)}</title>`);
  html = replaceCanonicalLink(html, options.canonicalUrl);
  html = replaceMetaTag(html, 'name', 'description', options.description);
  html = replaceMetaTag(html, 'property', 'og:title', options.title);
  html = replaceMetaTag(html, 'property', 'og:description', options.description);
  html = replaceMetaTag(html, 'property', 'og:url', options.canonicalUrl);
  html = replaceMetaTag(html, 'property', 'og:image', options.ogImageUrl);
  html = replaceMetaTag(html, 'property', 'og:image:alt', options.ogImageAlt);
  html = replaceMetaTag(html, 'name', 'twitter:title', options.title);
  html = replaceMetaTag(html, 'name', 'twitter:description', options.description);
  html = replaceMetaTag(html, 'name', 'twitter:image', options.ogImageUrl);
  html = replaceMetaTag(html, 'name', 'twitter:image:alt', options.ogImageAlt);
  html = replaceJsonLd(html, options.jsonLd);

  if (options.lcpImagePath) {
    html = replaceLcpImagePreload(html, options.lcpImagePath, options.lcpImageSizes);
  }

  if (options.gscVerification) {
    html = replaceMetaTag(html, 'name', 'google-site-verification', options.gscVerification);
  }

  if (options.noscriptHtml) {
    html = html.replace(
      /<noscript\s+id="waref-noscript">[\s\S]*?<\/noscript>/i,
      `<noscript id="waref-noscript">${options.noscriptHtml}</noscript>`
    );
  }

  return html;
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteBaseUrl = normalizeBaseUrl(env.VITE_SITE_URL || process.env.VITE_SITE_URL || '');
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
        apply: 'build',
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

          // 1. Update home dist/index.html with configured base URL & GSC tag if present
          const updatedHomeHtml = applySeoToHtml(baseIndexHtml, {
            title: HOME_SEO_META.title,
            description: HOME_SEO_META.description,
            canonicalUrl: buildCanonicalUrl('/', siteBaseUrl),
            ogImageUrl: buildAbsoluteAssetUrl(HOME_SEO_META.ogImage, siteBaseUrl),
            ogImageAlt: HOME_SEO_META.ogImageAlt,
            jsonLd: buildHomeJsonLd(siteBaseUrl),
            gscVerification,
          });
          fs.writeFileSync(indexPath, updatedHomeHtml, 'utf-8');

          // 2. Pre-render crawlable static HTML entry for each /services/<id> page
          for (const service of SERVICES) {
            const meta = SERVICE_SEO_META[service.id];
            const routeDir = path.join(distDir, 'services', service.id);
            fs.mkdirSync(routeDir, { recursive: true });

            const noscriptHtml = `
      <div style="max-width:960px;margin:0 auto;padding:32px 20px;font-family:sans-serif;direction:rtl;text-align:right;">
        <nav aria-label="مسار الصفحة"><a href="/">وارف للمظلات والسواتر والمقاولات</a> / <span>${escapeHtmlAttr(service.title)}</span></nav>
        <h1>${escapeHtmlAttr(service.title)} — وارف للمظلات والسواتر والمقاولات</h1>
        <p>${escapeHtmlAttr(service.description)}</p>
        <ul>${service.specs.map((spec) => `<li>${escapeHtmlAttr(spec)}</li>`).join('')}</ul>
        <p>للتواصل المباشر وطلب عرض سعر: <a href="tel:+966559688954">+966559688954</a> | <a href="https://wa.me/966559688954">تواصل معنا عبر واتساب</a></p>
      </div>
    `;

            const serviceHtml = applySeoToHtml(baseIndexHtml, {
              title: meta.title,
              description: meta.description,
              canonicalUrl: buildCanonicalUrl(meta.path, siteBaseUrl),
              ogImageUrl: buildAbsoluteAssetUrl(meta.ogImage, siteBaseUrl),
              ogImageAlt: meta.ogImageAlt,
              jsonLd: buildServiceJsonLd(siteBaseUrl, service),
              gscVerification,
              noscriptHtml,
              lcpImagePath: service.primaryImage.url,
              lcpImageSizes: '(max-width: 1023px) 94vw, 48vw',
            });
            fs.writeFileSync(path.join(routeDir, 'index.html'), serviceHtml, 'utf-8');
          }

          // 3. Prune unreferenced backup/raw upload directories from production dist/ only
          //    (original workspace assets under public/ remain completely untouched)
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

          // 4. Sync dist/sitemap.xml, dist/robots.txt, and dist/llms.txt with VITE_SITE_URL when provided
          if (siteBaseUrl && /^https?:\/\//i.test(siteBaseUrl)) {
            const distSitemap = path.join(distDir, 'sitemap.xml');
            if (fs.existsSync(distSitemap)) {
              const rawXml = fs.readFileSync(distSitemap, 'utf-8');
              fs.writeFileSync(
                distSitemap,
                rawXml.replace(/https:\/\/example\.com/g, siteBaseUrl),
                'utf-8'
              );
            }
            const distRobots = path.join(distDir, 'robots.txt');
            if (fs.existsSync(distRobots)) {
              const rawRobots = fs.readFileSync(distRobots, 'utf-8').trimEnd();
              const sitemapLine = `Sitemap: ${siteBaseUrl}/sitemap.xml`;
              const updatedRobots = /^Sitemap:/im.test(rawRobots)
                ? rawRobots.replace(/^Sitemap:.*$/im, sitemapLine)
                : `${rawRobots}\n\n${sitemapLine}\n`;
              fs.writeFileSync(distRobots, updatedRobots, 'utf-8');
            }
            const distLlms = path.join(distDir, 'llms.txt');
            if (fs.existsSync(distLlms)) {
              const rawLlms = fs.readFileSync(distLlms, 'utf-8');
              const updatedLlms = rawLlms.replace(
                /\]\(\/(services\/[a-z-]+|sitemap\.xml)?\)/g,
                (_match, subPath?: string) => `](${siteBaseUrl}/${subPath ?? ''})`
              );
              fs.writeFileSync(distLlms, updatedLlms, 'utf-8');
            }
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
