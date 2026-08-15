/**
 * Join class names, keeping only non-empty strings. Accepts anything so that
 * `cond && 'class'` guards work regardless of what `cond` is typed as.
 */
export function cx(...parts: unknown[]): string {
  return parts.filter((p): p is string => typeof p === 'string' && p.length > 0).join(' ');
}
