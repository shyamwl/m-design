import { Avatar, Badge, DataTable, EmptyState, Money } from 'mercury-ds';

const folios = [
  { guest: 'Priya Raman', room: '412 · Deluxe king', nights: 3, status: 'In house', total: 4860000 },
  { guest: 'Sam Okafor', room: '208 · Twin', nights: 1, status: 'Checked out', total: 1240000 },
  { guest: 'Lena Vogt', room: '901 · Suite', nights: 5, status: 'In house', total: 18750000 },
  { guest: 'Marcus Bell', room: '117 · Standard', nights: 2, status: 'Arriving', total: 2180000 },
];

const tone = (s: string) =>
  s === 'In house' ? 'success' : s === 'Arriving' ? 'info' : ('neutral' as const);

export function Transactions() {
  return (
    <DataTable
      density="default"
      rows={folios}
      rowKey={(r) => r.guest}
      columns={[
        {
          key: 'guest',
          header: 'Guest',
          render: (r) => (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Avatar name={r.guest} size={24} />
              {r.guest}
            </span>
          ),
        },
        { key: 'room', header: 'Room' },
        {
          key: 'status',
          header: 'Status',
          render: (r) => <Badge tone={tone(r.status)}>{r.status}</Badge>,
        },
        {
          key: 'total',
          header: 'Folio total',
          align: 'right',
          render: (r) => <Money cents={r.total} tone="default" />,
        },
      ]}
    />
  );
}

export function Comfortable() {
  const properties = [
    { name: 'Northwind Riverside', rooms: 128, occupancy: '82%', revenue: 48200000 },
    { name: 'Northwind Airport', rooms: 96, occupancy: '74%', revenue: 31150000 },
    { name: 'Northwind Old Town', rooms: 64, occupancy: '91%', revenue: 27600000 },
  ];
  return (
    <DataTable
      density="comfortable"
      rows={properties}
      rowKey={(r) => r.name}
      columns={[
        {
          key: 'name',
          header: 'Property',
          render: (r) => (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
              <Avatar name={r.name} size={32} />
              {r.name}
            </span>
          ),
        },
        { key: 'rooms', header: 'Rooms' },
        { key: 'occupancy', header: 'Occupancy' },
        {
          key: 'revenue',
          header: 'MTD revenue',
          align: 'right',
          render: (r) => <Money cents={r.revenue} tone="in" />,
        },
      ]}
    />
  );
}

export function Compact() {
  const cards = [
    { label: 'Front desk', last4: '4821', spend: 128400, limit: '$5,000' },
    { label: 'Housekeeping', last4: '9037', spend: 41250, limit: '$2,000' },
    { label: 'F&B purchasing', last4: '1164', spend: 286900, limit: '$10,000' },
  ];
  return (
    <DataTable
      density="compact"
      rows={cards}
      rowKey={(r) => r.last4}
      columns={[
        { key: 'label', header: 'Card' },
        { key: 'last4', header: 'Last 4' },
        { key: 'limit', header: 'Limit' },
        {
          key: 'spend',
          header: 'MTD spend',
          align: 'right',
          render: (r) => <Money cents={r.spend} tone="out" />,
        },
      ]}
    />
  );
}

export function Empty() {
  return (
    <DataTable
      density="default"
      rows={[]}
      columns={[
        { key: 'guest', header: 'Guest' },
        { key: 'room', header: 'Room' },
        { key: 'total', header: 'Folio total', align: 'right' },
      ]}
      empty={
        <EmptyState
          title="No arrivals today"
          body="Bookings due to check in will appear here as soon as they're confirmed."
        />
      }
    />
  );
}
