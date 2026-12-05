import React from 'react';

export interface ContributeItem {
  number: string;
  title: string;
  description: string;
}

export interface ContributeConfig {
  heading: string;
  intro: string;
  items: ContributeItem[];
  engagementsHeading: string;
  engagementsIntro: string;
  engagementsBullets: string[];
  availabilityNote: string;
}

interface ContributeProps {
  contribute: ContributeConfig;
}

export const Contribute: React.FC<ContributeProps> = ({ contribute }) => {
  return (
    <section
      id="contribute"
      aria-labelledby="contribute-heading"
      className="py-14 sm:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="max-w-[760px]">
          <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#7A232E] mb-3">
            <span aria-hidden="true" className="w-5 h-px bg-[#7A232E]" />
            <span>Ways I can contribute</span>
          </p>
          <h2
            id="contribute-heading"
            className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.15] text-[#191715]"
          >
            {contribute.heading}
          </h2>
          <p className="mt-4 text-base sm:text-[17px] leading-[1.7] text-[#4F4B45]">
            {contribute.intro}
          </p>
        </div>

        {/* 4 Contribution Areas */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {contribute.items.map((item) => (
            <div
              key={item.number}
              className="border border-[#DFD8CB] bg-[#FCFBF8] p-7 sm:p-8 rounded-[2px] flex flex-col justify-between"
            >
              <div>
                <span className="font-serif italic text-sm text-[#7A232E] tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-2 font-serif text-xl sm:text-[22px] font-normal text-[#191715]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-[1.65] text-[#4F4B45]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Engagements Box */}
        <div className="mt-14 border border-[#DFD8CB] bg-[#F5F1E9]/70 p-7 sm:p-10 rounded-[2px]">
          <h3 className="font-serif text-2xl font-normal text-[#191715]">
            {contribute.engagementsHeading}
          </h3>
          <p className="mt-2 text-sm sm:text-[15px] text-[#5C574F]">
            {contribute.engagementsIntro}
          </p>

          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#3B3732]">
            {contribute.engagementsBullets.map((bullet) => (
              <li key={bullet} className="flex items-baseline gap-2.5">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-px bg-[#7A232E] shrink-0 translate-y-[-3px]"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-6 border-t border-[#E2DBD0] text-xs font-medium text-[#7A232E] tracking-[0.03em]">
            {contribute.availabilityNote}
          </div>
        </div>
      </div>
    </section>
  );
};
