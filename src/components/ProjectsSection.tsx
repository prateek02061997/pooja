import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import {
  PROJECTS,
  TECHNICAL_CAPABILITIES,
  type ProjectItem,
} from '../data/profile';
import { MagazineSpread } from './MagazineChrome';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [featuredImageError, setFeaturedImageError] = useState(false);

  const featuredProject = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  const secondaryProjects = PROJECTS.filter((p) => p.id !== featuredProject.id);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <MagazineSpread
      id="projects"
      folioNumber="05"
      folioLabel="Applied Data Science & Engineering"
      tone="white"
      zIndexClass="z-30"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#9A7532]">
            Selected Case Studies
          </p>
          <h2 className="mt-2 font-serif text-4xl sm:text-[2.75rem] leading-[1.08] font-semibold tracking-tight text-[#0B1324]">
            Data science projects &amp; technical capabilities.
          </h2>
          <p className="mt-3 text-[15px] leading-[1.75] text-[#475569]">
            Practical analytics, natural language processing, and predictive modeling work designed
            to uncover verifiable structure in real world datasets.
          </p>
        </div>

        {/* Lead Magazine Feature Story */}
        <article className="mt-10 bg-[#FBF9F5] border border-[#E3DDD3] rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 bg-[#F3EFE7] flex flex-col">
            <div className="flex-1 min-h-[260px]">
              {featuredProject.image && !featuredImageError ? (
                <img
                  src={featuredProject.image}
                  alt={featuredProject.imageAlt ?? featuredProject.title}
                  referrerPolicy="no-referrer"
                  onError={() => setFeaturedImageError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 text-center">
                  <p className="font-serif text-lg text-[#0B1324]">{featuredProject.title}</p>
                  <p className="mt-1 text-xs text-[#5C6470]">{featuredProject.category}</p>
                </div>
              )}
            </div>
            <p className="px-4 py-2.5 font-serif italic text-xs text-[#5C6470] border-t border-[#E3DDD3]">
              Fig. 03. Capstone fraud detection study and evaluation framework.
            </p>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#9A7532]">
                {featuredProject.category} · {featuredProject.timeframe}
              </p>
              <h3 className="mt-2.5 font-serif text-3xl sm:text-[2rem] leading-[1.15] font-semibold text-[#0B1324]">
                {featuredProject.title}
              </h3>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.8] text-[#334155]">
                {featuredProject.summary}
              </p>
              <p className="mt-3 text-sm leading-[1.75] text-[#475569]">
                {featuredProject.outcomes}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E3DDD3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#5C6470]">{featuredProject.tools.join(' · ')}</p>
              <button
                type="button"
                onClick={() => setSelectedProject(featuredProject)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#162B5A] hover:text-[#9A7532] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Read Case Study</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>

        {/* Secondary Features 3 Column Row */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondaryProjects.map((project) => (
            <article
              key={project.id}
              className="bg-[#FBF9F5] border border-[#E3DDD3] rounded-lg p-6 flex flex-col justify-between hover:border-[#C7BFA9] transition-colors duration-150"
            >
              <div>
                <p className="text-xs text-[#5C6470]">
                  {project.category} · {project.timeframe}
                </p>
                <h3 className="mt-2.5 font-serif text-2xl leading-snug font-semibold text-[#0B1324]">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.75] text-[#475569]">{project.summary}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E3DDD3] space-y-3">
                <p className="text-xs text-[#5C6470]">{project.tools.join(' · ')}</p>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#162B5A] hover:text-[#9A7532] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View Methodology</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Technical Stack Directory */}
        <div className="mt-16 pt-12 border-t border-[#D8CFC0]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-wide text-[#9A7532]">Technical Index</p>
              <h3 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#0B1324]">
                Tools, Languages &amp; Methods
              </h3>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E3DDD3] border-t border-b border-[#E3DDD3]">
              {TECHNICAL_CAPABILITIES.map((group) => (
                <div
                  key={group.category}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <h4 className="sm:col-span-4 text-sm font-semibold text-[#0B1324]">
                    {group.category}
                  </h4>
                  <p className="sm:col-span-8 text-sm leading-relaxed text-[#475569]">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1324]/75 backdrop-blur-[2px]"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#FBF9F5] rounded-lg border border-[#DDD5C7] shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#DDD5C7]">
              <div>
                <p className="text-xs font-semibold text-[#9A7532]">
                  {selectedProject.category} · {selectedProject.timeframe}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-serif text-3xl font-semibold text-[#0B1324]"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#475569] hover:text-[#0B1324] hover:bg-[#EFEAE0] transition-colors duration-150 shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm leading-[1.8] text-[#334155]">
              <div>
                <h4 className="text-xs font-semibold text-[#0B1324] mb-1.5">Problem Context</h4>
                <p>{selectedProject.problemStatement}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#0B1324] mb-2">
                  Analytical Approach &amp; Implementation
                </h4>
                <ul className="space-y-2">
                  {selectedProject.methodology.map((step) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#9A7532] font-semibold">
                        ·
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#0B1324] mb-1.5">Outcome</h4>
                <p>{selectedProject.outcomes}</p>
              </div>

              <div className="pt-4 border-t border-[#DDD5C7] flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#5C6470]">
                  Tools: {selectedProject.tools.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#0B1324] hover:bg-[#162B5A] rounded-md transition-colors duration-150 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </MagazineSpread>
  );
}
