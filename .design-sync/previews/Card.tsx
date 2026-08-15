import { Badge, Button, Card, Divider, Money } from 'mercury-ds';

const canvas: React.CSSProperties = {
  background: 'var(--ds-background-canvas)',
  padding: 24,
  borderRadius: 12,
};
const row: React.CSSProperties = { display: 'flex', gap: 20, alignItems: 'flex-start', flexWrap: 'wrap' };
const caption: React.CSSProperties = {
  fontSize: 12,
  letterSpacing: '0.2px',
  color: 'var(--ds-text-tertiary)',
};
const line: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 16,
  fontSize: 15,
  color: 'var(--ds-text-default)',
};

export function Default() {
  return (
    <div style={{ ...canvas, width: 380 }}>
      <Card title="Operating account">
        <div style={caption}>Available balance</div>
        <Money cents={2843150} size="md" tone="default" />
        <div style={{ ...caption, marginTop: 12 }}>Northwind Riverside · ···· 4821</div>
      </Card>
    </div>
  );
}

export function Elevations() {
  return (
    <div style={{ ...canvas, ...row }}>
      <div style={{ width: 240 }}>
        <div style={{ ...caption, marginBottom: 8 }}>flat</div>
        <Card title="Rooms sold">
          <div style={{ fontSize: 19, color: 'var(--ds-text-title)' }}>104 of 128</div>
          <div style={caption}>Tonight · 81% occupancy</div>
        </Card>
      </div>
      <div style={{ width: 240 }}>
        <div style={{ ...caption, marginBottom: 8 }}>raised</div>
        <Card elevation="raised" title="ADR">
          <Money cents={31400} size="title" tone="default" />
          <div style={caption}>Average daily rate</div>
        </Card>
      </div>
      <div style={{ width: 240 }}>
        <div style={{ ...caption, marginBottom: 8 }}>highlighted</div>
        <Card elevation="highlighted" title="RevPAR">
          <Money cents={25500} size="title" tone="in" />
          <div style={caption}>Up 8% week over week</div>
        </Card>
      </div>
    </div>
  );
}

export function Padding() {
  return (
    <div style={{ ...canvas, ...row }}>
      <div style={{ width: 300 }}>
        <div style={{ ...caption, marginBottom: 8 }}>sm · 20px inset</div>
        <Card title="Arrivals today">
          <div style={line}>
            <span>Checked in</span>
            <span style={{ color: 'var(--ds-text-tertiary)' }}>18 of 31</span>
          </div>
        </Card>
      </div>
      <div style={{ width: 300 }}>
        <div style={{ ...caption, marginBottom: 8 }}>md · 24px inset</div>
        <Card padding="md" title="Departures today">
          <div style={line}>
            <span>Folios settled</span>
            <span style={{ color: 'var(--ds-text-tertiary)' }}>22 of 27</span>
          </div>
        </Card>
      </div>
    </div>
  );
}

export function FolioSummary() {
  return (
    <div style={{ ...canvas, width: 420 }}>
      <Card padding="md">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 17, color: 'var(--ds-text-title)' }}>Priya Raman</div>
            <div style={caption}>Room 412 · Deluxe king · 3 nights</div>
          </div>
          <Badge tone="success">In house</Badge>
        </div>
        <div style={{ margin: '16px 0' }}>
          <Divider />
        </div>
        <div style={{ ...line, marginBottom: 8 }}>
          <span>Room &amp; tax</span>
          <Money cents={102000} tone="default" />
        </div>
        <div style={{ ...line, marginBottom: 8 }}>
          <span>Restaurant</span>
          <Money cents={18450} tone="default" />
        </div>
        <div style={{ ...line, marginBottom: 12 }}>
          <span>Deposit</span>
          <Money cents={-25000} tone="out" />
        </div>
        <div style={line}>
          <span style={{ color: 'var(--ds-text-title)' }}>Balance due</span>
          <Money cents={95450} size="title" tone="default" />
        </div>
        <div style={{ marginTop: 16 }}>
          <Button variant="primary">Settle folio</Button>
        </div>
      </Card>
    </div>
  );
}
