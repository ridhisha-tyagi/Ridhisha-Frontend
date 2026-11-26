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
      className="pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32 border-b border-[#E5DFD5]"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-end">
          {/* Primary editorial statement */}
          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-3 text-xs sm:text-[13px] font-medium tracking-[0.02em] text-[#7A232E] mb-7">
              <span aria-hidden="true" className="w-6 h-px bg-[#7A232E]" />
              <span>{identity.role}</span>
            </p>

            <h1
              id="hero-heading"
              className="font-serif font-normal text-[clamp(2.5rem,5.2vw,4.35rem)] leading-[1.06] tracking-[-0.025em] text-[#191715] text-balance max-w-[18ch]"
            >
              {hero.heading}
            </h1>

            <p className="mt-7 text-base sm:text-[17px] leading-[1.7] text-[#45403B] max-w-[58ch]">
              {hero.supportingText}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6 sm:gap-8">
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 px-6 py-3 bg-[#7A232E] hover:bg-[#621B24] text-[#FAF8F4] text-sm font-medium rounded-[2px] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>

              <a
                href="#contact"
                className="py-1 text-sm font-medium text-[#191715] hover:text-[#7A232E] border-b border-[#191715]/35 hover:border-[#7A232E] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                {hero.secondaryCta}
              </a>
            </div>
          </div>

          {/* Asymmetrical colophon for quick recruiter scan */}
          <aside className="lg:col-span-4 lg:pb-1">
            <div className="border-t border-[#D8D1C5] pt-5 space-y-4">
              {hero.colophon.map((entry) => (
                <div key={entry.label} className="text-sm leading-[1.5]">
                  <p className="text-xs text-[#6E685F]">{entry.label}</p>
                  <p className="mt-0.5 text-[#191715]">{entry.value}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
