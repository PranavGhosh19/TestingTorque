'use client';

import { doc, getDoc, setDoc } from 'firebase/firestore';
import { getDownloadURL, ref, uploadString } from 'firebase/storage';
import { db, storage } from './firebase';
import { resolveEffectiveOwnerId } from './firebaseService';
import { DocumentCategory, VehicleDocument } from './types';

const IDB_NAME = 'torque_documents_db';
const IDB_STORE = 'owner_documents';
const IDB_VERSION = 1;
const MAX_FIRESTORE_INLINE_URL_CHARS = 240_000;
const STORAGE_UPLOAD_TIMEOUT_MS = 5000;

export const DOCUMENT_CATEGORY_META: Record<
  DocumentCategory,
  {
    label: string;
    shortLabel: string;
    defaultTitle: string;
    description: string;
    ownerLevelOnly?: boolean;
  }
> = {
  rc: {
    label: 'Registration Certificate (RC)',
    shortLabel: 'RC',
    defaultTitle: 'Vehicle Registration (RC)',
    description: 'Official vehicle registration certificate & chassis record',
  },
  insurance: {
    label: 'Motor Insurance',
    shortLabel: 'Insurance',
    defaultTitle: 'Motor Insurance Policy',
    description: 'Active comprehensive or third-party insurance policy',
  },
  puc: {
    label: 'PUC Certificate',
    shortLabel: 'PUC',
    defaultTitle: 'Pollution Under Control (PUC)',
    description: 'Valid emissions & pollution compliance certificate',
  },
  dl: {
    label: 'Driving License',
    shortLabel: 'DL',
    defaultTitle: 'Driving License',
    description: 'Owner driving license for quick roadside verification',
    ownerLevelOnly: true,
  },
  other: {
    label: 'Other Document',
    shortLabel: 'Other',
    defaultTitle: 'Vehicle Document',
    description: 'Parking permit, warranty card, invoice, or service record',
  },
};

export const CORE_DOCUMENT_CATEGORIES: DocumentCategory[] = ['rc', 'insurance', 'puc', 'dl'];

export type ExpiryStatus = 'valid' | 'expiring_soon' | 'expired' | 'none';

/**
 * Computes expiry status and day delta from a YYYY-MM-DD date string using local calendar midnight.
 */
export function getDocumentExpiryStatus(expiryDate?: string): {
  status: ExpiryStatus;
  daysRemaining: number | null;
  label: string;
} {
  if (!expiryDate || !/^\d{4}-\d{2}-\d{2}$/.test(expiryDate)) {
    return { status: 'none', daysRemaining: null, label: 'No Expiry Set' };
  }

  const [y, m, d] = expiryDate.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    const absDays = Math.abs(diffDays);
    return {
      status: 'expired',
      daysRemaining: diffDays,
      label: absDays === 1 ? 'Expired yesterday' : `Expired ${absDays}d ago`,
    };
  }
  if (diffDays === 0) {
    return { status: 'expiring_soon', daysRemaining: 0, label: 'Expires today' };
  }
  if (diffDays <= 30) {
    return { status: 'expiring_soon', daysRemaining: diffDays, label: `Expires in ${diffDays}d` };
  }
  return { status: 'valid', daysRemaining: diffDays, label: 'Valid' };
}

function openDocumentsDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = window.indexedDB.open(IDB_NAME, IDB_VERSION);
    req.onupgradeneeded = () => {
      const database = req.result;
      if (!database.objectStoreNames.contains(IDB_STORE)) {
        database.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open IndexedDB'));
  });
}

async function readDocsFromIndexedDb(ownerKey: string): Promise<VehicleDocument[]> {
  let database: IDBDatabase | null = null;
  try {
    database = await openDocumentsDb();
    return await new Promise((resolve) => {
      const tx = database!.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const getReq = store.get(ownerKey);
      getReq.onsuccess = () => {
        resolve(Array.isArray(getReq.result) ? getReq.result : []);
      };
      getReq.onerror = () => resolve([]);
      tx.oncomplete = () => database?.close();
      tx.onerror = () => database?.close();
    });
  } catch {
    database?.close();
    return [];
  }
}

async function writeDocsToIndexedDb(ownerKey: string, docs: VehicleDocument[]): Promise<void> {
  let database: IDBDatabase | null = null;
  try {
    database = await openDocumentsDb();
    await new Promise<void>((resolve) => {
      const tx = database!.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(docs, ownerKey);
      tx.oncomplete = () => {
        database?.close();
        resolve();
      };
      tx.onerror = () => {
        database?.close();
        resolve();
      };
    });
  } catch {
    database?.close();
    // Non-fatal in restricted storage environments
  }
}

