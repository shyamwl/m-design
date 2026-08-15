import { Money } from 'mercury-ds';

const stack: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 12 };
const label: React.CSSProperties = {
  fontSize: 12,
  letterSpacing: '0.2px',
  color: 'var(--ds-text-tertiary)',
};

export function Sizes() {
  return (
    <div style={stack}>
      <div>
        <div style={label}>display-lg · 34px</div>
        <Money cents={2843150} size="lg" tone="default" />
      </div>
      <div>
        <div style={label}>display-md · 28px</div>
        <Money cents={1204866} size="md" tone="default" />
      </div>
      <div>
        <div style={label}>title · 19px</div>
        <Money cents={98450} size="title" tone="default" />
      </div>
      <div>
        <div style={label}>body · 15px</div>
        <Money cents={12500} size="body" tone="default" />
      </div>
    </div>
  );
}

export function Tones() {
  return (
    <div style={stack}>
      <Money cents={48200} size="title" tone="in" />
      <Money cents={-15975} size="title" tone="out" />
      <Money cents={7300} size="title" tone="pending" />
      <Money cents={2843150} size="title" tone="default" />
    </div>
  );
}

export function Signed() {
  return (
    <div style={stack}>
      <Money cents={-4250} size="md" />
      <Money cents={4250} size="md" />
    </div>
  );
}

export function Currencies() {
  return (
    <div style={stack}>
      <Money cents={2843150} size="title" tone="default" currency="USD" />
      <Money cents={2843150} size="title" tone="default" currency="EUR" />
      <Money cents={2843150} size="title" tone="default" currency="GBP" />
      <Money cents={98450000} size="title" tone="default" currency="INR" />
    </div>
  );
}

export function InContext() {
  return (
    <div style={{ ...stack, gap: 4 }}>
      <div style={label}>Available balance</div>
      <Money cents={2843150} size="lg" tone="default" />
      <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
        <div>
          <div style={label}>Room revenue</div>
          <Money cents={186400} size="title" tone="in" />
        </div>
        <div>
          <div style={label}>Refunds</div>
          <Money cents={-23150} size="title" tone="out" />
        </div>
      </div>
    </div>
  );
}
