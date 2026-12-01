import { mediaSrc, mediaSrcSet } from '../../lib/media';
import type { MediaImage } from '../../types/content';

interface ResponsiveImageProps {
  image: MediaImage;
  /** Layout hint for the browser's srcset choice, e.g. "(min-width: 1024px) 50vw, 100vw". */
  sizes: string;
  /** Above-the-fold images load eagerly with high priority. */
  priority?: boolean;
  /** Decorative duplicates are hidden from assistive technology. */
  decorative?: boolean;
  className?: string;
}

export function ResponsiveImage({ image, sizes, priority = false, decorative = false, className = '' }: ResponsiveImageProps) {
  return (
    <img
      src={mediaSrc(image)}
      srcSet={mediaSrcSet(image)}
      sizes={sizes}
      alt={decorative ? '' : image.alt}
      aria-hidden={decorative || undefined}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      {...(priority ? { fetchpriority: 'high' } : {})}
      className={className}
    />
  );
}
