// Stock placeholder images (Lorem Picsum) — swap for real project photography.
export function placeholderImage(seed: string, width = 1200, height = 800) {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${width}/${height}`;
}
