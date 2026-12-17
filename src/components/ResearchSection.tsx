import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ASSETS, RESEARCH_DOMAINS } from '../data/profile';
import { SpreadSheet } from './MagazineChrome';

export function ResearchSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="px-3 sm:px-6 lg:px-10 py-6 lg:py-10">
      <SpreadSheet id="research" className="sd-feat max-w-[1240px] mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* LEFT PAGE (Page 04): Feature Editorial Text */}
          <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 border-[#d9d0c2]">
            <div>
              <p className="sd-kick">Feature 01 · Academic Focus &amp; Supervision</p>
              <h2 className="mt-3 font-serif font-black text-[clamp(2rem,4.2cqw,3.3rem)] leading-[0.94] tracking-[-0.035em] text-[#1a1714]">
                Applied mathematics, fuzzy logic &amp; quantitative supervision.
              </h2>
              <p className="mt-4 font-serif italic font-medium text-[clamp(0.98rem,1.4cqw,1.15rem)] leading-[1.35] text-[#4a4038]">
                Modeling complex systems under uncertainty, imprecise parameters, and real-world
                operational constraints.
              </p>

              <p className="mt-4 text-sm sm:text-[15px] leading-[1.7] text-[#3f3934]">
                Alongside university lecturing in software engineering and artificial intelligence,
                my research spans reliability theory, fuzzy logic, probability, statistical
                modelling, and differential equations — supervising undergraduate and postgraduate
                dissertations across mathematics and machine learning.
              </p>

              <div className="mt-6 divide-y divide-[#d9d0c2] border-y border-[#d9d0c2]">
                {RESEARCH_DOMAINS.map((domain) => (
                  <div key={domain.id} className="py-4 flex items-baseline gap-4">
                    <span className="font-mono text-xs font-semibold text-[#2563eb] tabular-figures shrink-0">
                      {domain.index}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-[#1a1714]">
                        {domain.title}
                      </h3>
                      <p className="mt-1 text-sm leading-[1.6] text-[#3f3934]">{domain.summary}</p>
                      <p className="mt-1 text-xs font-medium text-[#75695e]">
                        {domain.topics.join(' · ')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-3 border-t border-[#d9d0c2] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-5 text-sm font-semibold">
                <a
                  href="https://scholar.google.com/scholar?q=%22Pooja+Dhiman%22+reliability+fuzzy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#1a1714] underline decoration-[#2563eb] underline-offset-4 hover:text-[#2563eb] transition-colors"
                >
                  <span>Google Scholar</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://www.researchgate.net/search/researcher?q=Pooja+Dhiman"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#1a1714] underline decoration-[#2563eb] underline-offset-4 hover:text-[#2563eb] transition-colors"
                >
                  <span>ResearchGate</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <span className="sd-folio">04 · ACADEMIC FOCUS</span>
            </div>
          </div>

          {/* RIGHT PAGE (Page 05): Full-Bleed Study Plate with Wipe Reveal */}
          <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between bg-[#fbf8f2]">
            <div className="flex-1 flex flex-col justify-center">
              <div className="sd-cover-wipe bg-[#f3ede2] p-2 sm:p-3 border border-[#d9d0c2]">
                <div className="aspect-[4/4.3] overflow-hidden bg-[#e7e1d6]">
                  {!imageError ? (
                    <img
                      src={ASSETS.aucklandStudy}
                      alt="Applied mathematics books and study notes on an Auckland academic desk overlooking the harbour"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                      <p className="font-serif text-2xl font-bold text-[#1a1714]">
                        Applied Mathematics
                      </p>
                      <p className="mt-1 text-xs text-[#75695e]">
                        Reliability Theory · Fuzzy Logic · Statistical Modelling
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <p className="mt-3 font-serif italic text-xs sm:text-sm text-[#75695e]">
                Fig. 02. Academic study and quantitative supervision overlooking Auckland Harbour.
              </p>
            </div>

            <div className="mt-6 pt-3 border-t border-[#d9d0c2] flex items-center justify-between gap-4">
              <span className="sd-folio">90+ Citations · h-index 7</span>
              <span className="sd-folio">05</span>
            </div>
          </div>
        </div>
      </SpreadSheet>
    </div>
  );
}
