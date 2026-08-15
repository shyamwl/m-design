import { Badge, Icon, Sidebar, SidebarGroup, SidebarItem } from 'mercury-ds';

/** `SidebarGroup` only exists inside the rail, so every cell is a real `<Sidebar>`. */
const rail: React.CSSProperties = {
  height: 420,
  width: 420,
  display: 'flex',
  background: 'var(--ds-background-canvas)',
};

/** Two-line bookmark rows overflow the fixed 32px row — give them some air. */
const rowSpacer = <div style={{ height: 8 }} />;

export function LabelledSections() {
  return (
    <div style={rail}>
      <Sidebar org="Northwind Hotels">
        <SidebarGroup label="Operations">
          <SidebarItem icon={<Icon name="home" />} active>
            Today
          </SidebarItem>
          <SidebarItem icon={<Icon name="arrow-down-left" />}>Arrivals</SidebarItem>
          <SidebarItem icon={<Icon name="arrow-up-right" />}>Departures</SidebarItem>
        </SidebarGroup>
        <SidebarGroup label="Revenue">
          <SidebarItem icon={<Icon name="payments" />}>Rates</SidebarItem>
          <SidebarItem icon={<Icon name="invoicing" />}>Folios</SidebarItem>
        </SidebarGroup>
        <SidebarGroup label="Insights">
          <SidebarItem icon={<Icon name="transactions" />}>Reports</SidebarItem>
        </SidebarGroup>
      </Sidebar>
    </div>
  );
}

export function DividerBetweenGroups() {
  return (
    <div style={rail}>
      <Sidebar org="Northwind Airport">
        <SidebarGroup>
          <SidebarItem icon={<Icon name="home" />}>Today</SidebarItem>
          <SidebarItem icon={<Icon name="calendar" />} active>
            Reservations
          </SidebarItem>
          <SidebarItem icon={<Icon name="key" />}>Rooms</SidebarItem>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarItem icon={<Icon name="card" />}>Payments</SidebarItem>
          <SidebarItem icon={<Icon name="invoicing" />}>Folios</SidebarItem>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarItem icon={<Icon name="settings" />}>Settings</SidebarItem>
        </SidebarGroup>
      </Sidebar>
    </div>
  );
}

export function BookmarksSection() {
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
        </SidebarGroup>
        <SidebarGroup label="Bookmarks">
          <SidebarItem sublabel="8 rooms · due 11:00">Late checkout</SidebarItem>
          {rowSpacer}
          <SidebarItem sublabel="3 folios overdue">Chase balances</SidebarItem>
          {rowSpacer}
          <SidebarItem sublabel="Old Town · Sep">Group block</SidebarItem>
        </SidebarGroup>
      </Sidebar>
    </div>
  );
}
