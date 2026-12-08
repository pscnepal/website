import type { LocalPdfSessionEntry } from '../types/pdf';
import {
  createBookIdFromLocalFile,
  deriveTitleFromSource,
} from '../utils/urlHelpers';

export type { LocalPdfSessionEntry };

const localFileRegistry = new Map<string, LocalPdfSessionEntry>();

export function containsPdfHeader(bytes: Uint8Array): boolean {
  const limit = Math.min(bytes.byteLength, 1024);
  if (limit < 5) return false;
  const header = new TextDecoder('ascii').decode(bytes.subarray(0, limit));
  return header.includes('%PDF-');
}

/**
 * Registers a user-uploaded PDF File in session memory using an Object URL.
 */
export function registerLocalPdfFile(file: File): LocalPdfSessionEntry {
  const id = createBookIdFromLocalFile(file.name, file.size);
  const existing = localFileRegistry.get(id);
  if (existing) {
    URL.revokeObjectURL(existing.objectUrl);
  }

  const objectUrl = URL.createObjectURL(file);
  const entry: LocalPdfSessionEntry = {
    id,
    objectUrl,
    fileName: file.name,
    fileSize: file.size,
    title: deriveTitleFromSource(file.name),
  };

  localFileRegistry.set(id, entry);
  return entry;
}

export function getLocalPdfSessionEntry(
  id: string
): LocalPdfSessionEntry | undefined {
  return localFileRegistry.get(id);
}

export async function restoreLocalPdfFromIndexedDB(
  id: string
): Promise<LocalPdfSessionEntry | null> {
  return localFileRegistry.get(id) ?? null;
}

export function revokeAllLocalPdfFiles(): void {
  for (const entry of localFileRegistry.values()) {
    URL.revokeObjectURL(entry.objectUrl);
  }
  localFileRegistry.clear();
}

export async function cachePdfFromUrl(
  _url: string,
  _meta?: { id?: string; title?: string }
): Promise<{ id: string; fileSize: number } | null> {
  return null;
}

export async function cacheStudyPackPdfs(
  _items: Array<{ id: string; title: string; pdfUrl: string }>
): Promise<{ cached: number; skipped: number; failed: number }> {
  return { cached: 0, skipped: 0, failed: 0 };
}

export async function getOfflinePdfBytes(
  _urlOrId: string,
  _explicitId?: string
): Promise<Uint8Array | null> {
  return null;
}
