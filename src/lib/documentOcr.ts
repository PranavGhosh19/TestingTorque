'use client';

import { DocumentCategory, Vehicle } from './types';
import { DOCUMENT_CATEGORY_META } from './documentStorage';

export type OcrConfidence = 'high' | 'medium' | 'low';

export interface DocumentOcrResult {
  rawText: string;
  detectedCategory: DocumentCategory;
  detectedLabel: string;
  confidence: OcrConfidence;
  matchedSignals: string[];
  extractedTitle: string;
  extractedNumber?: string;
  extractedExpiryDate?: string; // YYYY-MM-DD
  extractedRegistration?: string;
  matchedVehicleId?: string;
  sourceMethod: 'pdf_text' | 'pdf_ocr' | 'image_ocr' | 'filename_fallback';
  ocrWarning?: string;
}

interface RuleSet {
  category: DocumentCategory;
  patterns: Array<{ regex: RegExp; weight: number; label: string }>;
  filenameRegex: RegExp;
}

const CLASSIFICATION_RULES: RuleSet[] = [
  {
    category: 'rc',
    filenameRegex: /(?:^|[\W_])(rc|regn|registration|vahan|parivahan)(?:$|[\W_])/i,
    patterns: [
      { regex: /certificate\s+of\s+registration/i, weight: 4.5, label: 'Certificate of Registration' },
      { regex: /registration\s+certificate/i, weight: 4.5, label: 'Registration Certificate' },
      { regex: /\bform\s*[- ]?23a?\b/i, weight: 3.5, label: 'Form 23 / 23A' },
      { regex: /\b(?:parivahan|vahan|mparivahan)\b/i, weight: 3.0, label: 'Parivahan / Vahan' },
      { regex: /chassis\s*(?:no|number)/i, weight: 2.5, label: 'Chassis No' },
      { regex: /engine\s*(?:no|number|motor)/i, weight: 2.5, label: 'Engine No' },
      { regex: /registering\s+authority/i, weight: 3.0, label: 'Registering Authority' },
      { regex: /\b(?:unladen\s+weight|cubic\s+capacity|wheel\s+base|seating\s+cap|fuel\s+used)\b/i, weight: 2.0, label: 'Vehicle Specs' },
      { regex: /\b(?:regn\.?\s*(?:no|number|date|validity)|owner\s*serial|hypothecated)\b/i, weight: 2.5, label: 'Registration Details' },
    ],
  },
  {
    category: 'insurance',
    filenameRegex: /(?:^|[\W_])(insur|policy|acko|digit|ergo|lombard|bajaj|icici|hdfc|tataaig)(?:$|[\W_])/i,
    patterns: [
      { regex: /(?:certificate\s+of\s+insurance|motor\s+insurance|private\s+car\s+package|two\s+wheeler\s+package)/i, weight: 4.5, label: 'Motor Insurance' },
      { regex: /policy\s*(?:schedule|no|number|#)/i, weight: 3.5, label: 'Policy Number' },
      { regex: /\b(?:insured\s+declared\s+value|idv)\b/i, weight: 3.5, label: 'IDV' },
      { regex: /period\s+of\s+insurance/i, weight: 3.5, label: 'Period of Insurance' },
      { regex: /\b(?:own\s+damage|third\s+party|zero\s+depreciation|no\s+claim\s+bonus|ncb)\b/i, weight: 2.5, label: 'Coverage Terms' },
      { regex: /\b(?:irdai|insurer|premium|sum\s+insured|cover\s+note)\b/i, weight: 2.0, label: 'Insurer / Premium' },
      { regex: /\b(?:hdfc\s*ergo|icici\s*lombard|bajaj\s*allianz|tata\s*aig|acko|go\s*digit|sbi\s*general|reliance\s*general|new\s*india\s*assurance|united\s*india|oriental\s*insurance)\b/i, weight: 3.0, label: 'Insurance Provider' },
    ],
  },
  {
    category: 'puc',
    filenameRegex: /(?:^|[\W_])(puc|pucc|pollution|emission)(?:$|[\W_])/i,
    patterns: [
      { regex: /pollution\s+under\s+control/i, weight: 5.0, label: 'Pollution Under Control' },
      { regex: /\bp\.?u\.?c\.?c?\b/i, weight: 3.5, label: 'PUC / PUCC' },
      { regex: /\b(?:emission\s+test|idle\s+emission|carbon\s+monoxide|hydrocarbon|smoke\s+density)\b/i, weight: 3.5, label: 'Emission Readings' },
      { regex: /\b(?:bharat\s+stage|bs[-\s]?(?:iv|vi|4|6))\b/i, weight: 2.0, label: 'Bharat Stage' },
      { regex: /\b(?:testing\s+(?:centre|center|station)|puc\s+valid)\b/i, weight: 3.0, label: 'Testing Centre' },
    ],
  },
  {
    category: 'dl',
    filenameRegex: /(?:^|[\W_])(dl|licen[cs]e|driving|sarathi)(?:$|[\W_])/i,
    patterns: [
      { regex: /(?:indian\s+union\s+)?driving\s+licen[cs]e/i, weight: 5.0, label: 'Driving Licence' },
      { regex: /\b(?:d\.?l\.?\s*(?:no|number)|sarathi)\b/i, weight: 3.5, label: 'DL Number' },
      { regex: /\b(?:authori[sz]ation\s+to\s+drive|class\s+of\s+vehicle|lmv|mcwg|mcwog)\b/i, weight: 3.0, label: 'Vehicle Class (LMV/MCWG)' },
      { regex: /\b(?:validity\s*\(?(?:nt|tr)\)?|non[- ]?transport|licensing\s+authority)\b/i, weight: 3.0, label: 'Licence Validity' },
      { regex: /\b(?:blood\s+group|date\s+of\s+birth|s\/d\/w\s+of|holder['’]?s?\s+signature)\b/i, weight: 2.0, label: 'Holder Details' },
    ],
  },
];

const MONTHS: Record<string, number> = {
  jan: 1, january: 1,
  feb: 2, february: 2,
  mar: 3, march: 3,
  apr: 4, april: 4,
  may: 5,
  jun: 6, june: 6,
  jul: 7, july: 7,
  aug: 8, august: 8,
  sep: 9, sept: 9, september: 9,
  oct: 10, october: 10,
  nov: 11, november: 11,
  dec: 12, december: 12,
};

function toIsoDate(year: number, month: number, day: number): string | undefined {
  if (year < 1980 || year > 2099 || month < 1 || month > 12 || day < 1 || day > 31) {
    return undefined;
  }
  const dt = new Date(year, month - 1, day);
  if (dt.getFullYear() !== year || dt.getMonth() !== month - 1 || dt.getDate() !== day) {
    return undefined;
  }
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function normalizePlate(plate: string): string {
  return plate.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
}

function formatIndianPlate(raw: string): string {
  const clean = normalizePlate(raw);
  const std = clean.match(/^([A-Z]{2})(\d{1,2})([A-Z]{1,3})(\d{3,4})$/);
  if (std) {
    return `${std[1]} ${std[2].padStart(2, '0')} ${std[3]} ${std[4]}`;
  }
  const bh = clean.match(/^(\d{2})(BH)(\d{4})([A-Z]{1,2})$/);
  if (bh) {
    return `${bh[1]} ${bh[2]} ${bh[3]} ${bh[4]}`;
  }
  return raw.trim().toUpperCase();
}

export function extractIndianPlate(text: string): string | undefined {
  const bhMatch = text.match(/\b(\d{2}\s*-?\s*BH\s*-?\s*\d{4}\s*-?\s*[A-Z]{1,2})\b/i);
  if (bhMatch) return formatIndianPlate(bhMatch[1]);

  const stdMatches = text.match(/\b([A-Z]{2}\s*[-\s]?\s*\d{1,2}\s*[-\s]?\s*[A-Z]{1,3}\s*[-\s]?\s*\d{3,4})\b/gi);
  if (!stdMatches) return undefined;

  for (const candidate of stdMatches) {
    const normalized = normalizePlate(candidate);
    // Skip DL numbers that look like DL0120190012345 (13+ chars with 4-digit year in middle)
    if (normalized.length >= 8 && normalized.length <= 11 && !/\d{4}\d{4}/.test(normalized)) {
      return formatIndianPlate(candidate);
    }
  }
  return undefined;
}

function extractCandidateDates(text: string): Array<{ iso: string; index: number; contextScore: number }> {
  const results: Array<{ iso: string; index: number; contextScore: number }> = [];
  const patterns: Array<{
    regex: RegExp;
    parse: (m: RegExpExecArray) => string | undefined;
  }> = [
    {
      // DD/MM/YYYY or DD-MM-YYYY or DD.MM.YYYY
      regex: /\b(\d{1,2})[/.\-](\d{1,2})[/.\-](\d{4})\b/g,
      parse: (m) => toIsoDate(Number(m[3]), Number(m[2]), Number(m[1])),
    },
    {
      // YYYY-MM-DD or YYYY/MM/DD
      regex: /\b(\d{4})[/\-](\d{1,2})[/\-](\d{1,2})\b/g,
      parse: (m) => toIsoDate(Number(m[1]), Number(m[2]), Number(m[3])),
    },
    {
      // DD MMM YYYY or DD-MMM-YYYY
      regex: /\b(\d{1,2})[\s\-]+(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t|tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)[\s,\-]+(\d{4})\b/gi,
      parse: (m) => {
        const mon = MONTHS[m[2].toLowerCase()];
        return mon ? toIsoDate(Number(m[3]), mon, Number(m[1])) : undefined;
      },
    },
  ];

  const expiryKeywords =
    /(?:valid\s*(?:up\s*to|till|until)|expir(?:y|es|ing)(?:\s*date|\s*on)?|validity(?:\s*\(?(?:nt|tr)\)?)?|regn\.?\s*validity|fitness\s*valid|\bto\b\s*[:\-])/i;
  const issueOrBirthKeywords =
    /(?:date\s+of\s+(?:issue|birth|regn|registration)|issue\s*date|issued\s*on|\bdob\b|from\s*[:\-]|mfg)/i;

  for (const { regex, parse } of patterns) {
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      const iso = parse(match);
      if (!iso) continue;

      const start = Math.max(0, match.index - 45);
      const before = text.slice(start, match.index);
      let score = 0;

      if (expiryKeywords.test(before)) score += 5;
      if (issueOrBirthKeywords.test(before) && !expiryKeywords.test(before.slice(-18))) score -= 4;

      // Prefer future or recent dates over birth dates (e.g. < 2010)
      const year = Number(iso.slice(0, 4));
      if (year >= 2024) score += 2;
      else if (year < 2015) score -= 5;

      results.push({ iso, index: match.index, contextScore: score });
    }
  }

  return results;
}

function extractExpiryDate(text: string): string | undefined {
  const candidates = extractCandidateDates(text);
  if (candidates.length === 0) return undefined;

  candidates.sort((a, b) => {
    if (b.contextScore !== a.contextScore) return b.contextScore - a.contextScore;
    return b.iso.localeCompare(a.iso);
  });

  const best = candidates[0];
  if (best.contextScore < 0) return undefined;
  return best.iso;
}

function extractDocumentNumber(
  text: string,
  category: DocumentCategory,
  plate?: string
): string | undefined {
  if (category === 'dl') {
    const dlRegex = /\b([A-Z]{2}[-\s]?\d{2}[-\s]?(?:19|20)\d{2}[-\s]?\d{6,7})\b/;
    const dlMatch = text.match(dlRegex);
    if (dlMatch) return dlMatch[1].replace(/\s+/g, ' ').trim().toUpperCase();

    const labeledDl = text.match(/(?:d\.?l\.?|licen[cs]e)\s*(?:no|number|#)\s*[:.\-]?\s*([A-Z0-9/\- ]{8,24})/i);
    if (labeledDl) return labeledDl[1].trim().toUpperCase();
  }

  if (category === 'insurance') {
    const policyMatch = text.match(
      /policy\s*(?:no|number|#)\s*[:.\-]?\s*([A-Z0-9][A-Z0-9/\-_]{5,30})/i
    );
    if (policyMatch) return policyMatch[1].trim().toUpperCase();
  }

  if (category === 'puc') {
    const pucMatch = text.match(
      /(?:certificate|puc|pucc|sl\.?)\s*(?:no|number|#)\s*[:.\-]?\s*([A-Z0-9][A-Z0-9/\-_]{4,26})/i
    );
    if (pucMatch) return pucMatch[1].trim().toUpperCase();
  }

  if (category === 'rc') {
    if (plate) return plate;
    const rcMatch = text.match(/(?:regn\.?|registration)\s*(?:no|number)\s*[:.\-]?\s*([A-Z0-9 -]{6,16})/i);
    if (rcMatch) return rcMatch[1].trim().toUpperCase();
  }

  if (plate) return plate;

  const genericMatch = text.match(
    /(?:doc(?:ument)?|ref(?:erence)?|certificate)\s*(?:no|number|#)\s*[:.\-]?\s*([A-Z0-9][A-Z0-9/\-_]{4,24})/i
  );
  return genericMatch ? genericMatch[1].trim().toUpperCase() : undefined;
}

/**
 * Classifies extracted text into RC, Insurance, PUC, Driving License, or Other and pulls key fields.
 */
export function identifyDocumentFromText(
  rawText: string,
  fileName: string = '',
  vehicles: Vehicle[] = [],
  sourceMethod: DocumentOcrResult['sourceMethod'] = 'image_ocr'
): DocumentOcrResult {
  const normalized = rawText.replace(/\r/g, '\n');

  const scores = CLASSIFICATION_RULES.map((rule) => {
    let score = 0;
    const signals: string[] = [];

    for (const p of rule.patterns) {
      if (p.regex.test(normalized)) {
        score += p.weight;
        if (!signals.includes(p.label)) {
          signals.push(p.label);
        }
      }
    }

    if (fileName && rule.filenameRegex.test(fileName)) {
      score += 1.5;
      signals.push('Filename match');
    }

    return { category: rule.category, score, signals };
  });

  scores.sort((a, b) => b.score - a.score);
  const top = scores[0];
  const second = scores[1];

  let detectedCategory: DocumentCategory = 'other';
  let confidence: OcrConfidence = 'low';
  let matchedSignals: string[] = [];

  if (top.score >= 5 && top.score - second.score >= 2) {
    detectedCategory = top.category;
    confidence = 'high';
    matchedSignals = top.signals.slice(0, 4);
  } else if (top.score >= 2.5) {
    detectedCategory = top.category;
    confidence = 'medium';
    matchedSignals = top.signals.slice(0, 4);
  } else if (top.score >= 1.5) {
    detectedCategory = top.category;
    confidence = 'low';
    matchedSignals = top.signals.slice(0, 3);
  }

  const extractedRegistration = extractIndianPlate(normalized);
  const extractedExpiryDate = extractExpiryDate(normalized);
  const extractedNumber = extractDocumentNumber(
    normalized,
    detectedCategory,
    extractedRegistration
  );

  let matchedVehicleId: string | undefined;
  if (extractedRegistration && vehicles.length > 0) {
    const target = normalizePlate(extractedRegistration);
    const matched = vehicles.find((v) => normalizePlate(v.registration_number || '') === target);
    if (matched) matchedVehicleId = matched.id;
  }

  const meta = DOCUMENT_CATEGORY_META[detectedCategory];

  return {
    rawText: normalized.trim(),
    detectedCategory,
    detectedLabel: meta.label,
    confidence,
    matchedSignals,
    extractedTitle: meta.defaultTitle,
    extractedNumber,
    extractedExpiryDate,
    extractedRegistration,
    matchedVehicleId,
    sourceMethod,
  };
}

function preprocessImageForOcr(file: File): Promise<HTMLCanvasElement | File> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        // Upscale smaller images so Tesseract reads dense RC / PUC text clearly
        const minTargetWidth = 1400;
        const maxTargetWidth = 2200;
        let width = img.naturalWidth || img.width;
        let height = img.naturalHeight || img.height;

        if (width < minTargetWidth) {
          const scale = Math.min(2.5, minTargetWidth / Math.max(1, width));
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        } else if (width > maxTargetWidth) {
          const scale = maxTargetWidth / width;
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          resolve(file);
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.filter = 'grayscale(100%) contrast(125%)';
        ctx.drawImage(img, 0, 0, width, height);
        URL.revokeObjectURL(url);
        resolve(canvas);
      } catch {
        URL.revokeObjectURL(url);
        resolve(file);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(file);
    };
    img.src = url;
  });
}

async function runTesseractOnSource(
  source: HTMLCanvasElement | File,
  onProgress?: (progress: number, statusLabel: string) => void
): Promise<string> {
  const { createWorker } = await import('tesseract.js');
  const worker = await createWorker('eng', 1, {
    workerPath: '/workers/tesseract-worker.min.js',
    workerBlobURL: false,
    corePath: '/workers/tesseract-core/',
    langPath: '/workers/tesseract-lang/',
    logger: (m) => {
      if (onProgress && typeof m.progress === 'number') {
        const pct = Math.max(5, Math.min(98, Math.round(m.progress * 100)));
        const label =
          m.status === 'recognizing text'
            ? `Reading text (${pct}%)...`
            : 'Preparing OCR engine...';
        onProgress(pct, label);
      }
    },
  });

  try {
    const result = await worker.recognize(source);
    return result?.data?.text || '';
  } finally {
    await worker.terminate();
  }
}

async function extractPdfTextOrCanvas(
  file: File,
  onProgress?: (progress: number, statusLabel: string) => void
): Promise<{ text: string; canvasForOcr?: HTMLCanvasElement }> {
  onProgress?.(15, 'Reading PDF pages...');
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = '/workers/pdf.worker.min.mjs';

  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjs.getDocument({
    data: buffer,
    standardFontDataUrl: '/workers/pdf-standard-fonts/',
  });
  const pdf = await loadingTask.promise;

  try {
    const pageLimit = Math.min(pdf.numPages, 3);
    let combinedText = '';

    for (let pageNum = 1; pageNum <= pageLimit; pageNum += 1) {
      const page = await pdf.getPage(pageNum);
      const content = await page.getTextContent();
      const strings = content.items
        .map((item) => ('str' in item ? item.str : ''))
        .filter(Boolean);
      combinedText += strings.join(' ') + '\n';
    }

    if (combinedText.replace(/\s+/g, '').length >= 40) {
      onProgress?.(95, 'Identifying PDF document...');
      return { text: combinedText };
    }

    // Fallback for scanned image-only PDF: render page 1 to canvas for OCR
    onProgress?.(25, 'Scanned PDF detected — preparing OCR...');
    const firstPage = await pdf.getPage(1);
    const viewport = firstPage.getViewport({ scale: 2 });
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);
    const ctx = canvas.getContext('2d');
    if (ctx) {
      await firstPage.render({ canvas, canvasContext: ctx, viewport }).promise;
      return { text: combinedText, canvasForOcr: canvas };
    }
    return { text: combinedText };
  } finally {
    await pdf.cleanup();
    await loadingTask.destroy();
  }
}

/**
 * Runs OCR / PDF text extraction on an uploaded document and identifies document type & key fields.
 */
export async function analyzeUploadedDocumentWithOcr(
  file: File,
  vehicles: Vehicle[] = [],
  onProgress?: (progress: number, statusLabel: string) => void
): Promise<DocumentOcrResult> {
  const isPdf =
    file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

  try {
    if (isPdf) {
      const { text, canvasForOcr } = await extractPdfTextOrCanvas(file, onProgress);
      if (!canvasForOcr) {
        onProgress?.(100, 'Document identified');
        return identifyDocumentFromText(text, file.name, vehicles, 'pdf_text');
      }
      const ocrText = await runTesseractOnSource(canvasForOcr, onProgress);
      onProgress?.(100, 'Document identified');
      return identifyDocumentFromText(`${text}\n${ocrText}`, file.name, vehicles, 'pdf_ocr');
    }

    onProgress?.(10, 'Enhancing image for OCR...');
    const preparedSource = await preprocessImageForOcr(file);
    const ocrText = await runTesseractOnSource(preparedSource, onProgress);
    onProgress?.(100, 'Document identified');
    return identifyDocumentFromText(ocrText, file.name, vehicles, 'image_ocr');
  } catch (err: unknown) {
    const fallback = identifyDocumentFromText('', file.name, vehicles, 'filename_fallback');
    const detail = err instanceof Error ? err.message : 'OCR engine unavailable';
    return {
      ...fallback,
      ocrWarning: `OCR text recognition could not complete (${detail}). Please verify document type and fields manually.`,
    };
  }
}
