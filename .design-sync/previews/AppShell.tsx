import {
  AppShell,
  Avatar,
  Badge,
  BalanceChart,
  Button,
  Card,
  CommandFab,
  DataTable,
  Header,
  Icon,
  IconButton,
  Money,
  Sidebar,
  SidebarGroup,
  SidebarItem,
  Tabs,
} from 'mercury-ds';

/**
 * The shell is a full-page frame, so every story is bounded to a 520px screen.
 * `transform` also makes this the containing block for the fixed `CommandFab`,
 * pinning it to the frame's corner instead of the browser viewport's.
 */
const screen: React.CSSProperties = {
  height: 520,
  overflow: 'hidden',
  transform: 'translateZ(0)',
  borderRadius: 12,
  border: '1px solid var(--ds-border-default)',
};

const caption: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 480,
  letterSpacing: '0.2px',
  color: 'var(--ds-text-tertiary)',
};

const pageTitle: React.CSSProperties = {
  margin: 0,
  fontSize: 28,
  fontWeight: 400,
  letterSpacing: '-0.84px',
  fontFamily: 'var(--ds-font-family-display)',
  color: 'var(--ds-text-title)',
};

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

function OpsSidebar() {
  return (
    <Sidebar
      org="Northwind Hotels"
      footer={
        <SidebarGroup>
          <SidebarItem icon={<Icon name="settings" />}>Settings</SidebarItem>
        </SidebarGroup>
      }
    >
      <SidebarGroup>
        <SidebarItem icon={<Icon name="home" />} active>
          Dashboard
        </SidebarItem>
        <SidebarItem icon={<Icon name="calendar" />} trailing={<Badge variant="count">34</Badge>}>
          Arrivals
        </SidebarItem>
        <SidebarItem icon={<Icon name="key" />}>Housekeeping</SidebarItem>
        <SidebarItem icon={<Icon name="invoicing" />}>Folios</SidebarItem>
        <SidebarItem icon={<Icon name="payments" />}>Payouts</SidebarItem>
      </SidebarGroup>
      <SidebarGroup label="Properties">
        <SidebarItem icon={<Icon name="accounts" />}>Riverside</SidebarItem>
        <SidebarItem sub>Rate plans</SidebarItem>
        <SidebarItem icon={<Icon name="accounts" />}>Airport</SidebarItem>
        <SidebarItem icon={<Icon name="accounts" />}>Old Town</SidebarItem>
      </SidebarGroup>
    </Sidebar>
  );
}

function ChromeHeader() {
  return (
    <Header
      searchPlaceholder="Search for anything"
      actions={
        <>
          <Button variant="primary" iconLeading={<Icon name="plus" />}>
            New booking
          </Button>
          <IconButton aria-label="Hide balances" shape="tiny">
            <Icon name="eye-off" />
          </IconButton>
          <IconButton aria-label="Notifications" shape="tiny">
            <Icon name="bell" />
          </IconButton>
          <Avatar name="Priya Raman" size={28} />
        </>
      }
    />
  );
}

export function Dashboard() {
  const stats = [
    { label: 'OCCUPANCY', value: '92%' },
    { label: 'ARRIVALS', value: '34' },
    { label: 'DEPARTURES', value: '28' },
  ];
  return (
    <div style={screen}>
      <AppShell
        sidebar={<OpsSidebar />}
        header={<ChromeHeader />}
        overlay={<CommandFab aria-label="Open command" onClick={() => {}} />}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 16 }}>
          <h1 style={pageTitle}>Today</h1>
          <span style={caption}>WEDNESDAY, 15 MAY · NORTHWIND RIVERSIDE</span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: 12,
            marginBottom: 16,
          }}
        >
          {stats.map((s) => (
            <Card key={s.label}>
              <div style={caption}>{s.label}</div>
              <div style={{ marginTop: 4, fontSize: 19, color: 'var(--ds-text-title)' }}>
                {s.value}
              </div>
            </Card>
          ))}
        </div>

        <Card padding="md">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <div style={caption}>ROOM REVENUE · MAY</div>
              <div style={{ marginTop: 6 }}>
                <Money cents={60350000} size="md" tone="default" />
              </div>
            </div>
            <Badge tone="success">+16.6%</Badge>
          </div>
          <div style={{ marginTop: 16 }}>
            <BalanceChart data={revenue} height={150} tone="primary" />
          </div>
        </Card>
      </AppShell>
    </div>
  );
}

export function FullWidthBoard() {
  const arrivals = [
    { guest: 'Priya Raman', room: '412 King', eta: '2:40p', status: 'Room ready', total: 123600 },
    { guest: 'Marcus Bell', room: '117 Standard', eta: '4:15p', status: 'Cleaning', total: 48600 },
    { guest: 'Lena Vogt', room: '901 Suite', eta: '6:00p', status: 'Room ready', total: 485000 },
    { guest: 'Sam Okafor', room: '208 Twin', eta: '9:25p', status: 'Late arrival', total: 21400 },
  ];
  const tone = (s: string) => (s === 'Room ready' ? 'success' : s === 'Cleaning' ? 'warning' : 'info');

  return (
    <div style={screen}>
      <AppShell fullWidth sidebar={<OpsSidebar />} header={<ChromeHeader />}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
          <h1 style={pageTitle}>Arrivals</h1>
          <span style={caption}>34 EXPECTED · 6 IN HOUSE EARLY</span>
        </div>
        <div style={{ margin: '12px 0 16px' }}>
          <Tabs
            value="today"
            onChange={() => {}}
            items={[
              { id: 'today', label: 'Today' },
              { id: 'tomorrow', label: 'Tomorrow' },
              { id: 'inhouse', label: 'In house' },
              { id: 'departures', label: 'Departures' },
            ]}
          />
        </div>
        <DataTable
          density="default"
          rows={arrivals}
          rowKey={(r) => r.guest}
          columns={[
            {
              key: 'guest',
              header: 'Guest',
              render: (r) => (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <Avatar name={r.guest} size={24} />
                  {r.guest}
                </span>
              ),
            },
            {
              key: 'room',
              header: 'Room',
              render: (r) => <span style={{ whiteSpace: 'nowrap' }}>{r.room}</span>,
            },
            { key: 'eta', header: 'ETA' },
            {
              key: 'status',
              header: 'Status',
              render: (r) => <Badge tone={tone(r.status) as 'success'}>{r.status}</Badge>,
            },
            {
              key: 'total',
              header: 'Folio total',
              align: 'right',
              render: (r) => <Money cents={r.total} tone="default" />,
            },
          ]}
        />
      </AppShell>
    </div>
  );
}
