import { Select } from 'mercury-ds';

/** Every story sits in a padded canvas panel so labels and hints aren't flush with the card edge. */
const panel: React.CSSProperties = { padding: 24, background: 'var(--ds-background-canvas)' };
const stack: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 16, width: 320 };

const roomTypes = [
  { value: 'std', label: 'Standard queen' },
  { value: 'twn', label: 'Twin' },
  { value: 'dlx', label: 'Deluxe king' },
  { value: 'jrs', label: 'Junior suite' },
  { value: 'ste', label: 'Corner suite' },
];

export function Default() {
  return (
    <div style={panel}>
      <div style={{ width: 320 }}>
        <Select
          label="Room type"
          options={roomTypes}
          defaultValue="dlx"
          hint="Availability is checked against tonight's block."
        />
      </div>
    </div>
  );
}

export function WithPlaceholder() {
  return (
    <div style={panel}>
      <div style={stack}>
        <Select
          label="Rate plan"
          placeholder="Choose a rate plan"
          defaultValue=""
          options={[
            { value: 'bar', label: 'Best available — $340' },
            { value: 'cor', label: 'Corporate — Meridian Labs' },
            { value: 'adv', label: 'Advance purchase — $289' },
            { value: 'comp', label: 'Complimentary (needs approval)', disabled: true },
          ]}
        />
        <Select
          label="Assigned housekeeper"
          placeholder="Unassigned"
          defaultValue=""
          options={[
            { value: 'ao', label: 'Ama Osei — Floors 4–6' },
            { value: 'jt', label: 'Jonas Tveit — Floors 7–9' },
          ]}
          hint="Rooms are rebalanced at the 6am stand-up."
        />
      </div>
    </div>
  );
}

export function ErrorState() {
  return (
    <div style={panel}>
      <div style={{ width: 320 }}>
        <Select
          label="Payment method on file"
          placeholder="Select a card"
          defaultValue=""
          options={[
            { value: 'v4821', label: 'Visa ···· 4821' },
            { value: 'm9037', label: 'Mastercard ···· 9037' },
          ]}
          error="A guarantee is required before the room can be held."
        />
      </div>
    </div>
  );
}

export function Disabled() {
  return (
    <div style={panel}>
      <div style={stack}>
        <Select
          label="Property"
          options={[{ value: 'riv', label: 'Northwind Riverside' }]}
          defaultValue="riv"
          disabled
        />
        <Select
          label="Room type"
          options={roomTypes}
          defaultValue="ste"
          disabled
          hint="Locked while the guest is in house."
        />
      </div>
    </div>
  );
}

export function OptionGroups() {
  return (
    <div style={panel}>
      <div style={{ width: 320 }}>
        <Select label="Move guest to" defaultValue="412" hint="Grouped by floor — only clean, vacant rooms.">
          <optgroup label="Floor 4 · Deluxe">
            <option value="408">408 — Deluxe king</option>
            <option value="412">412 — Deluxe king (river view)</option>
          </optgroup>
          <optgroup label="Floor 9 · Suites">
            <option value="901">901 — Corner suite</option>
            <option value="904">904 — Junior suite</option>
          </optgroup>
        </Select>
      </div>
    </div>
  );
}
