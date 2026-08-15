import { Badge, Card, DataTable, Money, Tabs } from 'mercury-ds';

const bar: React.CSSProperties = { width: 620, padding: '12px 16px' };

const RESERVATIONS = [
  { id: 'arrivals', label: 'Arrivals' },
  { id: 'inhouse', label: 'In house' },
  { id: 'departures', label: 'Departures' },
  { id: 'cancellations', label: 'Cancellations' },
];

export function Reservations() {
  return (
    <div style={bar}>
      <Tabs value="arrivals" items={RESERVATIONS} />
    </div>
  );
}

export function MidSelection() {
  return (
    <div style={bar}>
      <Tabs value="departures" items={RESERVATIONS} />
    </div>
  );
}

export function FolioSections() {
  return (
    <div style={bar}>
      <Tabs
        value="payments"
        items={[
          { id: 'charges', label: 'Charges' },
          { id: 'payments', label: 'Payments' },
          { id: 'adjustments', label: 'Adjustments' },
          { id: 'documents', label: 'Documents' },
        ]}
      />
    </div>
  );
}

export function InPanel() {
  const rows = [
    { guest: 'Priya Raman', room: '412 · Deluxe king', eta: '14:30', total: 4860000 },
    { guest: 'Marcus Bell', room: '117 · Standard', eta: '16:00', total: 2180000 },
    { guest: 'Lena Vogt', room: '901 · Suite', eta: '19:15', total: 18750000 },
  ];
  return (
    <div style={{ width: 620 }}>
      <Card padding="md">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          <div style={{ flex: 1 }}>
            <Tabs value="arrivals" items={RESERVATIONS} />
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <DataTable
            density="compact"
            rows={rows}
            rowKey={(r) => r.guest}
            columns={[
              { key: 'guest', header: 'Guest' },
              { key: 'room', header: 'Room' },
              {
                key: 'eta',
                header: 'ETA',
                render: (r) => <Badge tone="info">{r.eta}</Badge>,
              },
              {
                key: 'total',
                header: 'Folio total',
                align: 'right',
                render: (r) => <Money cents={r.total} tone="default" />,
              },
            ]}
          />
        </div>
      </Card>
    </div>
  );
}
