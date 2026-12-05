import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  caption: string;
  className?: string;
}

export function SmartImage({ src, alt, caption, className = '' }: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-ink-100 via-cream-200 to-accent-100 dark:from-ink-700 dark:via-ink-800 dark:to-accent-900 ${className}`}
      >
        <span className="px-4 text-center font-serif text-lg font-bold text-ink-500 dark:text-cream-200">
          {caption}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
