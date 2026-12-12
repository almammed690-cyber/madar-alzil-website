import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { HERO_IMAGE, PROJECTS, SERVICES } from '../data/siteData';
import {
  buildOptimizedWebpSrcSet,
  extractEnhancedImageSlug,
  getDefaultImageSizes,
} from './imageUtils';

test('extractEnhancedImageSlug extracts slug for managed enhanced images and ignores external URLs', () => {
  assert.equal(
    extractEnhancedImageSlug('/images/enhanced/riyadh-car-shade-cantilever-night.jpg'),
    'riyadh-car-shade-cantilever-night'
  );
  assert.equal(
    extractEnhancedImageSlug('/images/enhanced/waref-riyadh-shades-pergolas-hero.jpg?v=1'),
    'waref-riyadh-shades-pergolas-hero'
  );
  assert.equal(extractEnhancedImageSlug('https://example.com/photo.jpg'), null);
  assert.equal(extractEnhancedImageSlug('/images/brand/logo-waref.svg'), null);
});

test('buildOptimizedWebpSrcSet returns lightweight thumb widths and responsive hero/card widths', () => {
  const thumbSet = buildOptimizedWebpSrcSet(
    '/images/enhanced/riyadh-car-shade-cantilever-night.jpg',
    'thumb'
  );
  assert.equal(
    thumbSet,
    '/images/optimized/riyadh-car-shade-cantilever-night-240w.webp 240w, /images/optimized/riyadh-car-shade-cantilever-night-640w.webp 640w'
  );

  const heroSet = buildOptimizedWebpSrcSet(
    '/images/enhanced/riyadh-car-shade-cantilever-night.jpg',
    'hero'
  );
  assert.ok(heroSet?.includes('640w.webp 640w'));
  assert.ok(heroSet?.includes('960w.webp 960w'));
  assert.ok(heroSet?.includes('1200w.webp 1200w'));
  assert.ok(heroSet?.includes('1600w.webp 1600w'));

  assert.equal(getDefaultImageSizes('thumb'), '96px');
  assert.equal(getDefaultImageSizes('hero'), '100vw');
});

test('all 25 enhanced images have corresponding responsive WebP variants on disk', () => {
  const publicDir = path.resolve(process.cwd(), 'public');
  const urls = new Set<string>([
    HERO_IMAGE.url,
    ...SERVICES.flatMap((service) => [
      service.primaryImage.url,
      ...service.secondaryImages.map((img) => img.url),
    ]),
    ...PROJECTS.map((project) => project.imageUrl),
  ]);

  assert.equal(urls.size, 25);

  for (const url of urls) {
    const slug = extractEnhancedImageSlug(url);
    assert.ok(slug, `Expected enhanced slug for ${url}`);
    for (const width of [240, 640, 960, 1200, 1600]) {
      const webpPath = path.join(publicDir, 'images', 'optimized', `${slug}-${width}w.webp`);
      assert.equal(fs.existsSync(webpPath), true, `Missing WebP variant on disk: ${webpPath}`);
    }
  }
});
