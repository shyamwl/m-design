import { cx } from '../lib/cx';

export type MoneySize = 'lg' | 'md' | 'title' | 'body';
export type MoneyTone = 'default' | 'in' | 'out' | 'pending';

export interface MoneyProps {
  /** Amount in minor units (cents). `-4250` renders as −$42.50. */
  cents: number;
  /** `lg`/`md` use the display face; `title`/`body` the text face. */
  size?: MoneySize;
  /** Omit to derive from the sign: negative → `out`, otherwise `in`. */
  tone?: MoneyTone;
  /** Render the U+2212 minus for negatives. Default true. */
  showSign?: boolean;
  /** ISO 4217 code — only the symbol is used. Default USD. */
  currency?: string;
  className?: string;
}

const SYMBOLS: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  INR: '₹',
  SAR: '﷼',
  AED: 'د.إ',
  CAD: '$',
  AUD: '$',
};

/**
 * Money, rendered the way Mercury renders it: two spans, with the cents at
 * exactly 0.73× the dollar size and baseline-aligned. Negatives use the real
 * minus sign (U+2212), never a hyphen.
 *
 * Build screens with this rather than formatting amounts by hand — the split
 * type sizes are what make a Mercury balance look like a Mercury balance.
 *
 * @example
 * <Money cents={2843150} size="lg" tone="default" />
 * <Money cents={-4250} />
 */
export function Money({
  cents,
  size = 'body',
  tone,
  showSign = true,
  currency = 'USD',
  className,
}: MoneyProps) {
  const negative = cents < 0;
  const abs = Math.abs(cents);
  const dollars = Math.floor(abs / 100).toLocaleString('en-US');
  const frac = String(abs % 100).padStart(2, '0');
  const resolvedTone: MoneyTone = tone ?? (negative ? 'out' : 'in');
  const symbol = SYMBOLS[currency] ?? '$';

  return (
    <span className={cx('mds-money', `mds-money--${size}`, `mds-money--${resolvedTone}`, className)}>
      <span className="mds-money__d">
        {showSign && negative ? '−' : ''}
        {symbol}
        {dollars}
      </span>
      <span className="mds-money__c">.{frac}</span>
    </span>
  );
}
