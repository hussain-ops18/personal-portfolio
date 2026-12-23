import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import AdminLogin from '../components/admin/AdminLogin';
import ProjectsManager from '../components/admin/ProjectsManager';
import SkillsManager from '../components/admin/SkillsManager';
import MessagesInbox from '../components/admin/MessagesInbox';
import SettingsManager from '../components/admin/SettingsManager';

function RingStat({ label, count, max = 15, active, onClick }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const ratio = count === 0 ? 0 : Math.min(Math.max(count / max, 0.25), 1);
  const strokeDashoffset = circumference * (1 - ratio);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col items-center gap-2.5 focus:outline-none"
    >
      <div className="relative flex h-24 w-24 items-center justify-center">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 84 84">
          <circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke="#323242"
            strokeWidth="6"
          />
          <motion.circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke={count > 0 ? '#FF5A1F' : '#4A4A5E'}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <span className="absolute font-display text-2xl text-white transition-transform group-hover:scale-110">
          {count}
        </span>
      </div>
      <span
        className={`text-xs font-semibold tracking-wide transition-colors ${
          active ? 'text-[#FF5A1F]' : 'text-zinc-300 group-hover:text-white'
        }`}
      >
        {label}
      </span>
    </button>
  );
}

export default function AdminPage() {
  const { isAuthenticated, checking, token, verifySession, logout } = useAuth();
  const [tab, setTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [messages, setMessages] = useState([]);
  const [settings, setSettings] = useState({ resumeUrl: '/resume.pdf', hasUploadedPdf: false });

  const fetchAll = useCallback(async () => {
    if (!token) return;
    const [projData, skillData, msgData, settingsData] = await Promise.all([
      api.getProjects(),
      api.getSkills(),
      api.getMessages(token),
      api.getSettings(),
    ]);
    setProjects(projData);
    setSkills(skillData);
    setMessages(msgData);
    setSettings(settingsData);
  }, [token]);

  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  useEffect(() => {
    if (!token) return;
    verifySession().then((ok) => {
      if (ok) fetchAll().catch(() => {});
    });
  }, [token, verifySession, fetchAll]);

  if (checking) {
    return (
      <div className="py-32 text-center font-mono-label text-xs uppercase text-zinc-400">
        Verifying access pass...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto min-h-[82vh] max-w-5xl overflow-hidden px-4 pb-20 pt-24 sm:px-8"
    >
      {/* Warm Ambient Top-Left Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none -left-24 -top-10 h-64 w-96 rounded-full bg-[#FF5A1F]/18 blur-[100px] sm:absolute"
      />

      {/* Dashboard Shell Card */}
      <div className="relative rounded-3xl border border-white/10 bg-[#121218]/90 p-5 shadow-2xl sm:p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Dashboard
            </h1>
            <p className="mt-1 inline-flex items-center gap-2 text-xs text-zinc-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span>Portfolio is live</span>
            </p>
          </div>

          <button
            type="button"
            onClick={logout}
            className="text-xs font-medium text-zinc-400 transition hover:text-[#FF5A1F]"
          >
            Sign out
          </button>
        </div>

        {/* 4 Circular Progress Ring KPIs (Click to Switch Tab) */}
        <div className="my-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
          <RingStat
            label="Projects"
            count={projects.length}
            max={10}
            active={tab === 'projects'}
            onClick={() => setTab('projects')}
          />
          <RingStat
            label="Skills"
            count={skills.length}
            max={20}
            active={tab === 'skills'}
            onClick={() => setTab('skills')}
          />
          <RingStat
            label="Inbox"
            count={messages.length}
            max={10}
            active={tab === 'messages'}
            onClick={() => setTab('messages')}
          />
          <RingStat
            label="Resume"
            count={1}
            max={1}
            active={tab === 'settings'}
            onClick={() => setTab('settings')}
          />
        </div>

        {/* Active Tab Content */}
        {tab === 'projects' && (
          <ProjectsManager projects={projects} token={token} onRefresh={fetchAll} />
        )}
        {tab === 'skills' && (
          <SkillsManager skills={skills} token={token} onRefresh={fetchAll} />
        )}
        {tab === 'messages' && (
          <MessagesInbox messages={messages} token={token} onRefresh={fetchAll} />
        )}
        {tab === 'settings' && (
          <SettingsManager settings={settings} token={token} onRefresh={fetchAll} />
        )}
      </div>
    </motion.main>
  );
}
