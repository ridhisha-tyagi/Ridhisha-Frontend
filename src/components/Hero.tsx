import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PortfolioConfig } from '../data/portfolio';

interface HeroProps {
  identity: PortfolioConfig['identity'];
  hero: PortfolioConfig['hero'];
}

export const Hero: React.FC<HeroProps> = ({ identity, hero }) => {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="pt-20 pb-24 sm:pt-28 sm:pb-32 lg:pt-32 lg:pb-36 border-b border-[#E5DFD5]"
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

            <div className="mt-10 flex flex-wrap items-center gap-6 sm:gap-9">
              <a
                href="#work"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#7A232E] hover:bg-[#621B24] text-[#FAF8F4] text-sm font-medium rounded-[2px] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#contact"
                className="py-1.5 text-sm font-medium text-[#191715] hover:text-[#7A232E] border-b border-[#191715]/35 hover:border-[#7A232E] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                {hero.secondaryCta}
              </a>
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
                  2026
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
