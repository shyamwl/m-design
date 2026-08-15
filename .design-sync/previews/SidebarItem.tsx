import { Badge, Icon, Sidebar, SidebarGroup, SidebarItem } from 'mercury-ds';

/** A row only reads correctly inside the 220px rail — every cell composes one. */
const rail: React.CSSProperties = {
  height: 420,
  width: 420,
  display: 'flex',
  background: 'var(--ds-background-canvas)',
};

/**
 * A label + sublabel is taller than the fixed 32px row, so stacked two-line
 * rows need a spacer — otherwise the sublabel sits closer to the next label
 * than to its own, and an `active` pill only paints behind the first line.
 */
const rowSpacer = <div style={{ height: 8 }} />;

export function States() {
  return (
    <div style={rail}>
      <Sidebar org="Northwind Hotels">
        <SidebarGroup>
          <SidebarItem icon={<Icon name="home" />}>Today</SidebarItem>
          <SidebarItem icon={<Icon name="calendar" />} active>
            Reservations
          </SidebarItem>
          <SidebarItem icon={<Icon name="arrow-down-left" />} trailing={<Badge variant="count">12</Badge>}>
            Arrivals
          </SidebarItem>
          <SidebarItem sub>Unassigned</SidebarItem>
          <SidebarItem sub active>
            Awaiting deposit
          </SidebarItem>
          {rowSpacer}
          <SidebarItem icon={<Icon name="user" />} sublabel="Front desk manager">
            Priya Raman
          </SidebarItem>
        </SidebarGroup>
      </Sidebar>
    </div>
  );
}

export function SubNav() {
  return (
    <div style={rail}>
      <Sidebar org="Northwind Riverside">
        <SidebarGroup>
          <SidebarItem icon={<Icon name="home" />}>Today</SidebarItem>
          <SidebarItem icon={<Icon name="key" />}>Rooms</SidebarItem>
          <SidebarItem sub>Inventory</SidebarItem>
          <SidebarItem sub active>
            Housekeeping
          </SidebarItem>
          <SidebarItem sub>Maintenance</SidebarItem>
          <SidebarItem icon={<Icon name="payments" />}>Rates</SidebarItem>
          <SidebarItem sub>Rate plans</SidebarItem>
          <SidebarItem sub>Promotions</SidebarItem>
        </SidebarGroup>
      </Sidebar>
    </div>
  );
}

export function TrailingSlots() {
  return (
    <div style={rail}>
      <Sidebar org="Northwind Hotels">
        <SidebarGroup label="Front desk">
          <SidebarItem
            icon={<Icon name="arrow-down-left" />}
            trailing={<Badge variant="count">12</Badge>}
            active
          >
            Arrivals
          </SidebarItem>
          <SidebarItem icon={<Icon name="user" />} trailing={<Badge variant="count">86</Badge>}>
            In house
          </SidebarItem>
          <SidebarItem icon={<Icon name="arrow-up-right" />} trailing={<Badge variant="count">9</Badge>}>
            Departures
          </SidebarItem>
          <SidebarItem icon={<Icon name="invoicing" />} trailing={<Badge tone="warning" variant="tag">Overdue</Badge>}>
            Folios
          </SidebarItem>
          <SidebarItem icon={<Icon name="transactions" />} trailing={<Icon name="chevron-right" size={14} />}>
            Reports
          </SidebarItem>
        </SidebarGroup>
      </Sidebar>
    </div>
  );
}

export function BookmarkRows() {
  return (
    <div style={rail}>
      <Sidebar org="Northwind Hotels">
        <SidebarGroup label="Bookmarks">
          <SidebarItem sublabel="12 bookings">Unassigned arrivals</SidebarItem>
          {rowSpacer}
          <SidebarItem sublabel="4 folios · $6,420">Open balances</SidebarItem>
          {rowSpacer}
          <SidebarItem sublabel="Riverside · this week">VIP in house</SidebarItem>
          {rowSpacer}
          <SidebarItem sublabel="8 rooms · due 11:00">Late checkout</SidebarItem>
        </SidebarGroup>
      </Sidebar>
    </div>
  );
}
