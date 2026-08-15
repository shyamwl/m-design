import { Avatar, Header, Icon, IconButton, MenuItem, ProfileMenu } from 'mercury-ds';

const popover: React.CSSProperties = { width: 240 };

export function Account() {
  return (
    <div style={popover}>
      <ProfileMenu name="Priya Raman" email="priya@northwindhotels.com" themePref="dark" />
    </div>
  );
}

export function LightPreference() {
  return (
    <div style={popover}>
      <ProfileMenu name="Sam Okafor" email="sam@northwindhotels.com" themePref="light" />
    </div>
  );
}

export function WithAccountRows() {
  return (
    <div style={popover}>
      <ProfileMenu name="Lena Vogt" email="lena@northwindhotels.com" themePref="system">
        <MenuItem icon={<Icon name="user" />}>Your profile</MenuItem>
        <MenuItem icon={<Icon name="settings" />}>Property settings</MenuItem>
        <MenuItem icon={<Icon name="key" />}>Staff access</MenuItem>
      </ProfileMenu>
    </div>
  );
}

export function AnchoredInHeader() {
  return (
    <div style={{ width: 620, background: 'var(--ds-background-canvas)', paddingBottom: 16 }}>
      <Header
        searchPlaceholder="Search guests, rooms, folios"
        actions={
          <>
            <IconButton aria-label="Notifications" shape="tiny">
              <Icon name="bell" />
            </IconButton>
            <Avatar name="Priya Raman" size={28} />
          </>
        }
      />
      <div style={{ display: 'flex', justifyContent: 'flex-end', paddingRight: 16 }}>
        <div style={popover}>
          <ProfileMenu name="Priya Raman" email="priya@northwindhotels.com" themePref="dark" />
        </div>
      </div>
    </div>
  );
}
