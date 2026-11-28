import { useTheme } from '../../context/ThemeContext';
import { useTranslation } from 'react-i18next';
import { ThemeToggleIcon, themeToggleLabel } from './ThemeToggleIcon';

export function ThemeToggle() {
    const { nextToggleTheme, toggleTheme } = useTheme();
    useTranslation();
    const label = themeToggleLabel(nextToggleTheme);

    return (
        <button
            onClick={toggleTheme}
            className="quiet-control flex h-11 w-11 items-center justify-center text-app-text-secondary hover:text-app-accent"
            title={label}
            aria-label={label}
        >
            <ThemeToggleIcon next={nextToggleTheme} className="h-5 w-5" />
        </button>
    );
}
