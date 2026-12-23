import { useState } from 'react';
import { CheckCircle2, ExternalLink, FileText, RotateCcw, Upload } from 'lucide-react';
import { api } from '../../services/api';
import BarcodeGraphic from './BarcodeGraphic';

const MAX_FILE_BYTES = 2 * 1024 * 1024;

export default function SettingsManager({ settings, token, onRefresh }) {
  const [resumeUrl, setResumeUrl] = useState(settings?.resumeUrl || '/resume.pdf');
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const handleSaveUrl = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: 'idle', text: '' });
    try {
      await api.updateSettings({ resumeUrl }, token);
      await onRefresh();
      setStatus({ type: 'success', text: 'Resume link updated!' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handlePdfUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setStatus({ type: 'error', text: 'Please select a valid .pdf file.' });
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setStatus({ type: 'error', text: 'PDF file must be under 2 MB.' });
      return;
    }

    setSaving(true);
    setStatus({ type: 'idle', text: '' });
    try {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error('Failed to read PDF file.'));
        reader.readAsDataURL(file);
      });

      const updated = await api.updateSettings(
        { resumePdfDataUrl: dataUrl, resumeFileName: file.name },
        token
      );
      setResumeUrl(updated.resumeUrl);
      await onRefresh();
      setStatus({ type: 'success', text: `Uploaded "${file.name}" to MongoDB!` });
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
      e.target.value = '';
    }
  };

  const handleResetSample = async () => {
    setSaving(true);
    setStatus({ type: 'idle', text: '' });
    try {
      const updated = await api.updateSettings({ clearUploadedPdf: true }, token);
      setResumeUrl(updated.resumeUrl);
      await onRefresh();
      setStatus({ type: 'success', text: 'Reset to default sample resume (/resume.pdf).' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const activePreviewUrl = api.resolveResumeUrl(settings?.resumeUrl || '/resume.pdf');

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="space-y-5 rounded-2xl border border-white/10 bg-[#1B1B22] p-6 lg:col-span-7">
        <div>
          <h2 className="text-base font-bold text-white">Resume Pass Configuration</h2>
          <p className="mt-1 text-xs text-zinc-400">
            Upload your PDF directly (up to 2 MB, saved in MongoDB) or paste a Google Drive / PDF link.
          </p>
        </div>

        <form onSubmit={handleSaveUrl} className="space-y-2.5">
          <label className="block text-xs font-medium text-zinc-400">
            Paste Resume Link
          </label>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <input
              type="text"
              required
              value={resumeUrl}
              onChange={(e) => setResumeUrl(e.target.value)}
              placeholder="https://drive.google.com/file/d/.../view"
              className="flex-1 rounded-xl border border-white/15 bg-[#121218] px-3.5 py-2 text-sm text-white outline-none focus:border-[#FF5A1F]"
            />
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-[#FF5A1F] px-5 py-2 text-xs font-bold text-[#09090D] transition hover:bg-[#ff713e] disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Link'}
            </button>
          </div>
        </form>

        <div className="border-t border-dashed border-white/15 pt-4">
          <label className="mb-2.5 block text-xs font-medium text-zinc-400">
            Or Upload PDF File (Max 2 MB)
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FF5A1F]/15 px-4 py-2 text-xs font-semibold text-[#FF5A1F] ring-1 ring-[#FF5A1F]/40 transition hover:bg-[#FF5A1F] hover:text-[#09090D]">
              <Upload className="h-3.5 w-3.5" />
              <span>Choose PDF</span>
              <input
                type="file"
                accept="application/pdf"
                disabled={saving}
                onChange={handlePdfUpload}
                className="hidden"
              />
            </label>

            <button
              type="button"
              onClick={handleResetSample}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-300 transition hover:border-[#FF5A1F]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Sample</span>
            </button>
          </div>
        </div>

        {status.type === 'success' && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{status.text}</span>
          </div>
        )}
        {status.type === 'error' && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300">
            {status.text}
          </div>
        )}
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1B1B22] p-6 lg:col-span-5">
        <div>
          <div className="flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-[#FF5A1F]" />
            <h3 className="text-base font-bold text-white">Active Resume Stub</h3>
          </div>

          <dl className="mt-4 space-y-3 text-xs">
            <div>
              <dt className="text-zinc-500">Source</dt>
              <dd className="mt-0.5 font-medium text-zinc-200">
                {settings?.hasUploadedPdf
                  ? `Uploaded PDF (${settings.resumeFileName})`
                  : settings?.resumeUrl === '/resume.pdf'
                    ? 'Default Sample Placeholder (/resume.pdf)'
                    : 'External Link'}
              </dd>
            </div>
            <div>
              <dt className="text-zinc-500">Target URL</dt>
              <dd className="mt-0.5 break-all font-mono-label text-[#FF5A1F]">
                {settings?.resumeUrl || '/resume.pdf'}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-dashed border-white/15 pt-4">
          <a
            href={activePreviewUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Preview</span>
          </a>
          <BarcodeGraphic className="h-7 w-24 text-zinc-400" opacity={0.6} />
        </div>
      </div>
    </div>
  );
}
