import { motion } from 'framer-motion';
import { PROFILE } from '../config/profile';
import BlueprintReveal from './BlueprintReveal';
import AnimatedCounter from './AnimatedCounter';

export default function Timeline({ skillCount }) {
  return (
    <section id="track-record" className="border-b border-white/10 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:gap-12 sm:px-8 lg:grid-cols-12">
        {/* Left Editorial Metric Block */}
        <BlueprintReveal sectionId="track-record" direction="left" className="lg:col-span-5">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#FF4D1C]">
            Track Record
          </p>
          <h2 className="font-display mt-2 text-4xl uppercase leading-[0.94] text-white sm:text-6xl">
            BUILT FAST.
            <br />
            <span className="text-[#FF4D1C]">SHIPPED REAL.</span>
          </h2>

          <div className="mt-6 sm:mt-8">
            <span className="font-display block text-6xl leading-none text-[#FF4D1C] sm:text-8xl">
              <AnimatedCounter value={skillCount} />.
            </span>
            <p className="mt-3 max-w-xs font-mono-label text-xs leading-relaxed text-zinc-400">
              Full-stack skills &amp; automated backend checks running end-to-end across React,
              Express, and MongoDB Atlas.
            </p>
          </div>
        </BlueprintReveal>

        {/* Right Ruled Milestones List */}
        <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
          {PROFILE.trackRecord.map((item, idx) => (
            <BlueprintReveal key={item.role} sectionId="track-record" direction="right" delay={idx * 0.08}>
              <motion.div
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
                className="group flex items-center justify-between gap-4 py-5 transition-colors hover:bg-white/[0.02] sm:px-2 sm:py-6"
              >
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-white transition-colors group-hover:text-[#FF4D1C] sm:text-xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 font-mono-label text-[10px] uppercase tracking-wider text-zinc-500 sm:text-[11px]">
                    {item.meta}
                  </p>
                </div>

                <span className="font-display shrink-0 text-xl uppercase text-[#FF4D1C] sm:text-3xl">
                  {item.badge}
                </span>
              </motion.div>
            </BlueprintReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
