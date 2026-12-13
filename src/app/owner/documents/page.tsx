'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Calendar,
  Car,
  CheckCircle2,
  CreditCard,
  Download,
  Edit2,
  Eye,
  FileCheck2,
  FileText,
  FolderOpen,
  Loader2,
  Plus,
  RefreshCw,
  ScanText,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import OwnerBottomNav from '@/components/OwnerBottomNav';
import {
  analyzeUploadedDocumentWithOcr,
  DocumentOcrResult,
} from '@/lib/documentOcr';
import {
  CORE_DOCUMENT_CATEGORIES,
  DOCUMENT_CATEGORY_META,
  getActiveDocumentOwnerKey,
  getDocumentExpiryStatus,
  loadOwnerDocumentsLocalFirst,
  persistOwnerDocuments,
  prepareAndUploadDocumentFile,
  syncFetchOwnerDocumentsFromFirestore,
} from '@/lib/documentStorage';
import { useStore } from '@/lib/store';
import { DocumentCategory, VehicleDocument } from '@/lib/types';

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // 4 MB limit before compression / upload

const CATEGORY_ICON: Record<DocumentCategory, React.ComponentType<{ className?: string }>> = {
  rc: Car,
  insurance: ShieldCheck,
  puc: FileCheck2,
  dl: CreditCard,
  other: FileText,
};

const CATEGORY_BADGE_CLASS: Record<DocumentCategory, string> = {
  rc: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  insurance: 'bg-[#2DD4A0]/15 text-[#2DD4A0] border-[#2DD4A0]/30',
  puc: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  dl: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  other: 'bg-white/10 text-white/80 border-white/15',
};

const ALL_DEFAULT_TITLES = new Set(
  Object.values(DOCUMENT_CATEGORY_META).map((meta) => meta.defaultTitle)
);

