import { Button, Card, DataTable, EmptyState, Icon } from 'mercury-ds';

const well: React.CSSProperties = {
  border: '1px solid var(--ds-border-default)',
  borderRadius: 12,
  background: 'var(--ds-background-default)',
};

const glyph: React.CSSProperties = {
  display: 'grid',
  placeItems: 'center',
  width: 48,
  height: 48,
  borderRadius: 12,
  background: 'var(--ds-background-secondary)',
  color: 'var(--ds-icon-secondary)',
};

export function Default() {
  return (
    <div style={well}>
      <EmptyState
        title="No arrivals today"
        body="Bookings due to check in will appear here as soon as the front desk confirms them."
        actions={<Button variant="primary">New booking</Button>}
      />
    </div>
  );
}

export function WithIcon() {
  return (
    <div style={well}>
      <EmptyState
        icon={
          <span style={glyph}>
            <Icon name="key" size={24} />
          </span>
        }
        title="Every room is turned"
        body="Housekeeping has cleared all 128 rooms at Northwind Riverside. Inspections resume at 6:00 AM."
        actions={
          <>
            <Button variant="primary">Assign tomorrow</Button>
            <Button variant="bordered" size="md">
              View schedule
            </Button>
          </>
        }
      />
    </div>
  );
}

export function InTable() {
  return (
    <Card title="Folios · outstanding balance">
      <DataTable
        density="default"
        rows={[]}
        columns={[
          { key: 'guest', header: 'Guest' },
          { key: 'room', header: 'Room' },
          { key: 'nights', header: 'Nights' },
          { key: 'total', header: 'Balance', align: 'right' },
        ]}
        empty={
          <EmptyState
            title="Nothing outstanding"
            body="Every folio settled at check-out. Balances older than 24 hours would show here."
          />
        }
      />
    </Card>
  );
}
