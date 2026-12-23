import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ADMIN_PATH } from '../config/routes';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'track-record', label: 'Journey', href: '#track-record' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

const TAG_CLIP_PATH = 'polygon(16% 0%, 84% 0%, 100% 30%, 100% 100%, 0% 100%, 0% 30%)';

function HangingTag({ label, href, isActive, onClick, index }) {
  return (
    <motion.a
      href={href}
      onClick={onClick}
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 18,
        delay: 0.08 * index,
      }}
      whileHover={{
        rotate: [0, -3, 2.5, 0],
        transition: { duration: 0.45 },
      }}
      style={{ transformOrigin: 'top center' }}
      className="group relative flex flex-col items-center focus:outline-none"
    >
      {/* Vertical Cord / String */}
      <motion.span
        aria-hidden="true"
        animate={{
          height: isActive ? 22 : 10,
          backgroundColor: isActive ? '#FF5A1F' : '#52525B',
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        className="block w-[1.5px]"
      />

      {/* Chamfered Hanging Tag Body */}
      <motion.div
        animate={{
          backgroundColor: isActive ? '#FF5A1F' : '#1E1E24',
          color: isActive ? '#070709' : '#F5F5F7',
        }}
        whileHover={!isActive ? { backgroundColor: '#2A2A34' } : undefined}
        transition={{ duration: 0.2 }}
        style={{ clipPath: TAG_CLIP_PATH }}
        className="relative flex min-w-[54px] flex-col items-center justify-center px-2.5 pb-2 pt-3.5 shadow-lg shadow-black/60 sm:min-w-[88px] sm:px-5 sm:pb-2.5 sm:pt-4"
      >
        {/* Eyelet Hole */}
        <span
          aria-hidden="true"
          className="absolute top-1.5 h-1.5 w-1.5 rounded-full bg-[#070709] sm:top-2 sm:h-2 sm:w-2"
        />
        <span className="text-[11px] font-bold tracking-wide sm:text-sm">{label}</span>
      </motion.div>
    </motion.a>
  );
}

export default function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const clickLockUntilRef = useRef(0);
  const location = useLocation();
  const isAdmin =
    location.pathname === ADMIN_PATH || location.pathname.startsWith(`${ADMIN_PATH}/`);

  useEffect(() => {
    if (isAdmin) return undefined;

    const handleScroll = () => {
      if (Date.now() < clickLockUntilRef.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveId('contact');
        return;
      }

      const threshold = window.innerHeight * 0.38;
      let current = 'home';

      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isAdmin]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-[#070709]/95 via-[#070709]/65 to-transparent pb-4 pt-3 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto mx-auto max-w-3xl px-3 sm:px-8"
      >
        {/* Horizontal Hanging Rail */}
        <div className="h-[1.5px] w-full bg-zinc-500/70" />

        {!isAdmin ? (
          <div className="flex items-start justify-center gap-2 sm:gap-8">
            {NAV_LINKS.map((item, idx) => (
              <HangingTag
                key={item.id}
                label={item.label}
                href={item.href}
                index={idx}
                isActive={activeId === item.id}
                onClick={() => {
                  clickLockUntilRef.current = Date.now() + 700;
                  setActiveId(item.id);
                  window.dispatchEvent(
                    new CustomEvent('portfolio:section-enter', { detail: { id: item.id } })
                  );
                }}
              />
            ))}
          </div>
        ) : (
          <div className="flex items-start justify-center">
            <Link
              to="/"
              className="group relative flex flex-col items-center focus:outline-none"
            >
              <span className="block h-4 w-[1.5px] bg-[#FF5A1F]" />
              <div
                style={{ clipPath: TAG_CLIP_PATH }}
                className="relative flex items-center justify-center bg-[#FF5A1F] px-6 pb-2.5 pt-4 text-xs font-bold text-[#070709] shadow-lg"
              >
                <span className="absolute top-2 h-2 w-2 rounded-full bg-[#070709]" />
                <span>← Portfolio</span>
              </div>
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
