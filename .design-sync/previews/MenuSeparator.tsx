import { Icon, Menu, MenuItem, MenuLabel, MenuSeparator } from 'mercury-ds';

// A separator is only legible inside the surface it divides, so each card
// composes the whole Menu at a realistic popover width.
const host = (width: number): React.CSSProperties => ({ width, padding: 20 });

/** Hairlines split a folio menu into read / write / export groups. */
export function GroupedActions() {
  return (
    <div style={host(248)}>
      <Menu>
        <MenuItem icon={<Icon name="invoicing" />}>View folio</MenuItem>
        <MenuItem icon={<Icon name="user" />}>Guest profile</MenuItem>
        <MenuSeparator />
        <MenuItem icon={<Icon name="plus" />}>Post a charge</MenuItem>
        <MenuItem icon={<Icon name="arrow-down-left" />}>Post a payment</MenuItem>
        <MenuSeparator />
        <MenuItem icon={<Icon name="arrow-up-right" />}>Export as PDF</MenuItem>
      </Menu>
    </div>
  );
}

/** The conventional use: one rule isolating the destructive action. */
export function IsolatingDestructive() {
  return (
    <div style={host(248)}>
      <Menu>
        <MenuItem icon={<Icon name="calendar" />}>Move dates</MenuItem>
        <MenuItem icon={<Icon name="key" />}>Change room</MenuItem>
        <MenuItem icon={<Icon name="bell" />}>Notify the guest</MenuItem>
        <MenuSeparator />
        <MenuItem destructive icon={<Icon name="close" />}>
          Cancel booking
        </MenuItem>
      </Menu>
    </div>
  );
}

/** Paired with labels — the rule closes a section, the label opens the next. */
export function BetweenLabelledSections() {
  return (
    <div style={host(256)}>
      <Menu>
        <MenuLabel>Tonight</MenuLabel>
        <MenuItem selected trailing={<Icon name="check" />}>
          Occupancy · 82%
        </MenuItem>
        <MenuItem>ADR · $214</MenuItem>
        <MenuSeparator />
        <MenuLabel>Month to date</MenuLabel>
        <MenuItem>RevPAR · $176</MenuItem>
        <MenuItem>Room nights · 2,481</MenuItem>
      </Menu>
    </div>
  );
}
