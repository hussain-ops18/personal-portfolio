import { useState } from 'react';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import BarcodeGraphic from './BarcodeGraphic';

export default function AdminLogin() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-[82vh] items-center justify-center overflow-hidden px-4 pb-16 pt-24">
      {/* Warm Radial Glow Behind Pass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5A1F]/15 blur-[110px]"
      />

      <motion.div
        initial={{ y: -36, opacity: 0, rotate: -1.5 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        style={{ transformOrigin: 'top center' }}
        className="relative w-full max-w-[350px]"
      >
        {/* V-Shaped Orange Lanyard & Metal Clip */}
        <div aria-hidden="true" className="relative mx-auto flex h-16 w-40 items-end justify-center">
          <span className="absolute bottom-2 left-8 h-20 w-3.5 origin-bottom -rotate-[26deg] bg-[#FF5A1F] shadow-md" />
          <span className="absolute bottom-2 right-8 h-20 w-3.5 origin-bottom rotate-[26deg] bg-[#FF5A1F] shadow-md" />
          <span className="relative z-10 h-5 w-8 rounded-t-md border border-zinc-400/40 bg-zinc-500 shadow" />
        </div>

        {/* Access Pass ID Badge */}
        <div className="overflow-hidden rounded-[22px] border border-white/15 bg-[#1B1B22] shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
          {/* Top Punch Slot */}
          <div className="flex justify-center py-3">
            <span className="h-2.5 w-12 rounded-full bg-[#0A0A0E] ring-1 ring-white/10" />
          </div>

          {/* Vermilion Header Band */}
          <div className="bg-[#FF5A1F] px-6 py-3.5 text-center text-[#09090D]">
            <h1 className="font-display text-3xl uppercase leading-none tracking-wide">
              ACCESS PASS
            </h1>
            <p className="mt-1 font-mono-label text-[10px] font-bold uppercase tracking-[0.22em]">
              OWNER · NO. 001
            </p>
          </div>

          {/* Card Body */}
          <div className="px-6 pb-6 pt-5">
            {/* Circular Avatar Emblem */}
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FF5A1F] bg-[#121218] text-zinc-200 shadow-inner">
              <User className="h-8 w-8" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-400">
                  Email
                </label>
                <input
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@domain.com"
                  className="w-full rounded-xl border border-white/15 bg-[#121218] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-[#FF5A1F]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-400">
                  Password
                </label>
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/15 bg-[#121218] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-[#FF5A1F]"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 font-mono-label text-[11px] text-rose-300">
                  {error}
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={submitting}
                className="mt-1 w-full rounded-full bg-[#FF5A1F] py-2.5 text-sm font-bold text-[#09090D] shadow-lg shadow-[#FF5A1F]/25 transition hover:bg-[#ff713e] disabled:opacity-60"
              >
                {submitting ? 'Verifying...' : 'Tap to enter'}
              </motion.button>
            </form>

            {/* Bottom Vector Barcode */}
            <div className="mt-5 flex justify-center text-zinc-200">
              <BarcodeGraphic className="h-8 w-32" opacity={0.85} />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
