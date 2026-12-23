import { PROFILE } from '../config/profile';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070709] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
        <div className="flex items-center gap-3">
          <span className="font-display text-lg text-[#FF4D1C]">{PROFILE.initials}</span>
          <p className="font-mono-label text-[11px] uppercase tracking-wider text-zinc-500">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
        </div>

        <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-zinc-600">
          Built with React · Express · MongoDB
        </p>
      </div>
    </footer>
  );
}
