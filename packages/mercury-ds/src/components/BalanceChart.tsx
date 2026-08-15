import { useId } from 'react';
import { cx } from '../lib/cx';

export interface BalancePoint {
  /** X-axis tick label. Only a subset is drawn when the series is long. */
  label: string;
  /** Value in minor units (cents), matching `Money`. */
  value: number;
}

export type ChartTone = 'primary' | 'money-in' | 'money-out';

export interface BalanceChartProps {
  data: BalancePoint[];
  /**
   * Drawing height in the 600-wide viewBox. The SVG scales uniformly to its
   * container, so this sets the aspect ratio (600 × `height`). Default 220.
   */
  height?: number;
  tone?: ChartTone;
  /** Draw the horizontal grid rules. Default true. */
  grid?: boolean;
  /** Draw the x-axis tick labels. Default true. */
  axis?: boolean;
  className?: string;
}

const LINE: Record<ChartTone, string> = {
  primary: 'var(--ds-data-visualization-line-primary)',
  'money-in': 'var(--ds-data-visualization-line-money-in)',
  'money-out': 'var(--ds-data-visualization-line-money-out)',
};
const AREA_START: Record<ChartTone, string> = {
  primary: 'var(--ds-data-visualization-area-primary-gradient-start)',
  'money-in': 'var(--ds-data-visualization-area-money-in-gradient-start)',
  'money-out': 'var(--ds-data-visualization-area-money-out-gradient-start)',
};
const AREA_STOP: Record<ChartTone, string> = {
  primary: 'var(--ds-data-visualization-area-primary-gradient-stop)',
  'money-in': 'var(--ds-data-visualization-area-money-in-gradient-stop)',
  'money-out': 'var(--ds-data-visualization-area-money-out-gradient-stop)',
};

/** Catmull-Rom through the points, emitted as cubic beziers — the `monotone` look. */
function smoothPath(points: Array<[number, number]>): string {
  if (points.length === 0) return '';
  if (points.length < 3) return points.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');

  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x} ${c1y}, ${c2x} ${c2y}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

/**
 * The balance graph: a 1px line over a two-stop area gradient, exactly the
 * measured chart treatment. No dependency — it draws its own SVG, so it works
 * anywhere the bundle loads, and no marker dots show at rest.
 *
 * @example
 * <BalanceChart data={[{ label: 'Mar', value: 412000 }, { label: 'Apr', value: 588000 }]} />
 */
export function BalanceChart({
  data,
  height = 220,
  tone = 'primary',
  grid = true,
  axis = true,
  className,
}: BalanceChartProps) {
  const gradientId = useId().replace(/:/g, '');
  const W = 600;
  const axisRoom = axis ? 22 : 0;
  const H = height - axisRoom;
  const padY = 12;

  const values = data.map((d) => d.value);
  const min = values.length ? Math.min(...values) : 0;
  const max = values.length ? Math.max(...values) : 1;
  const span = max - min || 1;

  const points: Array<[number, number]> = data.map((d, i) => [
    data.length === 1 ? W / 2 : (i / (data.length - 1)) * W,
    padY + (1 - (d.value - min) / span) * (H - padY * 2),
  ]);

  const line = smoothPath(points);
  const area = points.length ? `${line} L${points[points.length - 1][0]} ${H} L${points[0][0]} ${H} Z` : '';

  // Label a readable subset: first, last, and evenly spaced interior ticks.
  const maxTicks = 6;
  const step = Math.max(1, Math.ceil(data.length / maxTicks));
  const ticks = data.map((d, i) => ({ ...d, i })).filter(({ i }) => i % step === 0 || i === data.length - 1);

  return (
    <svg
      className={cx('mds-chart', className)}
      viewBox={`0 0 ${W} ${height}`}
      width="100%"
      role="img"
      aria-label="Balance over time"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={AREA_START[tone]} />
          <stop offset="100%" stopColor={AREA_STOP[tone]} />
        </linearGradient>
      </defs>

      {grid
        ? [0, 0.25, 0.5, 0.75, 1].map((t) => (
            <line
              key={t}
              x1={0}
              x2={W}
              y1={padY + t * (H - padY * 2)}
              y2={padY + t * (H - padY * 2)}
              stroke={
                t === 1
                  ? 'var(--ds-data-visualization-axis-line)'
                  : 'var(--ds-data-visualization-tick-line-minor)'
              }
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          ))
        : null}

      <path d={area} fill={`url(#${gradientId})`} />
      <path
        d={line}
        fill="none"
        stroke={LINE[tone]}
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {axis
        ? ticks.map(({ label, i }) => (
            <text
              key={`${label}-${i}`}
              className="mds-chart__tick"
              x={points[i]?.[0] ?? 0}
              y={height - 6}
              textAnchor={i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle'}
            >
              {label}
            </text>
          ))
        : null}
    </svg>
  );
}