function formatExpiryDate(dateStr?: string): string {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return 'Not set';
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function isPdfAttachment(fileType?: string, fileName?: string, fileUrl?: string): boolean {
  if (fileType?.toLowerCase().includes('pdf')) return true;
  if (fileName?.toLowerCase().endsWith('.pdf')) return true;
  if (fileUrl?.startsWith('data:application/pdf')) return true;
  return false;
}

export default function OwnerDocumentsPage() {
  const { user, vehicles } = useStore();
  const [documents, setDocuments] = useState<VehicleDocument[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  // Filters
  const [selectedCategory, setSelectedCategory] = useState<'all' | DocumentCategory>('all');
  const [selectedVehicleFilter, setSelectedVehicleFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & delete confirm
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState<VehicleDocument | null>(null);
  const [previewDoc, setPreviewDoc] = useState<VehicleDocument | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Form state
  const [formCategory, setFormCategory] = useState<DocumentCategory>('rc');
  const [formVehicleId, setFormVehicleId] = useState<string>('owner');
  const [formTitle, setFormTitle] = useState<string>(DOCUMENT_CATEGORY_META.rc.defaultTitle);
  const [formDocNumber, setFormDocNumber] = useState<string>('');
  const [formExpiryDate, setFormExpiryDate] = useState<string>('');
  const [formNotes, setFormNotes] = useState<string>('');
  const [formFile, setFormFile] = useState<File | null>(null);
  const [formExistingUrl, setFormExistingUrl] = useState<string | undefined>(undefined);
  const [formExistingFileName, setFormExistingFileName] = useState<string | undefined>(undefined);
  const [formExistingFileType, setFormExistingFileType] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);

  // OCR scan state
  const [openedWithPresetCategory, setOpenedWithPresetCategory] =
    useState<DocumentCategory | null>(null);
  const [isScanningOcr, setIsScanningOcr] = useState<boolean>(false);
  const [ocrProgress, setOcrProgress] = useState<number>(0);
  const [ocrStatusLabel, setOcrStatusLabel] = useState<string>('');
  const [ocrResult, setOcrResult] = useState<DocumentOcrResult | null>(null);
  const [showOcrRawText, setShowOcrRawText] = useState<boolean>(false);
  const scanRunIdRef = useRef<number>(0);

  const ownerKey = useMemo(() => getActiveDocumentOwnerKey(user?.id), [user?.id]);

  // Initial load from IndexedDB (instant) + Firestore reconciliation
  useEffect(() => {
    let active = true;
    async function loadDocuments() {
      setIsLoading(true);
      const localDocs = await loadOwnerDocumentsLocalFirst(ownerKey);
      if (active) {
        setDocuments(localDocs);
        setIsLoading(false);
      }
      const syncedDocs = await syncFetchOwnerDocumentsFromFirestore(ownerKey, localDocs);
      if (active) {
        setDocuments(syncedDocs);
      }
    }
    loadDocuments();
    return () => {
      active = false;
    };
  }, [ownerKey]);

  // Close open modals on Escape
  useEffect(() => {
    if (!isFormModalOpen && !previewDoc) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (previewDoc) setPreviewDoc(null);
        else if (isFormModalOpen && !isSaving) setIsFormModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFormModalOpen, previewDoc, isSaving]);

  const showToast = (msg: string) => {
    setStatusNotice(msg);
    setTimeout(() => {
      setStatusNotice((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const resetOcrState = () => {
    scanRunIdRef.current += 1;
    setIsScanningOcr(false);
    setOcrProgress(0);
    setOcrStatusLabel('');
    setOcrResult(null);
    setShowOcrRawText(false);
  };

  const openAddModal = (presetCategory?: DocumentCategory) => {
    const initialCategory = presetCategory || 'rc';
    const meta = DOCUMENT_CATEGORY_META[initialCategory];
    const defaultVehId =
      !meta.ownerLevelOnly && vehicles.length > 0 ? vehicles[0].id : 'owner';

    resetOcrState();
    setOpenedWithPresetCategory(presetCategory || null);
    setEditingDoc(null);
    setFormCategory(initialCategory);
    setFormVehicleId(defaultVehId);
    setFormTitle(meta.defaultTitle);
    setFormDocNumber('');
    setFormExpiryDate('');
    setFormNotes('');
    setFormFile(null);
    setFormExistingUrl(undefined);
    setFormExistingFileName(undefined);
    setFormExistingFileType(undefined);
    setFormError('');
    setIsFormModalOpen(true);
  };

  const openEditModal = (docItem: VehicleDocument) => {
    resetOcrState();
    setOpenedWithPresetCategory(null);
    setEditingDoc(docItem);
    setFormCategory(docItem.category);
    setFormVehicleId(docItem.vehicle_id || 'owner');
    setFormTitle(docItem.title);
    setFormDocNumber(docItem.document_number || '');
    setFormExpiryDate(docItem.expiry_date || '');
    setFormNotes(docItem.notes || '');
    setFormFile(null);
    setFormExistingUrl(docItem.file_url);
    setFormExistingFileName(docItem.file_name);
    setFormExistingFileType(docItem.file_type);
    setFormError('');
    setIsFormModalOpen(true);
  };

  const applyOcrResultToForm = (result: DocumentOcrResult, forceOverwrite: boolean) => {
    const shouldSwitchCategory =
      forceOverwrite ||
      (!editingDoc && !openedWithPresetCategory && result.detectedCategory !== 'other');

    if (shouldSwitchCategory && result.detectedCategory !== 'other') {
      setFormCategory(result.detectedCategory);
      const nextMeta = DOCUMENT_CATEGORY_META[result.detectedCategory];
      setFormTitle((prev) =>
        forceOverwrite || !prev.trim() || ALL_DEFAULT_TITLES.has(prev.trim())
          ? nextMeta.defaultTitle
          : prev
      );
      if (nextMeta.ownerLevelOnly) {
        setFormVehicleId('owner');
      } else if (result.matchedVehicleId) {
        setFormVehicleId(result.matchedVehicleId);
      } else {
        setFormVehicleId((prev) =>
          prev === 'owner' && vehicles.length > 0 ? vehicles[0].id : prev
        );
      }
    } else if (result.matchedVehicleId && (forceOverwrite || !editingDoc)) {
      setFormVehicleId(result.matchedVehicleId);
    }

    if (result.extractedNumber) {
      setFormDocNumber((prev) => (forceOverwrite || !prev.trim() ? result.extractedNumber! : prev));
    }
    if (result.extractedExpiryDate) {
      setFormExpiryDate((prev) => (forceOverwrite || !prev ? result.extractedExpiryDate! : prev));
    }
  };

  const runOcrScan = async (fileToScan: File) => {
    const runId = ++scanRunIdRef.current;
    setIsScanningOcr(true);
    setOcrProgress(5);
    setOcrStatusLabel('Initializing OCR...');
    setOcrResult(null);
    setShowOcrRawText(false);

    const result = await analyzeUploadedDocumentWithOcr(
      fileToScan,
      vehicles,
      (progress, label) => {
        if (scanRunIdRef.current !== runId) return;
        setOcrProgress(progress);
        setOcrStatusLabel(label);
      }
    );

    if (scanRunIdRef.current !== runId) return;
    setIsScanningOcr(false);
    setOcrResult(result);
    applyOcrResultToForm(result, false);
  };

  const handleCategoryChange = (nextCategory: DocumentCategory) => {
    setFormCategory(nextCategory);
    const meta = DOCUMENT_CATEGORY_META[nextCategory];
    if (!formTitle.trim() || ALL_DEFAULT_TITLES.has(formTitle.trim())) {
      setFormTitle(meta.defaultTitle);
    }
    if (meta.ownerLevelOnly) {
      setFormVehicleId('owner');
    } else if (formVehicleId === 'owner' && vehicles.length > 0 && !editingDoc) {
      setFormVehicleId(vehicles[0].id);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    const isSupported =
      selected.type.startsWith('image/') ||
      selected.type === 'application/pdf' ||
      selected.name.toLowerCase().endsWith('.pdf');

    if (!isSupported) {
      setFormError('Please select an image (JPG, PNG, WebP) or a PDF file.');
      return;
    }
    if (selected.size > MAX_UPLOAD_BYTES) {
      setFormError('File exceeds 4 MB limit. Please upload a smaller image or PDF.');
      return;
    }

    setFormError('');
    setFormFile(selected);
    void runOcrScan(selected);
  };

  const handleSaveDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const cleanTitle = formTitle.trim();
    if (!cleanTitle) {
      setFormError('Document title is required.');
      return;
    }

    setIsSaving(true);
    try {
      const nowIso = new Date().toISOString();
      const docId = editingDoc?.id || `doc_${Date.now()}`;

      let fileUrl = formExistingUrl;
      let fileName = formExistingFileName;
      let fileType = formExistingFileType;
      let uploadedToCloud = false;

      if (formFile) {
        const prepared = await prepareAndUploadDocumentFile(formFile, ownerKey, docId);
        fileUrl = prepared.fileUrl;
        fileName = prepared.fileName;
        fileType = prepared.fileType;
        uploadedToCloud = prepared.uploadedToCloud;
      }

      const linkedVehicle =
        formVehicleId !== 'owner'
          ? vehicles.find((v) => v.id === formVehicleId)
          : undefined;

      const nextItem: VehicleDocument = {
        id: docId,
        owner_id: ownerKey,
        vehicle_id: linkedVehicle ? linkedVehicle.id : undefined,
        vehicle_label: linkedVehicle
          ? `${linkedVehicle.make} ${linkedVehicle.model} • ${linkedVehicle.registration_number}`.trim()
          : 'Owner Document',
        category: formCategory,
        title: cleanTitle,
        document_number: formDocNumber.trim() || undefined,
        expiry_date: formExpiryDate || undefined,
        file_url: fileUrl,
        file_name: fileName,
        file_type: fileType,
        notes: formNotes.trim() || undefined,
        ocr_detected_category: ocrResult?.detectedCategory ?? editingDoc?.ocr_detected_category,
        ocr_confidence: ocrResult?.confidence ?? editingDoc?.ocr_confidence,
        ocr_signals: ocrResult?.matchedSignals ?? editingDoc?.ocr_signals,
        uploaded_at: editingDoc?.uploaded_at || nowIso,
        updated_at: nowIso,
      };

      const nextList = editingDoc
        ? documents.map((d) => (d.id === editingDoc.id ? nextItem : d))
        : [nextItem, ...documents];

      setDocuments(nextList);
      setIsFormModalOpen(false);
      const { syncedToFirestore } = await persistOwnerDocuments(ownerKey, nextList);

      if (uploadedToCloud || syncedToFirestore) {
        showToast(editingDoc ? 'Document updated & synced.' : 'Document saved & synced.');
      } else {
        showToast(editingDoc ? 'Document updated locally.' : 'Document saved locally on this device.');
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to save document. Please try again.';
      setFormError(message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteDocument = async (docId: string) => {
    const nextList = documents.filter((d) => d.id !== docId);
    setDocuments(nextList);
    setConfirmDeleteId(null);
    if (previewDoc?.id === docId) {
      setPreviewDoc(null);
    }
    await persistOwnerDocuments(ownerKey, nextList);
    showToast('Document removed.');
  };

  const summaryStats = useMemo(() => {
    let valid = 0;
    let expiringSoon = 0;
    let expired = 0;
    documents.forEach((docItem) => {
      const { status } = getDocumentExpiryStatus(docItem.expiry_date);
      if (status === 'valid') valid += 1;
      else if (status === 'expiring_soon') expiringSoon += 1;
      else if (status === 'expired') expired += 1;
    });
    return { total: documents.length, valid, expiringSoon, expired };
  }, [documents]);

  const filteredDocuments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return documents.filter((docItem) => {
      if (selectedCategory !== 'all' && docItem.category !== selectedCategory) {
        return false;
      }
      if (selectedVehicleFilter === 'owner' && docItem.vehicle_id) {
        return false;
      }
      if (
        selectedVehicleFilter !== 'all' &&
        selectedVehicleFilter !== 'owner' &&
        docItem.vehicle_id !== selectedVehicleFilter
      ) {
        return false;
      }
      if (!query) return true;
      return (
        docItem.title.toLowerCase().includes(query) ||
        (docItem.document_number || '').toLowerCase().includes(query) ||
        (docItem.vehicle_label || '').toLowerCase().includes(query) ||
        (docItem.notes || '').toLowerCase().includes(query)
      );
    });
  }, [documents, selectedCategory, selectedVehicleFilter, searchQuery]);

  const categoryCoverage = useMemo(() => {
    const map = new Map<DocumentCategory, VehicleDocument>();
    documents.forEach((docItem) => {
      const matchesVehicle =
        selectedVehicleFilter === 'all' ||
        (selectedVehicleFilter === 'owner' && !docItem.vehicle_id) ||
        docItem.vehicle_id === selectedVehicleFilter ||
        (docItem.category === 'dl' && !docItem.vehicle_id);
      if (matchesVehicle && !map.has(docItem.category)) {
        map.set(docItem.category, docItem);
      }
    });
    return map;
  }, [documents, selectedVehicleFilter]);

  return (
    <div className="min-h-screen bg-[#0A0D12] text-white pb-28 md:pb-16 selection:bg-[#2DD4A0] selection:text-black">
      {/* Header */}
      <header className="bg-[#0A0D12]/90 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 flex items-center justify-between flex-wrap gap-4">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#2DD4A0]">
              Document Vault
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Vehicle &amp; Owner Documents
            </h1>
            <p className="text-xs text-white/55 mt-0.5">
              Keep your RC, Insurance, PUC, and Driving License accessible with expiry tracking.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openAddModal()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2DD4A0] hover:bg-[#25B88A] text-[#0A0D12] text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Add Document</span>
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {statusNotice && (
          <div
            role="status"
            className="px-4 py-3 rounded-2xl bg-[#2DD4A0]/10 border border-[#2DD4A0]/30 text-[#2DD4A0] text-xs font-semibold flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusNotice}</span>
          </div>
        )}

        {/* Summary Metrics Strip */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-4 rounded-2xl bg-[#11161D] border border-white/[0.08]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/45 block">
              Saved Docs
            </span>
            <span className="text-2xl font-black text-white mt-1 block">{summaryStats.total}</span>
          </div>
          <div className="p-4 rounded-2xl bg-[#11161D] border border-white/[0.08]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#2DD4A0]/80 block">
              Valid
            </span>
            <span className="text-2xl font-black text-[#2DD4A0] mt-1 block">
              {summaryStats.valid}
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-[#11161D] border border-white/[0.08]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400/80 block">
              Expiring Soon
            </span>
            <span className="text-2xl font-black text-amber-300 mt-1 block">
              {summaryStats.expiringSoon}
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-[#11161D] border border-white/[0.08]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-rose-400/80 block">
              Expired
            </span>
            <span className="text-2xl font-black text-rose-400 mt-1 block">
              {summaryStats.expired}
            </span>
          </div>
        </section>

        {/* Core Documents Checklist */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-white/50">
              Essential Checklist
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {CORE_DOCUMENT_CATEGORIES.map((cat) => {
              const meta = DOCUMENT_CATEGORY_META[cat];
              const Icon = CATEGORY_ICON[cat];
              const matched = categoryCoverage.get(cat);
              const expiry = matched ? getDocumentExpiryStatus(matched.expiry_date) : null;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => (matched ? setPreviewDoc(matched) : openAddModal(cat))}
                  className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    matched
                      ? 'bg-[#11161D] border-white/[0.1] hover:border-[#2DD4A0]/40'
                      : 'bg-[#11161D]/60 border-dashed border-white/[0.12] hover:border-[#2DD4A0]/40 hover:bg-[#11161D]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-8 h-8 rounded-xl border flex items-center justify-center ${CATEGORY_BADGE_CLASS[cat]}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    {matched ? (
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                          expiry?.status === 'expired'
                            ? 'bg-rose-500/15 text-rose-300'
                            : expiry?.status === 'expiring_soon'
                              ? 'bg-amber-500/15 text-amber-300'
                              : 'bg-[#2DD4A0]/15 text-[#2DD4A0]'
                        }`}
                      >
                        {expiry?.status === 'expired'
                          ? 'Expired'
                          : expiry?.status === 'expiring_soon'
                            ? 'Renew'
                            : 'Saved'}
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono font-bold text-[#2DD4A0] flex items-center gap-0.5">
                        <Plus className="w-3 h-3" /> Add
                      </span>
                    )}
                  </div>
                  <div className="mt-2.5">
                    <div className="text-xs font-bold text-white truncate">{meta.shortLabel}</div>
                    <div className="text-[10px] text-white/45 truncate mt-0.5">
                      {matched ? matched.document_number || formatExpiryDate(matched.expiry_date) : 'Not uploaded'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Filters */}
        <section className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Category Pills */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {(['all', 'rc', 'insurance', 'puc', 'dl', 'other'] as const).map((cat) => {
                const isActive = selectedCategory === cat;
                const label = cat === 'all' ? 'All' : DOCUMENT_CATEGORY_META[cat].shortLabel;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#2DD4A0] text-[#0A0D12] shadow-sm'
                        : 'bg-[#11161D] text-white/65 border border-white/[0.08] hover:text-white hover:border-white/20'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            {documents.length > 0 && (
              <div className="relative sm:w-60">
                <Search className="w-3.5 h-3.5 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="doc-search"
                  name="doc-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search docs or numbers..."
                  aria-label="Search documents"
                  className="w-full bg-[#11161D] border border-white/[0.08] rounded-full pl-9 pr-8 py-1.5 text-xs text-white placeholder-white/35 focus:outline-hidden focus:border-[#2DD4A0]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Vehicle Filter Chips */}
          {vehicles.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              <button
                type="button"
                onClick={() => setSelectedVehicleFilter('all')}
                className={`px-3 py-1 rounded-xl text-[11px] font-mono font-semibold shrink-0 transition-colors cursor-pointer ${
                  selectedVehicleFilter === 'all'
                    ? 'bg-white/15 text-white border border-white/25'
                    : 'bg-[#11161D] text-white/50 border border-white/[0.06] hover:text-white'
                }`}
              >
                All Vehicles
              </button>
              {vehicles.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVehicleFilter(v.id)}
                  className={`px-3 py-1 rounded-xl text-[11px] font-mono font-semibold shrink-0 transition-colors cursor-pointer ${
                    selectedVehicleFilter === v.id
                      ? 'bg-white/15 text-white border border-white/25'
                      : 'bg-[#11161D] text-white/50 border border-white/[0.06] hover:text-white'
                  }`}
                >
                  {v.registration_number || `${v.make} ${v.model}`}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setSelectedVehicleFilter('owner')}
                className={`px-3 py-1 rounded-xl text-[11px] font-mono font-semibold shrink-0 transition-colors cursor-pointer ${
                  selectedVehicleFilter === 'owner'
                    ? 'bg-white/15 text-white border border-white/25'
                    : 'bg-[#11161D] text-white/50 border border-white/[0.06] hover:text-white'
                }`}
              >
                Owner Docs
              </button>
            </div>
          )}
        </section>

        {/* Document List */}
        {isLoading ? (
          <div className="p-10 rounded-[20px] bg-[#11161D] border border-white/[0.08] flex flex-col items-center justify-center gap-3 text-white/60 text-xs">
            <Loader2 className="w-6 h-6 text-[#2DD4A0] animate-spin" />
            <span>Loading your document vault...</span>
          </div>
        ) : filteredDocuments.length === 0 ? (
          <div className="p-10 text-center bg-[#11161D] rounded-[20px] border border-white/[0.08] space-y-4 max-w-lg mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-[#161C25] text-[#2DD4A0] flex items-center justify-center mx-auto border border-white/[0.06]">
              <FolderOpen className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold text-white">
                {documents.length === 0 ? 'No Documents Stored Yet' : 'No Matching Documents'}
              </h2>
              <p className="text-xs text-white/55 max-w-sm mx-auto leading-relaxed">
                {documents.length === 0
                  ? 'Upload your vehicle RC, motor insurance, PUC certificate, or driving license to keep everything organized with expiry alerts.'
                  : 'Try clearing your filters or search query to view other saved documents.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                documents.length === 0
                  ? openAddModal(selectedCategory === 'all' ? 'rc' : selectedCategory)
                  : (setSelectedCategory('all'), setSelectedVehicleFilter('all'), setSearchQuery(''))
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2DD4A0] hover:bg-[#25B88A] text-[#0A0D12] font-bold text-xs transition-all cursor-pointer"
            >
              {documents.length === 0 ? (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Upload First Document</span>
                </>
              ) : (
                <span>Reset Filters</span>
              )}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredDocuments.map((docItem) => {
              const Icon = CATEGORY_ICON[docItem.category];
              const expiry = getDocumentExpiryStatus(docItem.expiry_date);
              const isPdf = isPdfAttachment(docItem.file_type, docItem.file_name, docItem.file_url);
              const isDeleting = confirmDeleteId === docItem.id;

              return (
                <article
                  key={docItem.id}
                  className="p-5 bg-[#11161D] rounded-[20px] border border-white/[0.08] hover:border-white/20 transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${CATEGORY_BADGE_CLASS[docItem.category]}`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${CATEGORY_BADGE_CLASS[docItem.category]}`}
                            >
                              {DOCUMENT_CATEGORY_META[docItem.category].shortLabel}
                            </span>
                            {docItem.ocr_detected_category && (
                              <span
                                title={`OCR detected: ${DOCUMENT_CATEGORY_META[docItem.ocr_detected_category].label} (${docItem.ocr_confidence || 'medium'} confidence)`}
                                className="inline-flex items-center gap-1 text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded-full bg-white/[0.06] text-white/70 border border-white/[0.1]"
                              >
                                <ScanText className="w-2.5 h-2.5 text-[#2DD4A0]" />
                                OCR: {DOCUMENT_CATEGORY_META[docItem.ocr_detected_category].shortLabel}
                              </span>
                            )}
                            {docItem.vehicle_label && (
                              <span className="text-[11px] text-white/55 truncate">
                                {docItem.vehicle_label}
                              </span>
                            )}
                          </div>
                          <h2 className="text-sm font-bold text-white truncate mt-1">
                            {docItem.title}
                          </h2>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border ${
                          expiry.status === 'expired'
                            ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                            : expiry.status === 'expiring_soon'
                              ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                              : expiry.status === 'valid'
                                ? 'bg-[#2DD4A0]/15 text-[#2DD4A0] border-[#2DD4A0]/30'
                                : 'bg-white/5 text-white/50 border-white/10'
                        }`}
                      >
                        {expiry.status === 'expired' || expiry.status === 'expiring_soon' ? (
                          <AlertTriangle className="w-3 h-3" />
                        ) : expiry.status === 'valid' ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : null}
                        <span>{expiry.label}</span>
                      </span>
                    </div>

                    {/* Metadata Box */}
                    <div className="p-3.5 rounded-xl bg-[#161C25] border border-white/[0.04] space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-white/45">Document No.</span>
                        <span className="font-mono font-semibold text-white truncate">
                          {docItem.document_number || 'Not entered'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-white/45 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-[#2DD4A0]" /> Valid Until
                        </span>
                        <span className="font-mono text-white/90">
                          {formatExpiryDate(docItem.expiry_date)}
                        </span>
                      </div>
                      {docItem.notes && (
                        <p className="text-[11px] text-white/55 pt-1 border-t border-white/[0.06] line-clamp-2">
                          {docItem.notes}
                        </p>
                      )}
                    </div>

                    {/* Attachment Preview */}
                    {docItem.file_url ? (
                      <button
                        type="button"
                        onClick={() => setPreviewDoc(docItem)}
                        className="w-full rounded-xl overflow-hidden border border-white/[0.08] bg-[#0A0D12] hover:border-[#2DD4A0]/40 transition-colors text-left cursor-pointer group"
                      >
                        {isPdf ? (
                          <div className="px-3.5 py-3 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <FileText className="w-4 h-4 text-rose-400 shrink-0" />
                              <span className="text-xs font-medium text-white/85 truncate">
                                {docItem.file_name || 'Document.pdf'}
                              </span>
                            </div>
                            <span className="text-[10px] font-mono font-bold text-[#2DD4A0] shrink-0">
                              Open PDF
                            </span>
                          </div>
                        ) : (
                          <div className="relative h-32 w-full">
                            <img
                              src={docItem.file_url}
                              alt={docItem.title}
                              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end justify-between p-2.5">
                              <span className="text-[10px] font-mono text-white/80 truncate max-w-[70%]">
                                {docItem.file_name || 'Scan attached'}
                              </span>
                              <span className="text-[10px] font-mono font-bold text-[#2DD4A0] flex items-center gap-1">
                                <Eye className="w-3 h-3" /> View
                              </span>
                            </div>
                          </div>
                        )}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openEditModal(docItem)}
                        className="w-full py-2.5 px-3 rounded-xl border border-dashed border-white/[0.12] hover:border-[#2DD4A0]/40 text-[11px] font-mono text-white/50 hover:text-[#2DD4A0] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Attach Scan / PDF</span>
                      </button>
                    )}
                  </div>

                  {/* Card Footer Actions */}
                  <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/[0.06]">
                    {isDeleting ? (
                      <div className="w-full flex items-center justify-between gap-2">
                        <span className="text-[11px] text-rose-300 font-semibold">
                          Delete this document?
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-xs font-semibold text-white/75 cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteDocument(docItem.id)}
                            className="px-3 py-1.5 rounded-full bg-rose-500 hover:bg-rose-400 text-xs font-bold text-white cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              docItem.file_url ? setPreviewDoc(docItem) : openEditModal(docItem)
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#161C25] hover:bg-white/10 border border-white/[0.08] text-xs font-semibold text-white transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5 text-[#2DD4A0]" />
                            <span>{docItem.file_url ? 'Preview' : 'Attach'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(docItem)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#161C25] hover:bg-white/10 border border-white/[0.08] text-xs font-semibold text-white/80 hover:text-white transition-colors cursor-pointer"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(docItem.id)}
                          aria-label={`Delete ${docItem.title}`}
                          className="p-2 rounded-full text-white/40 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Add / Edit Document Modal */}
      {isFormModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md"
        >
          <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#11161D] border border-white/[0.1] rounded-[24px] p-5 sm:p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#2DD4A0]">
                  {editingDoc ? 'Update Record' : 'New Record'}
                </span>
                <h2 id="doc-modal-title" className="text-lg font-bold text-white">
                  {editingDoc ? 'Edit Document' : 'Add Vehicle or Owner Document'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => !isSaving && setIsFormModalOpen(false)}
                aria-label="Close dialog"
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleSaveDocument} className="space-y-4">
              {/* File Attachment & OCR Identification */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="doc-file"
                    className="text-[11px] font-mono font-bold uppercase tracking-wider text-white/70 flex items-center gap-1.5"
                  >
                    <ScanText className="w-3.5 h-3.5 text-[#2DD4A0]" />
                    <span>Upload Photo or PDF (Auto-OCR Identify)</span>
                  </label>
                  {formFile && !isScanningOcr && (
                    <button
                      type="button"
                      onClick={() => void runOcrScan(formFile)}
                      className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#2DD4A0] hover:underline cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" /> Re-scan
                    </button>
                  )}
                </div>
                <div className="p-3.5 rounded-xl bg-[#161C25] border border-dashed border-white/[0.15] space-y-2.5">
                  <input
                    id="doc-file"
                    type="file"
                    accept="image/*,application/pdf"
                    onChange={handleFileChange}
                    className="w-full text-xs text-white/70 file:mr-3 file:py-1.5 file:px-3.5 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-[#2DD4A0] file:text-[#0A0D12] hover:file:bg-[#25B88A] file:cursor-pointer cursor-pointer"
                  />
                  {(formFile || formExistingFileName || formExistingUrl) && (
                    <div className="flex items-center justify-between gap-2 text-xs text-white/70 bg-[#11161D] px-3 py-2 rounded-lg border border-white/[0.06]">
                      <span className="truncate">
                        {formFile?.name || formExistingFileName || 'Attached file'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          resetOcrState();
                          setFormFile(null);
                          setFormExistingUrl(undefined);
                          setFormExistingFileName(undefined);
                          setFormExistingFileType(undefined);
                        }}
                        className="text-[11px] text-rose-400 hover:text-rose-300 font-semibold shrink-0 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  )}

                  {/* OCR Scanning Progress */}
                  {isScanningOcr && (
                    <div
                      role="status"
                      className="p-3 rounded-xl bg-[#11161D] border border-[#2DD4A0]/30 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 font-semibold text-[#2DD4A0]">
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>{ocrStatusLabel || 'Scanning document...'}</span>
                        </span>
                        <span className="font-mono text-[11px] text-white/60">{ocrProgress}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                        <div
                          className="h-full bg-[#2DD4A0] transition-all duration-200"
                          style={{ width: `${ocrProgress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* OCR Detection Summary */}
                  {!isScanningOcr && ocrResult && (
                    <div
                      className={`p-3 rounded-xl border space-y-2 text-xs ${
                        ocrResult.ocrWarning
                          ? 'bg-amber-500/10 border-amber-500/30'
                          : ocrResult.detectedCategory !== 'other'
                            ? 'bg-[#2DD4A0]/10 border-[#2DD4A0]/30'
                            : 'bg-[#11161D] border-white/[0.1]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <Sparkles className="w-3.5 h-3.5 text-[#2DD4A0] shrink-0" />
                            <span className="font-bold text-white">
                              {ocrResult.detectedCategory === 'other'
                                ? 'Unclassified Document'
                                : `Identified: ${ocrResult.detectedLabel}`}
                            </span>
                            <span
                              className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full ${
                                ocrResult.confidence === 'high'
                                  ? 'bg-[#2DD4A0]/20 text-[#2DD4A0]'
                                  : ocrResult.confidence === 'medium'
                                    ? 'bg-amber-500/20 text-amber-300'
                                    : 'bg-white/10 text-white/65'
                              }`}
                            >
                              {ocrResult.confidence} confidence
                            </span>
                          </div>
                          {ocrResult.ocrWarning && (
                            <p className="text-[11px] text-amber-200">{ocrResult.ocrWarning}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => applyOcrResultToForm(ocrResult, true)}
                          className="shrink-0 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[10px] font-mono font-bold text-white cursor-pointer"
                        >
                          Apply Fields
                        </button>
                      </div>

                      {ocrResult.matchedSignals.length > 0 && (
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {ocrResult.matchedSignals.map((sig) => (
                            <span
                              key={sig}
                              className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#0A0D12]/60 border border-white/10 text-white/75"
                            >
                              {sig}
                            </span>
                          ))}
                        </div>
                      )}

                      {(ocrResult.extractedNumber ||
                        ocrResult.extractedExpiryDate ||
                        ocrResult.extractedRegistration) && (
                        <div className="text-[11px] text-white/75 flex flex-wrap gap-x-4 gap-y-1">
                          {ocrResult.extractedRegistration && (
                            <span>
                              Plate:{' '}
                              <strong className="font-mono text-white">
                                {ocrResult.extractedRegistration}
                              </strong>
                            </span>
                          )}
                          {ocrResult.extractedNumber && (
                            <span>
                              No:{' '}
                              <strong className="font-mono text-white">
                                {ocrResult.extractedNumber}
                              </strong>
                            </span>
                          )}
                          {ocrResult.extractedExpiryDate && (
                            <span>
                              Expiry:{' '}
                              <strong className="font-mono text-white">
                                {formatExpiryDate(ocrResult.extractedExpiryDate)}
                              </strong>
                            </span>
                          )}
                        </div>
                      )}

                      {/* Category Mismatch Alert */}
                      {ocrResult.detectedCategory !== 'other' &&
                        ocrResult.detectedCategory !== formCategory && (
                          <div className="p-2.5 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-between gap-2 text-[11px] text-amber-200">
                            <span>
                              Selected{' '}
                              <strong>{DOCUMENT_CATEGORY_META[formCategory].shortLabel}</strong>, but
                              scan looks like{' '}
                              <strong>
                                {DOCUMENT_CATEGORY_META[ocrResult.detectedCategory].shortLabel}
                              </strong>
                              .
                            </span>
                            <button
                              type="button"
                              onClick={() => applyOcrResultToForm(ocrResult, true)}
                              className="shrink-0 px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 font-bold text-[10px] cursor-pointer"
                            >
                              Switch to {DOCUMENT_CATEGORY_META[ocrResult.detectedCategory].shortLabel}
                            </button>
                          </div>
                        )}

                      {ocrResult.rawText && (
                        <div>
                          <button
                            type="button"
                            onClick={() => setShowOcrRawText((v) => !v)}
                            className="text-[10px] font-mono font-semibold text-white/60 hover:text-white underline cursor-pointer"
                          >
                            {showOcrRawText ? 'Hide OCR text' : 'View extracted OCR text'}
                          </button>
                          {showOcrRawText && (
                            <pre className="mt-1.5 p-2.5 rounded-lg bg-[#0A0D12] border border-white/[0.08] text-[10px] font-mono text-white/70 max-h-32 overflow-y-auto whitespace-pre-wrap break-words">
                              {ocrResult.rawText}
                            </pre>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Category Selector */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-white/70 block">
                  Document Type
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {(['rc', 'insurance', 'puc', 'dl', 'other'] as DocumentCategory[]).map((cat) => {
                    const active = formCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => handleCategoryChange(cat)}
                        className={`py-2 px-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#2DD4A0] text-[#0A0D12] border-[#2DD4A0]'
                            : 'bg-[#161C25] text-white/70 border-white/[0.08] hover:text-white'
                        }`}
                      >
                        {DOCUMENT_CATEGORY_META[cat].shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Linked Vehicle */}
              <div className="space-y-1.5">
                <label
                  htmlFor="doc-vehicle"
                  className="text-[11px] font-mono font-bold uppercase tracking-wider text-white/70 block"
                >
                  Linked Vehicle / Scope
                </label>
                <select
                  id="doc-vehicle"
                  value={formVehicleId}
                  onChange={(e) => setFormVehicleId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#161C25] border border-white/[0.1] text-sm text-white focus:outline-hidden focus:border-[#2DD4A0]"
                >
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.make} {v.model} ({v.registration_number})
                    </option>
                  ))}
                  <option value="owner">Owner / Personal Document</option>
                </select>
              </div>

              {/* Title */}
              <div className="space-y-1.5">
                <label
                  htmlFor="doc-title"
                  className="text-[11px] font-mono font-bold uppercase tracking-wider text-white/70 block"
                >
                  Document Title <span className="text-rose-400">*</span>
                </label>
                <input
                  id="doc-title"
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. Comprehensive Motor Insurance"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#161C25] border border-white/[0.1] text-sm text-white placeholder-white/30 focus:outline-hidden focus:border-[#2DD4A0]"
                />
              </div>

              {/* Document Number & Expiry Date */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="doc-number"
                    className="text-[11px] font-mono font-bold uppercase tracking-wider text-white/70 block"
                  >
                    Document / Policy No.
                  </label>
                  <input
                    id="doc-number"
                    type="text"
                    value={formDocNumber}
                    onChange={(e) => setFormDocNumber(e.target.value)}
                    placeholder="e.g. DL01 20240012345"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#161C25] border border-white/[0.1] text-sm font-mono text-white placeholder-white/30 focus:outline-hidden focus:border-[#2DD4A0]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="doc-expiry"
                    className="text-[11px] font-mono font-bold uppercase tracking-wider text-white/70 block"
                  >
                    Valid Until (Expiry)
                  </label>
                  <input
                    id="doc-expiry"
                    type="date"
                    value={formExpiryDate}
                    onChange={(e) => setFormExpiryDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#161C25] border border-white/[0.1] text-sm font-mono text-white focus:outline-hidden focus:border-[#2DD4A0] [color-scheme:dark]"
                  />
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-1.5">
                <label
                  htmlFor="doc-notes"
                  className="text-[11px] font-mono font-bold uppercase tracking-wider text-white/70 block"
                >
                  Notes (Optional)
                </label>
                <textarea
                  id="doc-notes"
                  rows={2}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="Insurer name, agent contact, or renewal notes..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#161C25] border border-white/[0.1] text-xs text-white placeholder-white/30 focus:outline-hidden focus:border-[#2DD4A0] resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => setIsFormModalOpen(false)}
                  className="px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-xs font-bold text-white/80 transition-colors cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2DD4A0] hover:bg-[#25B88A] text-[#0A0D12] text-xs font-black transition-all cursor-pointer disabled:opacity-60"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>{editingDoc ? 'Save Changes' : 'Save Document'}</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Document Preview Lightbox Modal */}
      {previewDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
        >
          <div className="w-full max-w-2xl bg-[#11161D] border border-white/[0.12] rounded-[24px] overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#2DD4A0]">
                  {DOCUMENT_CATEGORY_META[previewDoc.category].label}
                </span>
                <h3 id="doc-preview-title" className="text-base font-bold text-white truncate">
                  {previewDoc.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {previewDoc.file_url && (
                  <a
                    href={previewDoc.file_url}
                    download={previewDoc.file_name || `${previewDoc.title}.jpg`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#2DD4A0] hover:bg-[#25B88A] text-[#0A0D12] text-xs font-bold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  aria-label="Close preview"
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 overflow-auto flex-1 bg-[#0A0D12] flex items-center justify-center">
              {!previewDoc.file_url ? (
                <div className="text-center space-y-3 py-8">
                  <FileText className="w-10 h-10 text-white/30 mx-auto" />
                  <p className="text-xs text-white/55">No file scan attached to this record yet.</p>
                  <button
                    type="button"
                    onClick={() => {
                      const docToEdit = previewDoc;
                      setPreviewDoc(null);
                      openEditModal(docToEdit);
                    }}
                    className="px-4 py-2 rounded-full bg-[#2DD4A0] text-[#0A0D12] text-xs font-bold cursor-pointer"
                  >
                    Attach Scan / PDF
                  </button>
                </div>
              ) : isPdfAttachment(previewDoc.file_type, previewDoc.file_name, previewDoc.file_url) ? (
                <iframe
                  title={previewDoc.title}
                  src={previewDoc.file_url}
                  className="w-full h-[65vh] rounded-xl border border-white/[0.08] bg-white"
                />
              ) : (
                <img
                  src={previewDoc.file_url}
                  alt={previewDoc.title}
                  className="max-h-[68vh] w-auto rounded-xl object-contain border border-white/[0.08]"
                />
              )}
            </div>

            <div className="px-5 py-3 border-t border-white/[0.08] bg-[#11161D] flex flex-wrap items-center justify-between gap-3 text-xs text-white/65">
              <span>
                Doc No:{' '}
                <strong className="font-mono text-white">
                  {previewDoc.document_number || 'Not entered'}
                </strong>
              </span>
              <span>
                Valid Until:{' '}
                <strong className="font-mono text-white">
                  {formatExpiryDate(previewDoc.expiry_date)}
                </strong>
              </span>
            </div>
          </div>
        </div>
      )}

      <OwnerBottomNav />
    </div>
  );
}
