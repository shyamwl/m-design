import { Badge, Banner, Button, Icon } from 'mercury-ds';

/** Banners run full-bleed inside a content column — the padded canvas panel is that column. */
const panel: React.CSSProperties = { padding: 24, background: 'var(--ds-background-canvas)' };
const stack: React.CSSProperties = {
  ...panel,
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
};

const glyph: React.CSSProperties = {
  display: 'grid',
  placeItems: 'center',
  width: 32,
  height: 32,
  flex: 'none',
  borderRadius: 8,
  background: 'var(--ds-background-secondary)',
  color: 'var(--ds-icon-default)',
};

export function Inline() {
  return (
    <div style={panel}>
      <Banner
        title="Auto-assign rooms at check-in"
        icon={
          <span style={glyph}>
            <Icon name="sparkle" />
          </span>
        }
        actions={
          <>
            <Button variant="primary">Turn on</Button>
            <Button variant="secondary">Not now</Button>
          </>
        }
        onDismiss={() => {}}
      >
        Northwind Riverside can match arriving guests to a clean room the moment housekeeping
        releases it — front desk keeps the final say.
      </Banner>
    </div>
  );
}

export function Tones() {
  return (
    <div style={stack}>
      <Banner tone="highlight" title="Rate parity check ran overnight">
        14 room types matched across all channels. Two Deluxe king rates are still pending on
        Expedia.
      </Banner>
      <Banner tone="success" title="Night audit posted">
        Folios for 15 May closed at 3:02 AM. Room revenue and city ledger are balanced.
      </Banner>
      <Banner tone="warning" title="Occupancy above 95% for three nights">
        Consider closing the discount rate plans for 17–19 May before the group block picks up.
      </Banner>
      <Banner tone="error" title="Card authorisation declined">
        The card on folio NW-4821 was declined for $486.00. Ask the guest for another method at
        check-out.
      </Banner>
    </div>
  );
}

export function Composed() {
  return (
    <div style={stack}>
      <Banner
        tone="warning"
        title="6 rooms out of order"
        icon={
          <span style={glyph}>
            <Icon name="key" />
          </span>
        }
        actions={
          <>
            <Button variant="primary">Review rooms</Button>
            <Button variant="secondary">Notify engineering</Button>
          </>
        }
        onDismiss={() => {}}
      >
        Floors 4 and 9 are blocked for the sprinkler retrofit through 22 May.
      </Banner>
      <Banner tone="highlight">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <Badge tone="brand" variant="tag">
            New
          </Badge>
          Group blocks now roll up to a single folio at check-out.
        </span>
      </Banner>
    </div>
  );
}
