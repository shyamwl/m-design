import { Icon, IconButton, Tooltip } from 'mercury-ds';

// Tooltip renders in place; the padding leaves room for the popover shadow to
// read against the canvas.
const host: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 10,
  padding: 20,
  width: 'fit-content',
};

const term: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  fontSize: 15,
  color: 'var(--ds-text-secondary)',
  borderBottom: '1px dashed var(--ds-border-default)',
  paddingBottom: 2,
};

/** The inverted surface explaining a rate code. */
export function RateCode() {
  return (
    <div style={host}>
      <Tooltip>AP14 — advance purchase, non-refundable, booked 14+ nights ahead.</Tooltip>
    </div>
  );
}

/** Long copy wraps at the 260px maximum width. */
export function Wrapping() {
  return (
    <div style={host}>
      <Tooltip>
        RevPAR is revenue per available room: room revenue divided by every sellable room, whether
        or not it was occupied that night.
      </Tooltip>
    </div>
  );
}

/** A short hint — the surface shrinks to its content. */
export function Short() {
  return (
    <div style={host}>
      <Tooltip>Not yet assigned</Tooltip>
    </div>
  );
}

/** Positioned above the control it describes — the app owns placement. */
export function OverAControl() {
  return (
    <div style={host}>
      <Tooltip>Hide balances for this session</Tooltip>
      <IconButton aria-label="Hide balances" shape="square">
        <Icon name="eye-off" />
      </IconButton>
    </div>
  );
}

/** Attached to an inline term in an occupancy report. */
export function OnAnInlineTerm() {
  return (
    <div style={host}>
      <Tooltip>Rooms out of order for maintenance are excluded from occupancy.</Tooltip>
      <span style={term}>
        Occupancy 82%
        <Icon name="sparkle" size={14} />
      </span>
    </div>
  );
}
