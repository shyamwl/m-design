import { LoadingDots } from 'mercury-ds';

const label: React.CSSProperties = {
  fontSize: 12,
  letterSpacing: '0.2px',
  color: 'var(--ds-text-tertiary)',
};

export function Centred() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        height: 160,
        margin: 8,
        borderRadius: 12,
        border: '1px solid var(--ds-border-default)',
        background: 'var(--ds-background-secondary)',
      }}
    >
      <LoadingDots label="Loading arrivals" />
      <span style={{ fontSize: 15, color: 'var(--ds-text-secondary)' }}>Loading today&rsquo;s arrivals</span>
      <span style={label}>Three 6px brand dots, staggered pulse</span>
    </div>
  );
}

export function PanelLoading() {
  return (
    <div
      style={{
        margin: 8,
        borderRadius: 12,
        border: '1px solid var(--ds-border-default)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          borderBottom: '1px solid var(--ds-border-default)',
          background: 'var(--ds-background-surface-raised)',
        }}
      >
        <span style={{ fontSize: 15, color: 'var(--ds-text-default)' }}>Folio 4482 · Lena Vogt</span>
        <span style={label}>Riverside suite 901</span>
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          height: 132,
        }}
      >
        <LoadingDots label="Loading folio charges" />
        <span style={{ fontSize: 13, color: 'var(--ds-text-tertiary)' }}>Fetching charges&hellip;</span>
      </div>
    </div>
  );
}

export function InlineRows() {
  const jobs = [
    'Syncing channel-manager rates',
    'Rebuilding occupancy forecast',
    'Posting night-audit charges',
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', padding: '4px 8px' }}>
      {jobs.map((j) => (
        <div
          key={j}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            padding: '12px 4px',
            borderBottom: '1px solid var(--ds-border-default)',
          }}
        >
          <span style={{ fontSize: 15, color: 'var(--ds-text-default)' }}>{j}</span>
          <LoadingDots label={j} />
        </div>
      ))}
    </div>
  );
}

export function OnSurfaces() {
  const wells: React.CSSProperties[] = [
    { background: 'var(--ds-background-canvas)' },
    { background: 'var(--ds-background-secondary)' },
    { background: 'var(--ds-background-surface-raised)' },
  ];
  const names = ['canvas', 'secondary', 'surface-raised'];
  return (
    <div style={{ display: 'flex', gap: 12, padding: 8 }}>
      {wells.map((w, i) => (
        <div
          key={names[i]}
          style={{
            ...w,
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            height: 104,
            borderRadius: 12,
            border: '1px solid var(--ds-border-default)',
          }}
        >
          <LoadingDots label={`Loading on ${names[i]}`} />
          <span style={{ ...label, fontSize: 11 }}>{names[i]}</span>
        </div>
      ))}
    </div>
  );
}
