import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';

export interface FolioDefinition {
  id: string;
  pages: string;
  title: string;
}

export const MAGAZINE_FOLIOS: FolioDefinition[] = [
  { id: 'top', pages: '02–03', title: 'The Academic Issue' },
  { id: 'research', pages: '04–05', title: 'Academic Focus' },
  { id: 'projects', pages: '06–07', title: 'Applied Works' },
  { id: 'index', pages: '08–09', title: 'Skills Index' },
  { id: 'experience', pages: '10–11', title: 'Masthead & Education' },
  { id: 'tutoring', pages: '12–13', title: 'Universal Maths Truth' },
  { id: 'rates', pages: '14', title: 'Classifieds · Rates' },
  { id: 'reviews', pages: '15', title: 'Letters to the Editor' },
  { id: 'connect', pages: '16', title: 'Back Cover · Inquiry' },
];

interface SpreadSheetProps {
  id: string;
  gutter?: boolean;
  className?: string;
  children: ReactNode;
}

export function SpreadSheet({
  id,
  gutter = true,
  className = '',
  children,
}: SpreadSheetProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHasEntered(true);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      style={{ '--reveal': hasEntered ? '1' : '0' } as React.CSSProperties}
      className={`sd-page-turn ${
        hasEntered ? 'sd-page-active' : 'sd-page-entering'
      } ${gutter ? 'sd-gutter' : ''} ${className}`}
    >
      {children}
    </section>
  );
}

export function MagazinePageControls({
  activeFolioIndex,
  scrollProgress,
}: {
  activeFolioIndex: number;
  scrollProgress: number;
}) {
  const [tocOpen, setTocOpen] = useState(false);
  const current = MAGAZINE_FOLIOS[activeFolioIndex] ?? MAGAZINE_FOLIOS[0];
  const hasPrev = activeFolioIndex > 0;
  const hasNext = activeFolioIndex < MAGAZINE_FOLIOS.length - 1;

  const turnToPage = (index: number) => {
    const target = MAGAZINE_FOLIOS[index];
    if (!target) return;
    const el = document.getElementById(target.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTocOpen(false);
  };

  return (
    <aside
      aria-label="Magazine page navigation"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2"
    >
      {tocOpen && (
        <nav
          aria-label="Issue contents"
          className="w-64 rounded-lg bg-[#fbf8f2] border border-[#1a1714]/20 shadow-[0_24px_48px_-16px_rgba(26,23,20,0.45)] p-3 text-[#1a1714]"
        >
          <p className="sd-kick px-2 pb-2 border-b border-[#d9d0c2]">
            Issue Contents
          </p>
          <ul className="mt-1.5 space-y-0.5">
            {MAGAZINE_FOLIOS.map((folio, index) => {
              const active = index === activeFolioIndex;
              return (
                <li key={folio.id}>
                  <button
                    type="button"
                    onClick={() => turnToPage(index)}
                    className={`w-full flex items-center justify-between gap-3 px-2 py-1.5 rounded text-left text-xs transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1a1714] text-[#fbf8f2] font-semibold'
                        : 'text-[#3f3934] hover:bg-[#e7e1d6]/70'
                    }`}
                  >
                    <span className="truncate">{folio.title}</span>
                    <span
                      className={`font-mono tabular-figures shrink-0 ${
                        active ? 'text-[#fbf8f2]/80' : 'text-[#2563eb]'
                      }`}
                    >
                      {folio.pages}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      <div className="flex items-center gap-1 rounded-full bg-[#1a1714] text-[#fbf8f2] shadow-[0_18px_40px_-10px_rgba(26,23,20,0.55)] border border-[#fbf8f2]/15 px-2 py-1.5">
        <button
          type="button"
          onClick={() => setTocOpen((v) => !v)}
          aria-expanded={tocOpen}
          aria-label="Toggle issue contents"
          className="inline-flex items-center gap-2 pl-2.5 pr-2 py-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold tabular-figures">
            PP. {current.pages}
          </span>
          <span className="hidden sm:inline text-xs text-[#fbf8f2]/75 max-w-[140px] truncate">
            · {current.title}
          </span>
        </button>

        <div className="h-4 w-px bg-white/15" aria-hidden="true" />

        <button
          type="button"
          onClick={() => turnToPage(activeFolioIndex - 1)}
          disabled={!hasPrev}
          aria-label="Previous spread"
          title="Previous spread"
          className="p-1.5 rounded-full hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => turnToPage(activeFolioIndex + 1)}
          disabled={!hasNext}
          aria-label="Next spread"
          title="Next spread"
          className="p-1.5 rounded-full hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <div
          className="hidden sm:block w-10 h-1 rounded-full bg-white/15 overflow-hidden mr-1.5"
          aria-hidden="true"
        >
          <div
            className="h-full bg-[#2563eb] transition-all duration-150"
            style={{ width: `${Math.round(Math.min(1, Math.max(0, scrollProgress)) * 100)}%` }}
          />
        </div>
      </div>
    </aside>
  );
}
