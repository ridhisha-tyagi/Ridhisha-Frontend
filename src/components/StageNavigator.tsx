import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PORTFOLIO_STAGES, StageId } from '../data/stages';

interface StageNavigatorProps {
  activeStage: StageId;
  onSelectStage: (stage: StageId) => void;
  variant?: 'light' | 'dark';
}

export const StageNavigator: React.FC<StageNavigatorProps> = ({
  activeStage,
  onSelectStage,
  variant = 'light',
}) => {
  const currentIndex = PORTFOLIO_STAGES.findIndex((s) => s.id === activeStage);
  const prevStage = currentIndex > 0 ? PORTFOLIO_STAGES[currentIndex - 1] : null;
  const nextStage =
    currentIndex < PORTFOLIO_STAGES.length - 1
      ? PORTFOLIO_STAGES[currentIndex + 1]
      : null;

  const isDark = variant === 'dark';

  return (
    <nav
      aria-label="Stage progression controls"
      className={`print:hidden border-t ${
        isDark
          ? 'bg-[#191715] border-[#FAF8F4]/14 text-[#FAF8F4]'
          : 'bg-[#F5F1E9]/65 border-[#E5DFD5] text-[#191715]'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12 py-6 sm:py-7 flex flex-col gap-5">
        {/* Previous & Next primary stage buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            {prevStage ? (
              <button
                type="button"
                onClick={() => onSelectStage(prevStage.id)}
                className={`group inline-flex items-center gap-2.5 px-4 py-2.5 text-xs sm:text-sm font-medium rounded-[2px] border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  isDark
                    ? 'border-[#FAF8F4]/25 text-[#FAF8F4] hover:border-[#FAF8F4]/60'
                    : 'border-[#D8D1C5] bg-[#FAF8F4] text-[#191715] hover:border-[#191715]'
                }`}
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-0.5"
                />
                <span>
                  Previous: {prevStage.index} {prevStage.label}
                </span>
              </button>
            ) : (
              <span
                className={`text-xs font-medium ${
                  isDark ? 'text-[#8E877D]' : 'text-[#6E685F]'
                }`}
              >
                Stage 01 of 06 — Start here
              </span>
            )}
          </div>

          <div>
            {nextStage ? (
              <button
                type="button"
                onClick={() => onSelectStage(nextStage.id)}
                className="group inline-flex items-center gap-2.5 px-5 py-2.5 bg-[#7A232E] hover:bg-[#621B24] text-[#FAF8F4] text-xs sm:text-sm font-medium rounded-[2px] transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>
                  Next: {nextStage.index} {nextStage.label}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSelectStage('overview')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7A232E] hover:bg-[#8E2A37] text-[#FAF8F4] text-xs sm:text-sm font-medium rounded-[2px] transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>Return to 01 Overview</span>
              </button>
            )}
          </div>
        </div>

        {/* Full labeled stage index strip */}
        <div
          className={`pt-4 border-t flex flex-wrap items-center gap-2 ${
            isDark ? 'border-[#FAF8F4]/12' : 'border-[#E2DBD0]'
          }`}
        >
          {PORTFOLIO_STAGES.map((stage) => {
            const isActive = stage.id === activeStage;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onSelectStage(stage.id)}
                aria-current={isActive ? 'step' : undefined}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-[2px] border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#7A232E] border-[#7A232E] text-[#FAF8F4] font-medium'
                    : isDark
                      ? 'border-[#FAF8F4]/15 text-[#CBC4B8] hover:border-[#FAF8F4]/45 hover:text-[#FAF8F4]'
                      : 'border-[#DFD8CB] bg-[#FAF8F4] text-[#4F4B45] hover:border-[#7A232E] hover:text-[#7A232E]'
                }`}
              >
                <span
                  className={`font-serif italic tabular-nums ${
                    isActive
                      ? 'text-[#FAF8F4]/90'
                      : isDark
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
    </nav>
  );
};
