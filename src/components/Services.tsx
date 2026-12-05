import React from 'react';

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  ctaText: string;
}

export interface ServicesConfig {
  heading: string;
  intro: string;
  items: ServiceItem[];
  collaborationHeading: string;
  collaborationText: string;
}

interface ServicesProps {
  services: ServicesConfig;
  onSelectService: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ services, onSelectService }) => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-14 sm:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="max-w-[760px]">
          <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#7A232E] mb-3">
            <span aria-hidden="true" className="w-5 h-px bg-[#7A232E]" />
            <span>Services</span>
          </p>
          <h2
            id="services-heading"
            className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.15] text-[#191715]"
          >
            {services.heading}
          </h2>
          <p className="mt-4 text-base sm:text-[17px] leading-[1.7] text-[#4F4B45]">
            {services.intro}
          </p>
        </div>

        {/* 4 Service Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.items.map((item) => (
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

              <div className="mt-7 pt-5 border-t border-[#E5DFD5]">
                <button
                  type="button"
                  onClick={() => onSelectService(item.title)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#7A232E] hover:text-[#621B24] transition-colors cursor-pointer"
                >
                  <span>{item.ctaText}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Collaboration Subsection */}
        <div className="mt-14 border border-[#DFD8CB] bg-[#F5F1E9]/70 p-7 sm:p-10 rounded-[2px]">
          <h3 className="font-serif text-2xl font-normal text-[#191715]">
            {services.collaborationHeading}
          </h3>
          <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#4F4B45] max-w-[72ch]">
            {services.collaborationText}
          </p>
        </div>
      </div>
    </section>
  );
};
