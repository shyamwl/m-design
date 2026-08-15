import { Checkbox } from 'mercury-ds';

/** Padded canvas panel so the 16px box never sits flush with the card edge. */
const panel: React.CSSProperties = { padding: 24, background: 'var(--ds-background-canvas)' };
/** The raised surface a checklist actually lives on — the unchecked border reads against it. */
const surface: React.CSSProperties = {
  display: 'inline-block',
  padding: 20,
  borderRadius: 12,
  border: '1px solid var(--ds-border-default)',
  background: 'var(--ds-background-surface-raised)',
};
const stack: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 14 };
const caption: React.CSSProperties = {
  fontSize: 12,
  letterSpacing: '0.2px',
  color: 'var(--ds-text-tertiary)',
  marginTop: 8,
};
const groupLabel: React.CSSProperties = {
  fontSize: 13,
  color: 'var(--ds-text-secondary)',
  marginBottom: 4,
};

export function States() {
  return (
    <div style={panel}>
      <div style={{ ...surface, ...stack }}>
        <Checkbox checked>Email the folio at check-out</Checkbox>
        <Checkbox checked={false}>Charge the city tax to the company</Checkbox>
      </div>
    </div>
  );
}

export function Disabled() {
  return (
    <div style={panel}>
      <div style={{ ...surface, ...stack }}>
        <Checkbox checked disabled>
          Deposit already captured
        </Checkbox>
        <Checkbox checked={false} disabled>
          Late check-out — unavailable on a sold-out night
        </Checkbox>
      </div>
    </div>
  );
}

export function SelectionColumn() {
  return (
    <div style={panel}>
      <div style={{ ...surface, display: 'flex', gap: 40 }}>
        <div>
          <Checkbox checked={false} />
          <div style={caption}>unchecked</div>
        </div>
        <div>
          <Checkbox checked />
          <div style={caption}>checked</div>
        </div>
        <div>
          <Checkbox checked={false} disabled />
          <div style={caption}>unchecked · disabled</div>
        </div>
        <div>
          <Checkbox checked disabled />
          <div style={caption}>checked · disabled</div>
        </div>
      </div>
    </div>
  );
}

export function CheckoutOptions() {
  return (
    <div style={panel}>
      <div style={{ ...surface, ...stack }}>
        <div style={groupLabel}>Room 412 · Priya Raman · 3 nights</div>
        <Checkbox checked>Email the folio to priya.raman@northwind.co</Checkbox>
        <Checkbox checked>Release the $250 incidentals hold</Checkbox>
        <Checkbox checked={false}>Split the folio across two payment methods</Checkbox>
        <Checkbox checked={false}>Flag the room for a deep clean</Checkbox>
      </div>
    </div>
  );
}
