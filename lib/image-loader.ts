import manifest from "./image-manifest.json";

// The widths scripts/optimize-images.mjs makes, smallest first.
const widths = [384, 640, 1080, 1600, 1920];
const copies: Record<string, string> = manifest;

/**
 * Picks the resized copy of a public image that is at least as wide as the
 * browser asks for. Images without copies (SVGs, or none made yet) are served as is.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const name = copies[src];
  if (!name) return src;
  const size = widths.find((candidate) => candidate >= width) ?? widths[widths.length - 1];
  return `/img/${name}-${size}.webp`;
}
