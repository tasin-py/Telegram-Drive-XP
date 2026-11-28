import i18n from '../i18n';
import type { TelegramFile } from '../types';
import { formatBytes } from '../utils';

/**
 * Telegram Drive XP: a file over Telegram's 2 GB limit is uploaded as several
 * documents named `<name>.<index>of<count>.tdsplit-<group>` (see the Rust
 * `split_files` module). The list shows those parts as one file; download,
 * rename, move and delete act on every part in the backend.
 */
const PART_NAME = /^(.+)\.(\d{3})of(\d{3})\.tdsplit-([0-9a-f]{8})$/i;

export interface SplitPartName {
  original: string;
  index: number;
  count: number;
  group: string;
}

export function parseSplitPartName(name: string): SplitPartName | null {
  const match = PART_NAME.exec(name);
  if (!match) return null;
  const index = Number(match[2]);
  const count = Number(match[3]);
  if (index < 1 || count < 2 || index > count) return null;
  return { original: match[1], index, count, group: match[4].toLowerCase() };
}

export function splitPartName(original: string, part: SplitPartName): string {
  const pad = (value: number) => String(value).padStart(3, '0');
  return `${original}.${pad(part.index)}of${pad(part.count)}.tdsplit-${part.group}`;
}

function extension(name: string): string | undefined {
  const dot = name.lastIndexOf('.');
  return dot > 0 ? name.slice(dot + 1).toLowerCase() : undefined;
}

/** Collapse the parts of each split file into one entry, kept where its first part was. */
export function groupSplitFiles(files: TelegramFile[]): TelegramFile[] {
  const groups = new Map<string, { parts: Array<{ file: TelegramFile; part: SplitPartName }> }>();
  for (const file of files) {
    if (file.type === 'folder') continue;
    const part = parseSplitPartName(file.name);
    if (!part) continue;
    const key = `${file.folder_id ?? 'saved'}:${part.group}:${part.count}`;
    const group = groups.get(key) ?? { parts: [] };
    if (!group.parts.some(existing => existing.part.index === part.index)) group.parts.push({ file, part });
    groups.set(key, group);
  }
  if (groups.size === 0) return files;

  const combined = new Map<string, TelegramFile>();
  for (const [key, { parts }] of groups) {
    parts.sort((a, b) => a.part.index - b.part.index);
    const lead = parts[0];
    const { count, original } = lead.part;
    const size = parts.reduce((total, { file }) => total + file.size, 0);
    const missing = count - parts.length;
    const label = missing > 0
      ? i18n.t('split_files.incomplete_label', { missing, count })
      : i18n.t('split_files.parts_label', { count });
    combined.set(key, {
      ...lead.file,
      name: original,
      size,
      sizeStr: `${formatBytes(size)} · ${label}`,
      file_ext: extension(original) ?? lead.file.file_ext,
      mime_type: undefined,
      split_parts: count,
      split_missing: missing,
    });
  }

  const out: TelegramFile[] = [];
  const placed = new Set<string>();
  for (const file of files) {
    const part = file.type === 'folder' ? null : parseSplitPartName(file.name);
    if (!part) { out.push(file); continue; }
    const key = `${file.folder_id ?? 'saved'}:${part.group}:${part.count}`;
    if (placed.has(key)) continue;
    placed.add(key);
    const entry = combined.get(key);
    if (entry) out.push(entry);
  }
  return out;
}

export function isSplitFile(file: Pick<TelegramFile, 'split_parts'> | null | undefined): boolean {
  return !!file?.split_parts && file.split_parts > 1;
}
