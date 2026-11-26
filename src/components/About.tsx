import React, { useState } from 'react';
import { PortfolioConfig } from '../data/portfolio';

interface AboutProps {
  about: PortfolioConfig['about'];
  identity: PortfolioConfig['identity'];
}

export const About: React.FC<AboutProps> = ({ about, identity }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const showPortraitColumn = Boolean(about.portrait);

  if (!showPortraitColumn) {
    return (
      <section
        id="about"
        aria-labelledby="about-heading"
        className="py-20 sm:py-28 border-b border-[#E5DFD5]"
      >
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#7A232E] mb-3">
                <span aria-hidden="true" className="w-5 h-px bg-[#7A232E]" />
                <span>About</span>
              </p>
              <h2
                id="about-heading"
                className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.15] text-[#191715] text-balance"
              >
                {about.heading}
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="space-y-6 text-base sm:text-[17px] leading-[1.75] text-[#35312C] max-w-[58ch]">
                {about.paragraphs.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={
                      index === 0
                        ? 'font-serif text-xl sm:text-[22px] leading-[1.5] text-[#191715]'
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-10 pt-6 border-t border-[#E5DFD5] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#6B645B] max-w-[58ch]">
                <span className="font-medium text-[#191715]">
                  {identity.name}
                </span>
                <span aria-hidden="true">·</span>
                <span>{identity.education}</span>
                <span aria-hidden="true">·</span>
                <span>{identity.location}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrative prose column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.04em] text-[#7A232E] mb-3">
              About
            </p>
            <h2
              id="about-heading"
              className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.15] text-[#191715] text-balance"
            >
              {about.heading}
            </h2>

            <div className="mt-8 space-y-6 text-base sm:text-[17px] leading-[1.75] text-[#35312C] max-w-[56ch]">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? 'font-serif text-xl sm:text-[22px] leading-[1.5] text-[#191715]'
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-[#E5DFD5] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#6B645B] max-w-[56ch]">
              <span className="font-medium text-[#191715]">{identity.name}</span>
              <span aria-hidden="true">·</span>
              <span>{identity.education}</span>
              <span aria-hidden="true">·</span>
              <span>{identity.location}</span>
            </div>
          </div>

          {/* Optional portrait / studio frame */}
          {about.portrait && (
            <figure className="lg:col-span-5 lg:pl-4">
              <div className="aspect-[3/4] w-full max-w-[400px] lg:max-w-none border border-[#DFD8CB] bg-[#EFEAE0] rounded-[2px] overflow-hidden">
                {!imageFailed ? (
                  <img
                    src={about.portrait.src}
                    alt={about.portrait.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#EFEAE0]">
                    <span className="font-serif italic text-2xl text-[#191715]">
                      {identity.name}
                    </span>
                    <span className="mt-2 text-xs text-[#6B645B]">
                      Optional portrait area
                    </span>
                  </div>
                )}
              </div>
              {about.portrait.caption && (
                <figcaption className="mt-3 text-xs leading-[1.5] text-[#6B645B]">
                  {about.portrait.caption}
                </figcaption>
              )}
            </figure>
          )}
        </div>
      </div>
    </section>
  );
};
