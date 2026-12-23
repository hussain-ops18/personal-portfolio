import { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../config/profile';
import { api } from '../services/api';
import AnimatedCounter from './AnimatedCounter';

const textReveal = {
  hidden: { opacity: 0, y: 36, filter: 'blur(4px)' },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero({ projectCount, skillCount, resumeUrl }) {
  const [imgError, setImgError] = useState(false);
  const controls = useAnimation();
  const resolvedResumeHref = api.resolveResumeUrl(resumeUrl || PROFILE.resumeUrl);
  const isExternalResume = resolvedResumeHref.startsWith('http');

  useEffect(() => {
    controls.start('visible');
    const onSectionEnter = (e) => {
      if (e.detail?.id === 'home') {
        controls.set('hidden');
        window.requestAnimationFrame(() => controls.start('visible'));
      }
    };
    window.addEventListener('portfolio:section-enter', onSectionEnter);
    return () => window.removeEventListener('portfolio:section-enter', onSectionEnter);
  }, [controls]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-white/10 pb-14 pt-28 sm:pb-16 sm:pt-32"
    >
      {/* Massive Editorial Watermark Behind Portrait */}
      <motion.div
        aria-hidden="true"
        variants={{
          hidden: { opacity: 0, y: -24, scale: 0.96 },
          visible: {
            opacity: 0.92,
            y: 0,
            scale: 1,
            transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
          },
        }}
        initial="hidden"
        animate={controls}
        className="pointer-events-none absolute inset-x-0 top-24 select-none overflow-hidden text-center sm:top-20 lg:top-16"
      >
        <span className="font-display block text-[23vw] leading-[0.82] tracking-tight text-[#FF4D1C] sm:text-[20vw] lg:text-[17.5vw]">
          PORTFOLIO
        </span>
      </motion.div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-8 px-5 sm:gap-10 sm:px-8 lg:grid-cols-12">
        {/* Left Editorial Typography Block */}
        <div className="order-2 lg:order-1 lg:col-span-5 lg:pb-8">
          <motion.p
            variants={textReveal}
            initial="hidden"
            animate={controls}
            custom={0.08}
            className="font-serif-italic text-2xl text-zinc-100 sm:text-3xl"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            variants={textReveal}
            initial="hidden"
            animate={controls}
            custom={0.16}
            className="font-display mt-1 text-5xl uppercase leading-[0.92] text-white sm:text-7xl lg:text-8xl"
          >
            {PROFILE.firstName}
            <br />
            {PROFILE.lastName}
          </motion.h1>

          <motion.p
            variants={textReveal}
            initial="hidden"
            animate={controls}
            custom={0.24}
            className="font-display mt-3 text-lg uppercase leading-tight text-[#FF4D1C] sm:text-2xl"
          >
            {PROFILE.role}
          </motion.p>

          <motion.p
            variants={textReveal}
            initial="hidden"
            animate={controls}
            custom={0.32}
            className="mt-4 max-w-md text-sm leading-relaxed text-zinc-300 sm:mt-5 sm:text-base"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div
            variants={textReveal}
            initial="hidden"
            animate={controls}
            custom={0.4}
            className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7"
          >
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#work"
              className="inline-flex items-center gap-2 bg-[#FF4D1C] px-5 py-3 font-mono-label text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#ff6238]"
            >
              <span>View Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={resolvedResumeHref}
              target={isExternalResume ? '_blank' : undefined}
              rel={isExternalResume ? 'noreferrer' : undefined}
              download={isExternalResume ? undefined : 'Khadhar_Hussain_Resume.pdf'}
              className="inline-flex items-center gap-2 border border-white/20 bg-[#070709]/80 px-5 py-3 font-mono-label text-xs font-semibold uppercase tracking-wider text-zinc-100 backdrop-blur transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </motion.a>
          </motion.div>

          <motion.p
            variants={textReveal}
            initial="hidden"
            animate={controls}
            custom={0.48}
            className="mt-6 font-mono-label text-[10px] uppercase tracking-[0.14em] text-zinc-400 sm:mt-7 sm:text-[11px] sm:tracking-[0.16em]"
          >
            {PROFILE.location} <span className="mx-1.5 text-[#FF4D1C]">·</span>{' '}
            {PROFILE.availability}
          </motion.p>
        </div>

        {/* Center Blended Studio Portrait Cutout */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 40, scale: 0.97 },
            visible: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          initial="hidden"
          animate={controls}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5"
        >
          <div className="relative w-full max-w-[300px] sm:max-w-sm lg:max-w-md">
            {!imgError ? (
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative overflow-hidden"
              >
                <img
                  src={PROFILE.photos.hero}
                  alt={PROFILE.photos.heroAlt}
                  onError={() => setImgError(true)}
                  className="mx-auto max-h-[380px] w-full object-contain object-bottom sm:max-h-[480px] lg:max-h-[560px]"
                  style={{
                    maskImage:
                      'linear-gradient(to bottom, black 80%, transparent 100%)',
                    WebkitMaskImage:
                      'linear-gradient(to bottom, black 80%, transparent 100%)',
                  }}
                />
              </motion.div>
            ) : (
              <div className="flex h-[360px] items-center justify-center rounded-2xl border border-white/10 bg-zinc-900 font-display text-6xl text-[#FF4D1C]">
                {PROFILE.initials}
              </div>
            )}
          </div>
        </motion.div>

        {/* Right Edge Oversized Metric Column (3-col strip on mobile, vertical stack on lg) */}
        <motion.div
          variants={{
            hidden: { opacity: 0, x: 24 },
            visible: {
              opacity: 1,
              x: 0,
              transition: { duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          initial="hidden"
          animate={controls}
          className="order-3 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 lg:col-span-2 lg:flex lg:flex-col lg:items-end lg:gap-6 lg:border-t-0 lg:pb-10 lg:pt-0 lg:text-right"
        >
          <div>
            <span className="font-display block text-3xl leading-none text-[#FF4D1C] sm:text-5xl">
              <AnimatedCounter value={projectCount} />
            </span>
            <span className="mt-1 block font-mono-label text-[9px] uppercase tracking-widest text-zinc-400 sm:text-[10px]">
              Live DB Projects
            </span>
          </div>

          <div>
            <span className="font-display block text-3xl leading-none text-[#FF4D1C] sm:text-5xl">
              <AnimatedCounter value={skillCount} />
            </span>
            <span className="mt-1 block font-mono-label text-[9px] uppercase tracking-widest text-zinc-400 sm:text-[10px]">
              Verified Skills
            </span>
          </div>

          <div>
            <span className="font-display block text-3xl leading-none text-[#FF4D1C] sm:text-5xl">
              &apos;26
            </span>
            <span className="mt-1 block font-mono-label text-[9px] uppercase tracking-widest text-zinc-400 sm:text-[10px]">
              B.Tech AI &amp; DS
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
