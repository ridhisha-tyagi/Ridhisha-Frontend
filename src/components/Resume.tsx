import React from 'react';
import { ArrowUpRight, Download, Printer } from 'lucide-react';
import { PortfolioConfig } from '../data/portfolio';

interface ResumeProps {
  identity: PortfolioConfig['identity'];
  resume: PortfolioConfig['resume'];
  projects: PortfolioConfig['projects'];
  toolkit: PortfolioConfig['toolkit'];
  contact: PortfolioConfig['contact'];
}

export const Resume: React.FC<ResumeProps> = ({
  identity,
  resume,
  projects,
  toolkit,
  contact,
}) => {
  const handlePrint = () => {
    window.print();
  };

  // Show live-deployed projects first inside the resume for recruiter clarity
  const orderedProjects = [...projects].sort((a, b) => {
    const aLive = a.liveDemoUrl ? 1 : 0;
    const bLive = b.liveDemoUrl ? 1 : 0;
    return bLive - aLive;
  });

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="py-12 sm:py-16"
    >
      <div className="max-w-[960px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Stage utility bar (hidden when printing) */}
        <div className="print:hidden flex flex-wrap items-end justify-between gap-6 mb-8">
          <div>
            <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#7A232E] mb-2">
              <span aria-hidden="true" className="w-5 h-px bg-[#7A232E]" />
              <span>Resume</span>
            </p>
            <h2
              id="resume-heading"
              className="font-serif font-normal text-2xl sm:text-3xl tracking-[-0.02em] text-[#191715]"
            >
              Curriculum Vitae
            </h2>
          </div>

          <div>
            {resume.pdfUrl ? (
              <a
                href={resume.pdfUrl}
                download
                className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#7A232E] hover:bg-[#621B24] text-[#FAF8F4] text-sm font-medium rounded-[2px] transition-colors duration-150 whitespace-nowrap"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#7A232E] hover:bg-[#621B24] text-[#FAF8F4] text-sm font-medium rounded-[2px] transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print / Save as PDF</span>
              </button>
            )}
          </div>
        </div>

        {/* Formal single-column editorial Resume Document */}
        <article className="border border-[#DFD8CB] bg-[#FCFBF8] p-7 sm:p-12 lg:p-14 rounded-[2px] print:border-0 print:p-0 print:bg-white">
          {/* Document Header */}
          <header className="border-b-2 border-[#191715] pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h3 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-[#191715]">
                  {identity.name}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base font-medium text-[#7A232E]">
                  {identity.role}
                </p>
              </div>

              <div className="text-xs sm:text-[13px] text-[#4F4B45] sm:text-right space-y-1">
                <p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-[#191715] hover:text-[#7A232E] transition-colors"
                  >
                    {contact.email}
                  </a>
                </p>
                <p>
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#4F4B45] hover:text-[#7A232E] transition-colors"
                  >
                    {contact.linkedinHandle}
                  </a>
                </p>
                <p>{identity.availability}</p>
              </div>
            </div>

            <p className="mt-5 text-[14.5px] leading-[1.65] text-[#3B3732] max-w-[74ch]">
              AI-assisted product and frontend developer working across product
              thinking, workflow design, and frontend implementation to turn
              product concepts into functional, thoughtfully designed digital
              experiences.
            </p>
          </header>

          {/* 1. Technical Skills */}
          <section className="mt-8">
            <h4 className="text-xs font-semibold tracking-[0.03em] text-[#7A232E] border-b border-[#E5DFD5] pb-2 mb-4">
              Technical Skills
            </h4>
            <dl className="space-y-2.5 text-[13.5px] leading-[1.6]">
              {toolkit.groups.map((group) => (
                <div
                  key={group.category}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                >
                  <dt className="sm:col-span-4 font-medium text-[#191715]">
                    {group.category}
                  </dt>
                  <dd className="sm:col-span-8 text-[#4F4B45]">
                    {group.items.join(', ')}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* 2. Projects & Client Work */}
          <section className="mt-9">
            <h4 className="text-xs font-semibold tracking-[0.03em] text-[#7A232E] border-b border-[#E5DFD5] pb-2 mb-5">
              Projects &amp; Client Work
            </h4>
            <div className="space-y-7">
              {orderedProjects.map((project) => {
                const detailBullets =
                  project.engineeringHighlights &&
                  project.engineeringHighlights.length > 0
                    ? project.engineeringHighlights
                    : project.capabilities;

                return (
                  <div
                    key={project.id}
                    className="pb-6 border-b border-[#EFEAE0] last:border-b-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <h5 className="font-serif text-lg sm:text-[19px] font-normal text-[#191715]">
                          {project.name}
                        </h5>
                        <span aria-hidden="true" className="text-[#C4BCB0]">
                          —
                        </span>
                        <span className="text-xs sm:text-[13px] text-[#5C574F]">
                          {project.category}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-xs shrink-0">
                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#7A232E] hover:underline"
                          >
                            <span>
                              {project.liveDemoUrl
                                .replace(/^https?:\/\//, '')
                                .replace(/\/$/, '')}
                            </span>
                            <ArrowUpRight
                              className="w-3 h-3 print:hidden"
                              aria-hidden="true"
                            />
                          </a>
                        )}
                        <span className="tabular-nums text-[#6B645B]">
                          {project.year}
                        </span>
                      </div>
                    </div>

                    <p className="mt-2 text-[14px] leading-[1.6] text-[#35312C]">
                      {project.description}
                    </p>

                    <ul className="mt-2.5 space-y-1.5 text-[13.5px] leading-[1.55] text-[#4F4B45]">
                      {detailBullets.slice(0, 5).map((item) => (
                        <li key={item} className="flex items-baseline gap-2.5">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-px bg-[#7A232E] shrink-0 translate-y-[-3px]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#5C574F]">
                      <span>
                        <strong className="font-medium text-[#191715]">
                          Stack:{' '}
                        </strong>
                        {project.techStack.join(', ')}
                      </span>
                      <span>
                        <strong className="font-medium text-[#191715]">
                          Scope:{' '}
                        </strong>
                        {project.scopeNote}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3. Experience */}
          <section className="mt-9">
            <h4 className="text-xs font-semibold tracking-[0.03em] text-[#7A232E] border-b border-[#E5DFD5] pb-2 mb-5">
              Experience
            </h4>
            <div className="space-y-6">
              {resume.experience.map((item) => (
                <div key={`${item.role}-${item.period}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h5 className="font-serif text-lg font-normal text-[#191715]">
                        {item.role}
                      </h5>
                      <p className="text-xs sm:text-[13px] text-[#5C574F]">
                        {item.context}
                      </p>
                    </div>
                    <span className="text-xs text-[#6B645B] tabular-nums">
                      {item.period}
                    </span>
                  </div>

                  <ul className="mt-3 space-y-1.5 text-[13.5px] leading-[1.6] text-[#4F4B45]">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-baseline gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-px bg-[#7A232E] shrink-0 translate-y-[-3px]"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Education */}
          <section className="mt-9">
            <h4 className="text-xs font-semibold tracking-[0.03em] text-[#7A232E] border-b border-[#E5DFD5] pb-2 mb-4">
              Education
            </h4>
            <div className="space-y-4">
              {resume.education.map((edu) => (
                <div
                  key={`${edu.institution}-${edu.period}`}
                  className="flex flex-wrap items-baseline justify-between gap-2"
                >
                  <div>
                    <h5 className="font-serif text-lg font-normal text-[#191715]">
                      {edu.degree}
                    </h5>
                    <p className="text-sm text-[#4F4B45]">{edu.institution}</p>
                    {edu.notes && (
                      <p className="mt-1 text-xs leading-[1.55] text-[#5C574F]">
                        {edu.notes}
                      </p>
                    )}
                  </div>
                  <span className="text-xs text-[#6B645B] tabular-nums">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </section>
  );
};
