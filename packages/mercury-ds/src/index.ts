// Mercury design system — public surface.
// Implements the measured specs in ../../04-components.md and the component
// contracts in ../../06-implementation-guide.md.

export { ThemeProvider, useTheme } from './theme';
export type { ThemeProviderProps, ThemePref, ResolvedTheme } from './theme';

export { Button } from './components/Button';
export type { ButtonProps, ButtonVariant, ButtonSize } from './components/Button';

export { IconButton } from './components/IconButton';
export type { IconButtonProps, IconButtonShape } from './components/IconButton';

export { Icon } from './components/Icon';
export type { IconProps, IconName } from './components/Icon';

export { Money } from './components/Money';
export type { MoneyProps, MoneySize, MoneyTone } from './components/Money';

export { Badge } from './components/Badge';
export type { BadgeProps, BadgeTone, BadgeVariant } from './components/Badge';

export { Avatar, AvatarStack } from './components/Avatar';
export type { AvatarProps, AvatarStackProps, AvatarSize, AvatarPalette } from './components/Avatar';

export { Card } from './components/Card';
export type { CardProps, CardElevation } from './components/Card';

export { Divider } from './components/Divider';
export type { DividerProps } from './components/Divider';

export { Input } from './components/Input';
export type { InputProps } from './components/Input';

export { Select } from './components/Select';
export type { SelectProps, SelectOption } from './components/Select';

export { Toggle } from './components/Toggle';
export type { ToggleProps } from './components/Toggle';

export { Checkbox } from './components/Checkbox';
export type { CheckboxProps } from './components/Checkbox';

export { Menu, MenuItem, MenuLabel, MenuSeparator } from './components/Menu';
export type { MenuProps, MenuItemProps } from './components/Menu';

export { Dialog } from './components/Dialog';
export type { DialogProps } from './components/Dialog';

export { Tooltip } from './components/Tooltip';
export type { TooltipProps } from './components/Tooltip';

export { Sidebar, SidebarGroup } from './components/Sidebar';
export type { SidebarProps, SidebarGroupProps } from './components/Sidebar';

export { SidebarItem } from './components/SidebarItem';
export type { SidebarItemProps } from './components/SidebarItem';

export { Header } from './components/Header';
export type { HeaderProps } from './components/Header';

export { Tabs } from './components/Tabs';
export type { TabsProps, TabItem } from './components/Tabs';

export { ProfileMenu } from './components/ProfileMenu';
export type { ProfileMenuProps } from './components/ProfileMenu';

export { DataTable } from './components/DataTable';
export type { DataTableProps, Column, TableDensity } from './components/DataTable';

export { EmptyState } from './components/EmptyState';
export type { EmptyStateProps } from './components/EmptyState';

export { BalanceChart } from './components/BalanceChart';
export type { BalanceChartProps, BalancePoint, ChartTone } from './components/BalanceChart';

export { AppShell } from './components/AppShell';
export type { AppShellProps } from './components/AppShell';

export { SettingsShell } from './components/SettingsShell';
export type { SettingsShellProps } from './components/SettingsShell';

export { SettingsRow } from './components/SettingsRow';
export type { SettingsRowProps } from './components/SettingsRow';

export { CommandFab } from './components/CommandFab';
export type { CommandFabProps } from './components/CommandFab';

export { Banner } from './components/Banner';
export type { BannerProps, BannerTone } from './components/Banner';

export { LoadingDots } from './components/LoadingDots';
export type { LoadingDotsProps } from './components/LoadingDots';
