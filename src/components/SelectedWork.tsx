import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { ProjectPreview } from './ProjectPreview';

interface SelectedWorkProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({
  projects,
  onSelectProject,
}) => {
  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="py-14 sm:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14 sm:mb-16">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#7A232E] mb-3">
              <span aria-hidden="true" className="w-5 h-px bg-[#7A232E]" />
              <span>Selected work</span>
            </p>
            <h2
              id="selected-work-heading"
              className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.15] text-[#191715] text-balance"
            >
              Projects shaped from concept to working frontend.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-[15px] leading-[1.65] text-[#5C574F] max-w-[46ch] lg:justify-self-end">
            Working browser prototypes and live web applications—launch
            available live demos directly or inspect capabilities and scope.
          </p>
        </div>

        {/* Aligned 2-column Editorial Gallery with matted print framing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-14 sm:gap-y-16 items-stretch">
          {projects.map((project) => (
            <article key={project.id} className="group flex flex-col h-full">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Inspect ${project.name} capabilities and details`}
                className={`block w-full p-2.5 border border-[#DFD8CB] rounded-[2px] text-left cursor-pointer shrink-0 ${
                  project.imageSrc ? 'bg-[#FAF8F4]' : 'bg-[#F4F0E7]'
                }`}
              >
                <div
                  className={`w-full border border-[#E4DDD0] overflow-hidden flex items-center justify-center ${
                    project.imageSrc
                      ? 'bg-[#FAF8F4]'
                      : 'aspect-[4/3] bg-[#F2EDE3]'
                  }`}
                >
                  <ProjectPreview
                    variant={project.previewVariant}
                    name={project.name}
                    imageSrc={project.imageSrc}
                    imageAlt={project.imageAlt}
                  />
                </div>
              </button>

              <div className="mt-5 pt-4 border-t border-[#E5DFD5] flex flex-col flex-1">
                <div className="flex items-center justify-between gap-4 text-xs text-[#6B645B]">
                  <span>
                    <span className="font-serif italic text-sm text-[#7A232E] tabular-nums">
                      {project.index}
                    </span>
                    <span aria-hidden="true" className="mx-2 text-[#C4BCB0]">
                      ·
                    </span>
                    <span>{project.category}</span>
                  </span>
                  <span className="tabular-nums shrink-0">
                    {project.liveDemoUrl && (
                      <>
                        <span className="font-medium text-[#7A232E]">
                          Live demo
                        </span>
                        <span aria-hidden="true" className="mx-1.5 text-[#C4BCB0]">
                          ·
                        </span>
                      </>
                    )}
                    {project.year}
                  </span>
                </div>

                <h3 className="mt-2.5 font-serif text-2xl sm:text-[26px] font-normal tracking-[-0.015em] text-[#191715]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-left hover:text-[#7A232E] transition-colors duration-150 cursor-pointer"
                  >
                    {project.name}
                  </button>
                </h3>

                <p className="mt-2.5 text-[15px] leading-[1.65] text-[#4F4B45] max-w-[52ch]">
                  {project.description}
                </p>

                {/* Aligned bottom metadata & action bar */}
                <div className="mt-auto pt-5">
                  <div className="pt-3.5 border-t border-[#ECE6DB] space-y-2 text-xs leading-[1.55]">
                    <p className="text-[#3B3732]">
                      <span className="text-[#6E685F]">Stack: </span>
                      <span>{project.techStack.join(' · ')}</span>
                    </p>
                    <p className="text-[#5C574F]">
                      <span className="text-[#6E685F]">Scope: </span>
                      <span>{project.scopeNote}</span>
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                    {project.liveDemoUrl ? (
                      <>
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-[#7A232E] hover:bg-[#621B24] text-[#FAF8F4] text-xs font-medium rounded-[2px] transition-colors duration-150 whitespace-nowrap"
                        >
                          <span>Try live demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#191715] hover:text-[#7A232E] border-b border-[#191715]/30 hover:border-[#7A232E] pb-0.5 transition-colors duration-150 cursor-pointer whitespace-nowrap"
                        >
                          <span>Project details</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#191715] hover:text-[#7A232E] border-b border-[#191715]/30 hover:border-[#7A232E] pb-0.5 transition-colors duration-150 cursor-pointer whitespace-nowrap"
                        >
                          <span>Project details</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-xs font-medium text-[#6B645B] hover:text-[#191715] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                        >
                          Live demo (pending)
                        </button>
                      </>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#6B645B] hover:text-[#191715] transition-colors duration-150 whitespace-nowrap"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
