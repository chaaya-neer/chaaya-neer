'use client';

import { useCallback, useState } from 'react';
import { Mountain } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  /** Use "high" for the above-the-fold hero image (Largest Contentful Paint). */
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
  fetchPriority,
}: ResilientImageProps) {
  // Remember *which* src failed, so a new src gets a fresh attempt instead of
  // staying stuck on the fallback.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = failedSrc === src;

  // The page is prerendered, so the browser can finish (or fail) loading an image
  // before React hydrates and attaches onError. Catch that case on mount: a
  // "complete" image with no pixels is a failed load.
  const imgRef = useCallback(
    (img: HTMLImageElement | null) => {
      if (img && img.complete && img.naturalWidth === 0) {
        setFailedSrc(src);
      }
    },
    [src]
  );

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-linear-to-br from-surface-tint via-parchment to-parchment-deep text-ink-secondary p-6 text-center ${className}`}
      >
        <Mountain className="w-7 h-7 mb-2 text-oak-mid opacity-70" aria-hidden="true" />
        <span className="font-display text-lg font-medium text-ink">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    // A plain <img> on purpose: the photos are static files in public/images and
    // this component owns the fallback UI, which next/image would not render.
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}
