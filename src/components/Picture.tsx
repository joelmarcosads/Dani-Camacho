interface Set {
  widths: number[];
  src: (w: number) => string;
  fallback: string;
  w: number;
  h: number;
}

const SETS: Record<'daniele' | 'pedras', Set> = {
  daniele: {
    widths: [480, 800, 1086],
    src: (w) => `/img/daniele-${w}.webp`,
    fallback: '/daniele.jpg',
    w: 1086,
    h: 1448,
  },
  pedras: {
    widths: [640, 1024, 1376],
    src: (w) => `/img/pedras-quentes-${w}.webp`,
    fallback: '/hot_stone_massage.jpg',
    w: 1376,
    h: 768,
  },
};

interface Props {
  name: 'daniele' | 'pedras';
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}

/** Imagem responsiva (WebP + JPG de reserva) com largura e altura definidas para evitar CLS. */
export function Picture({ name, alt, sizes, className, priority }: Props) {
  const s = SETS[name];
  return (
    <picture>
      <source type="image/webp" srcSet={s.widths.map((w) => `${s.src(w)} ${w}w`).join(', ')} sizes={sizes} />
      <img
        src={s.fallback}
        alt={alt}
        width={s.w}
        height={s.h}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        {...(priority ? { fetchPriority: 'high' as const } : {})}
      />
    </picture>
  );
}
