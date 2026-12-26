import type { ReactNode } from 'react';

interface ShowcaseImageFrameProps {
  id?: string;
  children: ReactNode;
  className?: string;
  delayMs?: number;
  immediate?: boolean;
  enableDepth?: boolean;
}

/**
 * Lightweight CSS-only card wrapper that avoids allocating per-card JS motion
 * observers or physics springs on initial render, keeping TBT low on mobile.
 */
export function ShowcaseImageFrame({
  id,
  children,
  className = '',
  enableDepth = true,
}: ShowcaseImageFrameProps) {
  return (
    <article
      id={id}
      data-revealed="true"
      className={className}
    >
      <div
        className={`image-depth-card relative h-full flex flex-col transition-transform duration-300 ease-out ${
          enableDepth ? 'md:hover:-translate-y-1' : ''
        }`}
      >
        {children}
      </div>
    </article>
  );
}
