import { Avatar, Badge, Icon, IconButton } from 'mercury-ds';

const label: React.CSSProperties = {
  fontSize: 12,
  letterSpacing: '0.2px',
  color: 'var(--ds-text-tertiary)',
};

const SHAPES = [
  { shape: 'square' as const, note: '32px · 8px radius · toolbar actions' },
  { shape: 'round' as const, note: '32px · circle · avatar-adjacent' },
  { shape: 'tiny' as const, note: '24px · 4px radius · header chrome' },
];

export function Shapes() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, padding: 8 }}>
      <div>
        <div style={{ ...label, marginBottom: 10 }}>At rest — the background is transparent</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {SHAPES.map((s) => (
            <div key={s.shape} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ ...label, width: 52, flex: 'none' }}>{s.shape}</span>
              <span style={{ display: 'inline-flex', gap: 6 }}>
                <IconButton aria-label="Search bookings" shape={s.shape}>
                  <Icon name="search" />
                </IconButton>
                <IconButton aria-label="Notifications" shape={s.shape}>
                  <Icon name="bell" />
                </IconButton>
                <IconButton aria-label="Settings" shape={s.shape}>
                  <Icon name="settings" />
                </IconButton>
                <IconButton aria-label="Add booking" shape={s.shape}>
                  <Icon name="plus" />
                </IconButton>
              </span>
              <span style={{ ...label, fontSize: 11 }}>{s.note}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div style={{ ...label, marginBottom: 10 }}>
          Footprint — same buttons with the hovered background, so the radius reads
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {SHAPES.map((s) => (
            <div key={s.shape} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <IconButton
                aria-label={`Search bookings (${s.shape})`}
                shape={s.shape}
                style={{ background: 'var(--ds-background-default-hovered)' }}
              >
                <Icon name="search" />
              </IconButton>
              <IconButton
                aria-label={`Notifications (${s.shape})`}
                shape={s.shape}
                style={{ background: 'var(--ds-background-default-hovered)' }}
              >
                <Icon name="bell" />
              </IconButton>
              <span style={{ ...label, fontSize: 11 }}>{s.shape}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeaderChrome() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        height: 52,
        padding: '0 12px',
        borderRadius: 12,
        background: 'var(--ds-background-surface-raised)',
        border: '1px solid var(--ds-border-default)',
        margin: 8,
      }}
    >
      <Avatar name="Northwind Riverside" size={28} />
      <span style={{ fontSize: 15, color: 'var(--ds-text-default)' }}>Northwind Riverside</span>
      <Badge variant="tag">Live</Badge>
      <span style={{ flex: 1 }} />
      <IconButton aria-label="Search bookings" shape="tiny">
        <Icon name="search" />
      </IconButton>
      <IconButton aria-label="Notifications" shape="tiny">
        <Icon name="bell" />
      </IconButton>
      <IconButton aria-label="Property settings" shape="tiny">
        <Icon name="settings" />
      </IconButton>
      <Avatar name="Priya Raman" size={28} />
    </div>
  );
}

export function Toolbar() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: 8 }}>
      <div style={label}>Folio row actions</div>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 4,
          padding: 4,
          borderRadius: 10,
          background: 'var(--ds-background-secondary)',
          width: 'fit-content',
        }}
      >
        <IconButton aria-label="Approve charge">
          <Icon name="check" />
        </IconButton>
        <IconButton aria-label="Add charge">
          <Icon name="plus" />
        </IconButton>
        <IconButton aria-label="Send invoice">
          <Icon name="invoicing" />
        </IconButton>
        <IconButton aria-label="Hide folio total">
          <Icon name="eye-off" />
        </IconButton>
        <span style={{ width: 1, height: 20, background: 'var(--ds-border-default)', margin: '0 4px' }} />
        <IconButton aria-label="Void folio">
          <Icon name="close" />
        </IconButton>
      </div>
    </div>
  );
}

export function Pagination() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <IconButton aria-label="Previous month" shape="round">
          <Icon name="chevron-left" />
        </IconButton>
        <span style={{ fontSize: 15, color: 'var(--ds-text-default)', minWidth: 128, textAlign: 'center' }}>
          August 2026
        </span>
        <IconButton aria-label="Next month" shape="round">
          <Icon name="chevron-right" />
        </IconButton>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ ...label, width: 56, flex: 'none' }}>disabled</span>
        <IconButton aria-label="Previous month" shape="round" disabled>
          <Icon name="chevron-left" />
        </IconButton>
        <IconButton aria-label="Archive" disabled>
          <Icon name="close" />
        </IconButton>
        <IconButton aria-label="Notifications" shape="tiny" disabled>
          <Icon name="bell" />
        </IconButton>
      </div>
    </div>
  );
}
