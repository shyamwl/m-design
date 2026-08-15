import { Card, CommandFab, Icon, Money } from 'mercury-ds';

/**
 * `CommandFab` is `position: fixed`. A `transform` on the wrapper makes that
 * wrapper the containing block, so the 28px bottom-right offset is measured
 * from the preview frame instead of the browser viewport.
 */
const frame: React.CSSProperties = {
  position: 'relative',
  transform: 'translateZ(0)',
  height: 200,
  padding: 24,
  borderRadius: 12,
  background: 'var(--ds-background-canvas)',
  border: '1px solid var(--ds-border-default)',
  overflow: 'hidden',
};

const caption: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 480,
  letterSpacing: '0.2px',
  color: 'var(--ds-text-tertiary)',
};

export function Pinned() {
  return (
    <div style={frame}>
      <div style={caption}>CONTENT COLUMN</div>
      <div style={{ marginTop: 8, color: 'var(--ds-text-secondary)', maxWidth: 380 }}>
        The launcher rides above every screen — 56×56 on the floating surface, 20px radius,
        offset 28px from the bottom and right of the shell.
      </div>
      <CommandFab aria-label="Open command" onClick={() => {}} />
    </div>
  );
}

export function OverContent() {
  return (
    <div style={{ ...frame, height: 260 }}>
      <Card title="Tonight at Northwind Riverside">
        <div style={{ display: 'flex', gap: 32, marginTop: 4 }}>
          <div>
            <div style={caption}>ARRIVALS</div>
            <div style={{ fontSize: 19, color: 'var(--ds-text-title)' }}>34</div>
          </div>
          <div>
            <div style={caption}>OCCUPANCY</div>
            <div style={{ fontSize: 19, color: 'var(--ds-text-title)' }}>92%</div>
          </div>
          <div>
            <div style={caption}>ROOM REVENUE</div>
            <Money cents={2843150} size="title" tone="default" />
          </div>
        </div>
      </Card>
      <CommandFab aria-label="Open command" onClick={() => {}} />
    </div>
  );
}

export function CustomGlyph() {
  return (
    <div style={frame}>
      <div style={caption}>CUSTOM GLYPH</div>
      <div style={{ marginTop: 8, color: 'var(--ds-text-secondary)', maxWidth: 380 }}>
        Swap the sparkle for any 24px glyph — here the new-booking launcher used on the
        reservations screen.
      </div>
      <CommandFab aria-label="New booking" onClick={() => {}}>
        <Icon name="plus" size={24} />
      </CommandFab>
    </div>
  );
}
