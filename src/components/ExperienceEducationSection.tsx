import { useState } from 'react';
import {
  CERTIFICATIONS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
} from '../data/profile';
import { MagazineSpread } from './MagazineChrome';

type RegionFilter = 'All' | 'New Zealand' | 'India';

export function ExperienceEducationSection() {
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('All');

  const filteredExperience =
    regionFilter === 'All'
      ? EXPERIENCE_ITEMS
      : EXPERIENCE_ITEMS.filter((item) => item.region === regionFilter);

  return (
    <>
      {/* Folio 02: Editorial Essay & Teaching Philosophy */}
      <MagazineSpread
        id="about"
        folioNumber="02"
        folioLabel="The Profile · Biography & Philosophy"
        tone="paper"
        zIndexClass="z-20"
      >
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Margin Column: Chapter Title & Marginalia */}
            <div className="lg:col-span-4 space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#9A7532]">
                  Editorial Feature
                </p>
                <h2 className="mt-2 font-serif text-4xl sm:text-[2.75rem] leading-[1.08] font-semibold tracking-tight text-[#0B1324]">
                  From mathematical theory to applied engineering.
                </h2>
              </div>

              <div className="pt-5 border-t border-[#DDD5C7] space-y-4 text-xs text-[#5C6470]">
                <div>
                  <p className="font-semibold text-[#0B1324]">Current Appointment</p>
                  <p className="mt-0.5 leading-relaxed">
                    Lecturer in Software Engineering &amp; AI Facilitator, Media Design School at
                    Strayer
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#0B1324]">Doctoral Recognition</p>
                  <p className="mt-0.5 leading-relaxed">
                    PhD in Applied Mathematics recognized at NZQA Level 10
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#0B1324]">Independent Practice</p>
                  <p className="mt-0.5 leading-relaxed">
                    Founder, Universal Maths Truth (Auckland &amp; online)
                  </p>
                </div>
              </div>
            </div>

            {/* Right Main Reading Column: Essay with Drop Cap & Pull Quote */}
            <div className="lg:col-span-8 space-y-6 text-[16px] leading-[1.85] text-[#2B3444] max-w-[68ch]">
              <p className="editorial-dropcap">
                In my role as a Lecturer in Software Engineering at Media Design School at Strayer
                in Auckland, I support students in understanding core artificial intelligence and
                machine learning concepts and applying them through practical coding and structured
                problem solving. I provide guidance on assignments, clarify mathematically demanding
                topics, and offer constructive feedback that builds both technical mastery and
                lasting academic confidence.
              </p>

              {/* Magazine Pull Quote bounded strictly by delicate top and bottom hairlines */}
              <figure className="my-8 py-6 border-t border-b border-[#D8CFC0]">
                <blockquote className="font-serif italic text-2xl sm:text-[1.75rem] leading-[1.35] text-[#0B1324]">
                  “Applying mathematics to real life situations and demonstrating multiple distinct
                  approaches to the same problem makes complex ideas clear and rewarding for every
                  learner.”
                </blockquote>
                <figcaption className="mt-3 text-xs font-medium text-[#9A7532]">
                  Dr. Pooja Dhiman · Teaching Philosophy
                </figcaption>
              </figure>

              <p>
                My career spans over 15 years of teaching and tutoring, including more than eight
                years of university lecturing, Research Coordinator service, and supervision of
                undergraduate and postgraduate projects and dissertations in mathematics,
                statistics, and data science.
              </p>

              <p>
                Grounded in a PhD in Applied Mathematics recognized at NZQA Level 10 and certified
                in Data Science and Artificial Intelligence (CDSAIP), my technical practice spans
                mathematics, statistics, probability, reliability theory, fuzzy logic, statistical
                modelling, differential equations, Python, SQL, R, Excel, MATLAB, predictive
                modeling, and NLP.
              </p>
            </div>
          </div>
        </div>
      </MagazineSpread>

      {/* Folio 03: Academic Career & Education Ledger */}
      <MagazineSpread
        id="experience"
        folioNumber="03"
        folioLabel="Academic Career & Credentials"
        tone="white"
        zIndexClass="z-30"
      >
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E3DDD3]">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#9A7532]">
                Chronological Ledger
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-[2.75rem] leading-[1.08] font-semibold tracking-tight text-[#0B1324]">
                Teaching across New Zealand &amp; India
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter career timeline by region"
              className="inline-flex items-center gap-1 p-1 bg-[#F3EFE7] rounded-md self-start md:self-auto"
            >
              {(['All', 'New Zealand', 'India'] as const).map((region) => {
                const active = regionFilter === region;
                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setRegionFilter(region)}
                    aria-pressed={active}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#0B1324] text-white shadow-xs'
                        : 'text-[#475569] hover:text-[#0B1324]'
                    }`}
                  >
                    {region === 'All' ? 'All Roles' : region}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[#E3DDD3]">
            {filteredExperience.map((item) => (
              <article
                key={item.id}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10"
              >
                <div className="lg:col-span-3 space-y-1">
                  <p className="font-mono text-xs font-medium text-[#0B1324] tabular-figures">
                    {item.period}
                  </p>
                  <p className="text-xs text-[#5C6470]">
                    {item.location} · {item.region}
                  </p>
                </div>

                <div className="lg:col-span-9 space-y-3">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#0B1324] leading-snug">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-[#9A7532] mt-0.5">{item.organization}</p>
                  </div>

                  <p className="text-sm leading-[1.75] text-[#475569] max-w-[70ch]">
                    {item.summary}
                  </p>

                  <ul className="space-y-1.5 pt-1 text-sm text-[#334155]">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="text-[#9A7532] select-none leading-relaxed font-semibold"
                        >
                          ·
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Education & Qualifications Directory */}
          <div className="mt-14 pt-12 border-t border-[#D8CFC0] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-wide text-[#9A7532]">
                Academic Qualifications
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#0B1324]">
                Degrees &amp; Certifications
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C6470]">
                Doctoral training in applied mathematics complemented by accredited postgraduate
                certification in data science and artificial intelligence.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[#E3DDD3] border-t border-b border-[#E3DDD3]">
                {EDUCATION_ITEMS.map((edu) => (
                  <div
                    key={edu.id}
                    className="py-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6"
                  >
                    <div>
                      <h4 className="font-serif text-xl font-semibold text-[#0B1324]">
                        {edu.degree}
                      </h4>
                      <p className="text-sm text-[#475569] mt-0.5">{edu.institution}</p>
                      <p className="text-xs text-[#5C6470] mt-1">
                        {edu.location}
                        {edu.distinction ? ` · ${edu.distinction}` : ''}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#5C6470] tabular-figures whitespace-nowrap shrink-0">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <h4 className="text-xs font-semibold text-[#0B1324] mb-3">
                  Technical Certifications
                </h4>
                <ul className="space-y-2 text-sm text-[#475569]">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#9A7532] font-semibold">
                        ·
                      </span>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </MagazineSpread>
    </>
  );
}
