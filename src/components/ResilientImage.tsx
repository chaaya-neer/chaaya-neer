'use client';

import { useState } from 'react';
import { Mountain } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#f4ecd6] via-[#f8f2e2] to-[#ecdfbf] text-[var(--color-ink-secondary)] p-6 text-center ${className}`}
      >
        <Mountain className="w-7 h-7 mb-2 text-[var(--color-oak-mid)] opacity-70" aria-hidden="true" />
        <span className="font-display text-lg font-medium text-[var(--color-ink)]">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