export function getActiveDocumentOwnerKey(userId?: string): string {
  return resolveEffectiveOwnerId(userId) || 'local_owner';
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error || new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

function compressImageDataUrl(dataUrl: string, maxDim = 1400, quality = 0.78): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const scale = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

/**
 * Prepares an uploaded image or PDF into a compact data URL and attempts best-effort Firebase Storage upload.
 */
export async function prepareAndUploadDocumentFile(
  file: File,
  ownerKey: string,
  docId: string
): Promise<{ fileUrl: string; fileName: string; fileType: string; uploadedToCloud: boolean }> {
  const rawDataUrl = await readFileAsDataUrl(file);
  const isImage = file.type.startsWith('image/');
  const preparedUrl = isImage ? await compressImageDataUrl(rawDataUrl) : rawDataUrl;

  if (ownerKey !== 'local_owner' && ownerKey !== 'usr_guest') {
    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const storageRef = ref(storage, `owner_documents/${ownerKey}/${docId}_${safeName}`);
      const uploadPromise = uploadString(storageRef, preparedUrl, 'data_url').then(() =>
        getDownloadURL(storageRef)
      );
      const timeoutPromise = new Promise<null>((resolve) =>
        setTimeout(() => resolve(null), STORAGE_UPLOAD_TIMEOUT_MS)
      );
      const cloudUrl = await Promise.race([uploadPromise, timeoutPromise]);
      if (cloudUrl) {
        return {
          fileUrl: cloudUrl,
          fileName: file.name,
          fileType: file.type || (isImage ? 'image/jpeg' : 'application/pdf'),
          uploadedToCloud: true,
        };
      }
    } catch {
      // Fall back to local compressed data URL when offline or Storage rules block
    }
  }

  return {
    fileUrl: preparedUrl,
    fileName: file.name,
    fileType: file.type || (isImage ? 'image/jpeg' : 'application/pdf'),
    uploadedToCloud: false,
  };
}

function mergeDocumentLists(localDocs: VehicleDocument[], remoteDocs: VehicleDocument[]): VehicleDocument[] {
  const byId = new Map<string, VehicleDocument>();

  for (const d of localDocs) {
    byId.set(d.id, d);
  }
  for (const r of remoteDocs) {
    const existing = byId.get(r.id);
    if (!existing) {
      byId.set(r.id, r);
    } else {
      const remoteNewer = (r.updated_at || '') >= (existing.updated_at || '');
      const base = remoteNewer ? r : existing;
      byId.set(r.id, {
        ...base,
        file_url: base.file_url || existing.file_url || r.file_url,
        file_name: base.file_name || existing.file_name || r.file_name,
        file_type: base.file_type || existing.file_type || r.file_type,
      });
    }
  }

  return Array.from(byId.values()).sort((a, b) =>
    (b.updated_at || b.uploaded_at).localeCompare(a.updated_at || a.uploaded_at)
  );
}

/**
 * Loads owner documents quickly from IndexedDB and optionally reconciles with Firestore Car_Owners/{ownerId}.
 */
export async function loadOwnerDocumentsLocalFirst(ownerKey: string): Promise<VehicleDocument[]> {
  return readDocsFromIndexedDb(ownerKey);
}

export async function syncFetchOwnerDocumentsFromFirestore(
  ownerKey: string,
  localDocs: VehicleDocument[]
): Promise<VehicleDocument[]> {
  if (!ownerKey || ownerKey === 'local_owner' || ownerKey === 'usr_guest') {
    return localDocs;
  }
  try {
    const snap = await getDoc(doc(db, 'Car_Owners', ownerKey));
    if (!snap.exists()) return localDocs;
    const data = snap.data();
    const remoteDocs: VehicleDocument[] = Array.isArray(data?.ownerDocuments)
      ? data.ownerDocuments
      : [];
    if (remoteDocs.length === 0) return localDocs;
    const merged = mergeDocumentLists(localDocs, remoteDocs);
    await writeDocsToIndexedDb(ownerKey, merged);
    return merged;
  } catch {
    return localDocs;
  }
}

/**
 * Saves the updated document list locally to IndexedDB and syncs metadata (plus remote or compact URLs) to Firestore.
 */
export async function persistOwnerDocuments(
  ownerKey: string,
  docs: VehicleDocument[]
): Promise<{ syncedToFirestore: boolean }> {
  await writeDocsToIndexedDb(ownerKey, docs);

  if (!ownerKey || ownerKey === 'local_owner' || ownerKey === 'usr_guest') {
    return { syncedToFirestore: false };
  }

  try {
    // Keep Firestore document comfortably below the 1 MiB document size limit
    let remainingInlineBudget = 600_000;
    const firestoreDocs = docs.map((d) => {
      const clean: Record<string, unknown> = {
        id: d.id,
        owner_id: d.owner_id,
        category: d.category,
        title: d.title,
        uploaded_at: d.uploaded_at,
        updated_at: d.updated_at,
      };
      if (d.vehicle_id) clean.vehicle_id = d.vehicle_id;
      if (d.vehicle_label) clean.vehicle_label = d.vehicle_label;
      if (d.document_number) clean.document_number = d.document_number;
      if (d.expiry_date) clean.expiry_date = d.expiry_date;
      if (d.file_name) clean.file_name = d.file_name;
      if (d.file_type) clean.file_type = d.file_type;
      if (d.notes) clean.notes = d.notes;
      if (d.ocr_detected_category) clean.ocr_detected_category = d.ocr_detected_category;
      if (d.ocr_confidence) clean.ocr_confidence = d.ocr_confidence;
      if (Array.isArray(d.ocr_signals) && d.ocr_signals.length > 0) {
        clean.ocr_signals = d.ocr_signals;
      }

      if (d.file_url) {
        const isInline = d.file_url.startsWith('data:');
        if (!isInline) {
          clean.file_url = d.file_url;
        } else if (
          d.file_url.length <= MAX_FIRESTORE_INLINE_URL_CHARS &&
          remainingInlineBudget - d.file_url.length >= 0
        ) {
          clean.file_url = d.file_url;
          remainingInlineBudget -= d.file_url.length;
        }
      }
      return clean;
    });

    await setDoc(
      doc(db, 'Car_Owners', ownerKey),
      {
        ownerDocuments: firestoreDocs,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
    return { syncedToFirestore: true };
  } catch {
    return { syncedToFirestore: false };
  }
}
