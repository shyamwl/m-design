import { Avatar, Badge } from 'mercury-ds';

const label: React.CSSProperties = {
  fontSize: 12,
  letterSpacing: '0.2px',
  color: 'var(--ds-text-tertiary)',
};

export function Sizes() {
  const sizes = [
    { size: 20 as const, use: 'Table party' },
    { size: 24 as const, use: 'Table, compact' },
    { size: 28 as const, use: 'Header' },
    { size: 32 as const, use: 'Org square' },
    { size: 40 as const, use: 'Profile' },
  ];
  return (
    <div style={{ display: 'flex', gap: 24, alignItems: 'flex-end', flexWrap: 'wrap', padding: 8 }}>
      {sizes.map((s) => (
        <div key={s.size} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <Avatar name={s.size === 32 ? 'Northwind Hotels' : 'Priya Raman'} size={s.size} />
          <div style={{ ...label, textAlign: 'center' }}>
            {s.size}px
            <div style={{ fontSize: 11 }}>{s.use}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function HashedPalette() {
  const staff = [
    'Priya Raman',
    'Sam Okafor',
    'Marcus Bell',
    'Yuki Sato',
    'Lena Vogt',
    'Mei Chen',
    'Zara Malik',
    'Omar Farouk',
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, padding: 8 }}>
      {staff.map((n) => (
        <div key={n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <Avatar name={n} size={40} />
          <div style={{ ...label, fontSize: 11, textAlign: 'center' }}>{n}</div>
        </div>
      ))}
    </div>
  );
}

export function Overrides() {
  const forced = ['blue', 'purple', 'green', 'neutral'] as const;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18, padding: 8 }}>
      <div>
        <div style={{ ...label, marginBottom: 8 }}>palette override</div>
        <div style={{ display: 'flex', gap: 16 }}>
          {forced.map((p) => (
            <div key={p} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <Avatar name="Northwind Riverside" palette={p} size={40} />
              <span style={{ ...label, fontSize: 11 }}>{p}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div style={{ ...label, marginBottom: 8 }}>initials override · org squares</div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <Avatar name="Northwind Riverside" initials="NR" size={32} />
          <Avatar name="Northwind Airport" initials="NA" size={32} />
          <Avatar name="Northwind Old Town" initials="OT" size={32} />
          <span style={{ ...label, fontSize: 13 }}>32px is the squared org glyph</span>
        </div>
      </div>
    </div>
  );
}

export function StaffRoster() {
  const roster = [
    { name: 'Priya Raman', role: 'Front desk', shift: 'On now · 07:00–15:00' },
    { name: 'Marcus Bell', role: 'Housekeeping', shift: 'On now · 08:00–16:00' },
    { name: 'Mei Chen', role: 'Night audit', shift: 'Off · starts 23:00' },
    { name: 'Omar Farouk', role: 'Concierge', shift: 'On now · 06:00–14:00' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', padding: '4px 8px' }}>
      {roster.map((r) => (
        <div
          key={r.name}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 4px',
            borderBottom: '1px solid var(--ds-border-default)',
          }}
        >
          <Avatar name={r.name} size={40} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 15, color: 'var(--ds-text-default)' }}>{r.name}</div>
            <div style={{ ...label, fontSize: 12 }}>{r.shift}</div>
          </div>
          <Badge variant="role">{r.role}</Badge>
        </div>
      ))}
    </div>
  );
}
