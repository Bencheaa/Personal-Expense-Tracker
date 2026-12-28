import { sanitizeTransactions } from '../utils/validation.js';
import { readJson, writeJson } from './storageService.js';

const BACKUP_APP_ID = 'punguta-cu-2-bani';
const BACKUP_VERSION = 1;
const LAST_BACKUP_STORAGE_KEY = 'punguta_last_backup';
export const MAX_BACKUP_FILE_BYTES = 5 * 1024 * 1024;

function getLocalDateStamp(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function downloadBackup(transactions) {
  const exportedAt = new Date();
  const backup = {
    app: BACKUP_APP_ID,
    version: BACKUP_VERSION,
    exportedAt: exportedAt.toISOString(),
    transactions,
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `punguta-backup-${getLocalDateStamp(exportedAt)}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);

  writeJson(LAST_BACKUP_STORAGE_KEY, exportedAt.toISOString());
  return exportedAt.toISOString();
}

export function getLastBackupDate() {
  const result = readJson(LAST_BACKUP_STORAGE_KEY);
  return typeof result.value === 'string' ? result.value : null;
}

export function parseBackup(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('This file is not a valid backup. Choose a .json file downloaded from this app.');
  }

  const list = Array.isArray(data) ? data : data?.transactions;
  if (!Array.isArray(list)) {
    throw new Error("This file doesn't look like a Punguta cu 2 bani backup.");
  }

  const { transactions, skipped } = sanitizeTransactions(list);
  if (list.length > 0 && transactions.length === 0) {
    throw new Error('None of the transactions in this file could be read.');
  }

  return { transactions, skipped };
}
