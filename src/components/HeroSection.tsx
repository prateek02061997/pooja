import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ASSETS, KEY_METRICS } from '../data/profile';

const LINKEDIN_URL = 'https://www.linkedin.com/in/dr-pooja-dhiman-a3360b142/';
const INSTAGRAM_URL = 'https://www.instagram.com/maths_universal_truth/';
const SUPERPROF_URL =
  'https://www.superprof.co.nz/phd-mathematics-nzqa-level-the-highest-academic-qualification-new-zealand-with-over-years-teaching-experience.html';
const MDS_URL = 'https://www.mediadesignschool.com/about/our-people/dr-pooja-dhiman';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="relative z-10 bg-[#0B1324] text-white">
      {/* Magazine Cover Folio Header */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-8 lg:pt-10">
        <div className="pb-3 border-b border-white/15 flex items-center justify-between gap-4 text-xs font-medium tracking-wide text-slate-300">
          <span>
            <span className="text-[#DFC48C]">Folio 01</span>
            <span className="mx-2 opacity-60" aria-hidden="true">
              ·
            </span>
            <span>Academic Monograph · Auckland, New Zealand</span>
          </span>
          <span className="font-mono tabular-figures whitespace-nowrap shrink-0">
            Page 01 / 07
          </span>
        </div>
      </div>

      {/* Main Cover Spread */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Magazine Cover Masthead & Lead Deck */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-serif italic text-[#DFC48C] tracking-wide">
                Media Design School at Strayer · PhD in Mathematics (NZQA Level 10)
              </p>

              <h1 className="mt-4 font-serif text-[clamp(3rem,5.8vw,4.9rem)] leading-[0.98] tracking-tight text-white font-semibold">
                Dr. Pooja Dhiman
              </h1>

              <p className="mt-6 font-serif italic text-xl sm:text-2xl leading-[1.45] text-slate-200 max-w-2xl">
                Lecturer in Software Engineering, Applied Mathematician, and Founder of Universal
                Maths Truth.
              </p>

              <p className="mt-5 text-[15px] leading-[1.8] text-slate-300 max-w-[60ch] tracking-[0.01em]">
                Bringing over 15 years of teaching, tutoring, and university dissertation
                supervision to learners across New Zealand and India, uniting rigorous mathematics
                with practical computing and artificial intelligence.
              </p>

              {/* Prominent Connect Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B1324] bg-[#DFC48C] hover:bg-[#EAD4A5] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                  <span>Connect on LinkedIn</span>
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <svg
                    className="w-4 h-4 stroke-current fill-none"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" className="fill-current stroke-none" />
                  </svg>
                  <span>Follow on Instagram</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-slate-200 hover:text-[#DFC48C] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Direct Inquiry
                </a>
              </div>
            </div>

            {/* Cover Contents Index + Turn Page Cue */}
            <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-sm">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={MDS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-[#DFC48C] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Media Design School</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                </a>
                <a
                  href={SUPERPROF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-[#DFC48C] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Superprof (4.8 / 5)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                </a>
              </div>

              <a
                href="#about"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DFC48C] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Turn to Folio 02</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Gallery-Matted Editorial Portrait */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 p-2.5 rounded-lg bg-[#131E36] border border-[#DFC48C]/35 shadow-2xl flex flex-col">
              <div className="flex-1 rounded overflow-hidden bg-[#0B1324] min-h-[360px]">
                {!imageError ? (
                  <img
                    src={ASSETS.portrait}
                    alt="Portrait of Dr. Pooja Dhiman, Lecturer in Software Engineering and Applied Mathematician in Auckland"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full min-h-[360px] flex flex-col items-center justify-center p-8 text-center">
                    <span className="font-serif text-4xl text-[#DFC48C]">PD</span>
                    <p className="mt-3 text-sm font-medium text-white">Dr. Pooja Dhiman</p>
                  </div>
                )}
              </div>
            </div>
            <p className="mt-3 font-serif italic text-xs text-slate-300 flex items-center justify-between gap-4">
              <span>Fig. 01. Dr. Pooja Dhiman, Auckland</span>
              <span className="font-sans not-italic text-slate-400">
                Faculty · Universal Maths Truth
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Cover Index Ledger Strip */}
      <div className="bg-[#111B31] border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <p className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#DFC48C] tabular-figures">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-white">{metric.label}</p>
              <p className="text-xs leading-relaxed text-slate-300">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
