import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { api } from '../../services/api';
import BarcodeGraphic from './BarcodeGraphic';

const EMPTY_FORM = {
  title: '',
  summary: '',
  description: '',
  techStack: '',
  category: 'Full-Stack',
  imageUrl: '',
  liveUrl: '',
  repoUrl: '',
  featured: false,
  order: 0,
};

export default function ProjectsManager({ projects, token, onRefresh }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const openNew = () => {
    setEditingId('');
    setForm(EMPTY_FORM);
    setError('');
    setDrawerOpen(true);
  };

  const startEdit = (project) => {
    setEditingId(project._id);
    setForm({
      title: project.title || '',
      summary: project.summary || '',
      description: project.description || '',
      techStack: (project.techStack || []).join(', '),
      category: project.category || 'Full-Stack',
      imageUrl: project.imageUrl || '',
      liveUrl: project.liveUrl || '',
      repoUrl: project.repoUrl || '',
      featured: Boolean(project.featured),
      order: project.order || 0,
    });
    setError('');
    setDrawerOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const payload = {
        ...form,
        techStack: form.techStack
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        order: Number(form.order) || 0,
      };
      if (editingId) {
        await api.updateProject(editingId, payload, token);
      } else {
        await api.createProject(payload, token);
      }
      setForm(EMPTY_FORM);
      setEditingId('');
      setDrawerOpen(false);
      await onRefresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await api.deleteProject(id, token);
      if (editingId === id) {
        setEditingId('');
        setForm(EMPTY_FORM);
        setDrawerOpen(false);
      }
      await onRefresh();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-4">
      {error && !drawerOpen && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300">
          {error}
        </div>
      )}

      {/* Ticket-Stub List */}
      <div className="space-y-3">
        {projects.map((project, idx) => {
          const num = String(idx + 1).padStart(2, '0');
          return (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1B1B22] sm:flex-row sm:items-stretch"
            >
              {/* Left Orange Number Badge */}
              <div className="flex shrink-0 items-center justify-center bg-[#FF5A1F] px-5 py-3 font-display text-2xl text-[#09090D] sm:w-20 sm:py-0">
                {num}
              </div>

              {/* Ticket Main Body */}
              <div className="flex flex-1 items-center justify-between gap-4 px-5 py-4">
                <div className="min-w-0">
                  <h3 className="truncate text-base font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-zinc-400">
                    {project.summary}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-semibold text-[#FF5A1F]">
                  {project.category}
                </span>
              </div>

              {/* Perforated Vertical Divider with Top/Bottom Notches */}
              <div className="relative hidden w-px border-l border-dashed border-white/20 sm:block">
                <span className="absolute -left-2 -top-2 h-4 w-4 rounded-full bg-[#121218]" />
                <span className="absolute -bottom-2 -left-2 h-4 w-4 rounded-full bg-[#121218]" />
              </div>

              {/* Right Ticket Stub: Barcode + Edit/Delete */}
              <div className="flex items-center justify-between gap-4 border-t border-dashed border-white/15 px-5 py-3 sm:w-44 sm:flex-col sm:justify-center sm:gap-2 sm:border-t-0">
                <BarcodeGraphic className="h-7 w-24 text-zinc-400" opacity={0.65} />
                <div className="flex items-center gap-4 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => startEdit(project)}
                    className="text-zinc-200 transition hover:text-[#FF5A1F]"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(project._id)}
                    className="text-rose-400 transition hover:text-rose-300"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Centered "+ New ticket" CTA */}
      <div className="flex justify-center pt-4">
        <button
          type="button"
          onClick={openNew}
          className="rounded-full bg-[#FF5A1F] px-8 py-2.5 text-xs font-bold text-[#09090D] shadow-lg shadow-[#FF5A1F]/25 transition hover:-translate-y-0.5 hover:bg-[#ff713e]"
        >
          + New ticket
        </button>
      </div>

      {/* Modal Form Drawer for Creating / Editing a Project Ticket */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSubmit}
              className="relative max-h-[90vh] w-full max-w-lg space-y-3.5 overflow-y-auto rounded-2xl border border-white/15 bg-[#1B1B22] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl uppercase text-white">
                  {editingId ? 'Edit Project Ticket' : 'New Project Ticket'}
                </h2>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close form"
                  className="rounded-full p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <input
                type="text"
                required
                placeholder="Project Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-[#121218] px-3.5 py-2 text-sm text-white outline-none focus:border-[#FF5A1F]"
              />

              <input
                type="text"
                required
                placeholder="Short Summary (1 line)"
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-[#121218] px-3.5 py-2 text-sm text-white outline-none focus:border-[#FF5A1F]"
              />

              <textarea
                required
                rows={3}
                placeholder="Full Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-[#121218] px-3.5 py-2 text-sm text-white outline-none focus:border-[#FF5A1F]"
              />

              <input
                type="text"
                required
                placeholder="Tech Stack (comma-separated, e.g. React, Express, MongoDB)"
                value={form.techStack}
                onChange={(e) => setForm({ ...form, techStack: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-[#121218] px-3.5 py-2 text-sm text-white outline-none focus:border-[#FF5A1F]"
              />

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#121218] px-3 py-2 text-sm text-white outline-none focus:border-[#FF5A1F]"
                >
                  <option value="Full-Stack">Full-Stack</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Other">Other</option>
                </select>
                <input
                  type="number"
                  placeholder="Order"
                  value={form.order}
                  onChange={(e) => setForm({ ...form, order: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#121218] px-3 py-2 text-sm text-white outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <input
                type="url"
                placeholder="Thumbnail Image URL (optional)"
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-[#121218] px-3.5 py-2 text-sm text-white outline-none focus:border-[#FF5A1F]"
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="url"
                  placeholder="Live Demo URL"
                  value={form.liveUrl}
                  onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#121218] px-3 py-2 text-sm text-white outline-none focus:border-[#FF5A1F]"
                />
                <input
                  type="url"
                  placeholder="GitHub Repo URL"
                  value={form.repoUrl}
                  onChange={(e) => setForm({ ...form, repoUrl: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#121218] px-3 py-2 text-sm text-white outline-none focus:border-[#FF5A1F]"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-zinc-300">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="accent-[#FF5A1F]"
                />
                <span>Mark as Featured Project</span>
              </label>

              {error && <p className="text-xs text-rose-400">{error}</p>}

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-[#FF5A1F] px-6 py-2 text-xs font-bold text-[#09090D] transition hover:bg-[#ff713e] disabled:opacity-60"
                >
                  {saving ? 'Saving...' : editingId ? 'Save Ticket' : 'Issue Ticket'}
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
