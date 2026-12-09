import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-[#191715]/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FAF8F4] border border-[#D8D1C5] rounded-[2px] p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-6 border-b border-[#E5DFD5] pb-5 text-left">
          <div>
            <p className="text-xs font-medium text-[#7A232E] tracking-[0.02em]">
              <span className="tabular-nums">{project.index}</span>
              <span aria-hidden="true" className="mx-2 text-[#B8B0A4]">
                ·
              </span>
              <span>{project.category}</span>
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 font-serif text-2xl sm:text-3xl font-normal tracking-[-0.015em] text-[#191715]"
            >
              {project.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="w-10 h-10 flex items-center justify-center border border-[#D8D1C5] hover:border-[#191715] text-[#191715] rounded-[2px] transition-colors duration-150 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Visual preview */}
        <div
          className={`mt-6 w-full border border-[#E3DDD2] overflow-hidden flex items-center justify-center ${
            project.imageSrc ? 'bg-[#FAF8F4]' : 'aspect-[16/10] bg-[#F2EDE3]'
          }`}
        >
          <ProjectPreview
            variant={project.previewVariant}
            name={project.name}
            imageSrc={project.imageSrc}
            imageAlt={project.imageAlt}
          />
        </div>

        {!project.imageSrc && (
          <p className="mt-2.5 text-left text-xs text-[#6E685F]">
            Placeholder visual composition shown until a project screenshot is added.
          </p>
        )}

        {/* Left-aligned metadata summary */}
        <div className="mt-7 pb-6 border-b border-[#E5DFD5] grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-left">
          <div>
            <p className="text-xs text-[#6E685F]">Scope &amp; status</p>
            <p className="mt-1 text-[#191715] leading-[1.6]">
              {project.scopeNote}
            </p>
          </div>

          {project.stackDetails ? (
            <div className="space-y-2.5">
              <p className="text-xs text-[#6E685F]">Technology stack</p>
              {project.stackDetails.map((group) => (
                <div key={group.label}>
                  <p className="text-[11px] font-medium text-[#7A232E]">
                    {group.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#191715] leading-[1.5]">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div>
              <p className="text-xs text-[#6E685F]">Technology stack</p>
              <p className="mt-1 text-[#191715] leading-[1.6]">
                {project.techStack.join(' · ')}
              </p>
            </div>
          )}
        </div>

        {/* Left-aligned Case Study narrative */}
        <div className="mt-6 space-y-6 text-left">
          <p className="text-[15px] leading-[1.72] text-[#35312C]">
            {project.description}
          </p>

          {project.caseStudySections && project.caseStudySections.length > 0 ? (
            project.caseStudySections.map((section) => (
              <div key={section.title} className="pt-5 border-t border-[#E5DFD5]">
                <h4 className="font-serif text-lg font-normal text-[#7A232E] mb-3">
                  {section.title}
                </h4>
                <div className="space-y-3.5">
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm sm:text-[15px] leading-[1.72] text-[#35312C]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <>
              {project.problem && (
                <div className="pt-5 border-t border-[#E5DFD5]">
                  <h4 className="font-serif text-lg font-normal text-[#7A232E] mb-2.5">
                    The problem I addressed
                  </h4>
                  {Array.isArray(project.problem) ? (
                    <ul className="space-y-2 text-sm leading-[1.65] text-[#4F4B45]">
                      {project.problem.map((item) => (
                        <li key={item} className="flex items-baseline gap-3">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 bg-[#7A232E] rounded-full shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm sm:text-[15px] leading-[1.72] text-[#35312C]">
                      {project.problem}
                    </p>
                  )}
                </div>
              )}

              {project.approach && (
                <div className="pt-5 border-t border-[#E5DFD5]">
                  <h4 className="font-serif text-lg font-normal text-[#7A232E] mb-2.5">
                    My approach
                  </h4>
                  {Array.isArray(project.approach) ? (
                    <ul className="space-y-2 text-sm leading-[1.65] text-[#4F4B45]">
                      {project.approach.map((item) => (
                        <li key={item} className="flex items-baseline gap-3">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 bg-[#7A232E] rounded-full shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm sm:text-[15px] leading-[1.72] text-[#35312C]">
                      {project.approach}
                    </p>
                  )}
                </div>
              )}

              {project.keyDecisions && project.keyDecisions.length > 0 && (
                <div className="pt-5 border-t border-[#E5DFD5]">
                  <h4 className="font-serif text-lg font-normal text-[#7A232E] mb-2.5">
                    Key decisions I made
                  </h4>
                  <ul className="space-y-2 text-sm leading-[1.65] text-[#4F4B45]">
                    {project.keyDecisions.map((decision) => (
                      <li key={decision} className="flex items-baseline gap-3">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 bg-[#7A232E] rounded-full shrink-0"
                        />
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.whatBuilt && (
                <div className="pt-5 border-t border-[#E5DFD5]">
                  <h4 className="font-serif text-lg font-normal text-[#7A232E] mb-2.5">
                    What I built
                  </h4>
                  {Array.isArray(project.whatBuilt) ? (
                    <ul className="space-y-2 text-sm leading-[1.65] text-[#4F4B45]">
                      {project.whatBuilt.map((item) => (
                        <li key={item} className="flex items-baseline gap-3">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 bg-[#7A232E] rounded-full shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm sm:text-[15px] leading-[1.72] text-[#35312C]">
                      {project.whatBuilt}
                    </p>
                  )}
                </div>
              )}

              {project.scopeAndLimitations && (
                <div className="pt-5 border-t border-[#E5DFD5]">
                  <h4 className="font-serif text-lg font-normal text-[#7A232E] mb-2.5">
                    Scope and limitations
                  </h4>
                  {Array.isArray(project.scopeAndLimitations) ? (
                    <ul className="space-y-2 text-sm leading-[1.65] text-[#4F4B45]">
                      {project.scopeAndLimitations.map((item) => (
                        <li key={item} className="flex items-baseline gap-3">
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 bg-[#7A232E] rounded-full shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm sm:text-[15px] leading-[1.72] text-[#4F4B45]">
                      {project.scopeAndLimitations}
                    </p>
                  )}
                </div>
              )}
            </>
          )}

          <div className="pt-5 border-t border-[#E5DFD5]">
            <p className="text-xs font-medium text-[#6E685F] mb-2.5">
              Key capabilities
            </p>
            <ul className="space-y-2 text-sm leading-[1.65] text-[#4F4B45]">
              {project.capabilities.map((item) => (
                <li key={item} className="flex items-baseline gap-3">
                  <span
                    aria-hidden="true"
                    className="w-2 h-px bg-[#7A232E] shrink-0 translate-y-[-3px]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.engineeringHighlights &&
            project.engineeringHighlights.length > 0 && (
              <div className="pt-5 border-t border-[#E5DFD5]">
                <p className="text-xs font-medium text-[#6E685F] mb-2.5">
                  Engineering highlights
                </p>
                <ol className="space-y-2 text-sm leading-[1.65] text-[#4F4B45]">
                  {project.engineeringHighlights.map((highlight, idx) => (
                    <li key={highlight} className="flex items-baseline gap-3">
                      <span className="font-serif text-xs text-[#7A232E] tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
        </div>

        <div className="mt-8 pt-6 border-t border-[#E5DFD5] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7A232E] hover:bg-[#621B24] text-[#FAF8F4] text-sm font-medium rounded-[2px] transition-colors duration-150 whitespace-nowrap"
              >
                <span>Try live demo</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="text-xs text-[#6E685F]">
                Live demo URL pending
              </span>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#191715] hover:text-[#7A232E] transition-colors whitespace-nowrap"
              >
                <span>GitHub repository</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="text-xs text-[#6E685F]">
                GitHub repository URL pending
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-[#4F4B45] hover:text-[#191715] border border-[#D8D1C5] hover:border-[#191715] rounded-[2px] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
