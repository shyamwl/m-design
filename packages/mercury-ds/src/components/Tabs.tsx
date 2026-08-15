import { cx } from '../lib/cx';

export interface TabItem {
  id: string;
  label: string;
}

export interface TabsProps {
  items: TabItem[];
  /** `id` of the active tab. */
  value: string;
  onChange?: (id: string) => void;
  className?: string;
}

/**
 * A 40px tab rail. The container carries the 1px inset rule; the active tab
 * overdraws it with a 2px accent indicator.
 *
 * @example
 * <Tabs value={tab} onChange={setTab} items={[
 *   { id: 'arrivals', label: 'Arrivals' },
 *   { id: 'inhouse', label: 'In house' },
 * ]} />
 */
export function Tabs({ items, value, onChange, className }: TabsProps) {
  return (
    <div className={cx('mds-tabs', className)} role="tablist">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={item.id === value}
          className={cx('mds-tabs__tab', item.id === value && 'mds-tabs__tab--active')}
          onClick={() => onChange?.(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
