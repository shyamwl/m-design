import { Input } from 'mercury-ds';

/** Every story sits in a padded canvas panel so labels and hints aren't flush with the card edge. */
const panel: React.CSSProperties = { padding: 24, background: 'var(--ds-background-canvas)' };
const row: React.CSSProperties = { display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' };
const stack: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 16, width: 320 };
const caption: React.CSSProperties = {
  fontSize: 12,
  letterSpacing: '0.2px',
  color: 'var(--ds-text-tertiary)',
  marginBottom: 6,
};

export function Default() {
  return (
    <div style={panel}>
      <div style={{ width: 320 }}>
        <Input
          label="Guest email"
          placeholder="name@company.com"
          defaultValue="priya.raman@northwind.co"
          hint="The folio and check-out receipt go here."
        />
      </div>
    </div>
  );
}

export function Sizes() {
  return (
    <div style={{ ...panel, ...row }}>
      <div style={{ width: 320 }}>
        <div style={caption}>md · 40px</div>
        <Input label="Guest name" defaultValue="Lena Vogt" />
      </div>
      <div style={{ width: 240 }}>
        <div style={caption}>sm · 32px</div>
        <Input size="sm" label="Room" defaultValue="901" />
      </div>
    </div>
  );
}

export function ErrorState() {
  return (
    <div style={panel}>
      <div style={stack}>
        <Input
          label="Nightly rate"
          defaultValue="640.00"
          error="Above the rack rate for a Deluxe king — needs manager approval."
        />
        <Input
          label="Confirmation number"
          defaultValue="NW-4821-QQ"
          error="No booking matches this code."
        />
      </div>
    </div>
  );
}

export function Disabled() {
  return (
    <div style={panel}>
      <div style={stack}>
        <Input label="Confirmation number" defaultValue="NW-77140-B" disabled />
        <Input
          label="Rate plan"
          defaultValue="Corporate — Meridian Labs"
          disabled
          hint="Locked by the negotiated contract."
        />
      </div>
    </div>
  );
}

export function BookingForm() {
  return (
    <div style={panel}>
      <div style={stack}>
        <Input label="Guest name" defaultValue="Marcus Bell" />
        <Input label="Email" defaultValue="m.bell@meridianlabs.com" />
        <div style={row}>
          <div style={{ width: 152 }}>
            <Input label="Check-in" defaultValue="2024-05-15" />
          </div>
          <div style={{ width: 152 }}>
            <Input label="Nights" defaultValue="3" />
          </div>
        </div>
        <Input
          label="Purchase order"
          placeholder="Optional"
          hint="Printed on the folio for corporate bookings."
        />
      </div>
    </div>
  );
}
