import { useEffect, useState } from 'react';
import {
  buildOptimizedWebpSrcSet,
  getDefaultImageSizes,
  type ImageVariant,
} from '../utils/imageUtils';
import { BrandLogo } from './Icons';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  decoding?: 'async' | 'sync' | 'auto';
  variant?: ImageVariant;
  sizes?: string;
  width?: number;
  height?: number;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
  fetchPriority,
  decoding = 'async',
  variant = 'card',
  sizes,
  width,
  height,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-obsidian via-obsidian-elevated to-[#1E1A12] flex flex-col items-center justify-center p-8 text-center gap-3"
      >
        <BrandLogo size="compact" />
        <span className="font-headline text-label-md text-on-obsidian-elevated">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  const webpSrcSet = buildOptimizedWebpSrcSet(src, variant);
  const resolvedSizes = sizes ?? getDefaultImageSizes(variant);

  if (webpSrcSet) {
    return (
      <picture className="block w-full h-full">
        <source type="image/webp" srcSet={webpSrcSet} sizes={resolvedSizes} />
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      </picture>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
