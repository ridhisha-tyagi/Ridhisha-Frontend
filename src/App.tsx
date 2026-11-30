/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { About } from './components/About';
import { Capabilities } from './components/Capabilities';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { Resume } from './components/Resume';
import { SelectedWork } from './components/SelectedWork';
import { StageNavigator } from './components/StageNavigator';
import { PORTFOLIO_DATA, ProjectItem } from './data/portfolio';
import { isStageId, PORTFOLIO_STAGES, StageId } from './data/stages';

function getInitialStage(): StageId {
  if (typeof window === 'undefined') return 'overview';
  const rawHash = window.location.hash.replace(/^#/, '');
  return isStageId(rawHash) ? rawHash : 'overview';
}

export default function App() {
  const [activeStage, setActiveStage] = useState<StageId>(getInitialStage);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  const navigateStage = useCallback((nextStage: StageId) => {
    setActiveStage(nextStage);
    if (typeof window !== 'undefined') {
      const targetHash = `#${nextStage}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, []);

  // Keep browser back/forward and manual hash links synced
  useEffect(() => {
    const handleHashChange = () => {
      const rawHash = window.location.hash.replace(/^#/, '');
      if (isStageId(rawHash)) {
        setActiveStage(rawHash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Keyboard arrow navigation between stages when not typing or viewing modal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (selectedProject) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const currentIndex = PORTFOLIO_STAGES.findIndex(
        (s) => s.id === activeStage,
      );
      if (event.key === 'ArrowRight' && currentIndex < PORTFOLIO_STAGES.length - 1) {
        navigateStage(PORTFOLIO_STAGES[currentIndex + 1].id);
      } else if (event.key === 'ArrowLeft' && currentIndex > 0) {
        navigateStage(PORTFOLIO_STAGES[currentIndex - 1].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeStage, navigateStage, selectedProject]);

  const isDarkStage = activeStage === 'contact';

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isDarkStage
          ? 'bg-[#191715] text-[#FAF8F4]'
          : 'bg-[#FAF8F4] text-[#191715]'
      }`}
    >
      <Navbar
        name={PORTFOLIO_DATA.identity.name}
        activeStage={activeStage}
        onSelectStage={navigateStage}
      />

      <main className="flex-1 flex flex-col justify-between">
        {/* Direct stage switcher bar for mobile and tablet */}
        <div
          className={`lg:hidden print:hidden border-b ${
            isDarkStage
              ? 'bg-[#191715] border-[#FAF8F4]/12'
              : 'bg-[#F5F1E9]/65 border-[#E5DFD5]'
          }`}
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-2.5 flex items-center gap-2 overflow-x-auto">
            {PORTFOLIO_STAGES.map((stage) => {
              const isActive = stage.id === activeStage;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => navigateStage(stage.id)}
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
          </div>
        </div>

        <div key={activeStage} className="stage-enter flex-1 flex flex-col justify-center">
          {activeStage === 'overview' && (
            <Hero
              identity={PORTFOLIO_DATA.identity}
              hero={PORTFOLIO_DATA.hero}
              onNavigateStage={navigateStage}
            />
          )}

          {activeStage === 'work' && (
            <SelectedWork
              projects={PORTFOLIO_DATA.projects}
              onSelectProject={setSelectedProject}
            />
          )}

          {activeStage === 'capabilities' && (
            <Capabilities
              capabilities={PORTFOLIO_DATA.capabilities}
              toolkit={PORTFOLIO_DATA.toolkit}
            />
          )}

          {activeStage === 'about' && (
            <About
              about={PORTFOLIO_DATA.about}
              identity={PORTFOLIO_DATA.identity}
            />
          )}

          {activeStage === 'resume' && (
            <Resume
              identity={PORTFOLIO_DATA.identity}
              resume={PORTFOLIO_DATA.resume}
              projects={PORTFOLIO_DATA.projects}
              toolkit={PORTFOLIO_DATA.toolkit}
              contact={PORTFOLIO_DATA.contact}
            />
          )}

          {activeStage === 'contact' && (
            <Contact contact={PORTFOLIO_DATA.contact} />
          )}
        </div>

        <StageNavigator
          activeStage={activeStage}
          onSelectStage={navigateStage}
          variant={isDarkStage ? 'dark' : 'light'}
        />
      </main>

      <Footer
        name={PORTFOLIO_DATA.identity.name}
        copyrightYear={PORTFOLIO_DATA.footer.copyrightYear}
        contact={PORTFOLIO_DATA.contact}
        onOpenContact={() => navigateStage('contact')}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
