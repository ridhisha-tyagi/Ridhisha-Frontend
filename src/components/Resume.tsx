import React from 'react';
import { Download, Printer } from 'lucide-react';
import { PortfolioConfig } from '../data/portfolio';

interface ResumeProps {
  resume: PortfolioConfig['resume'];
  toolkit: PortfolioConfig['toolkit'];
}

export const Resume: React.FC<ResumeProps> = ({ resume, toolkit }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="py-20 sm:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left anchor column */}
          <div className="lg:col-span-4">
            <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#7A232E] mb-3">
              <span aria-hidden="true" className="w-5 h-px bg-[#7A232E]" />
              <span>Resume</span>
            </p>
            <h2
              id="resume-heading"
              className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.15] text-[#191715] text-balance"
            >
              {resume.heading}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#5C574F] max-w-[34ch]">
              {resume.summary}
            </p>

            <div className="mt-8 print:hidden">
              {resume.pdfUrl ? (
                <a
                  href={resume.pdfUrl}
                  download
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-[#191715] hover:bg-[#191715] hover:text-[#FAF8F4] text-[#191715] text-sm font-medium rounded-[2px] transition-colors duration-200 whitespace-nowrap"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-[#D8D1C5] bg-[#FAF8F4] hover:border-[#191715] text-[#191715] text-sm font-medium rounded-[2px] transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-4 h-4 text-[#7A232E]" aria-hidden="true" />
                  <span>Print / Save as PDF</span>
                </button>
              )}
            </div>
          </div>

          {/* Right structured editorial CV dossier */}
          <div className="lg:col-span-8 border border-[#E2DBD0] bg-[#F5F1E9]/55 p-6 sm:p-10 rounded-[2px] space-y-10">
            {/* Education */}
            <div>
              <h3 className="text-xs font-medium tracking-[0.04em] text-[#7A232E] pb-3 border-b border-[#E2DBD0] mb-5">
                Education
              </h3>
              <div className="space-y-6">
                {resume.education.map((edu) => (
                  <div
                    key={`${edu.institution}-${edu.period}`}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-8 items-baseline"
                  >
                    <span className="sm:col-span-3 font-serif italic text-sm text-[#6B645B] tabular-nums">
                      {edu.period}
                    </span>
                    <div className="sm:col-span-9">
                      <p className="font-serif text-xl font-normal tracking-[-0.015em] text-[#191715]">
                        {edu.degree}
                      </p>
                      <p className="mt-1 text-sm text-[#4F4B45]">
                        {edu.institution}
                      </p>
                      {edu.notes && (
                        <p className="mt-2 text-sm leading-[1.6] text-[#5C574F]">
                          {edu.notes}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience & Independent Builds */}
            <div>
              <h3 className="text-xs font-medium tracking-[0.04em] text-[#7A232E] pb-3 border-b border-[#E2DBD0] mb-5">
                Experience &amp; independent builds
              </h3>
              <div className="space-y-8">
                {resume.experience.map((item) => (
                  <div
                    key={`${item.role}-${item.period}`}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-8 items-baseline"
                  >
                    <span className="sm:col-span-3 font-serif italic text-sm text-[#6B645B] tabular-nums">
                      {item.period}
                    </span>
                    <div className="sm:col-span-9">
                      <p className="font-serif text-xl font-normal tracking-[-0.015em] text-[#191715]">
                        {item.role}
                      </p>
                      <p className="mt-1 text-sm text-[#6B645B]">
                        {item.context}
                      </p>
                      <ul className="mt-4 space-y-2.5 text-[14.5px] leading-[1.65] text-[#4F4B45]">
                        {item.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-baseline gap-3"
                          >
                            <span
                              aria-hidden="true"
                              className="w-2 h-px bg-[#7A232E] shrink-0 translate-y-[-3px]"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Concise Skills Matrix Summary */}
            <div>
              <h3 className="text-xs font-medium tracking-[0.04em] text-[#7A232E] pb-3 border-b border-[#E2DBD0] mb-2">
                Technical summary
              </h3>
              <dl className="divide-y divide-[#E5DFD5]">
                {toolkit.groups.map((group) => (
                  <div
                    key={group.category}
                    className="py-3.5 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-8 items-baseline text-sm"
                  >
                    <dt className="sm:col-span-4 text-[#6B645B]">
                      {group.category}
                    </dt>
                    <dd className="sm:col-span-8 text-[#191715] leading-[1.6]">
                      {group.items.join(', ')}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
