const FALLBACK_POSTER =
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=400&q=80';

const FALLBACK_BACKDROP =
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80';

export function posterUrl(value: string | null | undefined) {
  return value ?? FALLBACK_POSTER;
}

export function backdropUrl(value: string | null | undefined) {
  return value ?? FALLBACK_BACKDROP;
}

export function movieImage(value: string | null | undefined) {
  return value ?? FALLBACK_POSTER;
}
