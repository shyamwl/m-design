import { Badge } from 'mercury-ds';

const row: React.CSSProperties = { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' };
const stack: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 14, padding: 8 };
const label: React.CSSProperties = {
  fontSize: 12,
  letterSpacing: '0.2px',
  color: 'var(--ds-text-tertiary)',
  marginBottom: 6,
};

export function Tones() {
  return (
    <div style={stack}>
      <div>
        <div style={label}>Reservation state</div>
        <div style={row}>
          <Badge tone="success">Checked in</Badge>
          <Badge tone="info">Arriving today</Badge>
          <Badge tone="warning">Deposit due</Badge>
          <Badge tone="error">No-show</Badge>
          <Badge tone="neutral">Checked out</Badge>
          <Badge tone="brand">VIP</Badge>
        </div>
      </div>
      <div>
        <div style={label}>Housekeeping state</div>
        <div style={row}>
          <Badge tone="success">Clean</Badge>
          <Badge tone="warning">Turndown</Badge>
          <Badge tone="error">Out of order</Badge>
          <Badge tone="neutral">Vacant</Badge>
        </div>
      </div>
    </div>
  );
}

export function Variants() {
  const cell: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 12 };
  const key: React.CSSProperties = {
    width: 84,
    flex: 'none',
    fontSize: 12,
    color: 'var(--ds-text-tertiary)',
  };
  return (
    <div style={{ ...stack, gap: 10 }}>
      <div style={cell}>
        <span style={key}>status</span>
        <div style={row}>
          <Badge tone="success">Checked in</Badge>
          <Badge tone="warning">Deposit due</Badge>
        </div>
      </div>
      <div style={cell}>
        <span style={key}>role</span>
        <div style={row}>
          <Badge variant="role">Front desk</Badge>
          <Badge variant="role">Night audit</Badge>
          <Badge variant="role">Owner</Badge>
        </div>
      </div>
      <div style={cell}>
        <span style={key}>count</span>
        <div style={row}>
          <Badge variant="count">7</Badge>
          <Badge variant="count">24</Badge>
          <Badge variant="count">138</Badge>
        </div>
      </div>
      <div style={cell}>
        <span style={key}>tag</span>
        <div style={row}>
          <Badge variant="tag">New</Badge>
          <Badge variant="tag">Beta</Badge>
          <Badge variant="tag">Group rate</Badge>
        </div>
      </div>
      <div style={cell}>
        <span style={key}>channel</span>
        <div style={row}>
          <Badge variant="channel">Email</Badge>
          <Badge variant="channel">SMS</Badge>
          <Badge variant="channel">Push</Badge>
        </div>
      </div>
    </div>
  );
}

export function ArrivalsList() {
  const arrivals = [
    { room: '412', type: 'Deluxe king', guest: 'Priya Raman', tone: 'success' as const, state: 'Checked in' },
    { room: '208', type: 'Twin', guest: 'Sam Okafor', tone: 'info' as const, state: 'Arriving 15:00' },
    { room: '901', type: 'Riverside suite', guest: 'Lena Vogt', tone: 'brand' as const, state: 'VIP' },
    { room: '117', type: 'Standard', guest: 'Marcus Bell', tone: 'warning' as const, state: 'Deposit due' },
    { room: '333', type: 'Accessible queen', guest: 'Aiko Tanaka', tone: 'error' as const, state: 'No-show' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', padding: '4px 8px' }}>
      {arrivals.map((a) => (
        <div
          key={a.room}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 4px',
            borderBottom: '1px solid var(--ds-border-default)',
          }}
        >
          <span style={{ width: 34, flex: 'none', fontSize: 13, color: 'var(--ds-text-tertiary)' }}>
            {a.room}
          </span>
          <span style={{ flex: 1, minWidth: 0, fontSize: 15, color: 'var(--ds-text-default)' }}>
            {a.guest}
            <span style={{ color: 'var(--ds-text-tertiary)' }}> · {a.type}</span>
          </span>
          <Badge tone={a.tone}>{a.state}</Badge>
        </div>
      ))}
    </div>
  );
}

export function CountsInNav() {
  const items = [
    { name: 'Arrivals', count: 12 },
    { name: 'Departures', count: 9 },
    { name: 'Maintenance tickets', count: 3 },
    { name: 'Unassigned folios', count: 41 },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: 8 }}>
      {items.map((i) => (
        <div
          key={i.name}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            height: 36,
            padding: '0 10px',
            borderRadius: 8,
            background: 'var(--ds-background-secondary)',
            fontSize: 14,
            color: 'var(--ds-text-default)',
          }}
        >
          <span>{i.name}</span>
          <Badge variant="count">{i.count}</Badge>
        </div>
      ))}
    </div>
  );
}
