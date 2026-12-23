import { useState } from 'react';
import { api } from '../../services/api';
import BarcodeGraphic from './BarcodeGraphic';

const EMPTY_SKILL = { name: '', category: 'Frontend', level: 'Intermediate', order: 0 };

export default function SkillsManager({ skills, token, onRefresh }) {
  const [form, setForm] = useState(EMPTY_SKILL);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await api.createSkill({ ...form, order: Number(form.order) || 0 }, token);
      setForm(EMPTY_SKILL);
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
      await api.deleteSkill(id, token);
      await onRefresh();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-5">
      {/* Compact Inline Add-Skill Bar */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-[#1B1B22] p-4 sm:grid-cols-12"
      >
        <input
          type="text"
          required
          placeholder="Skill Name (e.g. TypeScript)"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="rounded-xl border border-white/15 bg-[#121218] px-3.5 py-2 text-sm text-white outline-none focus:border-[#FF5A1F] sm:col-span-5"
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="rounded-xl border border-white/15 bg-[#121218] px-3 py-2 text-sm text-white outline-none focus:border-[#FF5A1F] sm:col-span-3"
        >
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
          <option value="Database">Database</option>
          <option value="Tools">Tools</option>
        </select>
        <select
          value={form.level}
          onChange={(e) => setForm({ ...form, level: e.target.value })}
          className="rounded-xl border border-white/15 bg-[#121218] px-3 py-2 text-sm text-white outline-none focus:border-[#FF5A1F] sm:col-span-2"
        >
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-[#FF5A1F] px-4 py-2 text-xs font-bold text-[#09090D] transition hover:bg-[#ff713e] disabled:opacity-60 sm:col-span-2"
        >
          {saving ? 'Adding...' : '+ Add Skill'}
        </button>
      </form>

      {error && <p className="text-xs text-rose-400">{error}</p>}

      {/* Ticket-Style Skill Badges */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {skills.map((skill, idx) => (
          <div
            key={skill._id}
            className="flex items-stretch overflow-hidden rounded-2xl border border-white/10 bg-[#1B1B22]"
          >
            <div className="flex w-14 shrink-0 items-center justify-center bg-[#FF5A1F] font-display text-lg text-[#09090D]">
              {String(idx + 1).padStart(2, '0')}
            </div>
            <div className="flex flex-1 items-center justify-between gap-3 px-4 py-3">
              <div>
                <p className="text-sm font-bold text-white">{skill.name}</p>
                <p className="text-[11px] font-medium text-[#FF5A1F]">
                  {skill.category} · {skill.level}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <BarcodeGraphic className="hidden h-5 w-14 text-zinc-500 sm:block" opacity={0.5} />
                <button
                  type="button"
                  onClick={() => handleDelete(skill._id)}
                  className="text-xs font-semibold text-rose-400 hover:text-rose-300"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
