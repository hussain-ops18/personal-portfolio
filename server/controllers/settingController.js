import { Setting } from '../models/Setting.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

const MAX_PDF_BYTES = 2 * 1024 * 1024; // 2 MB
const PDF_DATA_PREFIX = 'data:application/pdf;base64,';

function isAllowedResumeUrl(url) {
  return url.startsWith('/') || url.startsWith('https://') || url.startsWith('http://');
}

export const getSettings = asyncHandler(async (_req, res) => {
  const doc = await Setting.findOne({ key: 'site' }).select('-resumePdfBase64');
  if (!doc) {
    return res.json({
      resumeUrl: '/resume.pdf',
      resumeFileName: 'Khadhar_Hussain_Resume.pdf',
      hasUploadedPdf: false,
    });
  }

  const withFlag = await Setting.exists({ key: 'site', resumePdfBase64: { $ne: '' } });
  return res.json({
    resumeUrl: doc.resumeUrl || '/resume.pdf',
    resumeFileName: doc.resumeFileName || 'Khadhar_Hussain_Resume.pdf',
    hasUploadedPdf: Boolean(withFlag),
  });
});

export const updateSettings = asyncHandler(async (req, res) => {
  const { resumeUrl, resumeFileName, resumePdfDataUrl, clearUploadedPdf } = req.body || {};
  const update = { key: 'site' };

  if (clearUploadedPdf) {
    update.resumePdfBase64 = '';
    update.resumeUrl = '/resume.pdf';
    update.resumeFileName = 'Khadhar_Hussain_Resume.pdf';
  }

  if (typeof resumePdfDataUrl === 'string' && resumePdfDataUrl.length > 0) {
    if (!resumePdfDataUrl.startsWith(PDF_DATA_PREFIX)) {
      return res.status(400).json({ message: 'Resume upload must be a valid PDF file.' });
    }
    const base64Part = resumePdfDataUrl.slice(PDF_DATA_PREFIX.length);
    const byteLength = Buffer.byteLength(base64Part, 'base64');
    if (byteLength === 0 || byteLength > MAX_PDF_BYTES) {
      return res.status(400).json({ message: 'Uploaded PDF must be under 2 MB.' });
    }
    update.resumePdfBase64 = base64Part;
    update.resumeFileName = (resumeFileName || 'Khadhar_Hussain_Resume.pdf').replace(/[^\w.-]/g, '_');
    update.resumeUrl = '/api/settings/resume';
  } else if (typeof resumeUrl === 'string') {
    const trimmed = resumeUrl.trim();
    if (!trimmed || !isAllowedResumeUrl(trimmed)) {
      return res.status(400).json({ message: 'Resume URL must start with https://, http://, or /' });
    }
    update.resumeUrl = trimmed;
    if (trimmed !== '/api/settings/resume') {
      update.resumePdfBase64 = '';
    }
    if (resumeFileName) {
      update.resumeFileName = String(resumeFileName).trim();
    }
  }

  const saved = await Setting.findOneAndUpdate({ key: 'site' }, update, {
    new: true,
    upsert: true,
    runValidators: true,
  });

  res.json({
    resumeUrl: saved.resumeUrl,
    resumeFileName: saved.resumeFileName,
    hasUploadedPdf: Boolean(saved.resumePdfBase64),
  });
});

export const downloadResumePdf = asyncHandler(async (_req, res) => {
  const doc = await Setting.findOne({ key: 'site' });
  if (!doc || !doc.resumePdfBase64) {
    return res.status(404).json({ message: 'No uploaded resume PDF found.' });
  }

  const pdfBuffer = Buffer.from(doc.resumePdfBase64, 'base64');
  const safeName = (doc.resumeFileName || 'Resume.pdf').replace(/[^\w.-]/g, '_');
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename="${safeName}"`);
  return res.send(pdfBuffer);
});
