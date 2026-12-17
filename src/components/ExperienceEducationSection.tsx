import { useState } from 'react';
import {
  CERTIFICATIONS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  TECHNICAL_CAPABILITIES,
} from '../data/profile';
import { SpreadSheet } from './MagazineChrome';

const INDEX_ENTRIES = [
  { label: 'Applied Mathematics & Fuzzy Logic', page: '04' },
  { label: 'Reliability Theory & Risk Analysis', page: '04' },
  { label: 'Python, SQL, R & MATLAB', page: '06' },
  { label: 'Scikit-learn & Predictive Modeling', page: '07' },
  { label: 'Natural Language Processing (NLP)', page: '07' },
  { label: 'NumPy, Pandas & Data Visualization', page: '08' },
  { label: 'Statistical Modelling & Hypothesis Testing', page: '08' },
  { label: 'Linear Algebra, Calculus & Differential Eq.', page: '09' },
  { label: 'NCEA, Cambridge & IB Tuition', page: '09' },
  { label: 'University Dissertation Supervision', page: '12' },
];

export function ExperienceEducationSection() {
  const [expandedRole, setExpandedRole] = useState<string | null>(null);

  return (
    <>
      {/* Pages 10–11: Spread Signature Dotted-Leader Index */}
      <div className="px-3 sm:px-6 lg:px-10 py-6 lg:py-10">
        <SpreadSheet id="index" gutter={false} className="sd-feat max-w-[1240px] mx-auto p-6 sm:p-10 lg:p-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#d9d0c2]">
            <div>
              <p className="sd-kick">Index · Core Disciplines &amp; Technical Stack</p>
              <h2 className="mt-2 font-serif font-extrabold text-[clamp(2.2rem,5vw,4rem)] leading-[0.95] tracking-[-0.03em] text-[#1a1714]">
                Skills &amp; Specializations
              </h2>
            </div>
            <span className="sd-folio">Pages 08–09 · Reference Index</span>
          </div>

          {/* 2-Column Dotted Leader Index */}
          <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
            {INDEX_ENTRIES.map((entry) => (
              <li key={entry.label} className="flex items-baseline gap-3">
                <span className="font-serif text-lg sm:text-xl font-bold text-[#1a1714] shrink-0">
                  {entry.label}
                </span>
                <i className="sd-leader" aria-hidden="true" />
                <span className="font-mono text-xs sm:text-sm font-semibold text-[#2563eb] tabular-figures shrink-0">
                  {entry.page}
                </span>
              </li>
            ))}
          </ul>

          {/* Full Technical Capabilities Matrix */}
          <div className="mt-10 pt-8 border-t border-[#d9d0c2] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TECHNICAL_CAPABILITIES.map((group) => (
              <div key={group.category}>
                <h3 className="sd-folio text-[#1a1714] pb-2 border-b border-[#d9d0c2]">
                  {group.category}
                </h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#3f3934]">
                  {group.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </SpreadSheet>
      </div>

      {/* Pages 12–13: Masthead — Experience & Education */}
      <div className="px-3 sm:px-6 lg:px-10 py-6 lg:py-10">
        <SpreadSheet id="experience" gutter={false} className="sd-feat max-w-[1240px] mx-auto p-6 sm:p-10 lg:p-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#d9d0c2]">
            <div>
              <p className="sd-kick">Masthead · Academic &amp; Teaching Career</p>
              <h2 className="mt-2 font-serif font-extrabold text-[clamp(2.2rem,5vw,4rem)] leading-[0.95] tracking-[-0.03em] text-[#1a1714]">
                Experience &amp; Credentials
              </h2>
            </div>
            <span className="sd-folio">Pages 10–11 · New Zealand &amp; India</span>
          </div>

          {/* Career Masthead Grid (3px double top rule per Spread template) */}
          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-8">
            {EXPERIENCE_ITEMS.map((item) => {
              const isOpen = expandedRole === item.id;
              return (
                <li key={item.id} className="sd-masthead-card flex flex-col justify-between gap-3">
                  <div>
                    <p className="sd-folio text-[#2563eb]">{item.period}</p>
                    <h3 className="mt-2 font-serif text-xl font-bold leading-[1.15] text-[#1a1714]">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#75695e]">
                      {item.organization} · {item.location}
                    </p>
                    <p className="mt-2.5 text-sm leading-[1.6] text-[#3f3934]">{item.summary}</p>

                    {isOpen && (
                      <ul className="mt-3 pt-3 border-t border-[#d9d0c2] space-y-1.5 text-xs leading-[1.55] text-[#3f3934]">
                        {item.highlights.map((h) => (
                          <li key={h}>• {h}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {item.highlights.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setExpandedRole(isOpen ? null : item.id)}
                      className="self-start text-xs font-semibold text-[#1a1714] underline decoration-[#2563eb] underline-offset-4 hover:text-[#2563eb] cursor-pointer"
                    >
                      {isOpen ? 'Hide details' : 'View details'}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Education & Certifications Band */}
          <div className="mt-12 pt-8 border-t-2 border-[#1a1714] grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <p className="sd-kick mb-5">Academic Degrees &amp; Qualifications</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {EDUCATION_ITEMS.map((edu) => (
                  <div key={edu.id} className="sd-masthead-card">
                    <p className="sd-folio">{edu.period}</p>
                    <h3 className="mt-1.5 font-serif text-lg font-bold leading-snug text-[#1a1714]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#75695e]">
                      {edu.institution} · {edu.location}
                    </p>
                    {edu.distinction && (
                      <p className="mt-1.5 text-xs font-semibold text-[#2563eb]">
                        {edu.distinction}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#f3ede2] border border-[#d9d0c2] p-5 sm:p-6">
              <p className="sd-kick">Certifications</p>
              <ul className="mt-4 divide-y divide-[#d9d0c2] text-xs sm:text-sm leading-relaxed text-[#3f3934]">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert} className="py-2.5 first:pt-0 last:pb-0">
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SpreadSheet>
      </div>
    </>
  );
}
