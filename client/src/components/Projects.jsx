import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import BlueprintReveal from './BlueprintReveal';
import AnimatedCounter from './AnimatedCounter';
import ProjectModal from './ProjectModal';

const CATEGORIES = ['All', 'Full-Stack', 'Frontend', 'Backend'];

export default function Projects({ projects, skillCount, loading, error }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hasFiltered, setHasFiltered] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const featuredCount = projects.filter((p) => p.featured).length;

  return (
    <section id="work" className="border-b border-white/10 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Editorial Header Row */}
        <div className="mb-10 grid grid-cols-1 gap-8 sm:mb-12 lg:grid-cols-12 lg:items-end">
          <BlueprintReveal sectionId="work" direction="left" className="lg:col-span-6">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#FF4D1C]">
              Selected Work
            </p>
            <h2 className="font-display mt-2 text-4xl uppercase leading-[0.94] text-white sm:text-6xl lg:text-7xl">
              WORK THAT
              <br />
              <span className="text-[#FF4D1C]">SHIPS.</span>
            </h2>
          </BlueprintReveal>

          <BlueprintReveal sectionId="work" direction="right" delay={0.1} className="lg:col-span-6">
            <p className="max-w-lg text-sm leading-relaxed text-zinc-400">
              Full-stack MERN apps, REST APIs, and frontend builds stored live in MongoDB. Every
              project went from architecture to deployed code.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5 sm:gap-4">
              <div>
                <span className="font-display block text-3xl text-white sm:text-4xl">
                  <AnimatedCounter value={projects.length} />
                  <span className="text-[#FF4D1C]">.</span>
                </span>
                <span className="font-mono-label text-[9px] uppercase tracking-widest text-zinc-500 sm:text-[10px]">
                  Projects Shipped
                </span>
              </div>
              <div>
                <span className="font-display block text-3xl text-white sm:text-4xl">
                  <AnimatedCounter value={featuredCount} />
                  <span className="text-[#FF4D1C]">.</span>
                </span>
                <span className="font-mono-label text-[9px] uppercase tracking-widest text-zinc-500 sm:text-[10px]">
                  Featured Builds
                </span>
              </div>
              <div>
                <span className="font-display block text-3xl text-white sm:text-4xl">
                  <AnimatedCounter value={skillCount} />
                  <span className="text-[#FF4D1C]">.</span>
                </span>
                <span className="font-mono-label text-[9px] uppercase tracking-widest text-zinc-500 sm:text-[10px]">
                  Stack Tools
                </span>
              </div>
            </div>
          </BlueprintReveal>
        </div>

        {/* Category Filter Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-y border-white/10 py-3">
          <span className="font-mono-label text-[10px] uppercase tracking-widest text-zinc-500 sm:text-[11px]">
            Filter by Layer
          </span>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setHasFiltered(true);
                    setActiveCategory(category);
                  }}
                  className={`relative px-3 py-1.5 font-mono-label text-[11px] uppercase tracking-wider transition sm:px-3.5 sm:text-xs ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="workCategoryPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-[#FF4D1C]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {error && (
          <div className="mb-6 border border-amber-500/40 bg-amber-500/10 p-4 font-mono-label text-xs text-amber-300">
            Could not load projects from MongoDB API ({error}).
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 gap-px bg-white/10 md:grid-cols-2">
            {[1, 2, 3, 4].map((skeleton) => (
              <div key={skeleton} className="h-72 animate-pulse bg-[#0A0A0D]" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="border border-dashed border-white/15 p-12 text-center font-mono-label text-xs uppercase text-zinc-500">
            No projects in &ldquo;{activeCategory}&rdquo; yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-px border border-white/10 bg-white/10 md:grid-cols-2">
            {filtered.map((project, idx) => {
              const indexLabel = String(idx + 1).padStart(2, '0');
              return (
                <BlueprintReveal
                  key={`${activeCategory}-${project._id || project.title}`}
                  sectionId="work"
                  immediate={hasFiltered}
                  direction={idx % 2 === 0 ? 'left' : 'right'}
                  delay={idx * 0.08}
                  className="bg-[#08080B]"
                >
                  <motion.article
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setSelectedProject(project)}
                    className="group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden p-6 transition-colors hover:bg-[#0E0E13] sm:p-9"
                  >
                    {/* Animated Vermilion Top Accent Sweep on Hover */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#FF4D1C] transition-transform duration-300 group-hover:scale-x-100"
                    />

                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <span className="font-display text-4xl leading-none text-zinc-800 transition-colors group-hover:text-[#FF4D1C] sm:text-6xl">
                          {indexLabel}
                        </span>
                        <span className="font-mono-label text-[10px] uppercase tracking-widest text-zinc-500">
                          {project.category}
                          {project.featured ? ' · FEATURED' : ''}
                        </span>
                      </div>

                      <h3 className="font-display mt-4 text-2xl uppercase leading-tight text-white transition-colors group-hover:text-[#FF4D1C] sm:mt-5 sm:text-4xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                        {project.summary}
                      </p>

                      <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-zinc-500">
                        — {project.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 sm:mt-7">
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {(project.techStack || []).slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="border border-white/10 bg-white/[0.03] px-2 py-1 font-mono-label text-[10px] uppercase text-zinc-300 sm:px-2.5"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div
                        className="flex items-center gap-3 font-mono-label text-[11px] uppercase tracking-wider"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[#FF4D1C] hover:underline"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-zinc-300 hover:text-white"
                          >
                            <span>Code</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                </BlueprintReveal>
              );
            })}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
