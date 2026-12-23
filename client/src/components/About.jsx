import { useState } from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../config/profile';
import BlueprintReveal from './BlueprintReveal';

const CATEGORIES = ['Frontend', 'Backend', 'Database', 'Tools'];

export default function About({ skills, loading, error }) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="border-b border-white/10 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <BlueprintReveal sectionId="about" direction="left">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#FF4D1C]">
            About
          </p>
          <h2 className="font-display mt-2 text-4xl uppercase leading-[0.94] text-white sm:text-6xl lg:text-7xl">
            {PROFILE.about.headingLead}
            <br />
            <span className="text-[#FF4D1C]">{PROFILE.about.headingAccent}</span>
          </h2>
        </BlueprintReveal>

        {/* Two-column Bio + Studio Portrait */}
        <div className="mt-8 grid grid-cols-1 gap-8 border-b border-white/10 pb-10 sm:mt-10 sm:pb-12 lg:grid-cols-12 lg:items-center">
          <BlueprintReveal sectionId="about" direction="up" delay={0.08} className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:col-span-8">
            <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
              {PROFILE.about.leftColumn}
            </p>
            <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
              {PROFILE.about.rightColumn}
            </p>
          </BlueprintReveal>

          <BlueprintReveal sectionId="about" direction="scale" delay={0.14} className="lg:col-span-4">
            <div className="mx-auto max-w-xs overflow-hidden border border-white/10 bg-[#0C0C10] p-2 lg:max-w-none">
              {!imgError ? (
                <img
                  src={PROFILE.photos.about}
                  alt={PROFILE.photos.aboutAlt}
                  onError={() => setImgError(true)}
                  className="aspect-square w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              ) : (
                <div className="flex aspect-square items-center justify-center font-display text-4xl text-[#FF4D1C]">
                  {PROFILE.initials}
                </div>
              )}
            </div>
          </BlueprintReveal>
        </div>

        {/* 3-Column Bento: Education & Skills | How I Work | Orange Quote Card */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12">
          {/* Col 1: Education & DB-Driven Skills */}
          <BlueprintReveal sectionId="about" direction="left" delay={0.05} className="lg:col-span-5">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-zinc-500">
              Education &amp; Skills
            </p>
            <div className="mt-4">
              <h3 className="text-lg font-bold text-white">{PROFILE.about.education.degree}</h3>
              <p className="font-mono-label text-xs text-zinc-400">
                {PROFILE.about.education.institution}
              </p>
            </div>

            {error && (
              <p className="mt-4 font-mono-label text-xs text-amber-400">
                Skills API error: {error}
              </p>
            )}

            <div className="mt-6 divide-y divide-white/10 border-t border-white/10">
              {loading ? (
                <div className="py-6 font-mono-label text-xs text-zinc-500">
                  Loading skills from MongoDB...
                </div>
              ) : (
                CATEGORIES.map((category) => {
                  const list = skills.filter((s) => s.category === category);
                  return (
                    <div
                      key={category}
                      className="grid grid-cols-12 items-baseline gap-2 py-3 text-xs"
                    >
                      <span className="col-span-4 font-mono-label text-[10px] uppercase tracking-wider text-zinc-500">
                        {category}
                      </span>
                      <span className="col-span-8 text-zinc-200">
                        {list.length > 0 ? list.map((s) => s.name).join(', ') : '—'}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </BlueprintReveal>

          {/* Col 2: How I Work (01-04) */}
          <BlueprintReveal sectionId="about" direction="up" delay={0.1} className="lg:col-span-4">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-zinc-500">
              How I Work
            </p>
            <div className="mt-4 divide-y divide-white/10 border-t border-white/10">
              {PROFILE.about.principles.map((p) => (
                <div key={p.num} className="flex gap-4 py-3.5">
                  <span className="font-display text-xl text-[#FF4D1C]">{p.num}</span>
                  <div>
                    <h4 className="text-sm font-bold text-white">{p.title}</h4>
                    <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">{p.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </BlueprintReveal>

          {/* Col 3: Solid Vermilion Quote Card */}
          <BlueprintReveal sectionId="about" direction="scale" delay={0.16} className="lg:col-span-3">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="flex h-full flex-col justify-between bg-[#FF4D1C] p-6 text-[#070709] shadow-xl shadow-[#FF4D1C]/15 sm:p-7"
            >
              <p className="font-display text-2xl uppercase leading-[1.06] sm:text-3xl">
                {PROFILE.about.quote}
              </p>
              <p className="mt-8 font-mono-label text-xs font-bold uppercase tracking-widest">
                — {PROFILE.firstName}
              </p>
            </motion.div>
          </BlueprintReveal>
        </div>
      </div>
    </section>
  );
}
