import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PortfolioConfig, ProjectItem } from '../../data/portfolio';
import { PORTFOLIO_STAGES, StageId } from '../../data/stages';
import { Contact } from '../Contact';
import { Footer } from '../Footer';
import { ProjectPreview } from '../ProjectPreview';
import { Resume } from '../Resume';
import { Services } from '../Services';
import { StageNavigator } from '../StageNavigator';

interface MonographBroadsheetLayoutProps {
  data: PortfolioConfig;
  activeStage: StageId;
  onSelectStage: (stage: StageId) => void;
  onOpenProjectModal: (project: ProjectItem) => void;
  selectedService: string;
  onSelectService: (service: string) => void;
}

export const MonographBroadsheetLayout: React.FC<
  MonographBroadsheetLayoutProps
> = ({
  data,
  activeStage,
  onSelectStage,
  onOpenProjectModal,
  selectedService,
  onSelectService,
}) => {
  const isDarkStage = activeStage === 'contact';

  return (
    <div
      className={`flex-1 flex flex-col ${
        isDarkStage
          ? 'bg-[#191715] text-[#FAF8F4]'
          : 'bg-[#FAF8F4] text-[#191715]'
      }`}
    >
      {/* Centered Broadsheet Masthead */}
      <header
        className={`site-nav-header sticky top-0 z-40 backdrop-blur-sm print:hidden border-b ${
          isDarkStage
            ? 'bg-[#191715]/95 border-[#FAF8F4]/14'
            : 'bg-[#FAF8F4]/95 border-[#191715]/20'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
          {/* Top ruled metadata line */}
          <div
            className={`py-2.5 border-b flex flex-wrap items-center justify-between gap-2 text-xs ${
              isDarkStage
                ? 'border-[#FAF8F4]/12 text-[#A8A095]'
                : 'border-[#E5DFD5] text-[#5C574F]'
            }`}
          >
            <span>{data.identity.role}</span>
            <span>{data.identity.availability}</span>
          </div>

          {/* Centered Nameplate */}
          <div className="py-5 sm:py-6 text-center">
            <button
              type="button"
              onClick={() => onSelectStage('overview')}
              className={`font-serif text-3xl sm:text-4xl font-normal tracking-[-0.025em] transition-colors cursor-pointer ${
                isDarkStage
                  ? 'text-[#FAF8F4] hover:text-[#D9828D]'
                  : 'text-[#191715] hover:text-[#7A232E]'
              }`}
            >
              {data.identity.name}
            </button>
          </div>

          {/* Centered Stage Index Strip */}
          <nav
            aria-label="Primary stage navigation"
            className={`py-3 border-t flex items-center justify-start sm:justify-center gap-2 overflow-x-auto ${
              isDarkStage ? 'border-[#FAF8F4]/12' : 'border-[#E5DFD5]'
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
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-[2px] border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#7A232E] border-[#7A232E] text-[#FAF8F4]'
                      : isDarkStage
                        ? 'border-[#FAF8F4]/18 text-[#CBC4B8] hover:border-[#FAF8F4]/45'
                        : 'bg-[#FAF8F4] border-[#DFD8CB] text-[#3B3732] hover:border-[#7A232E] hover:text-[#7A232E]'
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
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-between">
        <div key={activeStage} className="stage-enter flex-1">
          {activeStage === 'overview' && (
            <section
              aria-labelledby="broadsheet-hero-heading"
              className="py-14 sm:py-20"
            >
              <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
                {/* Centered Broadsheet Statement */}
                <div className="max-w-[780px] mx-auto text-center">
                  <p className="text-xs font-medium tracking-[0.04em] text-[#7A232E] mb-5">
                    Portfolio Edition · 2026
                  </p>
                  <h1
                    id="broadsheet-hero-heading"
                    className="font-serif font-normal text-[clamp(2.5rem,5.2vw,4.35rem)] leading-[1.06] tracking-[-0.025em] text-[#191715] text-balance"
                  >
                    I build ideas into{' '}
                    <em className="italic text-[#7A232E]">working</em> digital
                    products.
                  </h1>
                  <p className="mt-6 text-base sm:text-[17px] leading-[1.75] text-[#45403B] max-w-[56ch] mx-auto">
                    {data.hero.supportingText}
                  </p>

                  <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectStage('work')}
                      className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#7A232E] hover:bg-[#621B24] text-[#FAF8F4] text-sm font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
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
                      className="px-5 py-3.5 border border-[#D8D1C5] bg-[#FCFBF8] hover:border-[#191715] text-[#191715] text-sm font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      View resume
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectStage('contact')}
                      className="px-5 py-3.5 border border-[#D8D1C5] bg-[#FCFBF8] hover:border-[#7A232E] hover:text-[#7A232E] text-[#191715] text-sm font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {data.hero.secondaryCta}
                    </button>
                  </div>
                </div>

                {/* 3-Column Architectural Broadsheet Ledger */}
                <div className="mt-16 border border-[#DFD8CB] bg-[#FCFBF8] rounded-[2px] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#DFD8CB]">
                  {/* Column 1: Live Projects Index */}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-baseline justify-between border-b border-[#E5DFD5] pb-3 mb-4">
                      <h2 className="font-serif text-lg font-normal text-[#191715]">
                        Selected projects
                      </h2>
                      <button
                        type="button"
                        onClick={() => onSelectStage('work')}
                        className="text-xs font-medium text-[#7A232E] hover:underline cursor-pointer"
                      >
                        View all
                      </button>
                    </div>
                    <ul className="divide-y divide-[#EFEAE0]">
                      {data.projects.map((project) => (
                        <li
                          key={project.id}
                          className="py-2.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3 text-sm"
                        >
                          <button
                            type="button"
                            onClick={() => onOpenProjectModal(project)}
                            className="text-left text-[#191715] hover:text-[#7A232E] transition-colors cursor-pointer"
                          >
                            <span className="font-serif italic text-xs text-[#7A232E] mr-2 tabular-nums">
                              {project.index}
                            </span>
                            <span className="font-medium">{project.name}</span>
                          </button>

                          {project.liveDemoUrl && (
                            <a
                              href={project.liveDemoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-0.5 text-xs text-[#7A232E] hover:underline shrink-0"
                            >
                              <span>Demo</span>
                              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Column 2: Services Summary */}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-baseline justify-between border-b border-[#E5DFD5] pb-3 mb-4">
                      <h2 className="font-serif text-lg font-normal text-[#191715]">
                        Services
                      </h2>
                      <button
                        type="button"
                        onClick={() => onSelectStage('services')}
                        className="text-xs font-medium text-[#7A232E] hover:underline cursor-pointer"
                      >
                        View all
                      </button>
                    </div>
                    <ul className="space-y-2.5 text-sm text-[#4F4B45]">
                      {data.services.items.map((item) => (
                        <li key={item.number} className="flex items-baseline gap-2.5">
                          <span className="font-serif italic text-xs text-[#7A232E] tabular-nums shrink-0">
                            {item.number}
                          </span>
                          <span className="text-[#191715]">{item.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Column 3: Credentials */}
                  <div className="p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between border-b border-[#E5DFD5] pb-3 mb-4">
                        <h2 className="font-serif text-lg font-normal text-[#191715]">
                          Profile &amp; credentials
                        </h2>
                        <button
                          type="button"
                          onClick={() => onSelectStage('resume')}
                          className="text-xs font-medium text-[#7A232E] hover:underline cursor-pointer"
                        >
                          Resume
                        </button>
                      </div>
                      <dl className="space-y-3 text-sm">
                        {data.hero.colophon.map((item) => (
                          <div key={item.label}>
                            <dt className="text-xs text-[#6B645B]">
                              {item.label}
                            </dt>
                            <dd className="mt-0.5 text-[#191715]">
                              {item.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {activeStage === 'work' && (
            <section
              aria-labelledby="broadsheet-work-heading"
              className="py-12 sm:py-16"
            >
              <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
                <div className="pb-8 border-b border-[#191715]/20 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#7A232E] mb-2">
                      <span aria-hidden="true" className="w-5 h-px bg-[#7A232E]" />
                      <span>Selected work</span>
                    </p>
                    <h2
                      id="broadsheet-work-heading"
                      className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.02em] text-[#191715]"
                    >
                      Projects shaped from concept to working frontend.
                    </h2>
                  </div>
                  <p className="text-sm text-[#5C574F] max-w-[42ch]">
                    Working browser prototypes and live web applications in a horizontal monograph index.
                  </p>
                </div>

                {/* Horizontal Monograph Spreads */}
                <div className="divide-y divide-[#DFD8CB]">
                  {data.projects.map((project, idx) => {
                    const imageFirst = idx % 2 === 0;
                    return (
                      <article
                        key={project.id}
                        className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                      >
                        <div
                          className={`lg:col-span-5 ${
                            imageFirst ? 'lg:order-1' : 'lg:order-2'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => onOpenProjectModal(project)}
                            aria-label={`Inspect ${project.name} details`}
                            className={`block w-full p-2.5 border border-[#DFD8CB] rounded-[2px] cursor-pointer ${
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
                        </div>

                        <div
                          className={`lg:col-span-7 ${
                            imageFirst ? 'lg:order-2' : 'lg:order-1'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B645B]">
                            <span>
                              <span className="font-serif italic text-sm text-[#7A232E] tabular-nums">
                                {project.index}
                              </span>
                              <span aria-hidden="true" className="mx-2 text-[#C4BCB0]">
                                ·
                              </span>
                              <span>{project.category}</span>
                            </span>
                            <span className="tabular-nums">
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

                          <h3 className="mt-2.5 font-serif text-2xl sm:text-3xl font-normal tracking-[-0.015em] text-[#191715]">
                            <button
                              type="button"
                              onClick={() => onOpenProjectModal(project)}
                              className="text-left hover:text-[#7A232E] transition-colors cursor-pointer"
                            >
                              {project.name}
                            </button>
                          </h3>

                          <p className="mt-3 text-[15px] leading-[1.7] text-[#45403B] max-w-[58ch]">
                            {project.description}
                          </p>

                          <div className="mt-4 pt-4 border-t border-[#E5DFD5] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-[1.6]">
                            <p className="text-[#3B3732]">
                              <strong className="font-medium text-[#191715]">
                                Stack:{' '}
                              </strong>
                              {project.techStack.join(' · ')}
                            </p>
                            <p className="text-[#5C574F]">
                              <strong className="font-medium text-[#191715]">
                                Scope:{' '}
                              </strong>
                              {project.scopeNote}
                            </p>
                          </div>

                          <div className="mt-6 flex flex-wrap items-center gap-4">
                            {project.liveDemoUrl && (
                              <a
                                href={project.liveDemoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-[#7A232E] hover:bg-[#621B24] text-[#FAF8F4] text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap"
                              >
                                <span>Try live demo</span>
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </a>
                            )}

                            <button
                              type="button"
                              onClick={() => onOpenProjectModal(project)}
                              className="inline-flex items-center gap-2 px-4 py-2 border border-[#D8D1C5] bg-[#FCFBF8] hover:border-[#191715] text-[#191715] text-xs font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <span>About project</span>
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>

                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#D8D1C5] bg-[#FCFBF8] hover:border-[#191715] text-[#191715] text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap"
                              >
                                <span>GitHub</span>
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {activeStage === 'services' && (
            <Services
              services={data.services}
              onSelectService={(serviceTitle) => {
                onSelectService(serviceTitle);
                onSelectStage('contact');
              }}
            />
          )}

          {activeStage === 'capabilities' && (
            <section
              aria-labelledby="broadsheet-cap-heading"
              className="py-12 sm:py-16"
            >
              <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
                <div className="max-w-[680px]">
                  <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#7A232E] mb-3">
                    <span aria-hidden="true" className="w-5 h-px bg-[#7A232E]" />
                    <span>Capabilities</span>
                  </p>
                  <h2
                    id="broadsheet-cap-heading"
                    className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.02em] text-[#191715]"
                  >
                    {data.capabilities.heading}
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#5C574F]">
                    {data.capabilities.intro}
                  </p>
                </div>

                {/* 3-Column Architectural Matrix */}
                <div className="mt-10 border border-[#DFD8CB] bg-[#DFD8CB] rounded-[2px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px">
                  {data.capabilities.items.map((item) => (
                    <div
                      key={item.number}
                      className="bg-[#FCFBF8] p-6 sm:p-7"
                    >
                      <span className="font-serif italic text-base text-[#7A232E] tabular-nums">
                        {item.number}
                      </span>
                      <h3 className="mt-2 font-serif text-xl font-normal text-[#191715]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.65] text-[#4F4B45]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Ruled 4-Column Toolkit Strip */}
                <div className="mt-12 border border-[#DFD8CB] bg-[#F5F1E9]/65 rounded-[2px] p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#DFD8CB]">
                    <h3 className="font-serif text-2xl font-normal text-[#191715]">
                      {data.toolkit.heading}
                    </h3>
                    <span className="text-xs text-[#5C574F]">
                      {data.toolkit.note}
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {data.toolkit.groups.map((group) => (
                      <div key={group.category}>
                        <p className="text-xs font-medium text-[#7A232E]">
                          {group.category}
                        </p>
                        <p className="mt-2 text-sm leading-[1.6] text-[#191715]">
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
              aria-labelledby="broadsheet-about-heading"
              className="py-14 sm:py-20"
            >
              <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12">
                <p className="inline-flex items-center gap-3 text-xs font-medium tracking-[0.04em] text-[#7A232E] mb-3">
                  <span aria-hidden="true" className="w-5 h-px bg-[#7A232E]" />
                  <span>About</span>
                </p>
                <h2
                  id="broadsheet-about-heading"
                  className="font-serif font-normal text-3xl sm:text-4xl tracking-[-0.02em] text-[#191715] mb-10"
                >
                  {data.about.heading}
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  <div className="lg:col-span-5 border-y border-[#191715]/20 py-7">
                    <p className="font-serif italic text-2xl sm:text-[26px] leading-[1.4] text-[#191715]">
                      “{data.about.paragraphs[0]}”
                    </p>
                    <p className="mt-5 text-xs text-[#6B645B]">
                      {data.identity.name} · {data.identity.education}
                    </p>
                  </div>

                  <div className="lg:col-span-7 space-y-6 text-base sm:text-[17px] leading-[1.75] text-[#35312C]">
                    {data.about.paragraphs.slice(1).map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}

                    <div className="pt-6 border-t border-[#E5DFD5] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5C574F]">
                      <span className="font-medium text-[#191715]">
                        {data.identity.availability}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{data.identity.location}</span>
                    </div>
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

          {activeStage === 'contact' && (
            <Contact
              contact={data.contact}
              preselectedService={selectedService}
            />
          )}
        </div>

        <StageNavigator
          activeStage={activeStage}
          onSelectStage={onSelectStage}
          variant={isDarkStage ? 'dark' : 'light'}
        />
      </main>

      <Footer
        name={data.identity.name}
        copyrightYear={data.footer.copyrightYear}
        contact={data.contact}
        onOpenContact={() => onSelectStage('contact')}
      />
    </div>
  );
};
