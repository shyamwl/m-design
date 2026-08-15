import { Button, Dialog, Icon, Input, Money } from 'mercury-ds';

// The scrim is position:absolute, so every card gives it a positioned host to
// fill rather than letting it escape to the viewport.
const host: React.CSSProperties = {
  position: 'relative',
  minHeight: 380,
  borderRadius: 12,
  background: 'var(--ds-background-canvas)',
  overflow: 'hidden',
};

const row: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '8px 0',
};

const label: React.CSSProperties = { fontSize: 13, color: 'var(--ds-text-tertiary)' };

/** The destructive confirm: tertiary cancel, then the destructive action. */
export function CancelBooking() {
  return (
    <div style={host}>
      <Dialog
        open
        title="Cancel this booking?"
        footer={
          <>
            <Button variant="tertiary">Keep booking</Button>
            <Button variant="destructive">Cancel booking</Button>
          </>
        }
      >
        Priya Raman&rsquo;s three-night stay in 412 will be released and the $486.00 deposit
        refunded to the card ending 4821. The guest is emailed automatically.
      </Dialog>
    </div>
  );
}

/** A confirm with structured body content and a primary action. */
export function RefundFolio() {
  return (
    <div style={host}>
      <Dialog
        open
        title="Refund folio 20418"
        footer={
          <>
            <Button variant="tertiary">Back</Button>
            <Button variant="primary" iconLeading={<Icon name="arrow-down-left" />}>
              Send refund
            </Button>
          </>
        }
      >
        <div style={row}>
          <span style={label}>Guest</span>
          <span>Lena Vogt · Suite 901</span>
        </div>
        <div style={row}>
          <span style={label}>Refund to</span>
          <span>Visa •••• 4821</span>
        </div>
        <div style={row}>
          <span style={label}>Amount</span>
          <Money cents={-1875000} size="title" tone="out" />
        </div>
      </Dialog>
    </div>
  );
}

/** A form dialog — the body takes fields as readily as prose. */
export function AddRoomCharge() {
  return (
    <div style={host}>
      <Dialog
        open
        title="Post a charge"
        footer={
          <>
            <Button variant="tertiary">Discard</Button>
            <Button variant="primary">Post charge</Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Input label="Description" defaultValue="Minibar — room 412" />
          <Input label="Amount" defaultValue="42.00" hint="Posts to the in-house folio tonight." />
        </div>
      </Dialog>
    </div>
  );
}

/** Title and body only — an acknowledgement with a single primary action. */
export function OvernightAuditDone() {
  return (
    <div style={host}>
      <Dialog open title="Night audit complete" footer={<Button variant="primary">Done</Button>}>
        128 rooms rolled to 15 May. Three folios were held back for a manual rate check and are
        waiting in the exceptions queue.
      </Dialog>
    </div>
  );
}
