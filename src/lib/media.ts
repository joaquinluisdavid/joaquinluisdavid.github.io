import type { MediaImage } from '../types/content';

export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`;
}

function mediaFile(name: string, width: number, format: MediaImage['format'] = 'webp'): string {
  return assetUrl(`media/${name}-${width}.${format}`);
}

export function mediaSrcSet(image: MediaImage): string {
  return image.widths.map((width) => `${mediaFile(image.name, width, image.format)} ${width}w`).join(', ');
}

/** The smallest file doubles as the `src` fallback; browsers pick from `srcset` first. */
export function mediaSrc(image: MediaImage): string {
  return mediaFile(image.name, image.widths[0] ?? image.width, image.format);
}

/** Host name for display, e.g. "planurse.vercel.app". */
export function hostOf(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url).host;
  } catch {
    return undefined;
  }
}
