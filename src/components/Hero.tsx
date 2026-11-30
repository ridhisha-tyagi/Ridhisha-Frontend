import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PortfolioConfig } from '../data/portfolio';
import { StageId } from '../data/stages';

interface HeroProps {
  identity: PortfolioConfig['identity'];
  hero: PortfolioConfig['hero'];
  onNavigateStage: (stage: StageId) => void;
}

export const Hero: React.FC<HeroProps> = ({
  identity,
  hero,
  onNavigateStage,
}) => {
  return (
    <section
      id="overview"
      aria-labelledby="hero-heading"
      className="py-16 sm:py-24 lg:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          {/* Primary editorial statement */}
          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-3 text-xs sm:text-[13px] font-medium tracking-[0.03em] text-[#7A232E] mb-8">
              <span aria-hidden="true" className="w-7 h-px bg-[#7A232E]" />
              <span>{identity.role}</span>
            </p>

            <h1
              id="hero-heading"
              className="font-serif font-normal text-[clamp(2.65rem,5.4vw,4.5rem)] leading-[1.05] tracking-[-0.025em] text-[#191715] text-balance max-w-[17ch]"
            >
              I build ideas into{' '}
              <em className="italic text-[#7A232E]">working</em> digital
              products.
            </h1>

            <p className="mt-8 text-base sm:text-[17px] leading-[1.75] text-[#45403B] max-w-[56ch]">
              {hero.supportingText}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={() => onNavigateStage('work')}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#7A232E] hover:bg-[#621B24] text-[#FAF8F4] text-sm font-medium rounded-[2px] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>

              <button
                type="button"
                onClick={() => onNavigateStage('resume')}
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#D8D1C5] bg-[#FAF8F4] hover:border-[#191715] text-[#191715] text-sm font-medium rounded-[2px] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>View resume</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateStage('contact')}
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#D8D1C5] bg-[#FAF8F4] hover:border-[#7A232E] hover:text-[#7A232E] text-[#191715] text-sm font-medium rounded-[2px] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{hero.secondaryCta}</span>
              </button>
            </div>
          </div>

          {/* Framed editorial colophon */}
          <aside className="lg:col-span-4">
            <div className="border border-[#E2DBD0] bg-[#F5F1E9]/65 p-6 rounded-[2px]">
              <div className="flex items-center justify-between border-b border-[#E2DBD0] pb-3 mb-4">
                <span className="text-[11px] font-medium tracking-[0.04em] text-[#7A232E]">
                  Overview
                </span>
                <span className="font-serif italic text-xs text-[#6E685F]">
                  Stage 01
                </span>
              </div>

              <dl className="divide-y divide-[#E5DFD5]">
                {hero.colophon.map((entry) => (
                  <div
                    key={entry.label}
                    className="py-3 first:pt-0 last:pb-0 text-sm leading-[1.5]"
                  >
                    <dt className="text-[11px] tracking-[0.02em] text-[#6E685F]">
                      {entry.label}
                    </dt>
                    <dd className="mt-1 text-[#191715]">{entry.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
