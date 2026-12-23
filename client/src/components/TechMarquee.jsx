import BlueprintReveal from './BlueprintReveal';

export default function TechMarquee({ skills }) {
  const names =
    skills.length > 0
      ? skills.map((s) => s.name)
      : ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'Tailwind CSS', 'Machine Learning', 'GitHub'];

  const doubled = [...names, ...names];

  return (
    <section aria-label="Tech stack marquee" className="border-b border-white/10 bg-[#0A0A0D] py-8">
      <BlueprintReveal>
        <div className="mx-auto mb-5 flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 sm:px-8">
          <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#FF4D1C]">
            Stack I Ship With
          </span>
          <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-zinc-500">
            {names.length} Tools · MERN + AI &amp; Data
          </span>
        </div>

        <div className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#0A0A0D] to-transparent sm:w-24"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#0A0A0D] to-transparent sm:w-24"
          />

          <div className="animate-marquee flex items-center gap-8 sm:gap-10">
            {doubled.map((tool, index) => (
              <div key={`${tool}-${index}`} className="flex items-center gap-8 sm:gap-10">
                <span className="font-display whitespace-nowrap text-2xl tracking-wide text-zinc-300 transition-colors hover:text-white sm:text-3xl">
                  {tool}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
              </div>
            ))}
          </div>
        </div>
      </BlueprintReveal>
    </section>
  );
}
