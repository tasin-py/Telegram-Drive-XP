import { AppWindow, Moon, Sun } from 'lucide-react';
import i18n from '../../i18n';
import type { ToggleTarget } from '../../context/ThemeContext';

/** Icon for what the theme toggle switches to next. */
export function ThemeToggleIcon({ next, className }: { next: ToggleTarget; className?: string }) {
    if (next === 'xp') return <AppWindow className={className} aria-hidden="true" />;
    return next === 'light' ? <Sun className={className} aria-hidden="true" /> : <Moon className={className} aria-hidden="true" />;
}

/** Accessible label for the theme toggle. */
export function themeToggleLabel(next: ToggleTarget): string {
    if (next === 'xp') return 'Switch to Windows XP theme';
    return next === 'light' ? i18n.t('common.switch_light') : i18n.t('common.switch_dark');
}

/** Menu text for the theme toggle. */
export function themeToggleMenuText(next: ToggleTarget): string {
    if (next === 'xp') return 'Windows XP theme';
    return next === 'light' ? i18n.t('common.light_mode') : i18n.t('common.dark_mode');
}
