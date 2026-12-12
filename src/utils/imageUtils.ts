export type ImageVariant = 'hero' | 'card' | 'thumb' | 'lightbox';

const ENHANCED_IMAGE_PATTERN = /^\/images\/enhanced\/([a-z0-9-]+)\.jpg$/i;

const VARIANT_WIDTHS: Record<ImageVariant, readonly number[]> = {
  thumb: [240, 640],
  card: [640, 960, 1200, 1600],
  hero: [640, 960, 1200, 1600],
  lightbox: [640, 960, 1200, 1600],
};

const VARIANT_SIZES: Record<ImageVariant, string> = {
  thumb: '96px',
  card: '(max-width: 767px) 94vw, (max-width: 1279px) 48vw, 680px',
  hero: '100vw',
  lightbox: '(max-width: 767px) 96vw, 88vw',
};

/**
 * Extracts the clean image slug from a managed /images/enhanced/<slug>.jpg URL.
 */
export function extractEnhancedImageSlug(src: string): string | null {
  const cleanSrc = src.split('?')[0]?.trim() ?? '';
  const match = ENHANCED_IMAGE_PATTERN.exec(cleanSrc);
  return match ? match[1] : null;
}

/**
 * Builds a responsive WebP srcset pointing to /images/optimized/<slug>-<w>w.webp
 * for all managed enhanced photos. Returns undefined for external/unmanaged URLs.
 */
export function buildOptimizedWebpSrcSet(
  src: string,
  variant: ImageVariant = 'card'
): string | undefined {
  const slug = extractEnhancedImageSlug(src);
  if (!slug) return undefined;

  return VARIANT_WIDTHS[variant]
    .map((width) => `/images/optimized/${slug}-${width}w.webp ${width}w`)
    .join(', ');
}

/**
 * Returns the recommended HTML sizes attribute for the given display variant.
 */
export function getDefaultImageSizes(variant: ImageVariant = 'card'): string {
  return VARIANT_SIZES[variant];
}
