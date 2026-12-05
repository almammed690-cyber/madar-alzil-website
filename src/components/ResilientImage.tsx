import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({ src, alt, className = '', fallbackTitle }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-obsidian via-obsidian-elevated to-[#261A00] flex flex-col items-center justify-center p-6 text-center gap-3"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-10 h-10 text-gold-bright/80"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M4 22L16 8L28 22" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 22H24" strokeLinecap="round" />
          <path d="M16 8V26" strokeLinecap="round" />
        </svg>
        <span className="font-headline text-label-md text-on-obsidian-elevated">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
