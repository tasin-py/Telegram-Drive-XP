import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { getCurrentWindow } from '@tauri-apps/api/window';
import { type } from '@tauri-apps/plugin-os';
import { useTheme } from '../../context/ThemeContext';
import { XP_THEME_ID } from '../../theme/presets';

/** The XP frame is drawn on Windows and Linux; macOS keeps its native title bar. */
function framedDesktop(): boolean {
    try {
        const os = type();
        return os === 'windows' || os === 'linux';
    } catch {
        return false; // browser preview / tests: no native window to control
    }
}

const FRAMED = framedDesktop();

/**
 * Classic Windows XP title bar: 16px icon + title in the corner, blue
 * minimize / maximize / close caption buttons. Active only with the XP theme;
 * with any other theme the OS frame comes back.
 */
export function XpTitleBar({ title = 'Telegram Drive XP' }: { title?: string }) {
    const { activeCustomThemeId } = useTheme();
    const active = FRAMED && activeCustomThemeId === XP_THEME_ID;
    const [maximized, setMaximized] = useState(false);

    useEffect(() => {
        if (!FRAMED) return;
        const win = getCurrentWindow();
        void win.setDecorations(!active).catch(() => undefined);
        const root = document.documentElement;
        root.classList.toggle('xp-frame', active);
        if (!active) {
            root.classList.remove('xp-inactive', 'xp-maximized');
            return;
        }

        let disposed = false;
        const cleanups: Array<() => void> = [];
        const syncMaximized = () => void win.isMaximized().then(value => {
            if (disposed) return;
            setMaximized(value);
            root.classList.toggle('xp-maximized', value);
        }).catch(() => undefined);
        syncMaximized();
        void win.onResized(syncMaximized).then(off => disposed ? off() : cleanups.push(off));
        void win.onFocusChanged(({ payload: focused }) => {
            root.classList.toggle('xp-inactive', !focused);
        }).then(off => disposed ? off() : cleanups.push(off));

        return () => {
            disposed = true;
            cleanups.forEach(off => off());
            root.classList.remove('xp-frame', 'xp-inactive', 'xp-maximized');
        };
    }, [active]);

    if (!active) return null;
    const win = getCurrentWindow();

    return createPortal(
        <div className="xp-titlebar" data-tauri-drag-region role="banner">
            <img src="/logo.svg" alt="" data-tauri-drag-region />
            <span className="xp-title" data-tauri-drag-region>{title}</span>
            <button type="button" tabIndex={-1} className="xp-caption min" title="Minimize" aria-label="Minimize window" onClick={() => void win.minimize()}>
                <svg width="9" height="9" viewBox="0 0 9 9" aria-hidden="true"><rect x="1" y="6" width="7" height="2" fill="#fff" /></svg>
            </button>
            <button type="button" tabIndex={-1} className="xp-caption max" title={maximized ? 'Restore' : 'Maximize'} aria-label={maximized ? 'Restore window' : 'Maximize window'} onClick={() => void win.toggleMaximize()}>
                {maximized ? (
                    <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true" fill="none" stroke="#fff">
                        <path d="M3.5 1.5h6v6" /><path d="M3 1h7v2" strokeWidth="1" />
                        <rect x="1.5" y="4.5" width="6" height="5" /><rect x="1" y="4" width="7" height="2" fill="#fff" stroke="none" />
                    </svg>
                ) : (
                    <svg width="9" height="9" viewBox="0 0 9 9" aria-hidden="true">
                        <rect x="0.5" y="0.5" width="8" height="8" fill="none" stroke="#fff" />
                        <rect x="0" y="0" width="9" height="2" fill="#fff" />
                    </svg>
                )}
            </button>
            <button type="button" tabIndex={-1} className="xp-caption close" title="Close" aria-label="Close window" onClick={() => void win.close()}>
                <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true"><path d="M0.5 0.5l7 7M7.5 0.5l-7 7" stroke="#fff" strokeWidth="2" /></svg>
            </button>
        </div>,
        document.body,
    );
}
