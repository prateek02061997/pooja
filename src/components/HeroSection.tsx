import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { ASSETS, KEY_METRICS } from '../data/profile';

const LINKEDIN_URL = 'https://www.linkedin.com/in/dr-pooja-dhiman-a3360b142/';
const INSTAGRAM_URL = 'https://www.instagram.com/maths_universal_truth/';
const SUPERPROF_URL =
  'https://www.superprof.co.nz/phd-mathematics-nzqa-level-the-highest-academic-qualification-new-zealand-with-over-years-teaching-experience.html';
const MDS_URL = 'https://www.mediadesignschool.com/about/our-people/dr-pooja-dhiman';

export function HeroSection({ scrollProgress = 0 }: { scrollProgress?: number }) {
  const [imageError, setImageError] = useState(false);

  // Subtle 12-column editorial grid visibility during early scroll
  const gridOpacity = Math.max(0, Math.min(0.65, scrollProgress * 4.5)) * (1 - Math.min(1, scrollProgress * 3));

  return (
    <header id="top" className="px-3 sm:px-6 lg:px-10 pt-4 sm:pt-7 pb-8 lg:pb-12">
      <div className="sd-spread sd-gutter max-w-[1240px] mx-auto overflow-hidden">
        {/* Subtle 12-column layout grid overlay (visible briefly on scroll) */}
        <div
          aria-hidden="true"
          className="sd-grid-overlay absolute inset-4 sm:inset-8 z-0 transition-opacity duration-300"
          style={{ opacity: gridOpacity }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <i key={i} />
          ))}
        </div>

        {/* Double-page Spread Grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2">
          {/* LEFT PAGE (Page 02): Portrait Plate, Caption & Key Credentials */}
          <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 border-[#d9d0c2]">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#d9d0c2]">
                <span className="sd-folio">Auckland, New Zealand</span>
                <span className="sd-folio text-[#2563eb]">Vol. IV · Academic Monograph</span>
              </div>

              <div className="bg-[#f3ede2] p-2 sm:p-3 border border-[#d9d0c2]">
                <div className="aspect-[4/4.6] overflow-hidden bg-[#e7e1d6]">
                  {!imageError ? (
                    <img
                      src={ASSETS.portrait}
                      alt="Dr. Pooja Dhiman, Lecturer in Software Engineering and Applied Mathematician"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                      <p className="font-serif text-3xl font-bold text-[#1a1714]">PD</p>
                      <p className="mt-2 sd-folio">Dr. Pooja Dhiman</p>
                    </div>
                  )}
                </div>
              </div>

              <p className="font-serif italic text-xs sm:text-sm text-[#75695e]">
                Dr. Pooja Dhiman, photographed in Auckland — Lecturer at Media Design School &amp;
                Founder of Universal Maths Truth.
              </p>

              {/* Editorial Credential Strip */}
              <div className="pt-3 border-t border-[#d9d0c2] grid grid-cols-2 gap-x-5 gap-y-3">
                {KEY_METRICS.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-serif text-xl sm:text-2xl font-black tracking-tight text-[#1a1714] tabular-figures">
                      {metric.value}
                    </p>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#75695e]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-3 border-t border-[#d9d0c2] flex items-center justify-between gap-4">
              <span className="sd-folio">02 · DR. POOJA DHIMAN</span>
              <div className="flex items-center gap-3 text-xs font-medium text-[#75695e]">
                <a
                  href={MDS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 hover:text-[#2563eb] transition-colors"
                >
                  <span>MDS Faculty</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href={SUPERPROF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 hover:text-[#2563eb] transition-colors"
                >
                  <span>Superprof 4.8</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT PAGE (Page 03): Masthead, Standfirst, 2-Col Drop Cap Bio & Pull Quote */}
          <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
            <div>
              <p className="sd-kick">The Academic Issue · 2026</p>

              <h1 className="mt-3 font-serif font-black text-[clamp(2.8rem,5.4cqw,4.75rem)] leading-[0.88] tracking-[-0.04em] text-[#1a1714]">
                Dr. Pooja Dhiman
              </h1>

              <p className="mt-5 font-serif italic font-medium text-[clamp(1.05rem,1.6cqw,1.3rem)] leading-[1.32] text-[#4a4038]">
                Lecturer in Software Engineering, Applied Mathematician, and Founder of Universal
                Maths Truth.
              </p>

              {/* Two-column editorial bio with cobalt blue drop cap */}
              <div className="mt-6 sd-cols">
                <p>
                  Bringing over 15 years of teaching, tutoring, and university dissertation
                  supervision across New Zealand and India, Dr. Pooja Dhiman unites rigorous
                  mathematical theory with practical computing and artificial intelligence.
                </p>
                <p className="mt-3 lg:mt-0">
                  Holding an NZQA Level 10 PhD in Applied Mathematics (A+ Grade) and an AUT
                  accredited Data Science &amp; AI certification, she lectures at Media Design School
                  in Auckland while mentoring learners from primary numeracy through postgraduate
                  research.
                </p>
              </div>

              {/* Rule-framed Pull Quote */}
              <blockquote className="mt-6 sd-pull">
                “Mathematics is not abstract memorization — it is a living language for reasoning
                through uncertainty, data, and real-world engineering.”
              </blockquote>

              {/* Primary & Social Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1a1714] text-[#fbf8f2] text-sm font-semibold hover:bg-[#2563eb] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Send an Inquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#1a1714]/25 text-[#1a1714] text-sm font-medium hover:border-[#2563eb] hover:text-[#2563eb] transition-colors whitespace-nowrap"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#1a1714]/25 text-[#1a1714] text-sm font-medium hover:border-[#2563eb] hover:text-[#2563eb] transition-colors whitespace-nowrap"
                >
                  <span>@maths_universal_truth</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-8 pt-3 border-t border-[#d9d0c2] flex items-center justify-between gap-4">
              <a
                href="#research"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1a1714] hover:text-[#2563eb] transition-colors"
              >
                <span>Turn to Page 04</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <span className="sd-folio">THE ACADEMIC ISSUE · 03</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
