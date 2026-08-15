import {
  Avatar,
  Badge,
  Button,
  Money,
  SettingsRow,
  SettingsShell,
  SidebarGroup,
  SidebarItem,
  Toggle,
} from 'mercury-ds';

/** The settings shell is a full-page frame — bound every story to one 520px screen. */
const screen: React.CSSProperties = {
  height: 520,
  overflow: 'hidden',
  transform: 'translateZ(0)',
  borderRadius: 12,
  border: '1px solid var(--ds-border-default)',
};

function SettingsNav({ active }: { active: 'property' | 'security' }) {
  return (
    <>
      <SidebarGroup label="Property">
        <SidebarItem active={active === 'property'}>Details</SidebarItem>
        <SidebarItem>Room types</SidebarItem>
        <SidebarItem>Rate plans</SidebarItem>
        <SidebarItem>Taxes &amp; fees</SidebarItem>
      </SidebarGroup>
      <SidebarGroup label="Team">
        <SidebarItem>Staff</SidebarItem>
        <SidebarItem>Roles</SidebarItem>
      </SidebarGroup>
      <SidebarGroup label="Security &amp; controls">
        <SidebarItem active={active === 'security'}>Security</SidebarItem>
        <SidebarItem>Approvals</SidebarItem>
      </SidebarGroup>
      <SidebarGroup label="Personal">
        <SidebarItem>Notifications</SidebarItem>
      </SidebarGroup>
    </>
  );
}

const edit = (
  <Button variant="bordered" size="md">
    Edit
  </Button>
);

export function PropertyDetails() {
  return (
    <div style={screen}>
      <SettingsShell title="Details" backLabel="Settings" nav={<SettingsNav active="property" />}>
        <SettingsRow label="Property name" value="Northwind Riverside" action={edit} />
        <SettingsRow label="Legal entity" value="Northwind Hotels LLC" action={edit} />
        <SettingsRow label="Address" value="14 Harbourside Walk, Portland" action={edit} />
        <SettingsRow label="Rooms" value="128 keys · 6 room types" />
        <SettingsRow label="Check-in / check-out" value="3:00 PM / 11:00 AM" action={edit} />
        <SettingsRow
          label="Payout account"
          value="Operating ···· 4821"
          action={
            <Button variant="bordered" size="md">
              Change
            </Button>
          }
        />
      </SettingsShell>
    </div>
  );
}

export function SecurityAndAccess() {
  return (
    <div style={screen}>
      <SettingsShell title="Security" backLabel="Settings" nav={<SettingsNav active="security" />}>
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
          label="Require approval over"
          action={
            <Button variant="bordered" size="md">
              Change
            </Button>
          }
        >
          <Money cents={250000} size="body" tone="default" />
        </SettingsRow>
        <SettingsRow
          label="Digital key"
          value="Off for group blocks"
          action={<Toggle checked={false} onChange={() => {}} />}
        />
        <SettingsRow
          label="Front desk auto-logout"
          value="After 5 minutes idle"
          action={<Toggle checked onChange={() => {}} />}
        />
      </SettingsShell>
    </div>
  );
}
