/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MonographBroadsheetLayout } from './components/layouts/MonographBroadsheetLayout';
import { ProjectModal } from './components/ProjectModal';
import { PORTFOLIO_DATA, ProjectItem } from './data/portfolio';
import { isStageId, StageId } from './data/stages';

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

      // We can hook keyboard left/right arrow navigation if needed or let StageNavigator handle it
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const isDarkStage = activeStage === 'contact';

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isDarkStage
          ? 'bg-[#191715] text-[#FAF8F4]'
          : 'bg-[#FAF8F4] text-[#191715]'
      }`}
    >
      <MonographBroadsheetLayout
        data={PORTFOLIO_DATA}
        activeStage={activeStage}
        onSelectStage={navigateStage}
        onOpenProjectModal={setSelectedProject}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
