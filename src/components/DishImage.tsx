import { useState } from 'react'

interface DishImageProps {
  src: string
  alt: string
  className?: string
}

// Hotlinked photos occasionally disappear; fall back to a generated,
// clearly-labeled placeholder so the UI never shows a broken image icon.
export default function DishImage({ src, alt, className }: DishImageProps) {
  const [failed, setFailed] = useState(false)
  const fallback = `https://placehold.co/640x480/e8dfd3/6b4f3b?text=${encodeURIComponent(alt)}`

  return (
    <img
      src={failed ? fallback : src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
    />
  )
}
