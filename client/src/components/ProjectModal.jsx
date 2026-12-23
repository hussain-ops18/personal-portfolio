import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-[#0B0B0F] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center border border-white/15 bg-[#070709]/85 text-white transition hover:border-[#FF4D1C] hover:bg-[#FF4D1C]"
            >
              <X className="h-4 w-4" />
            </button>

            {project.imageUrl && (
              <div className="aspect-video w-full overflow-hidden border-b border-white/10 bg-zinc-950">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 font-mono-label text-[10px] uppercase tracking-widest">
                <span className="border border-white/15 px-2.5 py-1 text-zinc-300">
                  {project.category}
                </span>
                {project.featured && (
                  <span className="bg-[#FF4D1C] px-2.5 py-1 font-bold text-white">
                    FEATURED
                  </span>
                )}
              </div>

              <h3 className="font-display mt-4 text-3xl uppercase text-white sm:text-4xl">
                {project.title}
              </h3>

              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-zinc-300 sm:text-base">
                {project.description}
              </p>

              <div className="mt-6">
                <p className="font-mono-label text-[10px] uppercase tracking-widest text-zinc-500">
                  Tech Stack
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {(project.techStack || []).map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono-label text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#FF4D1C] px-5 py-2.5 font-mono-label text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#ff6238]"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-white/20 px-5 py-2.5 font-mono-label text-xs font-semibold uppercase tracking-wider text-zinc-200 transition hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
                  >
                    <span>Source Code</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
