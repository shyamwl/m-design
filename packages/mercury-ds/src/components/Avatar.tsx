import { cx } from '../lib/cx';

export type AvatarSize = 20 | 24 | 28 | 32 | 40;
export type AvatarPalette = 'blue' | 'purple' | 'green' | 'neutral';

export interface AvatarProps {
  /** Person or entity name — initials and the palette slot are derived from it. */
  name: string;
  /** Photo URL. Falls back to initials when absent or broken. */
  src?: string;
  /** 20/24 table party · 28 header · 32 org square · 40 profile. */
  size?: AvatarSize;
  /** Override the hashed palette slot. */
  palette?: AvatarPalette;
  /** Override the derived initials (max 2 characters render cleanly). */
  initials?: string;
  className?: string;
}

const PALETTES: AvatarPalette[] = ['blue', 'purple', 'green', 'neutral'];

/** Stable slot per name — 04 documents avatar colour as a deterministic hash into the ramps. */
function paletteFor(name: string): AvatarPalette {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  return PALETTES[hash % PALETTES.length];
}

function initialsFor(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2);
  return (words[0][0] ?? '') + (words[words.length - 1][0] ?? '');
}

/**
 * A circular initials avatar (the 32px size is the squared org logo). Colour is
 * hashed from `name`, so the same person is the same colour everywhere without
 * anyone storing a choice.
 *
 * @example
 * <Avatar name="Priya Raman" size={28} />
 * <Avatar name="Northwind Hotels" size={32} />
 */
export function Avatar({ name, src, size = 28, palette, initials, className }: AvatarProps) {
  const slot = palette ?? paletteFor(name);
  return (
    <span
      className={cx('mds-avatar', `mds-avatar--${size}`, `mds-avatar--${slot}`, className)}
      title={name}
      aria-label={name}
      role="img"
    >
      {src ? <img src={src} alt={name} /> : (initials ?? initialsFor(name))}
    </span>
  );
}

export interface AvatarStackProps {
  names: string[];
  size?: AvatarSize;
  /** Show at most this many, then a +N count bubble. */
  max?: number;
  className?: string;
}

/**
 * Overlapping avatars with the DS's ring separator (a box-shadow, never a
 * border — a border would eat into the 20/24px circle).
 *
 * @example
 * <AvatarStack names={['Priya Raman', 'Sam Okafor', 'Lena Vogt']} size={24} />
 */
export function AvatarStack({ names, size = 24, max = 4, className }: AvatarStackProps) {
  const shown = names.slice(0, max);
  const overflow = names.length - shown.length;
  // Overlap a quarter of the circle, so the second initial stays readable at
  // every size (a fixed inset swallows it at 20/24px).
  const overlap = { '--mds-stack-overlap': `${-Math.round(size / 4)}px` } as React.CSSProperties;
  return (
    <span className={cx('mds-avatar-stack', className)} style={overlap}>
      {shown.map((n) => (
        <Avatar key={n} name={n} size={size} />
      ))}
      {overflow > 0 && (
        <span
          className={cx('mds-avatar', `mds-avatar--${size}`, 'mds-avatar--neutral')}
          aria-label={`${overflow} more`}
          role="img"
        >
          +{overflow}
        </span>
      )}
    </span>
  );
}
