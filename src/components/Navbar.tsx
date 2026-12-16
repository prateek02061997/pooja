import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'about', label: 'Profile', href: '#about' },
  { id: 'experience', label: 'Career', href: '#experience' },
  { id: 'research', label: 'Expertise', href: '#research' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'tutoring', label: 'Tuition', href: '#tutoring' },
];

export function Navbar({ activeSectionId }: { activeSectionId: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0B1324]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-[#DFC48C] transition-colors duration-150"
        >
          Dr. Pooja Dhiman
        </a>

        {/* Zone 2: 5 concise single line text links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeSectionId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium underline-offset-8 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#DFC48C] underline decoration-[#DFC48C]'
                    : 'text-slate-300 hover:text-white hover:underline decoration-[#DFC48C]/60'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#0B1324] bg-[#DFC48C] hover:bg-[#EAD4A5] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Inquire
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-slate-200 hover:bg-white/10 transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0B1324]">
          <nav
            aria-label="Mobile navigation"
            className="max-w-[1200px] mx-auto px-6 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-medium text-slate-200 hover:text-white border-b border-white/10 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-[#0B1324] bg-[#DFC48C] hover:bg-[#EAD4A5] rounded-md transition-colors duration-150"
            >
              Inquire
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
