import { BalanceChart, Badge, Card, Money } from 'mercury-ds';

/** Room revenue, twelve months, in cents — the series a property dashboard plots. */
const revenue = [
  { label: 'Jun', value: 41820000 },
  { label: 'Jul', value: 52640000 },
  { label: 'Aug', value: 58310000 },
  { label: 'Sep', value: 44975000 },
  { label: 'Oct', value: 39260000 },
  { label: 'Nov', value: 42130000 },
  { label: 'Dec', value: 61480000 },
  { label: 'Jan', value: 33520000 },
  { label: 'Feb', value: 36940000 },
  { label: 'Mar', value: 45210000 },
  { label: 'Apr', value: 51770000 },
  { label: 'May', value: 60350000 },
];

const deposits = revenue.map((p, i) => ({ label: p.label, value: 18400000 + i * 1_950_000 }));
const refunds = revenue.map((p, i) => ({
  label: p.label,
  value: 4_200_000 - i * 210_000 + (i % 3) * 620_000,
}));

/** The chart is 100%-wide SVG — a padded canvas panel keeps the axis labels off the card edge. */
const panel: React.CSSProperties = { padding: 24, background: 'var(--ds-background-canvas)' };

const caption: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 480,
  letterSpacing: '0.2px',
  color: 'var(--ds-text-tertiary)',
};

const headRow: React.CSSProperties = {
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: 16,
  marginBottom: 16,
};

export function RoomRevenue() {
  return (
    <div style={panel}>
      <Card padding="md">
        <div style={headRow}>
          <div>
            <div style={caption}>ROOM REVENUE · MAY</div>
            <div style={{ marginTop: 6 }}>
              <Money cents={60350000} size="md" tone="default" />
            </div>
          </div>
          <Badge tone="success">+16.6% vs Apr</Badge>
        </div>
        <BalanceChart data={revenue} height={200} tone="primary" />
      </Card>
    </div>
  );
}

export function Tones() {
  const series: Array<{ label: string; tone: 'primary' | 'money-in' | 'money-out'; data: typeof revenue; total: number }> = [
    { label: 'Room revenue', tone: 'primary', data: revenue, total: 60350000 },
    { label: 'Deposits received', tone: 'money-in', data: deposits, total: 39850000 },
    { label: 'Refunds issued', tone: 'money-out', data: refunds, total: -2110000 },
  ];
  return (
    <div style={{ ...panel, display: 'flex', flexDirection: 'column', gap: 20 }}>
      {series.map((s) => (
        <div key={s.label}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={caption}>{s.label.toUpperCase()}</span>
            <Money
              cents={s.total}
              size="body"
              tone={s.tone === 'money-in' ? 'in' : s.tone === 'money-out' ? 'out' : 'default'}
            />
          </div>
          <BalanceChart data={s.data} height={92} tone={s.tone} grid={false} />
        </div>
      ))}
    </div>
  );
}

export function Sparklines() {
  const tiles: Array<{ label: string; value: string; tone: 'primary' | 'money-in' | 'money-out'; data: typeof revenue }> = [
    { label: 'ADR', value: '$284', tone: 'primary', data: revenue },
    { label: 'RevPAR', value: '$231', tone: 'money-in', data: deposits },
    { label: 'Cancellations', value: '3.1%', tone: 'money-out', data: refunds },
  ];
  return (
    <div
      style={{
        ...panel,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 12,
      }}
    >
      {tiles.map((t) => (
        <Card key={t.label}>
          <div style={caption}>{t.label.toUpperCase()}</div>
          <div
            style={{
              marginTop: 4,
              fontSize: 28,
              letterSpacing: '-0.84px',
              color: 'var(--ds-text-title)',
              fontFamily: 'var(--ds-font-family-display, inherit)',
            }}
          >
            {t.value}
          </div>
          <div style={{ marginTop: 8 }}>
            <BalanceChart data={t.data} height={56} tone={t.tone} grid={false} axis={false} />
          </div>
        </Card>
      ))}
    </div>
  );
}
