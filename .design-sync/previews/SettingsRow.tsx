import { Avatar, Badge, Button, Money, SettingsRow, Toggle } from 'mercury-ds';

const sheet: React.CSSProperties = {
  background: 'var(--ds-background-default)',
  border: '1px solid var(--ds-border-default)',
  borderRadius: 12,
  padding: '0 24px 8px',
};

const heading: React.CSSProperties = {
  fontSize: 19,
  letterSpacing: '-0.57px',
  color: 'var(--ds-text-title)',
  padding: '20px 0 4px',
};

export function PropertyDetails() {
  return (
    <div style={sheet}>
      <div style={heading}>Property</div>
      <SettingsRow
        label="Property name"
        value="Northwind Riverside"
        action={
          <Button variant="bordered" size="md">
            Edit
          </Button>
        }
      />
      <SettingsRow
        label="Legal entity"
        value="Northwind Hotels LLC · EIN 87-2214006"
        action={
          <Button variant="bordered" size="md">
            Edit
          </Button>
        }
      />
      <SettingsRow
        label="Address"
        value="14 Harbourside Walk, Portland, OR 97209"
        action={
          <Button variant="bordered" size="md">
            Edit
          </Button>
        }
      />
      <SettingsRow label="Rooms" value="128 keys · 6 room types" />
      <SettingsRow
        label="Check-in / check-out"
        value="3:00 PM / 11:00 AM"
        action={
          <Button variant="bordered" size="md">
            Change
          </Button>
        }
      />
    </div>
  );
}

export function WithControls() {
  return (
    <div style={sheet}>
      <div style={heading}>Front desk automation</div>
      <SettingsRow
        label="Auto-assign rooms"
        value="Match arrivals to a clean room as housekeeping releases it"
        action={<Toggle checked onChange={() => {}} />}
      />
      <SettingsRow
        label="Pre-authorise cards"
        value="Hold one night plus tax at check-in"
        action={<Toggle checked onChange={() => {}} />}
      />
      <SettingsRow
        label="Digital key"
        value="Off for group blocks"
        action={<Toggle checked={false} onChange={() => {}} />}
      />
      <SettingsRow
        label="Incidental limit"
        action={
          <Button variant="bordered" size="md">
            Change
          </Button>
        }
      >
        <Money cents={25000} size="body" tone="default" /> per night
      </SettingsRow>
    </div>
  );
}

export function AccessAndBilling() {
  return (
    <div style={sheet}>
      <div style={heading}>Access &amp; billing</div>
      <SettingsRow
        label="Property manager"
        action={
          <Button variant="bordered" size="md">
            Transfer
          </Button>
        }
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <Avatar name="Priya Raman" size={24} />
          Priya Raman
          <Badge tone="brand" variant="role">
            Admin
          </Badge>
        </span>
      </SettingsRow>
      <SettingsRow
        label="Two-factor"
        action={
          <Button variant="bordered" size="md">
            Change
          </Button>
        }
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          Authenticator app
          <Badge tone="success">On</Badge>
        </span>
      </SettingsRow>
      <SettingsRow
        label="Payout account"
        value="Northwind Operating ···· 4821"
        action={
          <Button variant="bordered" size="md">
            Change
          </Button>
        }
      />
      <SettingsRow
        label="May statement"
        action={
          <Button variant="bordered" size="md">
            Download
          </Button>
        }
      >
        <Money cents={60350000} size="body" tone="in" />
      </SettingsRow>
      <SettingsRow
        label="Close property"
        value="Archives folios and revokes every staff login"
        action={<Button variant="destructive">Close</Button>}
      />
    </div>
  );
}
