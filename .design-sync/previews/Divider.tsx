import { Card, Divider, Money } from 'mercury-ds';

/** Padded canvas panel so the rule never sits flush with the card edge. */
const panel: React.CSSProperties = { padding: 24, background: 'var(--ds-background-canvas)' };
const surface: React.CSSProperties = {
  display: 'inline-block',
  padding: 20,
  borderRadius: 12,
  border: '1px solid var(--ds-border-default)',
  background: 'var(--ds-background-surface-raised)',
};
const caption: React.CSSProperties = {
  fontSize: 12,
  letterSpacing: '0.2px',
  color: 'var(--ds-text-tertiary)',
};
const settingRow: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 24,
  padding: '12px 0',
  fontSize: 15,
  color: 'var(--ds-text-default)',
};
const value: React.CSSProperties = { color: 'var(--ds-text-tertiary)' };

export function Horizontal() {
  return (
    <div style={panel}>
      <div style={{ ...surface, width: 420 }}>
        <div style={{ ...settingRow, paddingTop: 0 }}>
          <span>Property</span>
          <span style={value}>Northwind Riverside</span>
        </div>
        <Divider />
        <div style={settingRow}>
          <span>Check-in time</span>
          <span style={value}>3:00 PM</span>
        </div>
        <Divider />
        <div style={settingRow}>
          <span>Check-out time</span>
          <span style={value}>11:00 AM</span>
        </div>
        <Divider />
        <div style={{ ...settingRow, paddingBottom: 0 }}>
          <span>Billing currency</span>
          <span style={value}>USD</span>
        </div>
      </div>
    </div>
  );
}

export function Vertical() {
  return (
    <div style={panel}>
      <div style={{ ...surface, display: 'flex', alignItems: 'stretch', gap: 24 }}>
        <div>
          <div style={caption}>Room revenue</div>
          <Money cents={186400} size="title" tone="in" />
        </div>
        <Divider orientation="vertical" />
        <div>
          <div style={caption}>F&amp;B revenue</div>
          <Money cents={48250} size="title" tone="default" />
        </div>
        <Divider orientation="vertical" />
        <div>
          <div style={caption}>Refunds</div>
          <Money cents={-23150} size="title" tone="out" />
        </div>
      </div>
    </div>
  );
}

export function InCard() {
  return (
    <div style={{ ...panel, width: 420 }}>
      <Card padding="md" title="Night audit — 15 May">
        <div style={{ ...settingRow, paddingTop: 0 }}>
          <span>Rooms occupied</span>
          <span style={value}>104 of 128</span>
        </div>
        <Divider />
        <div style={settingRow}>
          <span>No-shows</span>
          <span style={value}>2</span>
        </div>
        <Divider />
        <div style={{ ...settingRow, paddingBottom: 0 }}>
          <span style={{ color: 'var(--ds-text-title)' }}>Posted to ledger</span>
          <Money cents={3128600} tone="default" />
        </div>
      </Card>
    </div>
  );
}
