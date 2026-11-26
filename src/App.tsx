/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { About } from './components/About';
import { Capabilities } from './components/Capabilities';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { Resume } from './components/Resume';
import { SelectedWork } from './components/SelectedWork';
import { PORTFOLIO_DATA, ProjectItem } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#191715]">
      <Navbar name={PORTFOLIO_DATA.identity.name} />

      <main className="flex-1">
        <Hero
          identity={PORTFOLIO_DATA.identity}
          hero={PORTFOLIO_DATA.hero}
        />

        <SelectedWork
          projects={PORTFOLIO_DATA.projects}
          onSelectProject={setSelectedProject}
        />

        <Capabilities
          capabilities={PORTFOLIO_DATA.capabilities}
          toolkit={PORTFOLIO_DATA.toolkit}
        />

        <About
          about={PORTFOLIO_DATA.about}
          identity={PORTFOLIO_DATA.identity}
        />

        <Resume
          resume={PORTFOLIO_DATA.resume}
          toolkit={PORTFOLIO_DATA.toolkit}
        />

        <Contact contact={PORTFOLIO_DATA.contact} />
      </main>

      <Footer
        name={PORTFOLIO_DATA.identity.name}
        copyrightYear={PORTFOLIO_DATA.footer.copyrightYear}
        contact={PORTFOLIO_DATA.contact}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
