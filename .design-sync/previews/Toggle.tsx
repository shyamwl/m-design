import { Divider, Toggle } from 'mercury-ds';

/** Padded canvas panel so the 20px track never sits flush with the card edge. */
const panel: React.CSSProperties = { padding: 24, background: 'var(--ds-background-canvas)' };
/** The surface a settings list actually lives on — the track reads against the raised card fill. */
const surface: React.CSSProperties = {
  display: 'inline-block',
  padding: 20,
  borderRadius: 12,
  border: '1px solid var(--ds-border-default)',
  background: 'var(--ds-background-surface-raised)',
};
const stack: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 16 };
const settingsRow: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 24,
  width: 400,
};
const title: React.CSSProperties = { fontSize: 15, color: 'var(--ds-text-default)' };
const desc: React.CSSProperties = { fontSize: 13, color: 'var(--ds-text-tertiary)', marginTop: 2 };
const caption: React.CSSProperties = {
  fontSize: 12,
  letterSpacing: '0.2px',
  color: 'var(--ds-text-tertiary)',
  marginTop: 8,
};

export function States() {
  return (
    <div style={panel}>
      <div style={{ ...surface, ...stack }}>
        <Toggle checked>Auto-assign rooms at check-in</Toggle>
        <Toggle checked={false}>Allow early check-in requests</Toggle>
      </div>
    </div>
  );
}

export function Disabled() {
  return (
    <div style={panel}>
      <div style={{ ...surface, ...stack }}>
        <Toggle checked disabled>
          Nightly audit — required by the property
        </Toggle>
        <Toggle checked={false} disabled>
          Mobile key — not enabled on this property
        </Toggle>
      </div>
    </div>
  );
}

export function Unlabeled() {
  return (
    <div style={panel}>
      <div style={{ ...surface, display: 'flex', gap: 40 }}>
        <div>
          <Toggle checked />
          <div style={caption}>on</div>
        </div>
        <div>
          <Toggle checked={false} />
          <div style={caption}>off</div>
        </div>
        <div>
          <Toggle checked disabled />
          <div style={caption}>on · disabled</div>
        </div>
        <div>
          <Toggle checked={false} disabled />
          <div style={caption}>off · disabled</div>
        </div>
      </div>
    </div>
  );
}

export function NotificationSettings() {
  return (
    <div style={panel}>
      <div style={surface}>
        <div style={{ ...settingsRow, paddingBottom: 14 }}>
          <div>
            <div style={title}>Arrival alerts</div>
            <div style={desc}>Notify the front desk when a VIP booking checks in.</div>
          </div>
          <Toggle checked />
        </div>
        <Divider />
        <div style={{ ...settingsRow, padding: '14px 0' }}>
          <div>
            <div style={title}>Housekeeping digest</div>
            <div style={desc}>A 6am summary of rooms due out and stayovers.</div>
          </div>
          <Toggle checked />
        </div>
        <Divider />
        <div style={{ ...settingsRow, paddingTop: 14 }}>
          <div>
            <div style={title}>Rate-parity warnings</div>
            <div style={desc}>Email when an OTA undercuts the direct rate.</div>
          </div>
          <Toggle checked={false} />
        </div>
      </div>
    </div>
  );
}
