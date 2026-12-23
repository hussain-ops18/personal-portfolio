import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../config/profile';
import { api } from '../services/api';
import BlueprintReveal from './BlueprintReveal';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

const AGENT_CHIPS = [
  { label: 'React UI', color: '#38BDF8' },
  { label: 'Express API', color: '#34D399' },
  { label: 'MongoDB', color: '#4ADE80' },
  { label: 'Python ML', color: '#FACC15' },
  { label: 'JWT Auth', color: '#F472B6' },
  { label: 'Deploy', color: '#FF4D1C' },
];

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'submitting', text: '' });
    try {
      const res = await api.sendContact(form);
      setStatus({ type: 'success', text: res.message || 'Message received! I will reply soon.' });
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Failed to send message.' });
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top 3-Column Editorial Contact Grid */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:pb-14 lg:grid-cols-12">
          {/* Left Callout */}
          <BlueprintReveal sectionId="contact" direction="left" className="lg:col-span-5">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#FF4D1C]">
              Contact
            </p>
            <h2 className="font-display mt-2 text-4xl uppercase leading-[0.94] text-white sm:text-6xl">
              LET&apos;S WORK
              <br />
              <span className="text-[#FF4D1C]">TOGETHER.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Open to Software Engineering, Full-Stack MERN, and AI/Data Science internships.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 bg-[#FF4D1C] px-5 py-3 font-mono-label text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#ff6238]"
              >
                <span>Email Me</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 border border-white/20 px-4 py-3 font-mono-label text-xs uppercase text-zinc-200 transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copied ? 'Copied!' : 'Copy Email'}</span>
              </motion.button>
            </div>
          </BlueprintReveal>

          {/* Middle Direct Channels + Studio Avatar */}
          <BlueprintReveal sectionId="contact" direction="up" delay={0.08} className="lg:col-span-4">
            <div className="mb-5 flex items-center gap-3.5">
              <img
                src={PROFILE.photos.contact}
                alt={PROFILE.photos.contactAlt}
                className="h-14 w-14 shrink-0 border border-white/15 object-cover object-top"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold text-white">{PROFILE.name}</p>
                <p className="font-mono-label text-[10px] uppercase text-[#FF4D1C] sm:text-[11px]">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center justify-between gap-3 py-3.5 text-sm text-zinc-300 transition hover:text-[#FF4D1C]"
              >
                <span className="inline-flex shrink-0 items-center gap-2 font-mono-label text-xs uppercase text-zinc-500">
                  <Mail className="h-3.5 w-3.5 text-[#FF4D1C]" />
                  Email
                </span>
                <span className="truncate font-mono-label text-xs">{PROFILE.email}</span>
              </a>

              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 py-3.5 text-sm text-zinc-300 transition hover:text-[#FF4D1C]"
              >
                <span className="inline-flex shrink-0 items-center gap-2 font-mono-label text-xs uppercase text-zinc-500">
                  <Linkedin className="h-3.5 w-3.5 text-[#FF4D1C]" />
                  LinkedIn
                </span>
                <span className="truncate font-mono-label text-xs">{PROFILE.socials.linkedinHandle}</span>
              </a>

              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 py-3.5 text-sm text-zinc-300 transition hover:text-[#FF4D1C]"
              >
                <span className="inline-flex shrink-0 items-center gap-2 font-mono-label text-xs uppercase text-zinc-500">
                  <Github className="h-3.5 w-3.5 text-[#FF4D1C]" />
                  GitHub
                </span>
                <span className="truncate font-mono-label text-xs">{PROFILE.socials.githubHandle}</span>
              </a>
            </div>
          </BlueprintReveal>

          {/* Right "SHIP IT FOR REAL." Node Cluster */}
          <BlueprintReveal sectionId="contact" direction="right" delay={0.14} className="flex flex-col justify-between lg:col-span-3">
            <div>
              <h3 className="font-display text-3xl uppercase leading-[0.95] text-white sm:text-4xl">
                SHIP IT
                <br />
                <span className="text-[#FF4D1C]">FOR REAL.</span>
              </h3>
              <p className="mt-2 font-mono-label text-[11px] text-zinc-500">
                Full-stack pipeline active on Express + MongoDB.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {AGENT_CHIPS.map((chip) => (
                <span
                  key={chip.label}
                  style={{ borderColor: `${chip.color}55`, color: chip.color }}
                  className="border bg-white/[0.02] px-2.5 py-1 font-mono-label text-[10px] font-semibold uppercase"
                >
                  ● {chip.label}
                </span>
              ))}
            </div>
          </BlueprintReveal>
        </div>

        {/* Bottom MongoDB Inquiry Form */}
        <BlueprintReveal sectionId="contact" direction="up" delay={0.12} className="mt-10 sm:mt-12">
          <div className="border border-white/10 bg-[#0B0B0F] p-5 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl uppercase text-white">
                Send a Direct Message
              </h3>
              <span className="font-mono-label text-[10px] uppercase tracking-widest text-zinc-500">
                Saved directly to MongoDB Inbox
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block font-mono-label text-[10px] uppercase tracking-wider text-zinc-400">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className="w-full border border-white/15 bg-[#070709] px-4 py-2.5 text-sm text-white outline-none transition focus:border-[#FF4D1C]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono-label text-[10px] uppercase tracking-wider text-zinc-400">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@company.com"
                    className="w-full border border-white/15 bg-[#070709] px-4 py-2.5 text-sm text-white outline-none transition focus:border-[#FF4D1C]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono-label text-[10px] uppercase tracking-wider text-zinc-400">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Internship / Collaboration"
                    className="w-full border border-white/15 bg-[#070709] px-4 py-2.5 text-sm text-white outline-none transition focus:border-[#FF4D1C]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-mono-label text-[10px] uppercase tracking-wider text-zinc-400">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={3}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role or project..."
                  className="w-full border border-white/15 bg-[#070709] px-4 py-2.5 text-sm text-white outline-none transition focus:border-[#FF4D1C]"
                />
              </div>

              {status.type === 'success' && (
                <div className="flex items-center gap-2 border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 font-mono-label text-xs text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div className="border border-rose-500/40 bg-rose-500/10 px-4 py-3 font-mono-label text-xs text-rose-300">
                  {status.text}
                </div>
              )}

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={status.type === 'submitting'}
                className="inline-flex items-center gap-2 bg-[#FF4D1C] px-6 py-3 font-mono-label text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#ff6238] disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{status.type === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </motion.button>
            </form>
          </div>
        </BlueprintReveal>
      </div>
    </section>
  );
}
