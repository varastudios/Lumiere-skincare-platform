import { useState } from 'react';
import { BottleSilhouette } from '../types';
import { BottleIllustration } from './BottleIllustration';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  silhouette?: BottleSilhouette;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  silhouette = 'dropper',
  fallbackLabel = 'LUMIÈRE PARIS',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <BottleIllustration
        silhouette={silhouette}
        label={fallbackLabel}
        className={className}
      />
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
