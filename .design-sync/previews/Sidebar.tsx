import { Badge, Icon, Sidebar, SidebarGroup, SidebarItem } from 'mercury-ds';

/** The rail is `height: 100%` — a preview card has to give it a bounded box. */
const rail: React.CSSProperties = {
  height: 420,
  width: 420,
  display: 'flex',
  background: 'var(--ds-background-canvas)',
};

const footerBox: React.CSSProperties = {
  borderTop: '1px solid var(--ds-border-default)',
  paddingTop: 4,
};

/**
 * A two-line bookmark row overflows the fixed 32px nav row, so stacked
 * sublabel rows need a little air or the sublabel visually pairs with the
 * NEXT label instead of its own.
 */
const rowSpacer = <div style={{ height: 8 }} />;

export function PropertyNav() {
  return (
    <div style={rail}>
      <Sidebar org="Northwind Hotels">
        <SidebarGroup>
          <SidebarItem icon={<Icon name="home" />} active>
            Today
          </SidebarItem>
          <SidebarItem icon={<Icon name="arrow-down-left" />} trailing={<Badge variant="count">12</Badge>}>
            Arrivals
          </SidebarItem>
          <SidebarItem icon={<Icon name="user" />}>In house</SidebarItem>
          <SidebarItem icon={<Icon name="arrow-up-right" />}>Departures</SidebarItem>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarItem icon={<Icon name="key" />}>Rooms</SidebarItem>
          <SidebarItem icon={<Icon name="payments" />}>Rates</SidebarItem>
          <SidebarItem icon={<Icon name="invoicing" />}>Folios</SidebarItem>
          <SidebarItem icon={<Icon name="transactions" />}>Reports</SidebarItem>
        </SidebarGroup>
      </Sidebar>
    </div>
  );
}

export function WithFooter() {
  return (
    <div style={rail}>
      <Sidebar
        org="Northwind Riverside"
        footer={
          <div style={footerBox}>
            <SidebarItem icon={<Icon name="settings" />}>Property settings</SidebarItem>
            {rowSpacer}
            <SidebarItem icon={<Icon name="user" />} sublabel="Front desk manager">
              Priya Raman
            </SidebarItem>
          </div>
        }
      >
        <SidebarGroup>
          <SidebarItem icon={<Icon name="home" />}>Today</SidebarItem>
          <SidebarItem icon={<Icon name="calendar" />} active>
            Reservations
          </SidebarItem>
          <SidebarItem icon={<Icon name="key" />}>Rooms</SidebarItem>
          <SidebarItem icon={<Icon name="invoicing" />}>Folios</SidebarItem>
        </SidebarGroup>
      </Sidebar>
    </div>
  );
}

export function WithBookmarks() {
  return (
    <div style={rail}>
      <Sidebar org="Northwind Hotels">
        <SidebarGroup>
          <SidebarItem icon={<Icon name="home" />}>Today</SidebarItem>
          <SidebarItem icon={<Icon name="calendar" />}>Reservations</SidebarItem>
          <SidebarItem icon={<Icon name="card" />} active>
            Payments
          </SidebarItem>
        </SidebarGroup>
        <SidebarGroup label="Bookmarks">
          <SidebarItem sublabel="12 bookings">Unassigned arrivals</SidebarItem>
          {rowSpacer}
          <SidebarItem sublabel="4 folios · $6,420">Open balances</SidebarItem>
          {rowSpacer}
          <SidebarItem sublabel="Riverside · this week">VIP in house</SidebarItem>
        </SidebarGroup>
      </Sidebar>
    </div>
  );
}

export function SettingsRail() {
  return (
    <div style={rail}>
      <Sidebar>
        <SidebarGroup>
          <SidebarItem icon={<Icon name="chevron-left" />}>Settings</SidebarItem>
        </SidebarGroup>
        <SidebarGroup label="Property">
          <SidebarItem sub>Profile</SidebarItem>
          <SidebarItem sub active>
            Room types
          </SidebarItem>
          <SidebarItem sub>Rate plans</SidebarItem>
        </SidebarGroup>
        <SidebarGroup label="Team">
          <SidebarItem sub>Staff</SidebarItem>
          <SidebarItem sub>Roles</SidebarItem>
        </SidebarGroup>
        <SidebarGroup label="Security & Controls">
          <SidebarItem sub>Access log</SidebarItem>
        </SidebarGroup>
      </Sidebar>
    </div>
  );
}
