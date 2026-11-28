<div align="center">

<img src="Docs/assets/logo.svg" alt="Telegram Drive XP logo" width="92">

# Telegram Drive XP

### The Telegram Drive file workspace, dressed as classic Windows XP

Telegram Drive XP is a Telegram cloud-storage drive for Windows, Linux and macOS with a classic Windows XP interface: blue title bar, beige window face, Tahoma text, an Explorer-style task pane and a status bar. Same features, same Telegram storage, new (old) look.

[![Stars](https://img.shields.io/github/stars/tasin-py/Telegram-Drive-XP?style=flat)](https://github.com/tasin-py/Telegram-Drive-XP/stargazers)
[![Forks](https://img.shields.io/github/forks/tasin-py/Telegram-Drive-XP?style=flat)](https://github.com/tasin-py/Telegram-Drive-XP/network/members)
[![Issues](https://img.shields.io/github/issues/tasin-py/Telegram-Drive-XP?style=flat)](https://github.com/tasin-py/Telegram-Drive-XP/issues)
[![Last commit](https://img.shields.io/github/last-commit/tasin-py/Telegram-Drive-XP?style=flat)](https://github.com/tasin-py/Telegram-Drive-XP/commits)
[![Platform](https://img.shields.io/badge/XP%20look-Windows%20%7C%20Linux%20%7C%20macOS-0A5BD8)](#windows-xp-edition)
[![Built with Tauri](https://img.shields.io/badge/built%20with-Tauri%20%2B%20React-24C8DB)](https://tauri.app)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-tasinpy-FFDD00)](https://www.supportkori.com/tasinpy)

[Windows XP edition](#windows-xp-edition) · [Screenshots](#screenshots) · [Build from source](#build-from-source)

</div>

![Telegram Drive XP dashboard](Docs/assets/xp/xp-dashboard-list.png)

Telegram Drive turns Telegram's familiar file storage into a focused, desktop-style workspace. The app connects directly to Telegram with credentials you provide; it does not run a separate file-storage or relay service. Every feature is free, and there are **no ads**.

> [!IMPORTANT]
> Telegram Drive XP is an independent project and is not affiliated with Telegram FZ-LLC. Files remain subject to Telegram's account, service, and per-file limits. Telegram Drive should not be treated as literally unlimited storage or as the only backup of important data.

## Windows XP edition

- **XP window frame on Windows and Linux.** The app draws its own XP title bar: 16 px icon and title in the corner, blue minimize and maximize buttons, red close button. The title bar turns pale blue when the window is inactive. macOS keeps its native title bar with the XP look inside the window.
- **Classic XP surfaces.** Beige `#ECE9D8` window face, Tahoma 11 text, flat XP push buttons, white text boxes with blue-grey borders, group boxes in Settings and check boxes with a green tick.
- **Explorer layout.** The sidebar is a blue task pane, the toolbar sits on the window face, the file view is white, and a status bar shows the object count, the current folder, sync activity (with the green XP busy bar) and the Telegram connection.
- **Flat 2D.** No gradients, no blur, no glossy bevels, and no decorative animation, which also keeps rendering light.
- **XP is the default theme on desktop.** The original modern look and every other theme are still available in **Settings → Themes**. Choosing another theme brings back the operating system's window frame.
- **No ads, no sponsor content and no paid license.** Every feature is free.
- **Files over 2 GB.** Telegram limits one file to 2 GB. Telegram Drive XP splits a bigger file into parts of about 1.9 GB on upload, shows it as one file (for example `Movie.mkv — 4.19 GB · 3 parts`), and joins the parts back into the original file when you download it. Rename, move and delete act on all parts together. See [Large files](#large-files-over-2-gb).

### Credits

Made by **Tasin** · [github.com/tasin-py](https://github.com/tasin-py)

### Buy Me a Coffee

If Telegram Drive XP helps you, you can [buy me a coffee](https://www.supportkori.com/tasinpy). The **Buy Me a Coffee** button in **Settings → About** shows the same link as a QR code.

## Contents

- [Windows XP edition](#windows-xp-edition)
- [Download and install](#download-and-install)
- [First-time setup](#first-time-setup)
- [Features](#features)
- [Screenshots](#screenshots)
- [Large files (over 2 GB)](#large-files-over-2-gb)
- [Folder Sync](#folder-sync-desktop)
- [Encryption](#optional-client-side-encryption-beta-format-frozen)
- [Privacy and security](#privacy-and-security)
- [Documentation](#documentation)
- [Build from source](#build-from-source)

## At a glance

| | |
| --- | --- |
| **Platforms** | Windows, macOS Intel, macOS Apple Silicon and Linux |
| **Storage model** | Saved Messages is the home location; Telegram channels can be presented as folders |
| **Transfers** | Files, folders, drag and drop, remote URLs, durable queues, background operation, and retry controls |
| **Media** | Image preview, PDF viewing, audio playback, video streaming, thumbnails, and archive tools |
| **Desktop integrations** | Folder Sync, local REST API, WebDAV, local share links, tray controls, and native notifications |
| **Privacy** | Local configuration and caches, opt-in crash reporting, loopback-only local servers, and no separate file relay |
| **Languages** | 24 selectable locales plus automatic system-language selection |
| **Price** | Free, with no ads |

## Download and install

Telegram Drive XP installers will be published on this fork's [Releases page](https://github.com/tasin-py/Telegram-Drive-XP/releases) (Windows installer, macOS DMG, Linux AppImage / deb / rpm). Until the first XP release is out, [build it from source](#build-from-source).

Download installers only from this repository's GitHub Releases page. See the [Linux packaging and rendering guide](Docs/LINUX_PACKAGING.md) for Arch installation, updater ownership, diagnostics, and AppImage safe mode.

## First-time setup

Telegram requires third-party clients to use an application API ID and API hash. Telegram Drive does not provide shared credentials.

1. Sign in at [my.telegram.org](https://my.telegram.org) and open **API development tools**.
2. Create a Telegram application and copy its `api_id` and `api_hash`.
3. Install and open Telegram Drive, then enter those credentials locally.
4. Sign in with your phone number and the code from Telegram. On desktop, you can also scan a QR code. Enter your Telegram cloud password if prompted.
5. Open **Saved Messages** or select/create Telegram channels to use as folders.

> [!WARNING]
> Treat the API hash, Telegram login codes, session data, encryption credentials, REST keys, and WebDAV links as secrets. Do not paste them into issues, logs, screenshots, or support messages.

## How it works

Telegram Drive uses Telegram's MTProto API for authentication and file operations:

- **Saved Messages** appears as the main personal storage location.
- Telegram **channels** created or selected by the app can appear as folders.
- Transfers move directly between the application and Telegram.
- Desktop metadata, settings, queues, sync state, thumbnails, and preview caches stay on the local device.
- Standard uploads are stored in Telegram in their normal form. Optional TDENC2 uploads are encrypted locally before transfer.

The application caps a Telegram object at exactly **2,000,000,000 bytes**. Encrypted files need additional envelope space, so their maximum original plaintext size is slightly lower.

## Features

### File management and organization

- Grid and list views with virtualized rendering for large folders.
- Adjustable file-card sizing from **50% to 200%**.
- Filename search, persistent sorting, multi-select, range selection, and bulk actions.
- Upload, download, rename, copy, move, and delete workflows where Telegram permits them.
- Drag-and-drop uploads and internal drag-and-drop organization.
- Folder creation, rename, deletion, visibility controls, and custom local folder groups.
- Whole-folder uploads with optional ZIP creation before transfer.
- Remote URL uploads with progress, cancellation, retries, redirects, bounded size checks, and resumable ranges when supported by the source server.
- Duplicate-file, empty-folder, media-metadata, and storage-insight tools through the local REST API.

### Reliable transfers and desktop operation

- Durable desktop upload and download queues that recover across window and application restarts.
- Independent upload/download concurrency controls, bandwidth controls, pause, resume, retry, cancel, cooldown, network-waiting, and vault-unlock states.
- In desktop Preferences, enable **Strict upload order** to publish queued uploads one at a time in their original order. During a network interruption or Telegram cooldown, later uploads wait. Resume or retry the first blocked upload, or cancel or remove it to let the next one proceed. Downloads have their own concurrency limit. Existing uploads already in flight finish before the ordered queue starts.
- Background operation from the system tray while transfers are active.
- Native transfer notifications for completion, failure, pause, and attention-required states, with per-category controls.
- Suspend, resume, network-recovery, and Telegram flood-wait handling.
- Verified downloads written through private temporary files and atomically published to their destination.
- A versioned local desktop file inventory so previously scanned folders appear while Telegram reconciliation continues.

### Viewing, playback, and archives

- Lazy-loaded thumbnails and bounded memory/disk preview caches.
- Desktop HEIC/HEIF still images use bounded JPEG display renditions in previews, gallery/slideshow and offline viewing. macOS tries `/usr/bin/sips` first; other desktops need user-installed FFmpeg 8.1 or newer. External opening and downloads keep the original. See [HEIC preview limits](Docs/HEIC_PREVIEW.md).
- A desktop image viewer with zoom, pan, fit-to-window, actual-size, wheel, double-click, and keyboard navigation controls.
- Built-in PDF viewer and audio player.
- Video playback with seeking, HLS/fMP4 streaming, remuxing/transcoding fallbacks, and cache recovery for supported plaintext media.
- Desktop MP4/M4V/MOV uploads in Media mode attach a locally generated JPEG preview and video dimensions/duration. Windows uses its native media decoder first; macOS/Linux need FFmpeg. If decoding is unavailable, choose File mode. Original video bytes are preserved; immediate streaming requires early MP4 metadata.
- Native Android playback with system media controls, resume, subtitle/audio-track selection, playback speed, and Picture-in-Picture where supported.
- ZIP, RAR, and 7z archive browsing and extraction, including extraction back into Telegram Drive where the platform supports it.
- Offline preview-cache controls for recently viewed standard files.
- Recorded plain previews, thumbnails and ready offline copies from 3.9.x retain external opening after an update. The first open verifies and registers each private cache file; arbitrary files and edited copies remain refused.

Some media depends on operating-system codec support or FFmpeg. Supported protected audio, video, and PDF content can use authenticated local byte-range streaming while the vault is unlocked, without publishing a persistent plaintext copy. See [encrypted-file limitations](#current-encrypted-file-limitations).

### Sharing and local integrations

- Password-protected local download links with optional expiration, listing, and revocation.
- Native Telegram message links for files in public channels.
- An opt-in desktop REST API for programmatic file, folder, bulk, storage, thumbnail, and media operations.
- Opt-in desktop WebDAV access for mounting Telegram Drive in compatible file managers.
- Optional, passphrase-encrypted settings backup through the user's own Telegram Saved Messages. Credentials, API/WebDAV keys, proxy details, and file data are excluded.

> [!NOTE]
> REST, WebDAV, and Telegram Drive share links are served by the running desktop application. They are not hosted public internet links. Keep the app open, do not forward its local ports, and protect every generated password, key, and capability URL.

### Personalization, language, and network controls

- System, light, dark, and default appearance preferences.
- Built-in theme presets and a custom-theme editor.
- Reduced-motion and interface-performance preferences.
- 24 selectable production locales with locale-aware dates, numbers, file sizes, and transfer rates.
- Right-to-left document direction and bidirectional-text protections for Arabic, Persian, and Urdu.
- SOCKS5 and HTTP/HTTPS proxy routing with proxy credentials stored in the operating system's secure credential manager.
- Configurable VPN-oriented timeouts, retries, keep-alive behavior, polling, bandwidth, transfer chunk size, and archive limits.
- Signed desktop updates on supported self-updating packages; pacman-managed Arch installs open the verified release for package-manager updates.
- Android share-sheet intake, foreground transfers, and native downloaded-file publication.

## Screenshots

Windows XP edition on the desktop. These were captured from the real app with sample files.

| Files in a folder (list view) | Grid view |
| --- | --- |
| ![Telegram Drive XP list view with task pane and status bar](Docs/assets/xp/xp-dashboard-list.png) | ![Telegram Drive XP grid view](Docs/assets/xp/xp-dashboard-grid.png) |

| Settings | About, credits and Buy Me a Coffee |
| --- | --- |
| ![Telegram Drive XP settings with XP group boxes](Docs/assets/xp/xp-settings.png) | ![Telegram Drive XP About page with Check for Updates and Buy Me a Coffee](Docs/assets/xp/xp-about.png) |

Telegram Drive XP is published for desktop (Windows, Linux and macOS).

## Large files (over 2 GB)

Telegram accepts files up to 2 GB. On desktop, Telegram Drive XP handles bigger files for you:

- **Upload:** a file over 2 GB is uploaded as numbered parts of about 1.9 GB each, with one progress bar for the whole file. If an upload is interrupted, a retry skips the parts that are already in Telegram.
- **In the file list:** the parts appear as one file with its total size and number of parts. A file with a missing part (for example an unfinished upload) says how many parts are missing.
- **Download:** every part is downloaded and joined into the original file before it is saved to your folder. Pause and cancel work on the whole file.
- **Rename, move and delete** act on all parts together.

Limits:

- A split file can't be previewed or played directly; download it to open it.
- A split file can't be shared as one link.
- Protected (encrypted) uploads are still limited to 2 GB. Upload a bigger file without protection to have it split.
- In the Telegram app itself (for example on iPhone) the parts appear as separate files named like `Movie.mkv.001of003.tdsplit-3fa2c9d1` and can't be joined there.

## Folder Sync (desktop)

Folder Sync is an opt-in, bidirectional mapping between a local directory and one Telegram channel on Windows, macOS, or Linux. It compares three states—the current local tree, the current remote tree, and the last successfully synced tree—before changing either side.

Safety behavior includes:

- Explicit conflicts instead of silent overwrites when local and remote versions both change.
- **Keep Local**, **Keep Remote**, and **Keep Both** conflict choices.
- A greater-than-50% mass-deletion guard.
- Atomic temporary-file downloads and exact transfer-size checks.
- Protection against nested mappings, duplicate remote paths, reserved temporary names, incomplete remote scans, and platform-incompatible filenames.
- Vault-aware queue pauses for encrypted mappings.
- A 50,000 file-bearing-message safety ceiling per mapped channel.

Folder Sync is disabled until enabled in **Settings → Folder Sync**. Read the [Folder Sync guide](SYNC_GUIDE.md) before mapping an important directory, and keep a separate tested backup.

## Optional client-side encryption (beta, format frozen)

See the [frozen format specification](Docs/TDENC2_FORMAT.md) and [recovery drill](Docs/ENCRYPTION_RECOVERY_DRILL.md).

Telegram Drive includes opt-in encrypted transfers using the versioned **TDENC2** envelope. Standard uploads remain the default. Encryption can be selected as a default for future uploads or chosen for an individual upload.

| Mode | Protection | Required to unlock |
| --- | --- | --- |
| **Standard** | Existing plaintext Telegram upload | Nothing |
| **Vault** | Encrypts with a key held in the local encrypted vault | Unlocked vault |
| **File passphrase** | Adds a passphrase slot to the individual file | File passphrase |
| **Vault + file passphrase** | Adds both vault and per-file passphrase access | Any supported valid slot |

The implementation provides streaming XChaCha20-Poly1305 encryption before upload, authenticated streaming downloads, optional protection of the original filename and MIME type, vault auto-lock controls, recovery-bundle export/import, per-file state badges, and encryption-aware transfer queues.

> [!CAUTION]
> **Telegram Drive cannot recover, reset, or reconstruct a lost vault passphrase, file passphrase, encryption key, or unusable recovery bundle.** Protect and test your recovery material and keep an independent backup of important files. Lost credentials or damaged recovery material can make encrypted data permanently unrecoverable.

The encryption design and implementation have **not received an independent security audit**. Use isolated test data first. This frozen-format beta is not a substitute for a tested backup strategy.

### Current encrypted-file limitations

The following operations fail closed for encrypted objects while retaining their normal behavior for standard files:

- In-app encrypted image and archive previews.
- Encrypted thumbnails, HLS/fMP4 remuxing, and transcoding.
- Local plaintext share links and REST/local-server plaintext access.
- WebDAV read, overwrite, rename, move, copy, and delete operations.
- Remote rename of encrypted Telegram media.
- Plaintext-to-encrypted migration, decrypt-in-place migration, rekey/slot-management UI, and full format migration.

TDENC2-protected audio, video, and PDF content can stream in supported in-app viewers while the vault is unlocked. The session-scoped credential is revoked when the vault locks, and the app does not publish a persistent plaintext copy. Download and authenticate other encrypted files before opening them in another application.

## Privacy and security

- The Telegram API ID and application state are stored locally. The API hash is kept separately in the desktop operating-system credential manager or Android Keystore; legacy plaintext values are removed only after secure migration succeeds.
- Telegram session data, settings, transfer state, sync metadata, encryption registry data, and vault material are stored locally in the application's data directories.
- Standard uploads send ordinary file content to Telegram. TDENC2 uploads send ciphertext, although Telegram can still observe transport/account metadata such as ciphertext size, time, account, and destination channel.
- The project does not operate a separate file-relay service.
- Crash reporting is disabled by default and requires explicit consent. Reports exclude file names, paths, contents, messages, Telegram identifiers, credentials, phone numbers, and user-entered values.
- The REST API and WebDAV server are disabled by default and bind only to `127.0.0.1`.
- The REST API stores only a hash of its generated key; the plaintext key is shown once.
- WebDAV capability links are shown once and can be revoked by regeneration.
- Proxy credentials use the operating system's secure credential manager.
- There are no ads, sponsor frames or payment services in the app.

Read the complete [Privacy Policy](PRIVACY.md), [WebDAV guide](WEBDAV_GUIDE.md), and [REST API reference](REST_API_Documentation.md).

## Languages

Telegram Drive supports a **System** language preference and these 24 selectable locales:

| | | | |
| --- | --- | --- | --- |
| English | Spanish | Russian | Ukrainian |
| Polish | Persian | Urdu | Malay |
| Simplified Chinese | Traditional Chinese | French | Italian |
| Arabic | Brazilian Portuguese | German | Hindi |
| Bengali (Bangladesh) | Indonesian | Filipino (Philippines) | Turkish |
| Thai (Thailand) | Japanese | Korean | Vietnamese |

Locale selection and formatting are production-supported. Authentication, encryption and visible data arrays use canonical translations, and the eleven large locales have zero copied-English findings. Mobile follow-up changes remain local under the owner’s pre-commit hook. Noncritical English copy and full native-language, legal-copy, RTL, long-string, CJK and device review remain outstanding; see [the measured locale review](Docs/LOCALIZATION_BUDGET_REVIEW.md).

## Local REST API and WebDAV

Both integrations are desktop-only, disabled by default, and loopback-only.

| Integration | Default address | Authentication | Access |
| --- | --- | --- | --- |
| **REST API** | `http://127.0.0.1:8550/api/v1` | `X-API-Key` header | File/folder operations, bulk actions, storage data, thumbnails, and media metadata |
| **WebDAV** | `http://127.0.0.1:8551/dav/<private-token>/` | One-time capability URL | Read-only by default; writes require explicit opt-in |

Do not expose these ports to a LAN or the internet. See the [REST API endpoint reference](REST_API_Documentation.md) and [WebDAV guide](WEBDAV_GUIDE.md) for setup, security behavior, examples, and limitations.

## Documentation

### User documentation

| Document | Purpose |
| --- | --- |
| [Changelog](CHANGELOG.md) | Release notes, compatibility information, and upgrade history |
| [Privacy Policy](PRIVACY.md) | Local data, Telegram data flow, crash reporting and sharing |
| [Incident and release recovery](Docs/INCIDENT_AND_RELEASE_RECOVERY.md) | Operational owners, containment, safe recovery and evidence for resuming release |
| [Portable organization backup design](Docs/WORKSPACE_PORTABILITY.md) | Proposed encrypted format, merge preview and backward-compatible restore acceptance |
| [Security Policy](SECURITY.md) | Private vulnerability reporting, redaction guidance, and responsible testing boundaries |
| [Folder Sync guide](SYNC_GUIDE.md) | Sync safety model, limits, conflict resolution, and integration behavior |
| [WebDAV guide](WEBDAV_GUIDE.md) | Setup instructions for macOS, Windows, and Linux clients |
| [REST API reference](REST_API_Documentation.md) | Authentication, endpoints, request examples, and error responses |
| [Linux packaging guide](Docs/LINUX_PACKAGING.md) | Linux formats, Arch installation, rendering safe mode, diagnostics, and release safeguards |
| [Linux/Arch implementation plan](Docs/LINUX_ARCH_IMPLEMENTATION_PLAN.md) | Design decisions, compatibility rules, release gates, acceptance matrix, and rollback |

### Maintainer and release documentation

| Document | Purpose |
| --- | --- |
| [Android and Google TV release runbook](Docs/ANDROID_SIDELOAD_RELEASE.md) | Signing, packaging, acceptance, and sideload-release checks |
| [Desktop code signing](Docs/CODE_SIGNING.md) | macOS notarization and Windows Authenticode settings, and first-signed-release acceptance |

## Build from source

### Prerequisites

- **Node.js:** CI uses Node 22. For the complete toolchain use Node 22.20+ on the 22.x line or 24.12+ on the 24.x line. The locked PDF renderer requires at least 22.13, and the optional Linux x64 archive dependency has the higher minimum on each line.
- **Rust:** the latest stable toolchain installed with [rustup](https://rustup.rs/).
- **Telegram API credentials:** an `api_id` and `api_hash` created at [my.telegram.org](https://my.telegram.org).
- **Tauri system dependencies:** follow the official [Tauri 2 prerequisites](https://v2.tauri.app/start/prerequisites/) for your platform.

Common requirements:

- **macOS:** Xcode Command Line Tools (`xcode-select --install`).
- **Windows:** Visual Studio Build Tools with **Desktop development with C++** and the Microsoft Edge WebView2 Runtime.
- **Ubuntu/Debian:**

  ```bash
  sudo apt-get update
  sudo apt-get install -y libwebkit2gtk-4.1-dev build-essential curl wget file \
    libssl-dev libdbus-1-dev libgtk-3-dev libayatana-appindicator3-dev \
    librsvg2-dev libfuse2
  ```

### Install and run

```bash
git clone https://github.com/tasin-py/Telegram-Drive-XP.git
cd Telegram-Drive-XP/app
npm ci
npm run tauri dev
```

The first run downloads and compiles the Rust dependency graph and may take several minutes. Later builds reuse Cargo's compilation cache.

Create release bundles with:

```bash
cd app
npm run tauri build
```

On Windows, the build scripts download and validate Microsoft's signed Visual C++ Redistributable before creating the NSIS installer.

### Validation

Behavioral tests are end-to-end journeys; there are no unit suites. Run the relevant checks from `app/` before submitting changes:

```bash
npm run build:verify
npm test
npm run i18n:check
cd src-tauri
cargo fmt --all -- --check
cargo clippy --locked --features native-e2e --lib --all-targets -- -D warnings
cargo test --locked --features native-e2e --test native_e2e
```

`node scripts/run-e2e.cjs` from the repository root runs every host suite. See [TESTING.md](TESTING.md) for what each suite covers and what still needs installed-app or device acceptance.

The application is built with Tauri 2, Rust, React 19, TypeScript, Tailwind CSS 4, TanStack Query/Virtual, SQLite, Tokio, Actix Web, Grammers, PDF.js, HLS.js, and MP4Box.

## Support and community

- Report reproducible, non-sensitive problems through [GitHub Issues](https://github.com/tasin-py/Telegram-Drive-XP/issues).
- Never include Telegram credentials, session data, encryption keys, private filenames, or file contents in a public report.
- For a sensitive security report, follow the private-disclosure guidance in the [Security Policy](SECURITY.md).

---

<div align="center">

Telegram Drive XP is not affiliated with Telegram FZ-LLC. Use the application responsibly and in accordance with Telegram's terms and applicable law.

</div>

### TV field navigation

With TV directional navigation, arrows edit a focused native field. After finishing an edit (or closing a native select picker), press Escape to return that field to directional navigation; the next arrow moves focus to another control. Enter resumes editing. A second Escape while already in navigation mode keeps the normal dialog-close behavior. Browser Escape is verified; physical Google TV Back event delivery and remote acceptance remain unrun.
