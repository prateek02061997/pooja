import { useEffect, useState } from 'react';
import { ArrowRight, X, ZoomIn } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/profile';
import { SpreadSheet } from './MagazineChrome';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [featuredImageError, setFeaturedImageError] = useState(false);

  const featuredProject = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  const secondaryProjects = PROJECTS.filter((p) => p.id !== featuredProject.id);

  useEffect(() => {
    if (!selectedProject && !lightboxOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, lightboxOpen]);

  return (
    <div className="px-3 sm:px-6 lg:px-10 py-6 lg:py-10">
      <SpreadSheet id="projects" className="sd-feat max-w-[1240px] mx-auto overflow-hidden">
        {/* Alternating Double-Page Feature Spread: Photo Left (Page 06), Text Right (Page 07) */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* LEFT PAGE (Page 06): Cover Image Plate with Zoom Lightbox */}
          <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 border-[#d9d0c2]">
            <div className="flex-1 flex flex-col justify-center">
              <div className="sd-cover-wipe bg-[#f3ede2] p-2 sm:p-3 border border-[#d9d0c2]">
                <button
                  type="button"
                  onClick={() => !featuredImageError && setLightboxOpen(true)}
                  aria-label={`Open ${featuredProject.title} gallery`}
                  className="group relative block w-full aspect-[4/4.1] overflow-hidden bg-[#e7e1d6] cursor-zoom-in text-left"
                >
                  {featuredProject.image && !featuredImageError ? (
                    <>
                      <img
                        src={featuredProject.image}
                        alt={featuredProject.imageAlt ?? featuredProject.title}
                        referrerPolicy="no-referrer"
                        onError={() => setFeaturedImageError(true)}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1a1714]/80 text-[#fbf8f2] text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="w-3 h-3" aria-hidden="true" />
                        <span>Inspect Plate</span>
                      </span>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                      <p className="font-serif text-xl font-bold text-[#1a1714]">
                        {featuredProject.title}
                      </p>
                      <p className="mt-1 text-xs text-[#75695e]">{featuredProject.category}</p>
                    </div>
                  )}
                </button>
              </div>

              <p className="mt-3 font-serif italic text-xs sm:text-sm text-[#75695e]">
                Fig. 03. Capstone recruitment fraud detection study and evaluation framework.
              </p>
            </div>

            <div className="mt-6 pt-3 border-t border-[#d9d0c2] flex items-center justify-between gap-4">
              <span className="sd-folio">06 · APPLIED WORKS</span>
              <span className="sd-folio">{featuredProject.timeframe}</span>
            </div>
          </div>

          {/* RIGHT PAGE (Page 07): Editorial Feature Story */}
          <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <p className="sd-kick">
                Feature 02 · {featuredProject.category} · {featuredProject.timeframe}
              </p>
              <h2 className="mt-3 font-serif font-black text-[clamp(2rem,4.2cqw,3.3rem)] leading-[0.94] tracking-[-0.035em] text-[#1a1714]">
                {featuredProject.title}
              </h2>
              <p className="mt-4 font-serif italic font-medium text-[clamp(0.98rem,1.4cqw,1.15rem)] leading-[1.35] text-[#4a4038]">
                {featuredProject.summary}
              </p>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.7] text-[#3f3934]">
                {featuredProject.problemStatement}
              </p>
              <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#3f3934]">
                {featuredProject.outcomes}
              </p>

              <div className="mt-6 pt-4 border-t border-[#d9d0c2]">
                <p className="sd-folio mb-2">Stack &amp; Methods</p>
                <p className="text-xs sm:text-sm font-medium text-[#1a1714]">
                  {featuredProject.tools.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-7 pt-3 border-t border-[#d9d0c2] flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSelectedProject(featuredProject)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1a1714] underline decoration-[#2563eb] underline-offset-4 hover:text-[#2563eb] transition-colors cursor-pointer"
              >
                <span>Read Full Case Study</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="sd-folio">07</span>
            </div>
          </div>
        </div>

        {/* Lower Editorial Band: Secondary Applied Works */}
        <div className="border-t-2 border-[#1a1714] bg-[#f3ede2]/55 p-6 sm:p-10 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <p className="sd-kick">Additional Case Studies · Data Science &amp; Analytics</p>
            <p className="sd-folio">Click any dossier to inspect methodology</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {secondaryProjects.map((project, idx) => (
              <article
                key={project.id}
                className="sd-masthead-card flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="sd-folio">
                    Dossier 0{idx + 2} · {project.timeframe}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-bold leading-[1.12] text-[#1a1714]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.6] text-[#3f3934]">{project.summary}</p>
                </div>

                <div className="pt-3 border-t border-[#d9d0c2] flex items-center justify-between gap-3">
                  <span className="text-[11px] font-medium text-[#75695e] truncate">
                    {project.tools.slice(0, 3).join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1a1714] underline decoration-[#2563eb] underline-offset-4 hover:text-[#2563eb] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </SpreadSheet>

      {/* Cover Image Lightbox */}
      {lightboxOpen && featuredProject.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${featuredProject.title} plate preview`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0a080ceb] backdrop-blur-xs"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 p-2.5 rounded-full bg-[#fbf8f2]/15 text-[#fbf8f2] hover:bg-[#fbf8f2]/25 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
          <figure
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full bg-[#fbf8f2] p-3 sm:p-4 shadow-2xl"
          >
            <img
              src={featuredProject.image}
              alt={featuredProject.imageAlt ?? featuredProject.title}
              className="w-full max-h-[75vh] object-contain bg-[#e7e1d6]"
            />
            <figcaption className="mt-3 flex items-center justify-between gap-4 font-serif italic text-sm text-[#4a4038]">
              <span>{featuredProject.title}</span>
              <span className="sd-folio not-italic">{featuredProject.timeframe}</span>
            </figcaption>
          </figure>
        </div>
      )}

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0a080ceb] backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#fbf8f2] border border-[#1a1714] shadow-2xl p-6 sm:p-10 text-[#1a1714]"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#d9d0c2]">
              <div>
                <p className="sd-kick">
                  {selectedProject.category} · {selectedProject.timeframe}
                </p>
                <h3
                  id="case-study-title"
                  className="mt-2 font-serif text-3xl font-black leading-[1.05] tracking-tight text-[#1a1714]"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="p-2 rounded-full border border-[#d9d0c2] text-[#75695e] hover:text-[#1a1714] hover:border-[#1a1714] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="sd-folio text-[#2563eb]">Problem Statement</h4>
                <p className="mt-2 text-sm sm:text-[15px] leading-[1.7] text-[#3f3934]">
                  {selectedProject.problemStatement}
                </p>
              </div>

              <div>
                <h4 className="sd-folio text-[#2563eb]">Methodology</h4>
                <ul className="mt-2.5 space-y-2.5 text-sm leading-[1.65] text-[#3f3934]">
                  {selectedProject.methodology.map((step, index) => (
                    <li key={step} className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold text-[#2563eb] tabular-figures shrink-0">
                        0{index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-[#f3ede2] border border-[#d9d0c2]">
                <h4 className="sd-folio text-[#1a1714]">Outcomes</h4>
                <p className="mt-1.5 text-sm leading-[1.65] text-[#3f3934]">
                  {selectedProject.outcomes}
                </p>
              </div>

              <div className="pt-4 border-t border-[#d9d0c2]">
                <h4 className="sd-folio">Tools &amp; Techniques</h4>
                <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#1a1714]">
                  {selectedProject.tools.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
