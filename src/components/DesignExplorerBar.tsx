import React from 'react';
import {
  PORTFOLIO_LAYOUTS,
  PortfolioLayoutId,
} from '../data/layouts';

interface DesignExplorerBarProps {
  activeLayout: PortfolioLayoutId;
  onSelectLayout: (layout: PortfolioLayoutId) => void;
  isDarkSurface?: boolean;
}

export const DesignExplorerBar: React.FC<DesignExplorerBarProps> = ({
  activeLayout,
  onSelectLayout,
  isDarkSurface = false,
}) => {
  const currentOption =
    PORTFOLIO_LAYOUTS.find((item) => item.id === activeLayout) ??
    PORTFOLIO_LAYOUTS[0];

  return (
    <div
      role="region"
      aria-label="Portfolio layout switcher"
      className={`print:hidden border-b transition-colors duration-150 ${
        isDarkSurface
          ? 'bg-[#211E1B] border-[#FAF8F4]/12 text-[#FAF8F4]'
          : 'bg-[#F5F1E9] border-[#DFD8CB] text-[#191715]'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 py-2.5 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-xs">
          <span
            className={`font-medium ${
              isDarkSurface ? 'text-[#D9828D]' : 'text-[#7A232E]'
            }`}
          >
            Layout view
          </span>
          <span
            aria-hidden="true"
            className={isDarkSurface ? 'text-[#FAF8F4]/25' : 'text-[#BDB4A4]'}
          >
            ·
          </span>
          <span
            className={isDarkSurface ? 'text-[#CBC4B8]' : 'text-[#4F4B45]'}
          >
            {currentOption.description}
          </span>
        </div>

        <div
          role="group"
          aria-label="Choose portfolio layout"
          className="flex items-center gap-1.5 overflow-x-auto"
        >
          {PORTFOLIO_LAYOUTS.map((layout) => {
            const isActive = layout.id === activeLayout;
            return (
              <button
                key={layout.id}
                type="button"
                onClick={() => onSelectLayout(layout.id)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[2px] border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#7A232E] border-[#7A232E] text-[#FAF8F4]'
                    : isDarkSurface
                      ? 'bg-[#191715] border-[#FAF8F4]/20 text-[#EAE4D9] hover:border-[#D9828D]'
                      : 'bg-[#FAF8F4] border-[#D8D1C5] text-[#3B3732] hover:border-[#7A232E] hover:text-[#7A232E]'
                }`}
              >
                <span
                  className={`font-serif italic tabular-nums ${
                    isActive
                      ? 'text-[#FAF8F4]/90'
                      : isDarkSurface
                        ? 'text-[#D9828D]'
                        : 'text-[#7A232E]'
                  }`}
                >
                  {layout.index}
                </span>
                <span>{layout.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
