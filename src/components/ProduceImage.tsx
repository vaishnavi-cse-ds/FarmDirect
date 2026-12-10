import { useState } from 'react';
import { Sprout } from 'lucide-react';

interface ProduceImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ProduceImage({ src, alt, className = '', fallbackLabel }: ProduceImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-surface-variant to-light-surface-container-high dark:from-dark-surface-container-high dark:to-dark-surface-container text-light-primary dark:text-dark-primary p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sprout className="w-8 h-8 opacity-80" aria-hidden="true" />
        {fallbackLabel ? (
          <span className="text-xs font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2">
            {fallbackLabel}
          </span>
        ) : null}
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
