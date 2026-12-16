import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export interface FolioDefinition {
  id: string;
  number: string;
  title: string;
}

export const MAGAZINE_FOLIOS: FolioDefinition[] = [
  { id: 'top', number: '01', title: 'Cover' },
  { id: 'about', number: '02', title: 'The Profile' },
  { id: 'experience', number: '03', title: 'Career & Education' },
  { id: 'research', number: '04', title: 'Academic Focus' },
  { id: 'projects', number: '05', title: 'Applied Works' },
  { id: 'tutoring', number: '06', title: 'Universal Maths Truth' },
  { id: 'connect', number: '07', title: 'Connect & Inquire' },
];

interface MagazineSpreadProps {
  id: string;
  folioNumber: string;
  folioLabel: string;
  totalFolios?: string;
  tone?: 'paper' | 'white' | 'linen' | 'obsidian';
  zIndexClass?: string;
  children: ReactNode;
}

export function MagazineSpread({
  id,
  folioNumber,
  folioLabel,
  totalFolios = '07',
  tone = 'paper',
  zIndexClass = 'z-10',
  children,
}: MagazineSpreadProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(folioNumber === '01');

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
      { threshold: 0.06, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const surfaceClasses = {
    paper: 'bg-[#FBF9F5] text-[#0B1324] border-t border-[#E3DDD3]',
    white: 'bg-white text-[#0B1324] border-t border-[#E3DDD3]',
    linen: 'bg-[#F3EFE7] text-[#0B1324] border-t border-[#DDD5C7]',
    obsidian: 'bg-[#0B1324] text-white border-t border-white/15',
  }[tone];

  const ruleClasses = tone === 'obsidian' ? 'border-white/15 text-slate-300' : 'border-[#DDD5C7] text-[#5C6470]';
  const accentClasses = tone === 'obsidian' ? 'text-[#DFC48C]' : 'text-[#9A7532]';

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`magazine-sheet ${zIndexClass} ${surfaceClasses} ${
        hasEntered ? 'magazine-sheet-active' : 'magazine-sheet-entering'
      }`}
    >
      {/* Top Editorial Folio Running Header */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-8 lg:pt-10">
        <div
          className={`pb-3 border-b flex items-center justify-between gap-4 text-xs font-medium tracking-wide ${ruleClasses}`}
        >
          <span className="truncate">
            <span className={accentClasses}>Folio {folioNumber}</span>
            <span className="mx-2 opacity-60" aria-hidden="true">
              ·
            </span>
            <span>{folioLabel}</span>
          </span>
          <span className="font-mono tabular-figures whitespace-nowrap shrink-0">
            Page {folioNumber} / {totalFolios}
          </span>
        </div>
      </div>

      <div className="py-12 lg:py-20">{children}</div>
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
  };

  return (
    <>
      {/* Thin editorial reading depth bar directly under header */}
      <div
        aria-hidden="true"
        className="fixed top-16 left-0 right-0 z-40 h-[2px] bg-white/10 pointer-events-none"
      >
        <div
          className="h-full bg-[#DFC48C] origin-left transition-transform duration-150"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
        />
      </div>

      {/* Discreet desktop-only Magazine Page Turn Controller */}
      <aside
        aria-label="Magazine page navigation"
        className="hidden xl:flex fixed bottom-6 right-6 z-40 items-center gap-3 px-3.5 py-2 rounded-md bg-[#0B1324]/92 backdrop-blur-md text-white border border-white/15 shadow-lg"
      >
        <div className="pr-2 border-r border-white/15">
          <p className="font-mono text-[11px] text-[#DFC48C] tabular-figures leading-none">
            {current.number} / 07
          </p>
          <p className="text-[11px] text-slate-300 mt-1 leading-none whitespace-nowrap">
            {current.title}
          </p>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={() => turnToPage(activeFolioIndex - 1)}
            aria-label="Turn to previous magazine page"
            className="w-8 h-8 inline-flex items-center justify-center rounded text-slate-200 hover:text-[#DFC48C] hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors duration-150 cursor-pointer"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={!hasNext}
            onClick={() => turnToPage(activeFolioIndex + 1)}
            aria-label="Turn to next magazine page"
            className="w-8 h-8 inline-flex items-center justify-center rounded text-slate-200 hover:text-[#DFC48C] hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors duration-150 cursor-pointer"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </aside>
    </>
  );
}
