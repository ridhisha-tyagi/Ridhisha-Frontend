import React from 'react';
import { PortfolioConfig } from '../data/portfolio';

interface CapabilitiesProps {
  capabilities: PortfolioConfig['capabilities'];
  toolkit: PortfolioConfig['toolkit'];
}

export const Capabilities: React.FC<CapabilitiesProps> = ({
  capabilities,
  toolkit,
}) => {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="py-20 sm:py-28 border-b border-[#E5DFD5]"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial anchor column */}
          <div className="lg:col-span-4">
            <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#7A232E] mb-3">
              <span aria-hidden="true" className="w-5 h-px bg-[#7A232E]" />
              <span>Capabilities</span>
            </p>
            <h2
              id="capabilities-heading"
              className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.15] text-[#191715] text-balance"
            >
              {capabilities.heading}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#5C574F] max-w-[36ch]">
              {capabilities.intro}
            </p>
          </div>

          {/* Right editorial numbered list */}
          <div className="lg:col-span-8">
            <ol className="divide-y divide-[#E5DFD5] border-t border-b border-[#E5DFD5]">
              {capabilities.items.map((item) => (
                <li
                  key={item.number}
                  className="py-6 sm:py-7 px-3 -mx-3 rounded-[2px] hover:bg-[#F5F1E8]/75 transition-colors duration-200 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-8 items-baseline"
                >
                  <span className="sm:col-span-2 font-serif italic text-lg text-[#7A232E] tabular-nums">
                    {item.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-xl sm:text-[22px] font-normal tracking-[-0.015em] text-[#191715]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.65] text-[#4F4B45] max-w-[54ch]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Framed Technical Toolkit Dossier */}
        <div className="mt-16 sm:mt-20 pt-14 border-t border-[#E5DFD5] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <h3 className="font-serif text-2xl font-normal tracking-[-0.015em] text-[#191715]">
              {toolkit.heading}
            </h3>
            <p className="mt-2 text-sm leading-[1.6] text-[#5C574F] max-w-[34ch]">
              {toolkit.note}
            </p>
          </div>

          <div className="lg:col-span-8 border border-[#E2DBD0] bg-[#F5F1E9]/60 p-6 sm:p-8 rounded-[2px] grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7">
            {toolkit.groups.map((group) => (
              <div
                key={group.category}
                className="border-t border-[#E2DBD0] pt-4"
              >
                <p className="text-xs font-medium text-[#7A232E] tracking-[0.02em]">
                  {group.category}
                </p>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#191715]">
                  {group.items.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
