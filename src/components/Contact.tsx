import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PortfolioConfig } from '../data/portfolio';

interface ContactProps {
  contact: PortfolioConfig['contact'];
}

export const Contact: React.FC<ContactProps> = ({ contact }) => {
  const [copied, setCopied] = useState(false);

  const mailtoDraftHref = `mailto:${contact.email}?subject=${encodeURIComponent(
    'Project inquiry',
  )}&body=${encodeURIComponent('Hi Ridhisha,\n\nI came across your portfolio and would like to connect regarding ')}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#191715] text-[#FAF8F4] py-20 sm:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left invitation */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#D9828D] mb-4">
              <span aria-hidden="true" className="w-6 h-px bg-[#D9828D]" />
              <span>Contact</span>
            </p>
            <h2
              id="contact-heading"
              className="font-serif font-normal text-4xl sm:text-5xl tracking-[-0.02em] leading-[1.1] text-[#FAF8F4] text-balance"
            >
              {contact.heading}
            </h2>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.7] text-[#CBC4B8] max-w-[46ch]">
              {contact.supportingText}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={mailtoDraftHref}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#7A232E] hover:bg-[#8E2A37] text-[#FAF8F4] text-sm font-medium rounded-[2px] transition-colors duration-200 whitespace-nowrap"
              >
                <span>Send an email</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 border border-[#FAF8F4]/25 hover:border-[#FAF8F4]/55 text-[#EAE4D9] text-sm font-medium rounded-[2px] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#D9828D]" aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#CBC4B8]" aria-hidden="true" />
                    <span>Copy address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right direct channels */}
          <div className="lg:col-span-5 lg:pt-2">
            <div className="border border-[#FAF8F4]/14 bg-[#FAF8F4]/[0.025] p-6 sm:p-7 rounded-[2px] divide-y divide-[#FAF8F4]/14">
              <div className="pb-4 flex items-baseline justify-between gap-4">
                <span className="text-xs font-medium tracking-[0.03em] text-[#A8A095]">
                  Email
                </span>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-sm sm:text-[15px] text-[#FAF8F4] hover:text-[#D9828D] transition-colors duration-150 truncate"
                >
                  {contact.email}
                </a>
              </div>

              <div className="py-4 flex items-baseline justify-between gap-4">
                <span className="text-xs font-medium tracking-[0.03em] text-[#A8A095]">
                  GitHub
                </span>
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm sm:text-[15px] text-[#FAF8F4] hover:text-[#D9828D] transition-colors duration-150 truncate"
                >
                  <span className="truncate">{contact.githubHandle}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="pt-4 flex items-baseline justify-between gap-4">
                <span className="text-xs font-medium tracking-[0.03em] text-[#A8A095]">
                  LinkedIn
                </span>
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm sm:text-[15px] text-[#FAF8F4] hover:text-[#D9828D] transition-colors duration-150 truncate"
                >
                  <span className="truncate">{contact.linkedinHandle}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
