import { Icon, Menu, MenuItem, MenuLabel, MenuSeparator } from 'mercury-ds';

// MenuLabel only exists inside the Menu surface, so each card composes the
// whole popover at a realistic width.
const host = (width: number): React.CSSProperties => ({ width, padding: 20 });

/** Section headers group a long action menu into scannable blocks. */
export function Sections() {
  return (
    <div style={host(256)}>
      <Menu>
        <MenuLabel>Reservation</MenuLabel>
        <MenuItem icon={<Icon name="calendar" />}>Change dates</MenuItem>
        <MenuItem icon={<Icon name="key" />}>Assign room</MenuItem>
        <MenuSeparator />
        <MenuLabel>Billing</MenuLabel>
        <MenuItem icon={<Icon name="invoicing" />}>Open folio</MenuItem>
        <MenuItem icon={<Icon name="card" />}>Charge card on file</MenuItem>
        <MenuSeparator />
        <MenuLabel>Danger zone</MenuLabel>
        <MenuItem destructive icon={<Icon name="close" />}>
          Cancel booking
        </MenuItem>
      </Menu>
    </div>
  );
}

/** A single label captions the whole surface, as in a settings popover. */
export function SingleHeader() {
  return (
    <div style={host(240)}>
      <Menu>
        <MenuLabel>Appearance</MenuLabel>
        <MenuItem selected trailing={<Icon name="check" />}>
          Dark
        </MenuItem>
        <MenuItem>Light</MenuItem>
        <MenuItem>Match the property</MenuItem>
      </Menu>
    </div>
  );
}

/** Labels also caption each group of options in a filter popover. */
export function FilterGroups() {
  return (
    <div style={host(256)}>
      <Menu>
        <MenuLabel>Stay status</MenuLabel>
        <MenuItem selected trailing={<Icon name="check" />}>
          In house
        </MenuItem>
        <MenuItem>Arriving today</MenuItem>
        <MenuItem>Departing today</MenuItem>
        <MenuSeparator />
        <MenuLabel>Property</MenuLabel>
        <MenuItem>Northwind Riverside</MenuItem>
        <MenuItem>Northwind Airport</MenuItem>
      </Menu>
    </div>
  );
}
