import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import { PortfolioConfig, ProjectItem } from '../../data/portfolio';
import { PORTFOLIO_STAGES, StageId } from '../../data/stages';
import { Contact } from '../Contact';
import { Footer } from '../Footer';
import { ProjectPreview } from '../ProjectPreview';
import { Resume } from '../Resume';
import { StageNavigator } from '../StageNavigator';

interface StudioDossierLayoutProps {
  data: PortfolioConfig;
  activeStage: StageId;
  onSelectStage: (stage: StageId) => void;
  onOpenProjectModal: (project: ProjectItem) => void;
}

export const StudioDossierLayout: React.FC<StudioDossierLayoutProps> = ({
  data,
  activeStage,
  onSelectStage,
  onOpenProjectModal,
}) => {
  const [focusedProjectId, setFocusedProjectId] = useState<string>(
    data.projects[0]?.id ?? 'prepstack',
  );

  const isDarkStage = activeStage === 'contact';
  const focusedProjectIndex = Math.max(
    0,
    data.projects.findIndex((p) => p.id === focusedProjectId),
  );
  const focusedProject = data.projects[focusedProjectIndex] ?? data.projects[0];
  const prevProject =
    focusedProjectIndex > 0 ? data.projects[focusedProjectIndex - 1] : null;
  const nextProject =
    focusedProjectIndex < data.projects.length - 1
      ? data.projects[focusedProjectIndex + 1]
      : null;

  const liveProjectCount = data.projects.filter((p) =>
    Boolean(p.liveDemoUrl),
  ).length;

  const openProjectInWork = (projectId: string) => {
    setFocusedProjectId(projectId);
    onSelectStage('work');
  };

  return (
    <div
      className={`flex-1 flex flex-col ${
        isDarkStage
          ? 'bg-[#191715] text-[#FAF8F4]'
          : 'bg-[#FAF8F4] text-[#191715]'
      }`}
    >
      {/* Mobile & tablet compact header + stage switcher */}
      <header
        className={`lg:hidden print:hidden border-b ${
          isDarkStage
            ? 'bg-[#191715] border-[#FAF8F4]/12'
            : 'bg-[#FAF8F4] border-[#E5DFD5]'
        }`}
      >
        <div className="px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectStage('overview')}
            className={`font-serif text-lg font-normal tracking-[-0.015em] cursor-pointer whitespace-nowrap ${
              isDarkStage ? 'text-[#FAF8F4]' : 'text-[#191715]'
            }`}
          >
            {data.identity.name}
          </button>
          <span
            className={`text-xs truncate ${
              isDarkStage ? 'text-[#D9828D]' : 'text-[#7A232E]'
            }`}
          >
            {data.identity.role}
          </span>
        </div>

        <nav
          aria-label="Mobile stage navigation"
          className={`px-4 sm:px-8 py-2.5 border-t flex items-center gap-2 overflow-x-auto ${
            isDarkStage
              ? 'border-[#FAF8F4]/12 bg-[#191715]'
              : 'border-[#E5DFD5] bg-[#F5F1E9]/65'
          }`}
        >
          {PORTFOLIO_STAGES.map((stage) => {
            const isActive = stage.id === activeStage;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onSelectStage(stage.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[2px] border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#7A232E] border-[#7A232E] text-[#FAF8F4]'
                    : isDarkStage
                      ? 'border-[#FAF8F4]/18 text-[#CBC4B8]'
                      : 'bg-[#FAF8F4] border-[#DFD8CB] text-[#3B3732]'
                }`}
              >
                <span
                  className={`font-serif italic tabular-nums ${
                    isActive
                      ? 'text-[#FAF8F4]/90'
                      : isDarkStage
                        ? 'text-[#D9828D]'
                        : 'text-[#7A232E]'
                  }`}
                >
                  {stage.index}
                </span>
                <span>{stage.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      <div className="flex-1 max-w-[1360px] w-full mx-auto flex flex-col lg:flex-row">
        {/* Desktop Left Studio Rail */}
        <aside
          aria-label="Portfolio navigation rail"
          className={`hidden lg:flex print:hidden lg:w-[290px] xl:w-[310px] shrink-0 border-r ${
            isDarkStage
              ? 'bg-[#1D1A18] border-[#FAF8F4]/12'
              : 'bg-[#F5F1E9]/70 border-[#E5DFD5]'
          }`}
        >
          <div className="sticky top-0 h-screen max-h-[calc(100vh-44px)] w-full p-8 flex flex-col justify-between overflow-y-auto">
            <div>
              <button
                type="button"
                onClick={() => onSelectStage('overview')}
                className={`font-serif text-2xl font-normal tracking-[-0.02em] text-left transition-colors cursor-pointer ${
                  isDarkStage
                    ? 'text-[#FAF8F4] hover:text-[#D9828D]'
                    : 'text-[#191715] hover:text-[#7A232E]'
                }`}
              >
                {data.identity.name}
              </button>
              <p
                className={`mt-2 text-xs leading-[1.5] font-medium ${
                  isDarkStage ? 'text-[#D9828D]' : 'text-[#7A232E]'
                }`}
              >
                {data.identity.role}
              </p>

              {/* Vertical Stage Index */}
              <nav
                aria-label="Primary stage navigation"
                className="mt-9 space-y-1.5"
              >
                {PORTFOLIO_STAGES.map((stage) => {
                  const isActive = stage.id === activeStage;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => onSelectStage(stage.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm rounded-[2px] border transition-colors duration-150 cursor-pointer text-left ${
                        isActive
                          ? 'bg-[#7A232E] border-[#7A232E] text-[#FAF8F4] font-medium'
                          : isDarkStage
                            ? 'border-transparent text-[#CBC4B8] hover:border-[#FAF8F4]/20 hover:text-[#FAF8F4]'
                            : 'border-transparent text-[#3B3732] hover:bg-[#FAF8F4] hover:border-[#DFD8CB] hover:text-[#191715]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`font-serif italic text-xs tabular-nums ${
                            isActive
                              ? 'text-[#FAF8F4]/90'
                              : isDarkStage
                                ? 'text-[#D9828D]'
                                : 'text-[#7A232E]'
                          }`}
                        >
                          {stage.index}
                        </span>
                        <span>{stage.label}</span>
                      </span>
                      {isActive && (
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Rail Dossier Summary */}
            <div
              className={`pt-6 border-t space-y-4 text-xs ${
                isDarkStage
                  ? 'border-[#FAF8F4]/12 text-[#A8A095]'
                  : 'border-[#E2DBD0] text-[#5C574F]'
              }`}
            >
              <div>
                <p
                  className={
                    isDarkStage ? 'text-[#FAF8F4]/90 font-medium' : 'text-[#191715] font-medium'
                  }
                >
                  {data.identity.availability}
                </p>
                <p className="mt-1 leading-[1.5]">{data.identity.education}</p>
                <p className="mt-1 tabular-nums">
                  {liveProjectCount} live deployments ready to test
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectStage('contact')}
                  className={`underline underline-offset-4 cursor-pointer transition-colors ${
                    isDarkStage
                      ? 'text-[#FAF8F4] hover:text-[#D9828D]'
                      : 'text-[#191715] hover:text-[#7A232E]'
                  }`}
                >
                  Email
                </button>
                <a
                  href={data.contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-0.5 transition-colors ${
                    isDarkStage ? 'hover:text-[#FAF8F4]' : 'hover:text-[#7A232E]'
                  }`}
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href={data.contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-0.5 transition-colors ${
                    isDarkStage ? 'hover:text-[#FAF8F4]' : 'hover:text-[#7A232E]'
                  }`}
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Studio Canvas */}
        <main className="flex-1 min-w-0 flex flex-col justify-between">
          <div key={activeStage} className="stage-enter flex-1">
            {activeStage === 'overview' && (
              <section
                aria-labelledby="dossier-hero-heading"
                className="px-6 sm:px-10 lg:px-14 py-12 sm:py-16"
              >
                <div className="max-w-[920px]">
                  <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.03em] text-[#7A232E] mb-6">
                    <span aria-hidden="true" className="w-6 h-px bg-[#7A232E]" />
                    <span>Overview · {data.identity.location}</span>
                  </p>

                  <h1
                    id="dossier-hero-heading"
                    className="font-serif font-normal text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.06] tracking-[-0.025em] text-[#191715] text-balance max-w-[18ch]"
                  >
                    I build ideas into{' '}
                    <em className="italic text-[#7A232E]">working</em> digital
                    products.
                  </h1>

                  <p className="mt-6 text-base sm:text-[17px] leading-[1.7] text-[#45403B] max-w-[58ch]">
                    {data.hero.supportingText}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => onSelectStage('work')}
                      className="group inline-flex items-center gap-2.5 px-6 py-3 bg-[#7A232E] hover:bg-[#621B24] text-[#FAF8F4] text-sm font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{data.hero.primaryCta}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectStage('resume')}
                      className="px-5 py-3 border border-[#D8D1C5] bg-[#FAF8F4] hover:border-[#191715] text-[#191715] text-sm font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      View resume
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectStage('contact')}
                      className="px-5 py-3 border border-[#D8D1C5] bg-[#FAF8F4] hover:border-[#7A232E] hover:text-[#7A232E] text-[#191715] text-sm font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {data.hero.secondaryCta}
                    </button>
                  </div>
                </div>

                {/* Live Work Preview Strip directly inside Overview */}
                <div className="mt-14 pt-10 border-t border-[#E5DFD5]">
                  <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
                    <div>
                      <h2 className="font-serif text-2xl font-normal tracking-[-0.015em] text-[#191715]">
                        Selected projects at a glance
                      </h2>
                      <p className="mt-1 text-sm text-[#5C574F]">
                        Select any build to open its case study or launch the live deployment.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectStage('work')}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7A232E] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      <span>Open interactive showcase</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {data.projects.map((project) => (
                      <article
                        key={project.id}
                        className="flex flex-col border border-[#DFD8CB] bg-[#FCFBF8] rounded-[2px] p-3"
                      >
                        <button
                          type="button"
                          onClick={() => openProjectInWork(project.id)}
                          aria-label={`Inspect ${project.name}`}
                          className={`block w-full aspect-[4/3] border border-[#E4DDD0] overflow-hidden cursor-pointer ${
                            project.imageSrc ? 'bg-[#FAF8F4]' : 'bg-[#F2EDE3]'
                          }`}
                        >
                          <ProjectPreview
                            variant={project.previewVariant}
                            name={project.name}
                            imageSrc={project.imageSrc}
                            imageAlt={project.imageAlt}
                          />
                        </button>

                        <div className="pt-3.5 flex items-baseline justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => openProjectInWork(project.id)}
                            className="font-serif text-lg text-[#191715] hover:text-[#7A232E] transition-colors text-left cursor-pointer"
                          >
                            <span className="italic text-sm text-[#7A232E] mr-2 tabular-nums">
                              {project.index}
                            </span>
                            {project.name}
                          </button>

                          {project.liveDemoUrl && (
                            <a
                              href={project.liveDemoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#7A232E] hover:underline shrink-0"
                            >
                              <span>Live</span>
                              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-[#6B645B] truncate">
                          {project.category}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {activeStage === 'work' && focusedProject && (
              <section
                aria-labelledby="dossier-work-heading"
                className="px-6 sm:px-10 lg:px-14 py-10 sm:py-14"
              >
                <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                  <div>
                    <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#7A232E] mb-2">
                      <span aria-hidden="true" className="w-5 h-px bg-[#7A232E]" />
                      <span>Interactive Showcase</span>
                    </p>
                    <h2
                      id="dossier-work-heading"
                      className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.02em] text-[#191715]"
                    >
                      Selected work
                    </h2>
                  </div>

                  <p className="text-xs text-[#6B645B] tabular-nums">
                    Project {focusedProject.index} of 0{data.projects.length}
                  </p>
                </div>

                {/* Project selector strip */}
                <div
                  role="tablist"
                  aria-label="Select project to inspect"
                  className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#E5DFD5]"
                >
                  {data.projects.map((project) => {
                    const isSelected = project.id === focusedProject.id;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setFocusedProjectId(project.id)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm rounded-[2px] border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#7A232E] border-[#7A232E] text-[#FAF8F4] font-medium'
                            : 'bg-[#FAF8F4] border-[#DFD8CB] text-[#3B3732] hover:border-[#7A232E] hover:text-[#7A232E]'
                        }`}
                      >
                        <span
                          className={`font-serif italic tabular-nums ${
                            isSelected ? 'text-[#FAF8F4]/90' : 'text-[#7A232E]'
                          }`}
                        >
                          {project.index}
                        </span>
                        <span>{project.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Focused Spotlight Panel */}
                <div
                  key={focusedProject.id}
                  className="stage-enter mt-8 grid grid-cols-1 xl:grid-cols-12 gap-8 lg:gap-10 items-start"
                >
                  {/* Steady uncropped preview frame */}
                  <div className="xl:col-span-7">
                    <div
                      className={`p-3 border border-[#DFD8CB] rounded-[2px] ${
                        focusedProject.imageSrc ? 'bg-[#FAF8F4]' : 'bg-[#F4F0E7]'
                      }`}
                    >
                      <div
                        className={`w-full aspect-[4/3] border border-[#E4DDD0] overflow-hidden ${
                          focusedProject.imageSrc ? 'bg-[#FAF8F4]' : 'bg-[#F2EDE3]'
                        }`}
                      >
                        <ProjectPreview
                          variant={focusedProject.previewVariant}
                          name={focusedProject.name}
                          imageSrc={focusedProject.imageSrc}
                          imageAlt={focusedProject.imageAlt}
                        />
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-[#6B645B]">
                        {focusedProject.category} · {focusedProject.year}
                      </span>

                      <button
                        type="button"
                        onClick={() => onOpenProjectModal(focusedProject)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4F4B45] hover:text-[#7A232E] transition-colors cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Expand detail modal</span>
                      </button>
                    </div>
                  </div>

                  {/* Case-study dossier panel */}
                  <div className="xl:col-span-5 space-y-6">
                    <div>
                      <h3 className="font-serif text-3xl font-normal tracking-[-0.02em] text-[#191715]">
                        {focusedProject.name}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.7] text-[#3B3732]">
                        {focusedProject.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {focusedProject.liveDemoUrl && (
                        <a
                          href={focusedProject.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7A232E] hover:bg-[#621B24] text-[#FAF8F4] text-sm font-medium rounded-[2px] transition-colors whitespace-nowrap"
                        >
                          <span>Try live demo</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}

                      {focusedProject.githubUrl && (
                        <a
                          href={focusedProject.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#D8D1C5] hover:border-[#191715] text-[#191715] text-sm font-medium rounded-[2px] transition-colors whitespace-nowrap"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <div className="pt-5 border-t border-[#E5DFD5] space-y-4">
                      <div>
                        <p className="text-xs font-medium text-[#7A232E] mb-2">
                          Key capabilities
                        </p>
                        <ul className="space-y-1.5 text-sm leading-[1.55] text-[#4F4B45]">
                          {focusedProject.capabilities.map((cap) => (
                            <li key={cap} className="flex items-baseline gap-2.5">
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-px bg-[#7A232E] shrink-0 translate-y-[-3px]"
                              />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-[#ECE6DB] space-y-2 text-xs leading-[1.6]">
                        <p className="text-[#3B3732]">
                          <strong className="font-medium text-[#191715]">
                            Stack:{' '}
                          </strong>
                          {focusedProject.techStack.join(' · ')}
                        </p>
                        <p className="text-[#5C574F]">
                          <strong className="font-medium text-[#191715]">
                            Scope:{' '}
                          </strong>
                          {focusedProject.scopeNote}
                        </p>
                      </div>
                    </div>

                    {/* Quick Next/Previous Project switcher */}
                    <div className="pt-4 border-t border-[#E5DFD5] flex items-center justify-between gap-3">
                      <button
                        type="button"
                        disabled={!prevProject}
                        onClick={() =>
                          prevProject && setFocusedProjectId(prevProject.id)
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4F4B45] hover:text-[#191715] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {prevProject ? prevProject.name : 'First project'}
                        </span>
                      </button>

                      <button
                        type="button"
                        disabled={!nextProject}
                        onClick={() =>
                          nextProject && setFocusedProjectId(nextProject.id)
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7A232E] hover:underline disabled:opacity-35 disabled:no-underline disabled:cursor-not-allowed cursor-pointer"
                      >
                        <span>
                          {nextProject ? nextProject.name : 'Last project'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {activeStage === 'capabilities' && (
              <section
                aria-labelledby="dossier-cap-heading"
                className="px-6 sm:px-10 lg:px-14 py-12 sm:py-16"
              >
                <div className="max-w-[920px]">
                  <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#7A232E] mb-3">
                    <span aria-hidden="true" className="w-5 h-px bg-[#7A232E]" />
                    <span>Capabilities</span>
                  </p>
                  <h2
                    id="dossier-cap-heading"
                    className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.02em] text-[#191715]"
                  >
                    {data.capabilities.heading}
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#5C574F] max-w-[54ch]">
                    {data.capabilities.intro}
                  </p>

                  <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {data.capabilities.items.map((item) => (
                      <div
                        key={item.number}
                        className="border border-[#DFD8CB] bg-[#FCFBF8] p-6 rounded-[2px]"
                      >
                        <span className="font-serif italic text-base text-[#7A232E] tabular-nums">
                          {item.number}
                        </span>
                        <h3 className="mt-2 font-serif text-xl font-normal text-[#191715]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-[1.65] text-[#4F4B45]">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-12 border border-[#DFD8CB] bg-[#F5F1E9]/60 p-6 sm:p-8 rounded-[2px]">
                    <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#DFD8CB] pb-4 mb-6">
                      <h3 className="font-serif text-2xl font-normal text-[#191715]">
                        {data.toolkit.heading}
                      </h3>
                      <p className="text-xs text-[#5C574F]">
                        {data.toolkit.note}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {data.toolkit.groups.map((group) => (
                        <div key={group.category}>
                          <p className="text-xs font-medium text-[#7A232E]">
                            {group.category}
                          </p>
                          <p className="mt-1.5 text-sm leading-[1.6] text-[#191715]">
                            {group.items.join(', ')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {activeStage === 'about' && (
              <section
                aria-labelledby="dossier-about-heading"
                className="px-6 sm:px-10 lg:px-14 py-12 sm:py-16"
              >
                <div className="max-w-[780px]">
                  <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#7A232E] mb-3">
                    <span aria-hidden="true" className="w-5 h-px bg-[#7A232E]" />
                    <span>About</span>
                  </p>
                  <h2
                    id="dossier-about-heading"
                    className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.02em] text-[#191715]"
                  >
                    {data.about.heading}
                  </h2>

                  <div className="mt-8 space-y-6 text-base sm:text-[17px] leading-[1.75] text-[#35312C]">
                    {data.about.paragraphs.map((paragraph, idx) => (
                      <p
                        key={paragraph}
                        className={
                          idx === 0
                            ? 'font-serif text-xl sm:text-2xl leading-[1.45] text-[#191715]'
                            : undefined
                        }
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-10 pt-6 border-t border-[#E5DFD5] grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
                    <div>
                      <p className="text-xs text-[#6B645B]">Education</p>
                      <p className="mt-1 text-[#191715]">
                        {data.identity.education}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6B645B]">Availability</p>
                      <p className="mt-1 text-[#191715]">
                        {data.identity.availability}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#6B645B]">Working style</p>
                      <p className="mt-1 text-[#191715]">
                        {data.identity.location}
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {activeStage === 'resume' && (
              <Resume
                identity={data.identity}
                resume={data.resume}
                projects={data.projects}
                toolkit={data.toolkit}
                contact={data.contact}
              />
            )}

            {activeStage === 'contact' && <Contact contact={data.contact} />}
          </div>

          <StageNavigator
            activeStage={activeStage}
            onSelectStage={onSelectStage}
            variant={isDarkStage ? 'dark' : 'light'}
          />

          <Footer
            name={data.identity.name}
            copyrightYear={data.footer.copyrightYear}
            contact={data.contact}
            onOpenContact={() => onSelectStage('contact')}
          />
        </main>
      </div>
    </div>
  );
};
