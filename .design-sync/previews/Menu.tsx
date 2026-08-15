import { Button, Icon, Menu, MenuItem, MenuLabel, MenuSeparator } from 'mercury-ds';

// Menu renders in place and stretches to its container, so every card sizes it
// to a realistic popover width and leaves room around it for the shadow.
const host = (width: number): React.CSSProperties => ({ width, padding: 20 });

const shortcut: React.CSSProperties = {
  fontSize: 12,
  color: 'var(--ds-text-tertiary)',
  fontVariantNumeric: 'tabular-nums',
};

/** The floating surface as a booking row's action menu. */
export function BookingActions() {
  return (
    <div style={host(248)}>
      <Menu>
        <MenuItem icon={<Icon name="user" />}>View guest profile</MenuItem>
        <MenuItem icon={<Icon name="calendar" />}>Change dates</MenuItem>
        <MenuItem icon={<Icon name="key" />}>Assign room</MenuItem>
        <MenuSeparator />
        <MenuItem icon={<Icon name="invoicing" />}>Open folio</MenuItem>
        <MenuItem icon={<Icon name="arrow-down-left" />}>Refund deposit</MenuItem>
        <MenuSeparator />
        <MenuItem destructive icon={<Icon name="close" />}>
          Cancel booking
        </MenuItem>
      </Menu>
    </div>
  );
}

/** Used as a listbox: sections, a selected option, a trailing check. */
export function RatePlanSelect() {
  return (
    <div style={host(292)}>
      <Menu>
        <MenuLabel>Public rates</MenuLabel>
        <MenuItem>Best flexible · BAR</MenuItem>
        <MenuItem selected trailing={<Icon name="check" />}>
          Advance purchase · AP14
        </MenuItem>
        <MenuSeparator />
        <MenuLabel>Negotiated</MenuLabel>
        <MenuItem>Corporate — Northwind Ltd</MenuItem>
        <MenuItem>Crew · AIRCRW</MenuItem>
      </Menu>
    </div>
  );
}

/** Menu owns the surface, not the placement — here it is anchored to its trigger. */
export function UnderATrigger() {
  return (
    <div style={{ position: 'relative', width: 320, height: 268, padding: 20 }}>
      <Button variant="bordered" size="md" iconTrailing={<Icon name="chevron-down" />}>
        Front desk
      </Button>
      <div style={{ position: 'absolute', top: 68, left: 20, width: 240 }}>
        <Menu>
          <MenuItem icon={<Icon name="plus" />} trailing={<span style={shortcut}>⌘N</span>}>
            New booking
          </MenuItem>
          <MenuItem
            icon={<Icon name="arrow-down-left" />}
            trailing={<span style={shortcut}>⌘I</span>}
          >
            Check in guest
          </MenuItem>
          <MenuItem
            icon={<Icon name="arrow-up-right" />}
            trailing={<span style={shortcut}>⌘O</span>}
          >
            Check out guest
          </MenuItem>
          <MenuSeparator />
          <MenuItem icon={<Icon name="search" />}>Find reservation…</MenuItem>
        </Menu>
      </div>
    </div>
  );
}

/** Short labels still hold the surface open at its 205px minimum width. */
export function MinimumWidth() {
  return (
    <div style={{ width: 'fit-content', padding: 20 }}>
      <Menu>
        <MenuItem selected>Today</MenuItem>
        <MenuItem>Tomorrow</MenuItem>
        <MenuItem>This week</MenuItem>
      </Menu>
    </div>
  );
}
