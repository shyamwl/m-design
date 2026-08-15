import { Button, Icon } from 'mercury-ds';

const row: React.CSSProperties = { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' };

export function Variants() {
  return (
    <div style={row}>
      <Button variant="primary">Send</Button>
      <Button variant="secondary">Request</Button>
      <Button variant="tertiary">Move money</Button>
      <Button variant="bordered" size="md">
        Export
      </Button>
      <Button variant="destructive">Cancel booking</Button>
      <Button variant="emphasized">Upgrade</Button>
    </div>
  );
}

export function Sizes() {
  return (
    <div style={row}>
      <Button size="sm">32px pill</Button>
      <Button size="md" variant="bordered">
        40px bordered
      </Button>
      <Button size="lg">40px CTA</Button>
    </div>
  );
}

export function WithIcons() {
  return (
    <div style={row}>
      <Button variant="primary" iconLeading={<Icon name="arrow-up-right" />}>
        Send payout
      </Button>
      <Button variant="tertiary" iconLeading={<Icon name="plus" />}>
        New booking
      </Button>
      <Button variant="tertiary" iconTrailing={<Icon name="chevron-right" />}>
        All folios
      </Button>
      <Button
        variant="bordered"
        size="md"
        iconLeading={<Icon name="calendar" />}
        iconTrailing={<Icon name="chevron-down" />}
      >
        Last 30 days
      </Button>
    </div>
  );
}

export function Disabled() {
  return (
    <div style={row}>
      <Button variant="primary" disabled>
        Send
      </Button>
      <Button variant="secondary" disabled>
        Request
      </Button>
      <Button variant="bordered" size="md" disabled>
        Export
      </Button>
    </div>
  );
}

export function QuickActions() {
  return (
    <div style={row}>
      <Button variant="primary" iconLeading={<Icon name="arrow-up-right" />}>
        Send
      </Button>
      <Button variant="tertiary" iconLeading={<Icon name="arrow-down-left" />}>
        Request
      </Button>
      <Button variant="tertiary" iconLeading={<Icon name="transactions" />}>
        Transfer
      </Button>
      <Button variant="tertiary" iconLeading={<Icon name="invoicing" />}>
        Invoice
      </Button>
    </div>
  );
}
