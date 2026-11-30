import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_STAGES, StageId } from '../data/stages';

interface NavbarProps {
  name: string;
  activeStage: StageId;
  onSelectStage: (stage: StageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  name,
  activeStage,
  onSelectStage,
}) => {
  const activeIndex = PORTFOLIO_STAGES.findIndex((s) => s.id === activeStage);
  const progressPercent = ((activeIndex + 1) / PORTFOLIO_STAGES.length) * 100;
  const nextStage =
    activeIndex < PORTFOLIO_STAGES.length - 1
      ? PORTFOLIO_STAGES[activeIndex + 1]
      : PORTFOLIO_STAGES[0];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#E5DFD5]">
      <div className="max-w-[1200px] mx-auto h-14 sm:h-16 px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => onSelectStage('overview')}
          className="font-serif text-lg sm:text-xl font-normal tracking-[-0.015em] text-[#191715] hover:text-[#7A232E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer text-left"
        >
          {name}
        </button>

        {/* Direct highlighted stage buttons on desktop */}
        <nav
          aria-label="Primary stage navigation"
          className="hidden lg:flex items-center gap-2"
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
                    : 'bg-[#FAF8F4] border-[#E2DBD0] text-[#3B3732] hover:border-[#7A232E] hover:text-[#7A232E]'
                }`}
              >
                <span
                  className={`font-serif italic tabular-nums ${
                    isActive ? 'text-[#FAF8F4]/90' : 'text-[#7A232E]'
                  }`}
                >
                  {stage.index}
                </span>
                <span>{stage.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Direct Next Stage shortcut on mobile & tablet */}
        <button
          type="button"
          onClick={() => onSelectStage(nextStage.id)}
          className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#7A232E] hover:bg-[#621B24] text-[#FAF8F4] text-xs font-medium rounded-[2px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>
            Next: {nextStage.index} {nextStage.label}
          </span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Subtle hairline stage progress indicator */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-[#ECE6DB] overflow-hidden"
      >
        <div
          className="h-full bg-[#7A232E] transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </header>
  );
};
