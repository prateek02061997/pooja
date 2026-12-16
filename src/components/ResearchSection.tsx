import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ASSETS, RESEARCH_DOMAINS } from '../data/profile';
import { MagazineSpread } from './MagazineChrome';

export function ResearchSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <MagazineSpread
      id="research"
      folioNumber="04"
      folioLabel="Academic Focus & Supervision"
      tone="linen"
      zIndexClass="z-30"
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#9A7532]">
                Disciplines &amp; Mentorship
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-[2.75rem] leading-[1.08] font-semibold tracking-tight text-[#0B1324]">
                Applied mathematics, fuzzy logic, and quantitative supervision.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.8] text-[#475569] max-w-[64ch]">
                Alongside university lecturing in software engineering and artificial intelligence,
                my academic focus spans reliability theory, fuzzy logic, probability, statistical
                modelling, and differential equations. I also supervise undergraduate and
                postgraduate students across mathematics, statistics, and data science projects and
                dissertations.
              </p>
            </div>

            <div className="mt-8 divide-y divide-[#DDD5C7] border-t border-b border-[#DDD5C7]">
              {RESEARCH_DOMAINS.map((domain) => (
                <div key={domain.id} className="py-5 flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-xs font-medium text-[#9A7532] tabular-figures shrink-0">
                    {domain.index}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-2xl font-semibold text-[#0B1324]">
                      {domain.title}
                    </h3>
                    <p className="text-sm leading-[1.75] text-[#475569]">{domain.summary}</p>
                    <p className="text-xs text-[#5C6470]">{domain.topics.join(' · ')}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-6 text-sm">
              <a
                href="https://scholar.google.com/scholar?q=%22Pooja+Dhiman%22+reliability+fuzzy"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#162B5A] hover:text-[#9A7532] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Google Scholar Profile</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://www.researchgate.net/search/researcher?q=Pooja+Dhiman"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#0B1324] hover:text-[#9A7532] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>ResearchGate</span>
                <ArrowUpRight className="w-4 h-4 text-[#5C6470]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 p-2 rounded-lg bg-white border border-[#DDD5C7] flex flex-col">
              <div className="flex-1 min-h-[300px] rounded overflow-hidden bg-[#ECE7DD]">
                {!imageError ? (
                  <img
                    src={ASSETS.aucklandStudy}
                    alt="Applied mathematics books and study notes on an Auckland academic desk overlooking the harbour"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center p-8 text-center">
                    <p className="font-serif text-xl text-[#0B1324]">Applied Mathematics</p>
                    <p className="mt-1 text-xs text-[#5C6470]">
                      Reliability Theory · Fuzzy Logic · Statistical Modelling
                    </p>
                  </div>
                )}
              </div>
            </div>
            <p className="mt-3 font-serif italic text-xs text-[#5C6470]">
              Fig. 02. Academic study and quantitative supervision overlooking Auckland Harbour.
            </p>
          </div>
        </div>
      </div>
    </MagazineSpread>
  );
}
