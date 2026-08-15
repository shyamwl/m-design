import { Badge, Icon, Menu, MenuItem, MenuLabel, MenuSeparator } from 'mercury-ds';

// Each card sizes the parent Menu to a realistic popover width — the item is
// what's being demonstrated, but a MenuItem only exists inside the surface.
const host = (width: number): React.CSSProperties => ({ width, padding: 20 });

const shortcut: React.CSSProperties = {
  fontSize: 12,
  color: 'var(--ds-text-tertiary)',
  fontVariantNumeric: 'tabular-nums',
};

/** The item states on one surface: default, selected, destructive. */
export function States() {
  return (
    <div style={host(248)}>
      <Menu>
        <MenuItem>Move to another room</MenuItem>
        <MenuItem selected>Keep 412 · Deluxe king</MenuItem>
        <MenuItem>Split folio</MenuItem>
        <MenuSeparator />
        <MenuItem destructive>Release the room</MenuItem>
      </Menu>
    </div>
  );
}

/** Leading icons align the labels into a single optical column. */
export function WithIcons() {
  return (
    <div style={host(248)}>
      <Menu>
        <MenuItem icon={<Icon name="user" />}>Guest profile</MenuItem>
        <MenuItem icon={<Icon name="calendar" />}>Move dates</MenuItem>
        <MenuItem icon={<Icon name="key" />}>Re-issue key</MenuItem>
        <MenuItem icon={<Icon name="invoicing" />}>Email folio</MenuItem>
        <MenuItem destructive icon={<Icon name="close" />}>
          No-show this booking
        </MenuItem>
      </Menu>
    </div>
  );
}

/** Trailing content: a shortcut hint, a check, a submenu chevron, a count. */
export function WithTrailingContent() {
  return (
    <div style={host(272)}>
      <Menu>
        <MenuItem icon={<Icon name="search" />} trailing={<span style={shortcut}>⌘K</span>}>
          Search reservations
        </MenuItem>
        <MenuItem selected trailing={<Icon name="check" />}>
          Arrivals only
        </MenuItem>
        <MenuItem trailing={<Icon name="chevron-right" />}>Housekeeping status</MenuItem>
        <MenuItem
          icon={<Icon name="bell" />}
          trailing={
            <Badge tone="warning" variant="count">
              3
            </Badge>
          }
        >
          Unassigned arrivals
        </MenuItem>
      </Menu>
    </div>
  );
}

/** Selected promotes the label to weight 480 — the listbox option treatment. */
export function SelectedOption() {
  return (
    <div style={host(248)}>
      <Menu>
        <MenuLabel>Occupancy view</MenuLabel>
        <MenuItem trailing={<Icon name="check" />} selected>
          By floor
        </MenuItem>
        <MenuItem>By room type</MenuItem>
        <MenuItem>By housekeeper</MenuItem>
      </Menu>
    </div>
  );
}
