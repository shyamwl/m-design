import { Avatar, Button, Card, Header, Icon, IconButton, Money } from 'mercury-ds';

/** The top bar is full-bleed over the canvas — it owns its own 24px insets. */
const bar: React.CSSProperties = {
  width: '100%',
  background: 'var(--ds-background-canvas)',
};

const pageTitle: React.CSSProperties = {
  fontSize: 19,
  fontWeight: 480,
  letterSpacing: '-0.2px',
  color: 'var(--ds-text-title)',
};

export function Dashboard() {
  return (
    <div style={bar}>
      <Header
        actions={
          <>
            <Button variant="primary" size="sm" iconLeading={<Icon name="plus" />}>
              New booking
            </Button>
            <IconButton aria-label="Hide balances" shape="tiny">
              <Icon name="eye-off" />
            </IconButton>
            <IconButton aria-label="Settings" shape="tiny">
              <Icon name="settings" />
            </IconButton>
            <IconButton aria-label="Notifications" shape="tiny">
              <Icon name="bell" />
            </IconButton>
            <Avatar name="Priya Raman" size={28} />
          </>
        }
      />
    </div>
  );
}

export function SettingsShellBar() {
  return (
    <div style={bar}>
      <Header
        variant="settings"
        leading={<span style={pageTitle}>Property settings</span>}
        actions={
          <>
            <Button variant="bordered" size="md">
              Discard
            </Button>
            <Button variant="primary" size="md">
              Save changes
            </Button>
          </>
        }
      />
    </div>
  );
}

export function PageTitleBar() {
  return (
    <div style={bar}>
      <Header
        leading={<span style={pageTitle}>Arrivals · 14 August</span>}
        actions={
          <>
            <Button
              variant="bordered"
              size="md"
              iconLeading={<Icon name="calendar" />}
              iconTrailing={<Icon name="chevron-down" />}
            >
              Today
            </Button>
            <IconButton aria-label="Search arrivals" shape="tiny">
              <Icon name="search" />
            </IconButton>
            <Avatar name="Sam Okafor" size={28} />
          </>
        }
      />
    </div>
  );
}

export function OverCanvas() {
  return (
    <div style={{ ...bar, paddingBottom: 24 }}>
      <Header
        searchPlaceholder="Search guests, rooms, folios"
        actions={
          <>
            <IconButton aria-label="Notifications" shape="tiny">
              <Icon name="bell" />
            </IconButton>
            <Avatar name="Lena Vogt" size={28} />
          </>
        }
      />
      <div style={{ padding: '0 24px' }}>
        <Card>
          <div style={{ fontSize: 12, letterSpacing: '0.2px', color: 'var(--ds-text-tertiary)' }}>
            Room revenue today
          </div>
          <Money cents={1864200} size="md" tone="default" />
        </Card>
      </div>
    </div>
  );
}
