//! Telegram Drive XP: files larger than Telegram's 2 GB limit.
//!
//! A large file is uploaded as several Telegram documents ("parts") named
//! `<name>.<index>of<count>.tdsplit-<group>` with 1-based, zero-padded numbers,
//! for example `Movie.mkv.001of006.tdsplit-3fa2c9d1`. The interface shows the
//! parts as one file, and a download fetches every part and joins them back
//! into the original file before it is published to its destination.

use std::collections::HashMap;
use std::sync::Mutex;

/// Each part stays well under Telegram's 2,000,000,000-byte document limit.
pub const PART_BYTES: u64 = 1_900_000_000;
/// Files up to this size upload as one document, exactly as before.
pub const SPLIT_ABOVE_BYTES: u64 = crate::crypto::policy::TELEGRAM_MAX_FILE_SIZE;
const MARKER: &str = ".tdsplit-";
const MAX_PARTS: usize = 999;

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct PartName {
    pub original: String,
    pub group: String,
    pub index: usize,
    pub count: usize,
}

/// One byte range of the source file and the document name it uploads as.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct PartPlan {
    pub index: usize,
    pub count: usize,
    pub offset: u64,
    pub len: u64,
    pub name: String,
}

pub fn part_name(original: &str, group: &str, index: usize, count: usize) -> String {
    format!("{original}.{index:03}of{count:03}{MARKER}{group}")
}

/// Read a part's document name; `None` for every ordinary file.
pub fn parse_part_name(name: &str) -> Option<PartName> {
    let at = name.rfind(MARKER)?;
    let group = &name[at + MARKER.len()..];
    if group.len() != 8 || !group.bytes().all(|b| b.is_ascii_hexdigit()) {
        return None;
    }
    let head = &name[..at];
    let dot = head.rfind('.')?;
    let (original, numbers) = (&head[..dot], &head[dot + 1..]);
    let (index, count) = numbers.split_once("of")?;
    if index.len() != 3 || count.len() != 3 || original.is_empty() {
        return None;
    }
    let index: usize = index.parse().ok()?;
    let count: usize = count.parse().ok()?;
    if index == 0 || count < 2 || index > count {
        return None;
    }
    Some(PartName {
        original: original.to_string(),
        group: group.to_ascii_lowercase(),
        index,
        count,
    })
}

/// The group id of a split upload. It is the same for every attempt at the
/// same unchanged file in the same folder, so a retried upload's parts still
/// join with the parts an earlier attempt already published.
pub fn group_for(
    folder_id: Option<i64>,
    path: &std::path::Path,
    fingerprint: &crate::resumable_upload::SourceFingerprint,
) -> String {
    use sha2::{Digest, Sha256};
    let mut hash = Sha256::new();
    hash.update(format!(
        "{folder_id:?}|{}|{}|{:?}",
        path.to_string_lossy(),
        fingerprint.bytes,
        fingerprint.modified_ns
    ));
    hash.finalize()[..4]
        .iter()
        .map(|b| format!("{b:02x}"))
        .collect()
}

/// A part already published by an earlier attempt: same name and size in the
/// folder's cached listing.
pub fn published_part(files: &[crate::models::FileMetadata], part: &PartPlan) -> Option<i64> {
    files
        .iter()
        .find(|file| file.name == part.name && file.size == part.len)
        .map(|file| file.id)
}

/// A unique name for a download's temporary folder.
pub fn new_work_id() -> String {
    uuid::Uuid::new_v4().simple().to_string()[..12].to_string()
}

/// The parts a file of `size` bytes uploads as; one entry when it fits whole.
pub fn plan(file_name: &str, size: u64, group: &str) -> Result<Vec<PartPlan>, String> {
    if size <= SPLIT_ABOVE_BYTES {
        return Ok(vec![PartPlan {
            index: 1,
            count: 1,
            offset: 0,
            len: size,
            name: file_name.to_string(),
        }]);
    }
    let count = size.div_ceil(PART_BYTES) as usize;
    if count > MAX_PARTS {
        return Err("[FILE_TOO_BIG] This file is too large to split into Telegram parts".into());
    }
    Ok((0..count)
        .map(|i| {
            let offset = i as u64 * PART_BYTES;
            PartPlan {
                index: i + 1,
                count,
                offset,
                len: PART_BYTES.min(size - offset),
                name: part_name(file_name, group, i + 1, count),
            }
        })
        .collect())
}

/// One stored part of a split file: Telegram message id and byte size.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct StoredPart {
    pub message_id: i32,
    pub size: u64,
}

/// Every part of the split file that `first` belongs to, in order, taken from
/// the folder's cached listing. Errors when a part is missing.
pub fn sibling_parts(
    files: &[crate::models::FileMetadata],
    first: &PartName,
) -> Result<Vec<StoredPart>, String> {
    let mut found: HashMap<usize, StoredPart> = HashMap::new();
    for file in files {
        if let Some(part) = parse_part_name(&file.name) {
            if part.group == first.group && part.count == first.count {
                let id = i32::try_from(file.id).map_err(|_| "Invalid part message id")?;
                found.entry(part.index).or_insert(StoredPart {
                    message_id: id,
                    size: file.size,
                });
            }
        }
    }
    (1..=first.count)
        .map(|index| {
            found.get(&index).copied().ok_or_else(|| {
                format!(
                    "[SPLIT_INCOMPLETE] Part {index} of {} of \"{}\" is missing. Refresh the folder; if it is still missing, upload the file again.",
                    first.count, first.original
                )
            })
        })
        .collect()
}

/// Progress of one part is reported under `<transfer>#part:<offset>:<total>`
/// so the queue can show the whole file's progress.
pub fn part_transfer_id(transfer_id: &str, offset: u64, total: u64) -> String {
    format!("{transfer_id}#part:{offset}:{total}")
}

/// Undo [`part_transfer_id`]: the whole transfer's id, the bytes done before
/// this part and the whole file's size.
pub fn whole_transfer(id: &str) -> Option<(&str, u64, u64)> {
    let (base, rest) = id.split_once("#part:")?;
    let (offset, total) = rest.split_once(':')?;
    Some((base, offset.parse().ok()?, total.parse().ok()?))
}

static ACTIVE_PART: Mutex<Option<HashMap<String, String>>> = Mutex::new(None);

/// Remember which part transfer is running for a whole transfer, so that
/// cancelling or pausing the whole transfer also stops the running part.
pub fn set_active_part(whole: &str, part: Option<String>) {
    let mut guard = ACTIVE_PART.lock().unwrap_or_else(|e| e.into_inner());
    let map = guard.get_or_insert_with(HashMap::new);
    match part {
        Some(part) => {
            map.insert(whole.to_string(), part);
        }
        None => {
            map.remove(whole);
        }
    }
}

pub fn active_part(whole: &str) -> Option<String> {
    ACTIVE_PART
        .lock()
        .unwrap_or_else(|e| e.into_inner())
        .as_ref()
        .and_then(|map| map.get(whole).cloned())
}
