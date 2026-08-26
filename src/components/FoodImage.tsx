import { useState } from 'react';

interface FoodImageProps {
  src: string;
  alt: string;
  name: string;
}

/**
 * Hotlinked photos can occasionally 404. Falling back to a labeled box
 * (rather than a broken-image icon) keeps the item identifiable and keeps
 * the <img alt> text meaningful even when the fallback is showing.
 */
export function FoodImage({ src, alt, name }: FoodImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="food-image-fallback" role="img" aria-label={alt}>
        <span aria-hidden="true">{name}</span>
      </div>
    );
  }

  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}
