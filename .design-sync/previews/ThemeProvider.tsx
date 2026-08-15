import {
  Badge,
  BalanceChart,
  Button,
  Card,
  Icon,
  Money,
  SidebarItem,
  ThemeProvider,
} from 'mercury-ds';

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

const caption: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 480,
  letterSpacing: '0.2px',
  color: 'var(--ds-text-tertiary)',
};

/** The same composition under both prefs — every colour below is a `--ds-*` token. */
function Board({ pref }: { pref: string }) {
  return (
    <div style={{ display: 'flex', background: 'var(--ds-background-canvas)', borderRadius: 12 }}>
      <div
        style={{
          width: 168,
          flex: 'none',
          padding: 8,
          background: 'var(--ds-background-sidebar)',
          borderRight: '1px solid var(--ds-border-default)',
          borderRadius: '12px 0 0 12px',
        }}
      >
        <SidebarItem icon={<Icon name="home" />} active>
          Dashboard
        </SidebarItem>
        <SidebarItem icon={<Icon name="calendar" />}>Arrivals</SidebarItem>
        <SidebarItem icon={<Icon name="invoicing" />}>Folios</SidebarItem>
      </div>

      <div style={{ flex: 1, minWidth: 0, padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <span style={caption}>DEFAULTPREF = &quot;{pref}&quot;</span>
          <Badge tone="brand" variant="tag">
            {pref}
          </Badge>
        </div>

        <Card padding="md">
          <div style={caption}>ROOM REVENUE · MAY</div>
          <div style={{ margin: '6px 0 12px' }}>
            <Money cents={60350000} size="md" tone="default" />
          </div>
          <BalanceChart data={revenue} height={120} tone="primary" />
        </Card>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 16, flexWrap: 'wrap' }}>
          <Button variant="primary" iconLeading={<Icon name="plus" />}>
            New booking
          </Button>
          <Button variant="bordered" size="md">
            Export
          </Button>
          <Badge tone="success">Night audit posted</Badge>
        </div>
      </div>
    </div>
  );
}

export function Dark() {
  return (
    <ThemeProvider defaultPref="dark" storageKey={null} syncDocument={false}>
      <div style={{ padding: 16, background: 'var(--ds-background-canvas)' }}>
        <Board pref="dark" />
      </div>
    </ThemeProvider>
  );
}

export function Light() {
  return (
    <ThemeProvider defaultPref="light" storageKey={null} syncDocument={false}>
      <div style={{ padding: 16, background: 'var(--ds-background-canvas)' }}>
        <Board pref="light" />
      </div>
    </ThemeProvider>
  );
}
